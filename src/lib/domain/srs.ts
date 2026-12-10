import type { TrackId } from "@/types";

export interface ReviewCard {
  practiceId: string;
  moduleId: string;
  dueAt: string;
  intervalDays: number;
  ease: number;
  retroTrack?: TrackId;
}

export const RETRO_TARGET = 0.25;
export const RETRO_EPSILON = 0.05;
export const RETRO_MIN = RETRO_TARGET - RETRO_EPSILON;
export const RETRO_MAX = RETRO_TARGET + RETRO_EPSILON;

export const DECK_MIN = 8;

export interface ScheduleState {
  intervalDays: number;
  ease: number;
}

export function dueToday(dueAt: string, today: string): boolean {
  return dueAt <= today;
}

export function scheduleReview(prev: ScheduleState, quality: number): ScheduleState {
  const q = Math.max(0, Math.min(5, Math.round(quality)));
  const delta = 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02);
  const ease = Math.max(1.3, prev.ease + delta);
  const intervalDays =
    q < 3 ? prev.intervalDays : Math.max(1, Math.round(prev.intervalDays * ease));
  return { intervalDays, ease };
}

export interface DeckOptions {
  max?: number;
  today?: string;
}

export function buildReviewDeck(
  due: ReviewCard[],
  retroPool: ReviewCard[],
  opts: DeckOptions = {},
): ReviewCard[] {
  const today = opts.today ?? "";
  const dueCards = due.filter((c) => dueToday(c.dueAt, today));
  const max = Math.max(DECK_MIN, opts.max ?? dueCards.length);
  const dueRetro = dueCards.filter((c) => c.retroTrack);
  const dueNormal = dueCards.filter((c) => !c.retroTrack);

  const deck: ReviewCard[] = [];
  for (const c of [...dueRetro, ...dueNormal]) {
    if (deck.length >= max) break;
    deck.push(c);
  }

  const taken = new Set(deck.map((c) => c.practiceId));
  for (const c of retroPool) {
    if (deck.length >= max) break;
    if (taken.has(c.practiceId)) continue;
    const share = deck.filter((d) => d.retroTrack).length / deck.length;
    if (share < RETRO_MIN) {
      deck.push(c);
      taken.add(c.practiceId);
    }
  }

  return deck;
}

export function retroShare(deck: ReviewCard[]): number {
  if (deck.length === 0) return 0;
  return deck.filter((c) => c.retroTrack).length / deck.length;
}

export function inRetroBand(share: number): boolean {
  return share >= RETRO_MIN && share <= RETRO_MAX;
}