import type { Verifier } from "@/types";

export interface VerifyResult {
  passed: boolean;
  score: number;
  max: number;
  ratio: number;
  matches: Array<{ label: string; matched: boolean; points: number }>;
  failures: string[];
}

function safeRe(source: string): RegExp {
  let src = source;
  let flags = "";
  while (src.startsWith("(?i)")) {
    flags += "i";
    src = src.slice(4);
  }
  try {
    return new RegExp(src, flags);
  } catch {
    return /(?!)/;
  }
}

export function verifyText(input: string, verifier: Verifier): VerifyResult {
  const text = input ?? "";

  if (verifier.kind === "json") {
    try {
      JSON.parse(text);
      return { passed: true, score: 1, max: 1, ratio: 1, matches: [], failures: [] };
    } catch {
      return { passed: false, score: 0, max: 1, ratio: 0, matches: [], failures: ["the paste is not valid JSON"] };
    }
  }

  const patterns = verifier.patterns;
  const matches = patterns.map((p) => {
    const re = safeRe(p.re);
    return { label: p.label, matched: re.test(text), points: p.points ?? 1 };
  });
  const max = matches.reduce((a, m) => a + m.points, 0);
  const score = matches.filter((m) => m.matched).reduce((a, m) => a + m.points, 0);
  const failures = matches.filter((m) => !m.matched).map((m) => m.label);
  const passed = failures.length === 0 && score > 0;
  return { passed, score, max, ratio: max > 0 ? score / max : 0, matches, failures };
}