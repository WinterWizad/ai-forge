import type { Checkpoint } from "@/types";
import { hashSeed, makeVariant } from "./variants.ts";
import { gradeItem, type GradeResult } from "./grading.ts";
import { verifyText, type VerifyResult } from "./verifier.ts";

export interface CheckpointSeedSet {
  seeds: number[];
  appSeed: number;
}

export interface CheckpointGrading {
  score: number;
  max: number;
  ratio: number;
  passed: boolean;
  itemResults: GradeResult[];
  app: VerifyResult | null;
}

export function checkpointSeeds(checkpoint: Checkpoint, attempt: number): CheckpointSeedSet {
  const pool = checkpoint.seedPool;
  const base = pool.length > 0 ? pool[((attempt % pool.length) + pool.length) % pool.length] : attempt;
  const seeds = checkpoint.items.map((_, i) => hashSeed(base, i));
  const appSeed = hashSeed(base, "app");
  return { seeds, appSeed };
}

export function gradeCheckpoint(
  checkpoint: Checkpoint,
  seeds: CheckpointSeedSet,
  inputs: Array<number | number[] | string>,
  appInput: string | null,
): CheckpointGrading {
  const itemResults: GradeResult[] = checkpoint.items.map((item, i) => {
    const variant = makeVariant(item, seeds.seeds[i]);
    return gradeItem(item, variant, inputs[i] ?? -1);
  });

  let score = 0;
  let max = 0;
  for (const r of itemResults) {
    score += r.score;
    max += r.max;
  }

  let app: VerifyResult | null = null;
  if (checkpoint.application && appInput !== null && appInput.trim() !== "") {
    app = verifyText(appInput, checkpoint.application.verifier);
    score += app.score;
    max += app.max;
  } else if (checkpoint.application) {
    app = {
      passed: false,
      score: 0,
      max: 1,
      ratio: 0,
      matches: [],
      failures: checkpoint.application.verifier.kind === "regexes"
        ? checkpoint.application.verifier.patterns.map((p) => p.label)
        : ["the mini-app response is missing"],
    };
    score += app.score;
    max += 1;
  }

  const ratio = max > 0 ? score / max : 0;
  return { score, max, ratio, passed: ratio >= checkpoint.passBar, itemResults, app };
}

export function bestCheckpoint(prev: number | null, ratio: number): number {
  return prev === null ? ratio : Math.max(prev, ratio);
}