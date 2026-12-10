import assert from "node:assert/strict";
import { test } from "node:test";
import {
  hint1Unlocked,
  hint2Unlocked,
  HINT2_COST_REWATCH,
  revealHintIndex,
  rewatchBudgetAfterSpend,
} from "../lib/domain/hints.ts";

test("no wrong attempt -> no hint available (H1 is not free)", () => {
  assert.equal(hint1Unlocked(0), false);
  assert.equal(hint2Unlocked(0, 5), false);
  assert.equal(revealHintIndex(0, 5), null);
});

test("H1 unlocks after the first wrong attempt, even with zero rewatch budget", () => {
  assert.equal(hint1Unlocked(1), true);
  assert.ok(!hint2Unlocked(1, 0));
  assert.equal(revealHintIndex(1, 0), 1);
});

test("H2 costs a rewatch token and is only offered when the budget allows", () => {
  assert.equal(hint2Unlocked(1, 1), true);
  assert.equal(revealHintIndex(1, 1), 2);
  assert.equal(HINT2_COST_REWATCH, 1);
  assert.equal(rewatchBudgetAfterSpend(1), 0);
  assert.equal(rewatchBudgetAfterSpend(3), 2);
  assert.equal(hint2Unlocked(2, 0), false);
  assert.equal(revealHintIndex(2, 0), 1);
});

test("once the rewatch budget is spent, H2 goes back to charging", () => {
  let budget = 2;
  assert.equal(revealHintIndex(1, budget), 2);
  budget = rewatchBudgetAfterSpend(budget);
  assert.equal(budget, 1);
  assert.equal(revealHintIndex(1, budget), 2);
  budget = rewatchBudgetAfterSpend(budget);
  assert.equal(rewatchBudgetAfterSpend(budget), 0);
  assert.equal(revealHintIndex(1, budget), 1);
});