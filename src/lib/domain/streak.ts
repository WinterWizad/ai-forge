export interface StreakState {
  count: number;
  lastActiveDay: string | null;
}

export interface StreakResult {
  count: number;
  lastActiveDay: string;
  broken: boolean;
}

export function todayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function yesterdayKey(today: string = todayKey()): string {
  const d = new Date(`${today}T12:00:00`);
  d.setDate(d.getDate() - 1);
  return todayKey(d);
}

export function streakAfterActivity(
  state: StreakState,
  day: string = todayKey(),
): StreakResult {
  if (state.lastActiveDay === day) {
    return { count: state.count, lastActiveDay: day, broken: false };
  }
  const expected = yesterdayKey(day);
  const alive = state.lastActiveDay === expected;
  const count = alive ? state.count + 1 : 1;
  const broken = state.lastActiveDay !== null && !alive;
  return { count, lastActiveDay: day, broken };
}

export const STREAK_SAVE_BUDGET = 3;
export const STREAK_SAVE_WINDOW_DAYS = 30;

export function streakSaveEligible(
  broken: boolean,
  savesUsed: number,
  windowStart: string,
  saves: number = STREAK_SAVE_BUDGET,
): boolean {
  return broken && savesUsed < saves && todayKey() <= windowStart;
}

export interface SpendStreakSaveInput {
  broken: boolean;
  savesUsed: number;
  windowStart: string;
}

export interface SpendStreakSaveResult {
  saved: boolean;
  savesUsed: number;
  windowStart: string;
  windowReset: boolean;
}

/**
 * FR-061 — actually SPEND one streak save to keep a streak that is provably
 * about to break (broken === true). Proven-outcome only: if the streak is NOT
 * broken the spend is refused — you cannot "bank" saves on a healthy streak.
 *
 * Budget semantics (rolling 30-day window): a save only exists while today is
 * inside the current window. Once today passes the window end the window
 * RESETS: savesUsed returns to 0 and windowStart advances to today. The
 * consume path then takes one unit from the refreshed budget if available.
 *
 * Returns windowReset=true when the window rolled over so callers can persist
 * the new windowStart. A consume that has no budget left is refused (saved
 * false) even while broken — an exhausted budget is a real constraint, not a
 * participation-flex.
 */
export function spendStreakSave(
  input: SpendStreakSaveInput,
  today: string = todayKey(),
  budget: number = STREAK_SAVE_BUDGET,
  windowDays: number = STREAK_SAVE_WINDOW_DAYS,
): SpendStreakSaveResult {
  const windowEnd = addDaysKey(input.windowStart, windowDays);
  const inWindow = today >= input.windowStart && today < windowEnd;

  if (!inWindow) {
    const reset: SpendStreakSaveResult = {
      saved: false,
      savesUsed: 0,
      windowStart: today,
      windowReset: true,
    };
    /* Budget is provably FRESH here (a new window starts at 0 spent), so the
     * only thing that can still block the spend is the streak NOT being
     * broken. A broken streak spends its first fresh save immediately. */
    return input.broken ? { ...reset, saved: true, savesUsed: 1 } : reset;
  }

  if (!input.broken || input.savesUsed >= budget) {
    return {
      saved: false,
      savesUsed: input.savesUsed,
      windowStart: input.windowStart,
      windowReset: false,
    };
  }

  return {
    saved: true,
    savesUsed: input.savesUsed + 1,
    windowStart: input.windowStart,
    windowReset: false,
  };
}

function addDaysKey(start: string, days: number): string {
  const d = new Date(`${start}T12:00:00`);
  d.setDate(d.getDate() + days);
  return todayKey(d);
}