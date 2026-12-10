import type { TrackId } from "@/types";

export const ONBOARDING_STEPS = 4;

export interface OnboardingState {
  step: number;
  goal: string | null;
  baselineAnswers: number[];
  trackId: TrackId | null;
  weeklyMinutes: number | null;
  completedAt: string | null;
}

export function isOnboardingComplete(state: Pick<OnboardingState, "completedAt">): boolean {
  return Boolean(state.completedAt);
}

export function baselineScore(answers: number[]): number {
  if (answers.length === 0) return 0;
  const sum = answers.reduce((a, b) => a + b, 0);
  return Math.round((sum / answers.length) * 20);
}

export function recommendedTrack(baseline: number): TrackId {
  return baseline >= 80 ? "T4" : "T1";
}

export function nextStep(state: OnboardingState): number {
  return Math.min(state.step + 1, ONBOARDING_STEPS - 1);
}