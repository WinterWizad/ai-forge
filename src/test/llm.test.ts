import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { CloudGeminiProvider, isRestrictedRegion } from "../lib/llm/cloudGeminiProvider.ts";
import { scrubPayload } from "../lib/llm/scrub.ts";
import { cacheClearForTest } from "../lib/llm/cache.ts";
import { llmComplete, type LlmRegistry } from "../lib/llm/service.ts";
import { llm04, llm11 } from "../content/prompts.ts";
import type { Llm04Input, Llm11Input } from "../lib/llm/types.ts";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(p);
  }
  return out;
}

const registry: LlmRegistry = { "llm-04": llm04, "llm-11": llm11 };

const llm04Input: Llm04Input = {
  prompt: "Which property settles faster during fine-tuning?",
  chosen: "The model's base knowledge",
  authoredExplanation: "Base knowledge is already settled; it is the new adapter weights that shift fastest.",
  authoredHint: "Think about which parameters are actually being updated.",
};

const llm11Input: Llm11Input = {
  projectId: "t1-p8",
  projectTitle: "Eval-harness capstone",
  brief: "Deploy an eval-backed agent CLI.",
  rubric: [
    { criterion: "Correctness", weight: 0.4, pass: "answers match reference", excellent: "passes the golden set" },
    { criterion: "Robustness", weight: 0.3, pass: "handles malformed input", excellent: "recovers gracefully" },
  ],
  artifact: "I built a CLI that converts prompts to steering calls and ran 20 evals.",
};

function config(over: Partial<{ cloud: boolean; apiKey: string; model: string; dailyBudget: number }> = {}) {
  return () => ({
    cloud: over.cloud ?? true,
    apiKey: over.apiKey ?? "fake-key-123",
    model: over.model ?? "test-model",
    dailyBudget: over.dailyBudget ?? 30,
  });
}

type Call = { url: string; init: RequestInit; body: Record<string, unknown> };

/** Stub transport that records calls and can hang to test timeouts. */
function stubTransport(
  handler: (
    call: Call,
    calls: Call[],
  ) =>
    | Promise<{ status: number; ok: boolean; text: () => Promise<string> }>
    | { status: number; ok: boolean; text: () => Promise<string> },
) {
  const calls: Call[] = [];
  const transport = async ({ url, init }: { url: string; init: RequestInit }) => {
    const call: Call = { url, init, body: JSON.parse(String(init.body)) };
    calls.push(call);
    return handler(call, calls);
  };
  return { transport, calls };
}

function ok(text: string) {
  return { status: 200, ok: true, text: () => Promise.resolve(text) };
}
function http(status: number) {
  return { status, ok: status < 400, text: () => Promise.resolve("") };
}
const json = (value: unknown) => `{"candidates":[{"content":{"parts":[{"text":${JSON.stringify(JSON.stringify(value))}}]}}]}`;

const hang = (call: Call) =>
  new Promise<{ status: number; ok: boolean; text: () => Promise<string> }>((_resolve, reject) => {
    // The real transport rejects when its signal aborts; simulate that so
    // the internal timeout is observable instead of hanging the suite.
    call.init.signal?.addEventListener("abort", () =>
      reject(Object.assign(new Error("Aborted"), { name: "AbortError" })),
    );
  });

// ---------------------------------------------------------------------------
// FR-006 / NFR-REL-006 — fault injection on the single egress provider
// ---------------------------------------------------------------------------

test("LLM: good structured output returns a validated value", async () => {
  const { transport, calls } = stubTransport(() => ok(json({ explanation: "That option is settled data." })));
  const p = new CloudGeminiProvider({
    config: () => ({ apiKey: "k", model: "m" }),
    transport,
    resolveTimezone: () => "Etc/UTC",
  });
  const r = await p.complete({ capabilityId: "llm-04", prompt: "q" }, llm04.schema);
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.value.explanation, "That option is settled data.");
  assert.equal(calls.length, 1);
  assert.ok(calls[0].url.includes("generativelanguage.googleapis.com"));
});

test("LLM: offline (transport throws) maps to reason offline", async () => {
  const { transport } = stubTransport(() => {
    throw new TypeError("fetch failed");
  });
  const p = new CloudGeminiProvider({ config: () => ({ apiKey: "k", model: "m" }), transport, resolveTimezone: () => "Etc/UTC" });
  const r = await p.complete({ capabilityId: "llm-04", prompt: "q" }, llm04.schema);
  assert.deepEqual(r.ok ? null : r.reason, "offline");
});

test("LLM: 401/403 → error, 429 → quota, 5xx → error", async () => {
  for (const [status, expected] of [[401, "error"], [403, "error"], [429, "quota"], [500, "error"], [502, "error"]] as const) {
    const { transport } = stubTransport(() => http(status));
    const p = new CloudGeminiProvider({ config: () => ({ apiKey: "k", model: "m" }), transport, resolveTimezone: () => "Etc/UTC" });
    const r = await p.complete({ capabilityId: "llm-04", prompt: "q" }, llm04.schema);
    assert.equal(r.ok ? "error" : r.reason, expected, `status ${status}`);
  }
});

test("LLM: malformed / schema-mismatched responses map to parse", async () => {
  for (const body of ["not json at all", json({ foo: 1 }), json("plain"), `{"candidates":[]}`]) {
    const { transport } = stubTransport(() => ok(body));
    const p = new CloudGeminiProvider({ config: () => ({ apiKey: "k", model: "m" }), transport, resolveTimezone: () => "Etc/UTC" });
    const r = await p.complete({ capabilityId: "llm-04", prompt: "q" }, llm04.schema);
    assert.equal(r.ok ? "error" : r.reason, "parse", `body ${body.slice(0, 30)}`);
  }
});

test("LLM: caller abort maps to aborted, internal timeout maps to timeout", async () => {
  const { transport, calls } = stubTransport(hang);
  const p = new CloudGeminiProvider({ config: () => ({ apiKey: "k", model: "m" }), transport, resolveTimezone: () => "Etc/UTC", timeoutMs: 40 });

  const ac = new AbortController();
  ac.abort();
  const aborted = await p.complete({ capabilityId: "llm-04", prompt: "q", signal: ac.signal }, llm04.schema);
  assert.equal(aborted.ok ? "error" : aborted.reason, "aborted");

  const timedOut = await p.complete({ capabilityId: "llm-04", prompt: "q" }, llm04.schema);
  assert.equal(timedOut.ok ? "error" : timedOut.reason, "timeout");
  assert.equal(calls.length, 1, "aborted call never reaches the transport");
});

/** Exactly 35 chars after "AIza" so the fingerprint regex anchors cleanly. */
const API_KEY = "AIza" + "y".repeat(35);

test("LLM: payload scrubber strips PII and keys before the wire", async () => {
  const { transport, calls } = stubTransport((call) => {
    const text = call.body as { contents: { parts: { text: string }[] }[] };
    const sent = text.contents[0].parts[0].text;
    assert.ok(!sent.includes("hi@example.com"), "email leaked");
    assert.ok(!sent.includes("AIza"), "key leaked");
    assert.ok(!sent.includes("+977-9841-234567"), "phone leaked");
    return ok(json({ explanation: "fine" }));
  });
  const p = new CloudGeminiProvider({ config: () => ({ apiKey: "k", model: "m" }), transport, resolveTimezone: () => "Etc/UTC" });
  const r = await p.complete(
    { capabilityId: "llm-04", prompt: `contact hi@example.com key ${API_KEY} phone +977-9841-234567` },
    llm04.schema,
  );
  assert.equal(r.ok, true);
  assert.equal(calls.length, 1);
});

test("LLM: region gate hides cloud in EEA/CH/UK without any transport", async () => {
  const { transport, calls } = stubTransport(() => ok(json({ explanation: "x" })));
  const p = new CloudGeminiProvider({ config: () => ({ apiKey: "k", model: "m" }), transport, resolveTimezone: () => "Europe/Paris" });
  assert.equal(await p.isAvailable(), false);
  const r = await p.complete({ capabilityId: "llm-04", prompt: "q" }, llm04.schema);
  assert.equal(r.ok ? "error" : r.reason, "unavailable");
  assert.equal(calls.length, 0);
});

test("LLM: isRestrictedRegion covers Europe/* and UK/CH/LI/IS codes", () => {
  for (const tz of ["Europe/London", "Europe/Madrid", "Europe/Chisinau", "Europe/Kyiv"]) assert.equal(isRestrictedRegion(tz), true);
  for (const tz of ["Etc/UTC", "America/New_York", "Asia/Kathmandu", "Australia/Sydney"]) assert.equal(isRestrictedRegion(tz), false);
});

test("LLM: scrubPayload masks emails, keys, tokens, phones, long numbers", () => {
  const out = scrubPayload(
    `hi@example.com sk-abcdefghijklmnopqrst ${API_KEY} +977-9841234567 1234567890`,
  );
  assert.ok(!out.includes("hi@example.com"));
  assert.ok(!out.includes("sk-abcdef"));
  assert.ok(!out.includes("AIza"));
  assert.ok(!out.includes("9841234567"));
  assert.ok(out.includes("[REDACTED-EMAIL]"));
  assert.ok(out.includes("[REDACTED-KEY]"));
});

// ---------------------------------------------------------------------------
// FR-006 / FR-007 — service parity, cache, budget, fallback
// ---------------------------------------------------------------------------

let renderSeen = "";

test("LLM service: no key ⇒ deterministic fallback, ZERO outbound", async () => {
  const { transport, calls } = stubTransport(() => { throw new Error("should never be called"); });
  const r = await llmComplete("llm-04", llm04Input, { registry, config: config({ apiKey: "" }), transport });
  if (r.ok) {
    assert.equal(r.assistant, false);
    assert.equal(r.provider, "null");
    assert.equal(r.value.explanation, llm04Input.authoredExplanation);
  }
  assert.equal(calls.length, 0);
});

test("LLM service: integration disabled ⇒ parity even with a key present", async () => {
  const { transport, calls } = stubTransport(() => { throw new Error("no call"); });
  const r = await llmComplete("llm-04", llm04Input, { registry, config: config({ cloud: false }), transport });
  if (r.ok) assert.equal(r.assistant, false);
  assert.equal(calls.length, 0);
});

test("LLM service: region restricted ⇒ unavailable, zero outbound", async () => {
  const { transport, calls } = stubTransport(() => { throw new Error("no call"); });
  const r = await llmComplete("llm-11", llm11Input, {
    registry, config: config(), transport, resolveTimezone: () => "Europe/Berlin",
  });
  assert.equal(r.ok ? "error" : r.reason, "unavailable");
  assert.equal(calls.length, 0);
});

test("LLM service: happy path returns assistant result then replays from cache", async () => {
  const { transport, calls } = stubTransport(() => ok(json({ explanation: "cache me" })));
  const deps = { registry, config: config(), transport, resolveTimezone: () => "Etc/UTC" };
  const a = await llmComplete("llm-04", llm04Input, deps);
  assert.equal(a.ok, true);
  if (a.ok) { assert.equal(a.assistant, true); assert.equal(a.cached, false); assert.equal(a.value.explanation, "cache me"); }
  const b = await llmComplete("llm-04", llm04Input, deps);
  assert.equal(b.ok, true);
  if (b.ok) { assert.equal(b.cached, true); assert.equal(b.assistant, true); }
  assert.equal(calls.length, 1, "identical request must not hit the wire twice");
  cacheClearForTest();
});

test("LLM service: offline failure falls through as ok:false (UI falls back locally)", async () => {
  const { transport, calls } = stubTransport(() => { throw new TypeError("fetch failed"); });
  const r = await llmComplete("llm-04", llm04Input, { registry, config: config(), transport, resolveTimezone: () => "Etc/UTC" });
  assert.equal(r.ok ? "error" : r.reason, "offline");
  assert.equal(calls.length, 1);
});

test("LLM service: daily budget caps calls (NFR-COST-001)", async () => {
  cacheClearForTest();
  const { transport, calls } = stubTransport(() => { throw new TypeError("fetch failed"); });
  const deps = { registry, config: config({ dailyBudget: 1 }), transport, resolveTimezone: () => "Etc/UTC" };
  const first = await llmComplete("llm-04", llm04Input, deps);
  assert.equal(first.ok ? "error" : first.reason, "offline");
  const second = await llmComplete("llm-04", llm04Input, deps);
  assert.equal(second.ok ? "error" : second.reason, "quota", "budget spent should surface quota");
  assert.equal(calls.length, 1, "no wire call after budget is exhausted");
  cacheClearForTest();
});

test("LLM service: render includes capability inputs, scrub applies before send", async () => {
const { transport } = stubTransport((call) => {
    const payload = call.body as { contents?: Array<{ parts?: Array<{ text?: string }> }> };
    renderSeen = String(payload.contents?.[0]?.parts?.[0]?.text ?? "");
    return ok(json({ explanation: "ok" }));
  });
  const input = { ...llm04Input, prompt: `Which is correct? (email hi@example.com)` };
  await llmComplete("llm-04", input, { registry, config: config(), transport, resolveTimezone: () => "Etc/UTC" });
  assert.ok(renderSeen.includes("Which is correct?"), "prompt body present");
  assert.ok(!renderSeen.includes("hi@example.com"), "email scrubbed");
  cacheClearForTest();
});

// ---------------------------------------------------------------------------
// NFR-SEC-006 — single egress path / self-contained core (grep/AST audit)
// ---------------------------------------------------------------------------

test("SEC-006: exactly one module may call fetch, and it is the cloud provider", () => {
  const offenders: string[] = [];
  for (const f of walk(SRC)) {
    if (f.includes("\\test\\") || f.includes("/test/")) continue;
    const text = readFileSync(f, "utf8");
    // Content carries documentation URLs as inert text; those are never fetched.
    // What matters is the runtime CALL verbs — only the provider may use them.
    if (/\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon)\s*\(/.test(text) && !f.endsWith("cloudGeminiProvider.ts")) {
      offenders.push(relative(SRC, f));
    }
  }
  assert.deepEqual(offenders, [], "only src/lib/llm/cloudGeminiProvider.ts may open a network connection");
});

test("SEC-006: core learning modules never import @/lib/llm", () => {
  const offenders: string[] = [];
  for (const f of walk(SRC)) {
    const rel = relative(SRC, f).replace(/\\/g, "/");
    // Isolation contract: the LLM layer is a dedicated, isolated capability.
    // UI (features/) may opt in to it; the learning CORE never may: domain
    // logic, state, storage and the versioned content (besides prompts.ts)
    // cannot pull in the egress layer.
    if (rel.startsWith("lib/llm/") || rel.startsWith("test/") || rel.startsWith("features/")) continue;
    if (rel.startsWith("lib/")) {
      if (!/^lib\/(?:domain|state|storage)\//.test(rel)) continue;
    } else if (rel.startsWith("content/")) {
      if (rel === "content/prompts.ts") continue;
    } else {
      continue;
    }
    const text = readFileSync(f, "utf8");
    if (/from\s+["']@\/lib\/llm/.test(text)) {
      offenders.push(rel);
    }
  }
  assert.deepEqual(offenders, [], "learning core (domain/stores/storage/content) must not depend on the LLM layer");
});

test("SEC-006/007: gemini storage key is declared and secrets excluded from source scan targets", () => {
  const adapter = readFileSync(join(SRC, "lib", "storage", "adapter.ts"), "utf8");
  assert.ok(adapter.includes('gemini: "ai_forge:gemini"'), "STORAGE_KEYS.gemini declared");
  const store = readFileSync(join(SRC, "lib", "state", "useGeminiStore.ts"), "utf8");
  assert.ok(store.includes("STORAGE_KEYS.gemini"));
  assert.ok(!store.includes("console.log") && !store.includes("console.error"), "key never logged");
});