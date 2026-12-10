export interface XpAward {
  total: number;
  granted: number;
  capped: boolean;
}

export const MASTERY_FLOOR = 0.75;
export const DAILY_XP_CAP = 500;
export const XP_PER_LEVEL = 250;
export const PROJECT_XP = 60;
export const BOSS_XP = 80;
export const LAB_XP = 30;

export function awardXp(
  current: number,
  amount: number,
  earnedToday = 0,
  cap = DAILY_XP_CAP,
): XpAward {
  const room = Math.max(0, cap - earnedToday);
  const granted = Math.max(0, Math.min(amount, room));
  return { total: current + granted, granted, capped: granted < amount };
}

export function levelForXp(xp: number, perLevel = XP_PER_LEVEL): number {
  return Math.max(1, Math.floor(xp / perLevel) + 1);
}

export function xpIntoLevel(xp: number, perLevel = XP_PER_LEVEL): number {
  return Math.max(0, xp % perLevel);
}

export function passedCheckpoint(score: number, floor = MASTERY_FLOOR): boolean {
  return score >= floor;
}
