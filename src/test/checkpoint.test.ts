import assert from "node:assert/strict";
import { test } from "node:test";
import { bestCheckpoint, checkpointSeeds, gradeCheckpoint } from "../lib/domain/checkpoint.ts";
import { makeVariant } from "../lib/domain/variants.ts";
import type { Checkpoint, QuizItem } from "@/types";

const mcqA: QuizItem = {
  id: "a",
  kind: "mcq",
  prompt: "temp 0 mean?",
  options: [
    { text: "no token", correct: false },
    { text: "greedy", correct: true },
    { text: "widest", correct: false },
    { text: "random", correct: false },
  ],
  hints: ["h", "h"],
  explode: "greedy",
  bloom: 1,
};

const mcqB: QuizItem = {
  id: "b",
  kind: "mcq",
  prompt: "verify first?",
  options: [
    { text: "yes", correct: false },
    { text: "always", correct: true },
    { text: "only some", correct: false },
    { text: "never", correct: false },
  ],
  hints: ["h", "h"],
  explode: "verify",
  bloom: 2,
};

const orderItem: QuizItem = {
  id: "o",
  kind: "order",
  prompt: "order the loop",
  options: [
    { text: "read", correct: true },
    { text: "act", correct: true },
    { text: "verify", correct: true },
    { text: "repeat", correct: true },
  ],
  hints: ["h", "h"],
  explode: "r-a-v-r",
  bloom: 2,
};

const ck: Checkpoint = {
  id: "ck1",
  title: "boss",
  items: [mcqA, mcqB, orderItem],
  application: {
    brief: ["paste a line containing a number"],
    verifier: { kind: "regexes", patterns: [{ re: "\\d+", label: "a number is present", points: 1 }] },
  },
  passBar: 0.75,
  seedPool: [11, 23, 47, 59],
};

// total max = 1 (mcqA) + 1 (mcqB) + 4 (order) + 1 (app) = 7
const MAX = 7;

function rightPos(item: QuizItem, seed: number): number[] {
  const v = makeVariant(item, seed);
  return item.options
    .map((o, i) => (o.correct ? i : -1))
    .filter((i) => i >= 0)
    .map((c) => v.fromCanonical[c]);
}

test("checkpoint seeds are restart-safe and rotate through the pool", () => {
  const s0a = checkpointSeeds(ck, 0);
  const s0b = checkpointSeeds(ck, 0);
  assert.deepEqual(s0a, s0b);
  const s1 = checkpointSeeds(ck, 1);
  assert.notDeepEqual(s0a.seeds, s1.seeds);
  const sFull = checkpointSeeds(ck, ck.seedPool.length);
  assert.deepEqual(sFull.seeds, s0a.seeds, "attempt == pool.length wraps to attempt 0");
});

test("FR-051: different retry attempts present a different arrangement set", () => {
  const arrangements = [0, 1, 2, 3].map((at) =>
    checkpointSeeds(ck, at).seeds.map((s, i) =>
      makeVariant(ck.items[i], s).toCanonical.join(","),
    ).join("|"),
  );
  assert.ok(new Set(arrangements).size > 1, "retries should differ structurally");
});

test("a perfect boss run passes at ratio 1", () => {
  const seeds = checkpointSeeds(ck, 0);
  const inputs: Array<number | number[]> = [
    rightPos(mcqA, seeds.seeds[0])[0],
    rightPos(mcqB, seeds.seeds[1])[0],
    makeVariant(orderItem, seeds.seeds[2]).fromCanonical,
  ];
  const g = gradeCheckpoint(ck, seeds, inputs, "greedy = 42");
  assert.equal(g.score, MAX);
  assert.equal(g.ratio, 1);
  assert.equal(g.passed, true);
});

test("partial order credit and a wrong mcq compose into the ratio (75% floor)", () => {
  const seeds = checkpointSeeds(ck, 0);
  const orderV = makeVariant(orderItem, seeds.seeds[2]);
  const swapped = orderV.fromCanonical.slice();
  [swapped[1], swapped[2]] = [swapped[2], swapped[1]];
  const inputs: Array<number | number[]> = [
    rightPos(mcqA, seeds.seeds[0])[0],
    rightPos(mcqB, seeds.seeds[1])[0],
    swapped,
  ];
  const g = gradeCheckpoint(ck, seeds, inputs, "42");
  // order partial = 2/4, mcq x2 + app correct → (2+1+1+1)/7 = 0.714 → fail
  assert.equal(g.passed, false);
  assert.equal(g.itemResults[2].score, 2);
});

test("border: one mcq wrong but everything else perfect still clears 75%", () => {
  const seeds = checkpointSeeds(ck, 0);
  const wrong = (makeVariant(mcqA, seeds.seeds[0]).toCanonical.findIndex((c) => !ck.items[0].options[c].correct));
  const inputs: Array<number | number[]> = [
    wrong,
    rightPos(mcqB, seeds.seeds[1])[0],
    makeVariant(orderItem, seeds.seeds[2]).fromCanonical,
  ];
  const g = gradeCheckpoint(ck, seeds, inputs, "4141");
  assert.equal(g.score, 6);
  assert.equal(g.ratio, 6 / 7);
  assert.ok(g.ratio >= ck.passBar);
  assert.equal(g.passed, true);
});

test("a missing mini-app caps the total regardless of perfect items", () => {
  const seeds = checkpointSeeds(ck, 0);
  const inputs: Array<number | number[]> = [
    rightPos(mcqA, seeds.seeds[0])[0],
    rightPos(mcqB, seeds.seeds[1])[0],
    makeVariant(orderItem, seeds.seeds[2]).fromCanonical,
  ];
  const g = gradeCheckpoint(ck, seeds, inputs, null);
  assert.equal(g.score, 6);
  assert.equal(g.max, 7);
  assert.equal(g.passed, true, "6/7 = 0.857 still passes");
  assert.ok(g.app && g.app.failures.length > 0, "mini-app missing reports failures");
});

test("best-of keeps the maximum attempt (FR-012)", () => {
  let best: number | null = null;
  best = bestCheckpoint(best, 0.5);
  best = bestCheckpoint(best, 0.25);
  assert.equal(best, 0.5);
  best = bestCheckpoint(best, 0.857);
  assert.equal(best, 0.857);
});