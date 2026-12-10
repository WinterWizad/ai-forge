import type { PracticeOption, QuizItem } from "@/types";
import { hashSeed } from "./variants.ts";

export interface GradeResult {
  score: number;
  max: number;
  ratio: number;
  correct: boolean;
}

export function normalizeText(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

export function correctPositions(options: PracticeOption[]): number[] {
  const out: number[] = [];
  options.forEach((o, p) => {
    if (o.correct) out.push(p);
  });
  return out;
}

export function bestRatio(ratios: number[]): number {
  return ratios.length > 0 ? Math.max(...ratios) : 0;
}

export function gradeMCQ(selectedPos: number, v: { options: PracticeOption[] }): GradeResult {
  const ok = Boolean(v.options[selectedPos]?.correct);
  return { score: ok ? 1 : 0, max: 1, ratio: ok ? 1 : 0, correct: ok };
}

export function gradeOrder(submitted: number[], v: VariantForOrder): GradeResult {
  const expected = v.fromCanonical;
  const max = v.options.length;
  let score = 0;
  for (let k = 0; k < submitted.length && k < max; k++) {
    if (submitted[k] === expected[k]) score++;
  }
  return { score, max, ratio: max > 0 ? score / max : 0, correct: score === max };
}

export function gradeClassify(selected: number[], v: VariantForOrder): GradeResult {
  const expected = new Set(correctPositions(v.options));
  const chosen = new Set(selected);
  let matches = 0;
  let falsePicks = 0;
  chosen.forEach((p) => {
    if (expected.has(p)) matches++;
    else falsePicks++;
  });
  const max = Math.max(expected.size, 1);
  const score = Math.max(0, matches - falsePicks);
  return {
    score,
    max,
    ratio: score / max,
    correct: expected.size > 0 && matches === expected.size && falsePicks === 0,
  };
}

export function gradeFill(text: string, v: { options: PracticeOption[] }): GradeResult {
  const n = normalizeText(text);
  if (!n) return { score: 0, max: 1, ratio: 0, correct: false };
  const ok = v.options.some((o) => o.correct && normalizeText(o.text) === n);
  return { score: ok ? 1 : 0, max: 1, ratio: ok ? 1 : 0, correct: ok };
}

export interface VariantForOrder {
  options: PracticeOption[];
  fromCanonical: number[];
}

export function gradeItem(
  item: QuizItem,
  v: VariantForOrder & { options: PracticeOption[] },
  input: number | number[] | string,
): GradeResult {
  switch (item.kind) {
    case "mcq":
      return gradeMCQ(input as number, v);
    case "order":
      return gradeOrder(input as number[], v);
    case "classify":
      return gradeClassify(input as number[], v);
    case "fill":
      return gradeFill(input as string, v);
  }
}

export function baseSeedFor(item: Pick<QuizItem, "id">): number {
  return hashSeed(item.id);
}