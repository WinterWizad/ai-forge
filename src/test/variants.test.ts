import assert from "node:assert/strict";
import { test } from "node:test";
import {
  attemptSeed,
  hashSeed,
  makeVariant,
  seededRng,
  shuffle,
} from "../lib/domain/variants.ts";
import type { QuizItem } from "@/types";

const orderItem: QuizItem = {
  id: "o1",
  kind: "order",
  prompt: "Order the agent loop.",
  options: [
    { text: "Read the goal", correct: true },
    { text: "Choose a tool", correct: true },
    { text: "Act", correct: true },
    { text: "Verify", correct: true },
  ],
  hints: ["h1", "h2"],
  explode: "read → act → verify",
  bloom: 2,
};

test("seededRng output is deterministic and bounded", () => {
  const a = seededRng(7);
  const b = seededRng(7);
  const first = a();
  const second = b();
  assert.equal(first, second);
  assert.ok(first >= 0 && first < 1);
});

test("hashSeed differs when any part changes", () => {
  assert.equal(hashSeed("a", 1), hashSeed("a", 1));
  assert.notEqual(hashSeed("a", 1), hashSeed("a", 2));
  assert.notEqual(hashSeed("a", 1), hashSeed("b", 1));
});

test("attemptSeed is stable per (base, attempt) and differs across attempts", () => {
  const base = hashSeed("t1-m1-p1");
  assert.equal(attemptSeed(base, 0), attemptSeed(base, 0));
  assert.notEqual(attemptSeed(base, 0), attemptSeed(base, 1));
});

test("shuffle returns a permutation", () => {
  const src = [1, 2, 3, 4, 5];
  const out = shuffle(src, 99);
  assert.equal(out.length, src.length);
  assert.deepEqual([...out].sort((x, y) => x - y), [...src].sort((x, y) => x - y));
});

test("makeVariant is a permutation of canonical options", () => {
  const v = makeVariant(orderItem, 42);
  assert.equal(v.options.length, orderItem.options.length);
  const texts = new Set(v.options.map((o) => o.text));
  for (const o of orderItem.options) assert.ok(texts.has(o.text));
});

test("same seed => identical arrangement (restart-safe)", () => {
  const a = makeVariant(orderItem, 42);
  const b = makeVariant(orderItem, 42);
  assert.deepEqual(a.options.map((o) => o.text), b.options.map((o) => o.text));
  assert.deepEqual(a.toCanonical, b.toCanonical);
});

test("different seeds across attempts produce more than one arrangement", () => {
  const base = hashSeed(orderItem.id);
  const arrangements = [0, 1, 2, 3, 4, 5].map((at) =>
    makeVariant(orderItem, attemptSeed(base, at)).toCanonical.join(","),
  );
  assert.ok(new Set(arrangements).size > 1);
});

test("variant seed consistency: roundtrip positions map back to canonical flags", () => {
  const mcq: QuizItem = {
    id: "m1",
    kind: "mcq",
    prompt: "Pick.",
    options: [
      { text: "wrong a", correct: false },
      { text: "right", correct: true },
      { text: "wrong b", correct: false },
    ],
    hints: ["h1", "h2"],
    explode: "right",
    bloom: 1,
  };
  const v = makeVariant(mcq, 1);
  const rightCanonical = mcq.options.findIndex((o) => o.correct);
  const rightPos = v.fromCanonical[rightCanonical];
  assert.equal(v.options[rightPos].correct, true);
});