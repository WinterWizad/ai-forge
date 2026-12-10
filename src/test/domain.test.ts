import { test } from "node:test";
import assert from "node:assert/strict";
import { streakAfterActivity, yesterdayKey, STREAK_SAVE_BUDGET } from "../lib/domain/streak.ts";
import {
  baselineScore,
  isOnboardingComplete,
  nextStep,
  ONBOARDING_STEPS,
  recommendedTrack,
  type OnboardingState,
} from "../lib/domain/onboarding.ts";

test("streak: first activity starts at 1, nobody to compare with", () => {
  const r = streakAfterActivity({ count: 0, lastActiveDay: null }, "2026-09-21");
  assert.equal(r.count, 1);
  assert.equal(r.lastActiveDay, "2026-09-21");
  assert.equal(r.broken, false);
});

test("streak: consecutive day increments and stays alive", () => {
  const r = streakAfterActivity(
    { count: 3, lastActiveDay: yesterdayKey("2026-09-21") },
    "2026-09-21",
  );
  assert.equal(r.count, 4);
  assert.equal(r.broken, false);
});

test("streak: same-day activity does not double count", () => {
  const r = streakAfterActivity({ count: 2, lastActiveDay: "2026-09-20" }, "2026-09-20");
  assert.equal(r.count, 2);
});

test("streak: a missed day resets the streak and flags the break", () => {
  const r = streakAfterActivity({ count: 9, lastActiveDay: "2026-09-18" }, "2026-09-21");
  assert.equal(r.count, 1);
  assert.equal(r.broken, true);
});

test("streak save budget default is 3", () => {
  assert.equal(STREAK_SAVE_BUDGET, 3);
});

test("onboarding: complete only after timestamp exists", () => {
  assert.equal(isOnboardingComplete({ completedAt: null }), false);
  assert.equal(isOnboardingComplete({ completedAt: "2026-09-21T10:00:00Z" }), true);
});

test("onboarding: baseline is a 0-100 scale from 0-5 answers", () => {
  assert.equal(baselineScore([5, 5, 5]), 100);
  assert.equal(baselineScore([2, 4, 3]), 60);
  assert.equal(baselineScore([]), 0);
});

test("onboarding: strong baseline is steered to the flagship track", () => {
  assert.equal(recommendedTrack(85), "T4");
  assert.equal(recommendedTrack(50), "T1");
});

test("onboarding: step advances and clamps at last step", () => {
  const s: OnboardingState = {
    step: 0,
    goal: "g",
    baselineAnswers: [],
    trackId: null,
    weeklyMinutes: null,
    completedAt: null,
  };
  assert.equal(nextStep(s), 1);
  assert.equal(nextStep({ ...s, step: ONBOARDING_STEPS - 1 }), ONBOARDING_STEPS - 1);
});