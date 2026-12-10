/**
 * Production capability registry. Imported by UI surfaces; deferred out of
 * core modules. Injected into `llmComplete` so the service stays alias-free.
 */

import { llm04, llm11 } from "@/content/prompts.ts";
import type { LlmRegistry } from "./service.ts";

export const defaultRegistry: LlmRegistry = {
  "llm-04": llm04,
  "llm-11": llm11,
};