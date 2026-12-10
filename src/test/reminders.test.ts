import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildReminderPlan,
  DAILY_REMINDER_HOUR,
  dueReviewCount,
  nextDailyTrigger,
  remindersEligible,
  REVIEW_NUDGE_ID,
  STREAK_REMINDER_ID,
  streakReminderBody,
  reviewDueBody,
} from "../lib/domain/reminders.ts";

test("FR-090: eligibility is a strict AND of opt-in, permission, and first win", () => {
  assert.equal(remindersEligible({ optedIn: false, permissionGranted: true, firstWin: true }), false, "not opted in");
  assert.equal(remindersEligible({ optedIn: true, permissionGranted: false, firstWin: true }), false, "permission missing");
  assert.equal(remindersEligible({ optedIn: true, permissionGranted: true, firstWin: false }), false, "no first win yet");
  assert.equal(remindersEligible({ optedIn: true, permissionGranted: true, firstWin: true }), true);
});

test("FR-090: reminders are disabled by default — no opt-in, no plan", () => {
  const plan = buildReminderPlan({
    eligible: remindersEligible({ optedIn: false, permissionGranted: true, firstWin: true }),
    streak: 3,
    reviewDue: 2,
    hour: DAILY_REMINDER_HOUR,
    now: new Date("2026-09-23T00:00:00Z"),
  });
  assert.deepEqual(plan, []);
});

test("FR-090: eligible + nothing due schedules just the daily streak keeper", () => {
  const plan = buildReminderPlan({
    eligible: true,
    streak: 5,
    reviewDue: 0,
    hour: DAILY_REMINDER_HOUR,
    now: new Date("2026-09-23T00:00:00Z"),
  });
  assert.equal(plan.length, 1);
  assert.equal(plan[0].id, STREAK_REMINDER_ID);
  assert.ok(plan[0].body.includes("5-day streak"));
  assert.ok(plan[0].at > "2026-09-23T00:00:00Z", "trigger is in the future");
});

test("FR-090: due reviews add the review nudge to the plan", () => {
  const plan = buildReminderPlan({
    eligible: true,
    streak: 0,
    reviewDue: 3,
    hour: DAILY_REMINDER_HOUR,
    now: new Date("2026-09-23T12:00:00Z"),
  });
  assert.equal(plan.length, 2);
  const nudge = plan.find((p) => p.id === REVIEW_NUDGE_ID)!;
  assert.ok(nudge.body.includes("3 grail cards"));
  const keeper = plan.find((p) => p.id === STREAK_REMINDER_ID)!;
  assert.ok(keeper.body === streakReminderBody(0), "zero streak uses the starter line");
});

test("FR-090: nextDailyTrigger is UTC-safe and future-only", () => {
  const before = nextDailyTrigger(9, new Date("2026-09-23T08:59:00Z"));
  assert.equal(before.toISOString(), "2026-09-23T09:00:00.000Z");
  const atHour = nextDailyTrigger(9, new Date("2026-09-23T09:00:00.000Z"));
  assert.equal(atHour.toISOString(), "2026-09-24T09:00:00.000Z", "exactly at hour rolls to tomorrow");
  const after = nextDailyTrigger(9, new Date("2026-09-23T20:00:00Z"));
  assert.equal(after.toISOString(), "2026-09-24T09:00:00.000Z");
});

test("FR-090: review nudge body is grammatically correct at one", () => {
  assert.ok(reviewDueBody(1).includes("1 grail card due"));
  assert.ok(reviewDueBody(2).includes("2 grail cards due"));
});

test("FR-091-sidekick: dueReviewCount is inclusive of today", () => {
  const cards = [{ dueAt: "2026-09-22" }, { dueAt: "2026-09-23" }, { dueAt: "2026-09-24" }];
  assert.equal(dueReviewCount(cards, "2026-09-23"), 2);
  assert.equal(dueReviewCount([], "2026-09-23"), 0);
});