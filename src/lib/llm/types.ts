/**
 * NFR-SEC-006 / FR-006 / FR-007 — the LLM capability contract.
 *
 * The enhancement layer is always additive: every capability registers a
 * deterministic local fallback and every consumer must handle `ok:false`
 * (and "assist" results are never authoritative). This module is the ONLY
 * place that talks about providers — core learning modules must never import
 * from "@/lib/llm" (enforced by `src/lib/llm/egress.test.ts`).
 */

export type ProviderId = "null" | "cloud-gemini";

/** The only two capabilities shipped in M9 (Report 09 §4.2/§4.4). */
export type LlmCapabilityId = "llm-04" | "llm-11";

export type LlmFailureReason =
  | "unavailable"
  | "offline"
  | "timeout"
  | "quota"
  | "aborted"
  | "parse"
  | "error";

/**
 * Minimal structured-output contract: a JSON-schema *shape* plus the defensive
 * validator the app runs on every parsed response. Parse failure ⇒ fallback.
 */
export interface JsonSchema<T> {
  $id: string;
  type: "object";
  validate: (value: unknown) => value is T;
}

export interface LlmRequest {
  capabilityId: LlmCapabilityId;
  /** Fully rendered prompt (system + user), already scrubbed. */
  prompt: string;
  signal?: AbortSignal;
}

export type LlmResult<T> =
  | { ok: true; value: T; provider: ProviderId; cached: boolean; assistant: boolean }
  | { ok: false; reason: LlmFailureReason; provider: ProviderId };

export interface LlmProvider {
  readonly id: ProviderId;
  readonly label: string;
}

/** Inputs each capability accepts and the value it produces. */
export interface Llm04Input {
  prompt: string;
  chosen: string;
  authoredExplanation: string;
  authoredHint: string;
}
export type Llm04Value = { explanation: string };

export interface Llm11RubricRow {
  criterion: string;
  weight: number;
  pass: string;
  excellent: string;
}
export interface Llm11Input {
  projectId: string;
  projectTitle: string;
  brief: string;
  rubric: Llm11RubricRow[];
  artifact: string;
}
export type Llm11Value = {
  rows: { criterion: string; score: 1 | 2 | 3 | 4; quote: string; note: string }[];
  overallNote: string;
};

export type LlmInputs = {
  "llm-04": Llm04Input;
  "llm-11": Llm11Input;
};
export type LlmValues = {
  "llm-04": Llm04Value;
  "llm-11": Llm11Value;
};

/** What a capability must declare: build the prompt, validate output, fall back locally. */
export interface LlmCapability<I, T> {
  id: LlmCapabilityId;
  title: string;
  promptId: string;
  render: (input: I) => string;
  schema: JsonSchema<T>;
  fallback: (input: I) => T;
}

/** Runtime BYOK configuration injected by the caller (never read inside core). */
export interface LlmRuntimeConfig {
  cloud: boolean;
  apiKey: string;
  model: string;
  dailyBudget: number;
}