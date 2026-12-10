/**
 * M7 — local reminders (FR-090).
 * Pure + deterministic: eligibility is a 3-way AND (opt-in, permission, first
 * win), plans derive from proven state only, and triggers are UTC-date-safe.
 * No platform code lives here — the notify layer turns plans into schedules.
 */

export const DAILY_REMINDER_HOUR = 9;
export const STREAK_REMINDER_ID = 9001;
export const REVIEW_NUDGE_ID = 9002;

export interface ReminderEligibility {
  optedIn: boolean;
  permissionGranted: boolean;
  firstWin: boolean;
}

/** FR-090: reminders fire only after explicit opt-in + permission + first win. */
export function remindersEligible(e: ReminderEligibility): boolean {
  return e.optedIn && e.permissionGranted && e.firstWin;
}

export interface ReminderPlan {
  id: number;
  at: string;
  title: string;
  body: string;
}

/** Next occurrence of the daily reminder hour — UTC-safe and future-only. */
export function nextDailyTrigger(hour: number, now: Date): Date {
  const t = new Date(now);
  t.setUTCHours(hour, 0, 0, 0);
  t.setUTCMinutes(0, 0, 0);
  if (t.getTime() <= now.getTime()) t.setUTCDate(t.getUTCDate() + 1);
  return t;
}

export function streakReminderBody(streak: number): string {
  return streak > 0
    ? `Your ${streak}-day streak is on. One proven outcome today keeps the forge lit.`
    : "Spark the forge today — one proven outcome starts a streak.";
}

export function reviewDueBody(due: number): string {
  return `${due} grail card${due === 1 ? "" : "s"} due for review. 60 seconds keeps the deck alive.`;
}

/** FR-060-sidekick: count of review cards due at or before today (FR-063 deck). */
export function dueReviewCount(
  cards: Array<{ dueAt: string }>,
  today: string,
): number {
  return cards.filter((c) => c.dueAt <= today).length;
}

export interface ReminderPlanInput {
  eligible: boolean;
  streak: number;
  reviewDue: number;
  hour: number;
  now: Date;
}

/** FR-090: build today's plan — streak reminder always, review nudge only when due. */
export function buildReminderPlan(input: ReminderPlanInput): ReminderPlan[] {
  if (!input.eligible) return [];
  const at = nextDailyTrigger(input.hour, input.now);
  const plan: ReminderPlan[] = [
    {
      id: STREAK_REMINDER_ID,
      at: at.toISOString(),
      title: "AI Forge · daily forge",
      body: streakReminderBody(input.streak),
    },
  ];
  if (input.reviewDue > 0) {
    plan.push({
      id: REVIEW_NUDGE_ID,
      at: at.toISOString(),
      title: "AI Forge · review due",
      body: reviewDueBody(input.reviewDue),
    });
  }
  return plan;
}