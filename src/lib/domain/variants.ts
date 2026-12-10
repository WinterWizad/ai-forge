import type { PracticeOption, QuizItem } from "@/types";

export interface Variant {
  seed: number;
  options: PracticeOption[];
  toCanonical: number[];
  fromCanonical: number[];
}

export function seededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(...parts: Array<string | number>): number {
  let h = 2166136261;
  for (const p of parts) {
    const s = String(p);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
  }
  return h >>> 0;
}

export function shuffle<T>(arr: readonly T[], seed: number): T[] {
  const out = [...arr];
  const rnd = seededRng(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

export function attemptSeed(base: number, attempt: number): number {
  return hashSeed(base, attempt);
}

export function makeVariant(item: QuizItem, seed: number): Variant {
  const canonical = item.options;
  let order: number[];
  if (item.kind === "fill") {
    order = canonical.map((_, i) => i);
  } else {
    order = shuffle(canonical.map((_, i) => i), seed);
  }
  const toCanonical = order.slice();
  const fromCanonical: number[] = new Array(canonical.length);
  order.forEach((c, vp) => {
    fromCanonical[c] = vp;
  });
  return {
    seed,
    options: order.map((c) => canonical[c]),
    toCanonical,
    fromCanonical,
  };
}