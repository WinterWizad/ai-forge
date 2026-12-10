import { describe, test } from "node:test";
import assert from "node:assert/strict";

import {
  spendStreakSave,
  STREAK_SAVE_BUDGET,
  STREAK_SAVE_WINDOW_DAYS,
  type SpendStreakSaveInput,
} from "../lib/domain/streak.ts";

function brokenInput(overrides: Partial<SpendStreakSaveInput> = {}): SpendStreakSaveInput {
  return { broken: true, savesUsed: 0, windowStart: "2026-01-01", ...overrides };
}

describe("FR-061 streak-save spend — proven rescue only", () => {
  test("window is open, streak broke, budget available: exactly one save is spent", () => {
    const r = spendStreakSave(brokenInput(), "2026-01-05");
    assert.equal(r.saved, true);
    assert.equal(r.savesUsed, 1);
    assert.equal(r.windowStart, "2026-01-01");
    assert.equal(r.windowReset, false);
  });

  test("a healthy (non-broken) streak cannot bank a save", () => {
    const r = spendStreakSave(brokenInput({ broken: false }), "2026-01-05");
    assert.equal(r.saved, false);
    assert.equal(r.savesUsed, 0);
  });

  test("an exhausted budget refuses the spend even while the streak is broken", () => {
    const r = spendStreakSave(
      brokenInput({ savesUsed: STREAK_SAVE_BUDGET }),
      "2026-01-05",
    );
    assert.equal(r.saved, false);
    assert.equal(r.savesUsed, STREAK_SAVE_BUDGET);
    assert.equal(r.windowReset, false);
  });

  test("spending consumes budget cumulatively until the budget is gone", () => {
    let input = brokenInput();
    let saved = 0;
    for (let i = 0; i < STREAK_SAVE_BUDGET + 1; i++) {
      const r = spendStreakSave(input, "2026-01-05");
      if (r.saved) saved += 1;
      input = { broken: true, savesUsed: r.savesUsed, windowStart: r.windowStart };
    }
    assert.equal(saved, STREAK_SAVE_BUDGET);
  });

  test("a new 30-day window resets the budget and advances the window", () => {
    const r = spendStreakSave(
      brokenInput({ savesUsed: STREAK_SAVE_BUDGET }),
      "2026-02-05",
    );
    assert.equal(r.windowReset, true);
    assert.equal(r.windowStart, "2026-02-05");
    assert.equal(r.savesUsed, 1);
    assert.equal(r.saved, true);
  });

  test("a consume just inside the window does not reset it", () => {
    const r = spendStreakSave(brokenInput(), "2026-01-30");
    assert.equal(r.windowReset, false);
    assert.equal(r.windowStart, "2026-01-01");
  });

  test("refusals never mutate the window: reject leaves start and reset untouched", () => {
    const r = spendStreakSave(brokenInput({ broken: false }), "2026-01-05");
    assert.equal(r.windowStart, "2026-01-01");
    assert.equal(r.windowReset, false);
    assert.equal(r.saved, false);
  });

  test("window span constant is the exported domain truth", () => {
    assert.equal(STREAK_SAVE_WINDOW_DAYS, 30);
  });
});

describe("FR-061 budget constants", () => {
  test("three saves per 30-day window", () => {
    assert.equal(STREAK_SAVE_BUDGET, 3);
    assert.equal(STREAK_SAVE_WINDOW_DAYS, 30);
  });
});
