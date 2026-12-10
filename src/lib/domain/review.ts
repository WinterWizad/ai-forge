import type { ReviewCard } from "./srs.ts";
import { todayKey } from "./streak.ts";

export function addDays(dateKey: string, days: number): string {
  const d = new Date(`${dateKey}T12:00:00`);
  d.setDate(d.getDate() + days);
  return todayKey(d);
}

export function dueForModule(
  cards: ReviewCard[],
  moduleId: string,
  today: string,
): ReviewCard[] {
  return cards.filter((c) => c.moduleId === moduleId && c.dueAt <= today);
}