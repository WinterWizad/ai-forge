/**
 * FR-006/FR-007 — the enhancement layer's guardrail ring. Chooses and drives
 * the provider, enforces budget (NFR-COST-001), cache, payload scrubbing,
 * timeout/abort (P6), region gate (NFR-SEC-008) and local parity.
 *
 * RESULT CONTRACT for consumers:
 *  - ok:true + assistant:false ⇒ local fallback (parity — identical to no LLM)
 *  - ok:true + assistant:true  ⇒ AI-enhanced (cloud), possibly cached
 *  - ok:false                  ⇒ AI was wanted but failed; use the capability
 *    fallback and stay calm (no block, no crash).
 *
 * The capability registry is injected so the core stays alias-free and the
 * unit suite can exercise pure modules under the plain Node test runner.
 */

import { budgetRemaining, budgetSpend, cacheGet, cachePut, hashPayload } from "./cache.ts";
import { CloudGeminiProvider, type GeminiProviderDeps, TIMEOUT_MS } from "./cloudGeminiProvider.ts";
import type {
  LlmCapability,
  LlmCapabilityId,
  LlmInputs,
  LlmRuntimeConfig,
  LlmValues,
  ProviderId,
} from "./types.ts";

/** Capability => schema/render/fallback registry (Report 09 §3.2). */
export type LlmRegistry = {
  [C in LlmCapabilityId]: LlmCapability<LlmInputs[C], LlmValues[C]>;
};

export const DEFAULT_DAILY_BUDGET = 30;
export const DEFAULT_MODEL = "gemini-2.0-flash";

export interface LlmServiceDeps {
  config: () => LlmRuntimeConfig;
  registry: LlmRegistry;
  transport?: GeminiProviderDeps["transport"];
  resolveTimezone?: () => string;
  now?: () => Date;
  signal?: AbortSignal;
  timeoutMs?: number;
}

export type LlmOutcome<C extends LlmCapabilityId> =
  | {
      ok: true;
      value: LlmValues[C];
      provider: ProviderId;
      cached: boolean;
      assistant: boolean;
    }
  | { ok: false; reason: "unavailable" | "offline" | "timeout" | "quota" | "aborted" | "parse" | "error" };

export async function llmComplete<C extends LlmCapabilityId>(
  capabilityId: C,
  input: LlmInputs[C],
  deps: LlmServiceDeps,
): Promise<LlmOutcome<C>> {
  const capability = deps.registry[capabilityId];
  const fallback: LlmValues[C] = capability.fallback(input);

  const { cloud, apiKey, model, dailyBudget } = deps.config();
  const budget = dailyBudget > 0 ? dailyBudget : DEFAULT_DAILY_BUDGET;

  // Parity: integration off or no key ⇒ deterministic result, zero outbound.
  if (!cloud || !apiKey) {
    return { ok: true, value: fallback, provider: "null", cached: false, assistant: false };
  }

  const provider = new CloudGeminiProvider({
    config: () => ({ apiKey, model: model || DEFAULT_MODEL }),
    transport: deps.transport,
    now: deps.now,
    resolveTimezone: deps.resolveTimezone,
    timeoutMs: deps.timeoutMs ?? TIMEOUT_MS,
  });

  const available = await provider.isAvailable();
  if (!available) {
    return { ok: false, reason: "unavailable" };
  }

  const prompt = capability.render(input);
  const cacheKey = hashPayload(`${capabilityId}\u0000${prompt}`);
  const hit = cacheGet<LlmValues[C]>(cacheKey);
  if (hit.hit === true) {
    return { ok: true, value: hit.value, provider: "cloud-gemini", cached: true, assistant: true };
  }

  const now = deps.now?.() ?? new Date();
  if (budgetRemaining(now, budget) <= 0) {
    return { ok: false, reason: "quota" };
  }
  const budgetOk = budgetSpend(now, budget);
  if (!budgetOk) return { ok: false, reason: "quota" };

  const result = await provider.complete(
    { capabilityId, prompt, signal: deps.signal },
    capability.schema,
  );

  if (result.ok) {
    cachePut(cacheKey, result.value);
    return { ok: true, value: result.value, provider: "cloud-gemini", cached: false, assistant: true };
  }
  return { ok: false, reason: result.reason };
}