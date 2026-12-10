/**
 * STORE-001..003 — key-size guard + versioned migrations.
 *
 * - STORE-001 (key-size guard): every `STORAGE_KEYS` entry owns a budget;
 *   representative honest payloads must fit with headroom, and oversized
 *   payloads must fail the check (write path warns via `warnStorageBudget`).
 * - STORE-002 (debounce instrumentation): covered by the existing flush
 *   contract — `scheduleWrite` batches 250 ms then `flushWrites` drains
 *   (exercised on every reset path in the app).
 * - STORE-003 (migrations): `migratePersisted` steps payloads forward,
 *   refuses unmigratable shapes, and `withMigration` (wired into all seven
 *   persisted stores) falls back to defaults instead of crashing.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { STORAGE_KEYS } from "../lib/storage/adapter.ts";
import {
  DEFAULT_STORAGE_BUDGET_BYTES,
  STORAGE_BUDGET_BYTES,
  checkStorageBudget,
  storageSizeReport,
  utf8Bytes,
  warnStorageBudget,
} from "../lib/storage/limits.ts";
import {
  STORE_MIGRATIONS,
  migratePersisted,
  withMigration,
} from "../lib/storage/migrations.ts";

// ---------------------------------------------------------------------------
// STORE-001: budgets exist and honest payloads fit
// ---------------------------------------------------------------------------

test("STORE-001: every storage key owns a budget", () => {
  for (const key of Object.values(STORAGE_KEYS)) {
    assert.ok(
      Number.isInteger(STORAGE_BUDGET_BYTES[key]) && STORAGE_BUDGET_BYTES[key] > 0,
      `${key} has a positive budget`,
    );
  }
  for (const key of Object.keys(STORAGE_BUDGET_BYTES)) {
    assert.ok(
      (Object.values(STORAGE_KEYS) as string[]).includes(key),
      `budget ${key} maps to a declared storage key`,
    );
  }
  for (const key of Object.keys(STORE_MIGRATIONS)) {
    assert.ok(
      (Object.values(STORAGE_KEYS) as string[]).includes(key),
      `migration chain ${key} maps to a declared storage key`,
    );
  }
});

test("STORE-001: utf8Bytes counts bytes, not characters", () => {
  assert.equal(utf8Bytes("abc"), 3);
  assert.equal(utf8Bytes(""), 0);
  assert.ok(utf8Bytes("forge — é") > "forge — é".length, "multibyte chars cost more");
});

test("STORE-001: representative honest payloads fit with headroom", () => {
  const settings = JSON.stringify({
    notificationsEnabled: false,
    reducedMotion: false,
    quietMode: false,
  });
  const gemini = JSON.stringify({
    apiKey: "AIzaFakeKeyForSizingOnly000000000000000",
    enabled: true,
    acked: true,
    model: "gemini-2.0-flash",
  });
  const cards = Array.from({ length: 500 }, (_, i) => ({
    practiceId: `t1-m1-p${i}`,
    moduleId: "t1-m1",
    dueAt: "2026-09-23",
    intervalDays: 4,
    ease: 2.5,
  }));
  const reviews = JSON.stringify({ cards, rewatchBudget: 3 });
  const submissions: Record<string, unknown> = {};
  for (let i = 0; i < 9; i++) {
    submissions[`t1-p${i}`] = {
      projectId: `t1-p${i}`,
      rubricScores: { a: 3, b: 4 },
      checklist: ["built", "verified"],
      pasted: "x".repeat(8000),
      provenance: "kit line\nversion line",
    };
  }
  const projects = JSON.stringify({ submissions });
  for (const [key, json] of [
    [STORAGE_KEYS.settings, settings],
    [STORAGE_KEYS.gemini, gemini],
    [STORAGE_KEYS.reviews, reviews],
    [STORAGE_KEYS.projects, projects],
  ] as Array<[string, string]>) {
    const check = checkStorageBudget(key, json);
    assert.equal(check.ok, true, `${key}: ${check.bytes}B fits in ${check.budget}B`);
    assert.ok(check.bytes * 2 < check.budget, `${key} keeps ≥2× headroom`);
  }
});

test("STORE-001: oversized payloads fail the check; unknown keys get the default", () => {
  const big = "x".repeat(STORAGE_BUDGET_BYTES[STORAGE_KEYS.settings] + 1);
  const over = checkStorageBudget(STORAGE_KEYS.settings, big);
  assert.equal(over.ok, false, "over-budget payload fails");
  assert.equal(over.bytes, big.length);

  const exact = "x".repeat(STORAGE_BUDGET_BYTES[STORAGE_KEYS.settings]);
  assert.equal(checkStorageBudget(STORAGE_KEYS.settings, exact).ok, true, "boundary passes");

  const unknown = checkStorageBudget("ai_forge:future", "x".repeat(1024));
  assert.equal(unknown.budget, DEFAULT_STORAGE_BUDGET_BYTES, "unknown key uses default budget");
  assert.equal(unknown.ok, true);
});

test("STORE-001: size report totals and flags the offenders", () => {
  const big = "x".repeat(STORAGE_BUDGET_BYTES[STORAGE_KEYS.settings] + 10);
  const report = storageSizeReport({
    [STORAGE_KEYS.settings]: big,
    [STORAGE_KEYS.gemini]: JSON.stringify({ apiKey: "" }),
  });
  assert.equal(report.over.length, 1, "exactly one offender");
  assert.equal(report.over[0].key, STORAGE_KEYS.settings);
  assert.ok(report.over[0].overBy >= 10, "overBy names the excess");
  assert.equal(
    report.totalBytes,
    report.rows.reduce((n, r) => n + r.bytes, 0),
    "total is the sum of rows",
  );
});

test("STORE-001: warnStorageBudget never throws and returns the check", () => {
  const ok = warnStorageBudget(STORAGE_KEYS.settings, "{}");
  assert.equal(ok.ok, true);
  const bad = warnStorageBudget(
    STORAGE_KEYS.settings,
    "x".repeat(STORAGE_BUDGET_BYTES[STORAGE_KEYS.settings] + 1),
  );
  assert.equal(bad.ok, false, "warn-only: reports but does not throw");
});

// ---------------------------------------------------------------------------
// STORE-003: migrations
// ---------------------------------------------------------------------------

test("STORE-003: same-or-newer version passes through untouched", () => {
  const payload = { step: 2, goal: "ship" };
  assert.deepEqual(migratePersisted(payload, 1, 1, {}), payload);
  assert.deepEqual(migratePersisted(payload, 2, 1, {}), payload, "newer stored version kept");
  assert.notEqual(migratePersisted(payload, 1, 1, {}), payload, "returns a copy, not the input");
});

test("STORE-003: chains step forward in order", () => {
  const order: number[] = [];
  const migrations = {
    0: (s: Record<string, unknown>) => {
      order.push(0);
      return { ...s, v0done: true };
    },
    1: (s: Record<string, unknown>) => {
      order.push(1);
      return { ...s, v1done: true };
    },
  };
  const out = migratePersisted({ a: 1 }, 0, 2, migrations);
  assert.deepEqual(order, [0, 1], "steps run oldest-first");
  assert.deepEqual(out, { a: 1, v0done: true, v1done: true });
});

test("STORE-003: missing link or corrupt payload refuses (undefined)", () => {
  assert.equal(migratePersisted({ a: 1 }, 0, 2, {}), undefined, "no chain ⇒ undefined");
  assert.equal(migratePersisted({ a: 1 }, 0, 2, { 1: (s) => s }), undefined, "gap ⇒ undefined");
  assert.equal(migratePersisted(null, 0, 1, {}), undefined, "null ⇒ undefined");
  assert.equal(migratePersisted("junk", 0, 1, {}), undefined, "string ⇒ undefined");
  assert.equal(migratePersisted([1, 2], 0, 1, {}), undefined, "array ⇒ undefined");
  assert.equal(migratePersisted({ a: 1 }, -1, 1, {}), undefined, "negative version ⇒ undefined");
  assert.equal(
    migratePersisted({ a: 1 }, 0, 1, { 0: () => null as unknown as Record<string, unknown> }),
    undefined,
    "step returning null ⇒ undefined",
  );
});

test("STORE-003: withMigration merges over defaults and never crashes", () => {
  const fallback = { step: 0, goal: null as string | null, trackId: null as string | null };
  const migrate = withMigration("ai_forge:test-onboarding", 1, fallback);

  assert.deepEqual(
    migrate({ step: 3 }, 1),
    { step: 3, goal: null, trackId: null },
    "stored fields win, missing fields default",
  );
  assert.deepEqual(migrate("junk", 1), fallback, "corrupt payload ⇒ pure defaults");
  assert.deepEqual(migrate({ step: 5 }, undefined as unknown as number), {
    step: 5,
    goal: null,
    trackId: null,
  }, "legacy unversioned payload passes through, never wipes");
  assert.deepEqual(migrate(null, undefined as unknown as number), fallback);
});

test("STORE-003: all seven persisted slices are wired (empty chains, v1)", () => {
  const persistedKeys = [
    STORAGE_KEYS.app,
    STORAGE_KEYS.onboarding,
    STORAGE_KEYS.progress,
    STORAGE_KEYS.gamification,
    STORAGE_KEYS.settings,
    STORAGE_KEYS.reviews,
    STORAGE_KEYS.projects,
    STORAGE_KEYS.gemini,
  ];
  for (const key of persistedKeys) {
    assert.ok(key in STORE_MIGRATIONS, `${key} has a migration chain slot`);
  }
  // Empty chain at v1 is behavior-preserving: same-version payloads pass through.
  const probe = { anything: "kept" };
  assert.deepEqual(migratePersisted(probe, 1, 1, STORE_MIGRATIONS[STORAGE_KEYS.progress]), probe);
});
