import assert from "node:assert/strict";
import { test } from "node:test";
import {
  projectUnlock,
  gradeProjectRubic,
  evaluateSubmission,
  provenanceFooter,
  portfolioSummary,
  questDone,
  freshQuestXp,
  xpTimeline,
  KIT_ROTATION_TAG,
} from "../lib/domain/projects.ts";
import { PROJECTS, CAPSTONE_KITS, QUESTS, modules, getModule } from "../content/index.ts";
import { STORAGE_KEYS } from "../lib/storage/adapter.ts";
import type { TrackId } from "@/types";

const checkpointOf = (mid: string) => getModule(mid)?.checkpoint?.id ?? null;

const p0 = PROJECTS.find((p) => p.id === "P0")!;
const p4 = PROJECTS.find((p) => p.id === "P4")!;

test("FR-052: projectUnlock is locked until every checkpoint gate passes", () => {
  assert.equal(
    projectUnlock(p0, { passedCheckpoints: [], submitted: [] }, checkpointOf),
    "locked",
  );
  assert.equal(
    projectUnlock(
      p0,
      { passedCheckpoints: ["t1-m5-c1"], submitted: [] },
      checkpointOf,
    ),
    "ready",
  );
});

test("FR-052: a submitted project reports done immediately", () => {
  assert.equal(
    projectUnlock(p0, { passedCheckpoints: [], submitted: ["P0"] }, checkpointOf),
    "done",
  );
});

test("FR-052: prerequisite projects gate the next project (P4 needs P3)", () => {
  const gates = [...p4.prereqModuleIds];
  const passedAllModules = (checkpoints: string[]) =>
    gates.every((m) => checkpoints.includes(checkpointOf(m) ?? ""));

  assert.equal(p4.prereqProjectIds?.includes("P3"), true);
  assert.equal(
    projectUnlock(
      p4,
      { passedCheckpoints: gates.map((m) => checkpointOf(m) ?? "x"), submitted: [] },
      checkpointOf,
    ),
    "locked",
    "P3 submission must precede P4",
  );
  assert.equal(
    projectUnlock(p4, { passedCheckpoints: gates.map((m) => checkpointOf(m) ?? "x"), submitted: ["P3"] }, checkpointOf),
    passedAllModules(gates.map((m) => checkpointOf(m) ?? "x")) ? "ready" : "locked",
  );
});

test("FR-052: every project in the real catalog passes the weight/format contract", () => {
  assert.equal(new Set(PROJECTS.map((p) => p.trackId)).size, 7);
  for (const p of PROJECTS) {
    const total = p.rubric.reduce((s, r) => s + r.weight, 0);
    assert.ok(Math.abs(total - 1) < 0.01, `${p.id} rubric weights`);
    assert.ok(/^P\d+b?$/.test(p.id));
  }
});

test("FR-052: the rubric bar needs overall >= 3.0 AND no criterion < 2.0", () => {
  const allFour = Object.fromEntries(p0.rubric.map((r) => [r.id, 4]));
  const pass = gradeProjectRubic(p0, allFour);
  assert.equal(pass.passes, true);
  assert.ok(pass.overall >= 3.0);
  assert.ok(pass.min >= 2);

  const lowOverall = gradeProjectRubic(p0, {
    loop: 1,
    trace: 2,
    judgment: 3,
    ship: 3,
  });
  assert.equal(lowOverall.passes, false, "overall below 3.0 fails");

  const lowCriterion = gradeProjectRubic(p0, {
    loop: 4,
    trace: 4,
    judgment: 1,
    ship: 4,
  });
  assert.equal(lowCriterion.passes, false, "a score under 2.0 fails regardless of overall");
  assert.equal(lowCriterion.min, 1);
});

test("FR-052: unscored criteria fail the bar; scores clamp to 1..4", () => {
  const partial = gradeProjectRubic(p0, { loop: 5, trace: 4, judgment: 3 });
  assert.equal(partial.passes, false, "a missing criterion is scored 0 -> min 0");
  assert.equal(Math.max(...partial.rows.map((r) => r.score)), 4, "score 5 clamps to 4");
});

test("FR-052: evaluateSubmission composes duplicate -> locks -> rubric -> ok", () => {
  const scores = Object.fromEntries(p0.rubric.map((r) => [r.id, 4]));
  assert.deepEqual(
    evaluateSubmission(p0, { passedCheckpoints: [], submitted: ["P0"] }, scores, checkpointOf),
    { ok: false, reason: "duplicate" },
  );
  assert.deepEqual(
    evaluateSubmission(p0, { passedCheckpoints: [], submitted: [] }, scores, checkpointOf),
    { ok: false, reason: "locked" },
  );
  const badBar = { loop: 4, trace: 4, judgment: 1, ship: 4 };
  assert.deepEqual(
    evaluateSubmission(p0, { passedCheckpoints: ["t1-m5-c1"], submitted: [] }, badBar, checkpointOf),
    { ok: false, reason: "rubric" },
  );
  const ok = evaluateSubmission(
    p0,
    { passedCheckpoints: ["t1-m5-c1"], submitted: [] },
    scores,
    checkpointOf,
  );
  assert.equal(ok.ok, true);
});

test("FR-052: provenance footer stamps kit/model/date with the rotation tag", () => {
  const f = provenanceFooter({ kitVersion: "v2026Q3", model: "gemini-2.5-flash", verifiedAt: "2026-09-23T10:00:00Z" });
  assert.ok(f.includes("kit:v2026Q3"));
  assert.ok(f.includes(KIT_ROTATION_TAG));
  assert.ok(f.includes("model:gemini-2.5-flash"));
  assert.ok(f.includes("verified:2026-09-23T10:00:00Z"));
  const personal = provenanceFooter({ kitVersion: null, model: "self-reported", verifiedAt: "2026-09-23T10:00:00Z" });
  assert.ok(personal.includes("kit:personal"));
  assert.ok(!personal.includes(KIT_ROTATION_TAG));
});

test("FR-080: portfolio summary drives the graduation bar from proven outcomes", () => {
  const empty = portfolioSummary({
    passedCheckpoints: [],
    modules,
    submittedProjects: [],
    kits: CAPSTONE_KITS,
    moduleCheckpoint: checkpointOf,
  });
  assert.deepEqual(empty.bars.map((b) => b.value), [false, false, false]);

  const capstones = PROJECTS.filter((p) => p.stage === "capstone");
  const full = portfolioSummary({
    passedCheckpoints: modules.map((m) => m.checkpoint?.id).filter(Boolean) as string[],
    modules,
    submittedProjects: capstones,
    kits: CAPSTONE_KITS,
    moduleCheckpoint: checkpointOf,
  });
  assert.deepEqual(full.bars.map((b) => b.value), [true, true, true]);
  for (const [track, mastery] of Object.entries(full.trackMastery)) {
    assert.equal(mastery, 100, `${track} fully passed`);
  }
});

test("FR-080: xpTimeline sorts history chronologically", () => {
  const sorted = xpTimeline([
    { day: "2026-09-22", xp: 200 },
    { day: "2026-09-20", xp: 60 },
    { day: "2026-09-21", xp: 120 },
  ]);
  assert.deepEqual(sorted.map((p) => p.day), ["2026-09-20", "2026-09-21", "2026-09-22"]);
});

test("FR-063: questDone needs proven outcomes, never presence", () => {
  const q = QUESTS.find((x) => x.id === "q-gate-run")!;
  assert.equal(questDone(q, { checkpoints: q.needs.checkpoints! - 1, artifacts: 0, streak: 0, projects: 0 }), false);
  assert.equal(questDone(q, { checkpoints: q.needs.checkpoints!, artifacts: 0, streak: 0, projects: 0 }), true);
});

test("FR-063: quest XP is claimed once — a second sweep awards nothing", () => {
  const rewards = Object.fromEntries(QUESTS.map((q) => [q.id, q.rewardXp]));
  const ids = QUESTS.map((q) => q.id);
  const first = freshQuestXp(ids, [], rewards);
  assert.equal(first.fresh.length, QUESTS.length);
  assert.equal(first.xp, QUESTS.reduce((s, q) => s + q.rewardXp, 0));
  const second = freshQuestXp(ids, first.fresh, rewards);
  assert.deepEqual(second, { fresh: [], xp: 0 });
});

test("FR-052/053: the real catalog has nine projects, seven capstone kits, six quests", () => {
  assert.equal(PROJECTS.length, 9);
  assert.equal(CAPSTONE_KITS.length, 7);
  for (const t of ["T1", "T2", "T3", "T4", "T5", "T6", "T7"] as TrackId[]) {
    const caps = PROJECTS.filter((p) => p.stage === "capstone" && p.trackId === t);
    assert.equal(caps.length, 1, `${t} has one capstone`);
    assert.ok(caps[0].capstoneKitId, `${t} capstone binds a kit`);
  }
  assert.equal(QUESTS.length, 6);
});

test("M6 storage contract: storage keys exist for projects and gemini settings", () => {
  assert.equal(STORAGE_KEYS.projects, "ai_forge:projects");
  assert.equal(STORAGE_KEYS.gemini, "ai_forge:gemini");
});