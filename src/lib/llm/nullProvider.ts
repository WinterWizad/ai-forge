/**
 * The deterministic baseline provider (Report 09 option A). It never calls the
 * network; it exists to keep "no key / offline / disabled" byte-for-byte equal
 * to having no LLM feature at all (FR-006 parity, NFR-REL-005/006).
 */

import type { LlmProvider, ProviderId } from "./types";

export class NullProvider implements LlmProvider {
  readonly id: ProviderId = "null";
  readonly label = "Built-in deterministic guidance";
}