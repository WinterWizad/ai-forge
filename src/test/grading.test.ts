import assert from "node:assert/strict";
import { test } from "node:test";
import {
  baseSeedFor,
  bestRatio,
  gradeClassify,
  gradeFill,
  gradeItem,
  gradeMCQ,
  gradeOrder,
  normalizeText,
} from "../lib/domain/grading.ts";
import { makeVariant } from "../lib/domain/variants.ts";
import type { QuizItem } from "@/types";

const mcq: QuizItem = {
  id: "m1",
  kind: "mcq",
  prompt: "Pick the sampled answer.",
  options: [
    { text: "A", correct: false },
    { text: "B", correct: true },
    { text: "C", correct: false },
    { text: "D", correct: false },
  ],
  hints: ["h1", "h2"],
  explode: "B",
  bloom: 1,
};

const orderItem: QuizItem = {
  id: "o1",
  kind: "order",
  prompt: "Order the loop.",
  options: [
    { text: "read", correct: true },
    { text: "act", correct: true },
    { text: "verify", correct: true },
    { text: "repeat", correct: true },
  ],
  hints: ["h1", "h2"],
  explode: "read → act → verify → repeat",
  bloom: 2,
};

const classify: QuizItem = {
  id: "c1",
  kind: "classify",
  prompt: "Select the steering levers.",
  options: [
    { text: "steer", correct: true },
    { text: "deploy", correct: false },
    { text: "govern", correct: true },
    { text: "compile", correct: false },
  ],
  hints: ["h1", "h2"],
  explode: "Three levers",
  bloom: 2,
};

const fill: QuizItem = {
  id: "f1",
  kind: "fill",
  prompt: "Type the greedy decoding temperature.",
  options: [
    { text: "temperature zero", correct: true },
    { text: "other", correct: false },
  ],
  hints: ["h1", "h2"],
  explode: "temperature 0 = greedy",
  bloom: 1,
};

test("normalizeText trims, lowercases, collapses whitespace", () => {
  assert.equal(normalizeText("  TEMPERATURE   ZERO  "), "temperature zero");
});

test("gradeMCQ marks correct and wrong positions from the variant", () => {
  const v = makeVariant(mcq, 5);
  const right = v.fromCanonical[mcq.options.findIndex((o) => o.correct)];
  assert.equal(gradeMCQ(right, v).correct, true);
  const wrong = v.toCanonical.findIndex((c) => !mcq.options[c].correct);
  assert.equal(gradeMCQ(wrong, v).correct, false);
  assert.equal(gradeMCQ(wrong, v).score, 0);
});

test("order full match scores max; swap scores partial; reverse scores 0", () => {
  const v = makeVariant(orderItem, 9);
  const expected = v.fromCanonical;
  const full = gradeOrder(expected, v);
  assert.equal(full.correct, true);
  assert.equal(full.ratio, 1);

  const swapped = expected.slice();
  [swapped[1], swapped[2]] = [swapped[2], swapped[1]];
  const partial = gradeOrder(swapped, v);
  assert.equal(partial.correct, false);
  assert.ok(partial.score > 0 && partial.score < partial.max, `score=${partial.score}`);

  const reversed = expected.slice().reverse();
  const zero = gradeOrder(reversed, v);
  assert.equal(zero.score, 0);
  assert.equal(zero.correct, false);
});

test("classify exact set is correct; partial when a correct pick is missed", () => {
  const v = makeVariant(classify, 3);
  const period = new Set([v.fromCanonical[0], v.fromCanonical[1], v.fromCanonical[2]]);
  const rightCanon = classify.options.reduce<number[]>((acc, o, i) => (o.correct ? [...acc, i] : acc), []);
  const full = gradeClassify(rightCanon.map((c) => v.fromCanonical[c]), v);
  assert.equal(full.correct, true);
  assert.equal(full.ratio, 1);

  const missingOne = rightCanon.slice(0, 1).map((c) => v.fromCanonical[c]);
  const partial = gradeClassify(missingOne, v);
  assert.equal(partial.correct, false);
  assert.ok(partial.score > 0 && partial.score < partial.max, `score=${partial.score}`);

  const oneRightOneWrong = [
    v.fromCanonical[rightCanon[0]],
    [0, 1, 2].find((p) => !period.has(p))!,
  ];
  assert.equal(gradeClassify(oneRightOneWrong, v).score, 0);
});

test("fill compares normalized text against correct options", () => {
  const v = makeVariant(fill, 1);
  assert.equal(gradeFill(" TEMPERATURE   ZERO", v).correct, true);
  assert.equal(gradeFill("cold", v).correct, false);
  assert.equal(gradeFill("", v).correct, false);
});

test("gradeItem dispatches by kind", () => {
  const v = makeVariant(mcq, 7);
  const right = v.fromCanonical[mcq.options.findIndex((o) => o.correct)];
  assert.equal(gradeItem(mcq, v, right).correct, true);
});

test("bestRatio picks the best attempt; baseSeedFor is stable", () => {
  assert.equal(bestRatio([0, 0.5, 1]), 1);
  assert.equal(bestRatio([]), 0);
  assert.equal(baseSeedFor({ id: "t1-m1-p1" }), baseSeedFor({ id: "t1-m1-p1" }));
  assert.notEqual(baseSeedFor({ id: "t1-m1-p1" }), baseSeedFor({ id: "t1-m1-p2" }));
});