/**
 * NFR-SEC-007 / P5 — payload scrubber. Strips the highest-risk PII shapes
 * before anything leaves the device. Runs on every outgoing prompt.
 */

const PATTERNS: { re: RegExp; label: string; mask: string }[] = [
  { re: /\bAIza[0-9A-Za-z_-]{35}\b/g, label: "api key", mask: "[REDACTED-KEY]" },
  { re: /\b(sk-|ghp_|xox[baprs]-)[A-Za-z0-9_-]{10,}\b/g, label: "token", mask: "[REDACTED-TOKEN]" },
  { re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, label: "email", mask: "[REDACTED-EMAIL]" },
  { re: /(\+?\d[\d\s().-]{7,}\d)\b/g, label: "phone", mask: "[REDACTED-PHONE]" },
  { re: /\b\d{9,}\b/g, label: "long number", mask: "[REDACTED-NUMBER]" },
];

export function scrubPayload(input: string): string {
  let out = input;
  for (const p of PATTERNS) out = out.replace(p.re, p.mask);
  return out;
}

export const scrubLabels = PATTERNS.map((p) => p.label);