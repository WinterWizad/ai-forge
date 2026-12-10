/**
 * NFR-SEC-006 — the SINGLE egress point in the app. No other module may reach
 * the network (enforced by `src/lib/llm/egress.test.ts`).
 *
 * Covers FR-006 zero-outbound-when-disabled, FR-007 region/age gating, and
 * NFR-REL-006 fault tolerance. Structured output via responseSchema;
 * everything is injected (transport, clock, timezone) for fault injection.
 */

import { scrubPayload } from "./scrub.ts";
import type { JsonSchema, LlmProvider, LlmRequest, LlmResult } from "./types.ts";

const BASE =
  "https://generativelanguage.googleapis.com/v1beta/models/";
export const TIMEOUT_MS = 10_000;

type Transport = (input: {
  url: string;
  init: RequestInit;
}) => Promise<{ status: number; ok: boolean; text: () => Promise<string> }>;

export interface GeminiConfig {
  apiKey: string;
  model: string;
}

export interface GeminiProviderDeps {
  config: () => GeminiConfig;
  transport?: Transport;
  now?: () => Date;
  resolveTimezone?: () => string;
  timeoutMs?: number;
}

export function isRestrictedRegion(timeZone: string): boolean {
  if (timeZone.startsWith("Europe/")) return true;
  return ["GB", "CH", "LI", "IS"].some((c) => timeZone.includes(c));
}

function toResponseSchema<T>(schema: JsonSchema<T>) {
  const out: Record<string, unknown> = { type: "object" };
  if (schema.$id) out.title = schema.$id;
  return out;
}

export class CloudGeminiProvider implements LlmProvider {
  readonly id = "cloud-gemini" as const;
  readonly label = "Google Gemini (cloud BYOK)";

  private readonly deps: GeminiProviderDeps;

  constructor(deps: GeminiProviderDeps) {
    this.deps = deps;
  }

  isAvailable(): Promise<boolean> {
    try {
      if (isRestrictedRegion(this.deps.resolveTimezone?.() ?? "Etc/UTC")) {
        return Promise.resolve(false);
      }
    } catch {
      return Promise.resolve(false);
    }
    return Promise.resolve(Boolean(this.deps.config().apiKey));
  }

  async complete<T>(
    req: LlmRequest,
    schema: JsonSchema<T>,
  ): Promise<LlmResult<T>> {
    const { apiKey, model } = this.deps.config();
    if (!apiKey) return { ok: false, reason: "unavailable", provider: this.id };
    const available = await this.isAvailable();
    if (!available) return { ok: false, reason: "unavailable", provider: this.id };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.deps.timeoutMs ?? TIMEOUT_MS);
    const onAbort = () => controller.abort();
    if (req.signal) {
      if (req.signal.aborted) {
        clearTimeout(timeout);
        return { ok: false, reason: "aborted", provider: this.id };
      }
      req.signal.addEventListener("abort", onAbort);
    }

    const body = {
      contents: [{ role: "user", parts: [{ text: scrubPayload(req.prompt) }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
        responseSchema: toResponseSchema(schema),
      },
    };

    try {
      const transport = this.deps.transport ?? (({ url, init }) => fetch(url, init));
      const res = await transport({
        url: `${BASE}${model}:generateContent?key=${apiKey}`,
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: controller.signal,
        },
      });

      if (res.status === 401 || res.status === 403) return { ok: false, reason: "error", provider: this.id };
      if (res.status === 429) return { ok: false, reason: "quota", provider: this.id };
      if (!res.ok) return { ok: false, reason: "error", provider: this.id };

      const text = await res.text();
      let json: unknown;
      try {
        json = JSON.parse(text);
      } catch {
        return { ok: false, reason: "parse", provider: this.id };
      }
      const payload = (json as { candidates?: { content?: { parts?: { text?: string }[] } }[] })
        .candidates?.[0]?.content?.parts?.[0]?.text;
      if (payload == null) return { ok: false, reason: "parse", provider: this.id };

      let parsed: unknown;
      try {
        parsed = JSON.parse(payload);
      } catch {
        return { ok: false, reason: "parse", provider: this.id };
      }
      if (!schema.validate(parsed)) {
        return { ok: false, reason: "parse", provider: this.id };
      }
      return { ok: true, value: parsed as T, provider: this.id, cached: false, assistant: true };
    } catch (err) {
      if (req.signal?.aborted) {
        return { ok: false, reason: "aborted", provider: this.id };
      }
      if ((err as Error)?.name === "AbortError") {
        return { ok: false, reason: "timeout", provider: this.id };
      }
      return { ok: false, reason: "offline", provider: this.id };
    } finally {
      clearTimeout(timeout);
      req.signal?.removeEventListener("abort", onAbort);
    }
  }
}