import { create } from "zustand";
import { persist } from "zustand/middleware";
import { zustandStorage } from "@/lib/storage/zustand";
import { STORAGE_KEYS } from "@/lib/storage/adapter";
import { withMigration } from "@/lib/storage/migrations";
import { scheduleReview, type ReviewCard } from "@/lib/domain/srs.ts";
import { todayKey } from "@/lib/domain/streak.ts";
import { addDays } from "@/lib/domain/review.ts";
import type { TrackId } from "@/types";

export interface RecordPracticeAnswerInput {
  practiceId: string;
  moduleId: string;
  retroTrack?: TrackId;
}

export interface ReviewStore {
  cards: ReviewCard[];
  rewatchBudget: number;
  recordPracticeAnswer(input: RecordPracticeAnswerInput): void;
  answerReview(practiceId: string, quality: number): void;
  spendRewatch(): boolean;
  grantRewatch(): void;
  reset(): void;
}

export const useReviewStore = create<ReviewStore>()(
  persist(
    (set, get) => ({
      cards: [],
      rewatchBudget: 0,
      recordPracticeAnswer: ({ practiceId, moduleId, retroTrack }) =>
        set((s) => {
          if (s.cards.some((c) => c.practiceId === practiceId)) return s;
          const card: ReviewCard = {
            practiceId,
            moduleId,
            dueAt: todayKey(),
            intervalDays: 1,
            ease: 2.5,
            retroTrack,
          };
          return { cards: [...s.cards, card] };
        }),
      answerReview: (practiceId, quality) =>
        set((s) => {
          const card = s.cards.find((c) => c.practiceId === practiceId);
          if (!card) return s;
          const next = scheduleReview({ intervalDays: card.intervalDays, ease: card.ease }, quality);
          return {
            cards: s.cards.map((c) =>
              c.practiceId === practiceId
                ? { ...c, ...next, dueAt: addDays(todayKey(), next.intervalDays) }
                : c,
            ),
          };
        }),
      spendRewatch: () => {
        if (get().rewatchBudget < 1) return false;
        set((s) => ({ rewatchBudget: s.rewatchBudget - 1 }));
        return true;
      },
      grantRewatch: () => set((s) => ({ rewatchBudget: s.rewatchBudget + 1 })),
      reset: () => set({ cards: [], rewatchBudget: 0 }),
    }),
    {
      name: STORAGE_KEYS.reviews,
      version: 1,
      storage: zustandStorage(),
      migrate: withMigration(STORAGE_KEYS.reviews, 1, {
        cards: [],
        rewatchBudget: 0,
      }),
      partialize: (s) => ({ cards: s.cards, rewatchBudget: s.rewatchBudget }),
    },
  ),
);