import { create } from "zustand";
import { persist } from "zustand/middleware";
import { zustandStorage } from "@/lib/storage/zustand";
import { STORAGE_KEYS } from "@/lib/storage/adapter";
import { withMigration } from "@/lib/storage/migrations";
import type { TrackId } from "@/types";
import { nextStep, ONBOARDING_STEPS } from "@/lib/domain/onboarding";

export interface OnboardingStore {
  step: number;
  goal: string | null;
  baselineAnswers: number[];
  trackId: TrackId | null;
  weeklyMinutes: number | null;
  completedAt: string | null;
  setGoal(goal: string): void;
  answerBaseline(index: number, value: number): void;
  pickTrack(track: TrackId): void;
  setWeeklyMinutes(minutes: number): void;
  next(): void;
  back(): void;
  finish(): void;
  reset(): void;
}

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set, get) => ({
      step: 0,
      goal: null,
      baselineAnswers: [],
      trackId: null,
      weeklyMinutes: null,
      completedAt: null,
      setGoal: (goal) => set({ goal }),
      answerBaseline: (index, value) =>
        set((s) => {
          const answers = [...s.baselineAnswers];
          answers[index] = value;
          return { baselineAnswers: answers };
        }),
      pickTrack: (trackId) => set({ trackId }),
      setWeeklyMinutes: (weeklyMinutes) => set({ weeklyMinutes }),
      next: () => set({ step: nextStep(get()) }),
      back: () => set({ step: Math.max(0, get().step - 1) }),
      finish: () =>
        set({
          step: ONBOARDING_STEPS,
          completedAt: new Date().toISOString(),
        }),
      reset: () =>
        set({
          step: 0,
          goal: null,
          baselineAnswers: [],
          trackId: null,
          weeklyMinutes: null,
          completedAt: null,
        }),
    }),
    {
      name: STORAGE_KEYS.onboarding,
      version: 1,
      storage: zustandStorage(),
      migrate: withMigration(STORAGE_KEYS.onboarding, 1, {
        step: 0,
        goal: null,
        baselineAnswers: [],
        trackId: null,
        weeklyMinutes: null,
        completedAt: null,
      }),
      partialize: (s) => ({
        step: s.step,
        goal: s.goal,
        baselineAnswers: s.baselineAnswers,
        trackId: s.trackId,
        weeklyMinutes: s.weeklyMinutes,
        completedAt: s.completedAt,
      }),
    },
  ),
);