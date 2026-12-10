export const HINT1_FREE_AFTER_WRONG = 1;
export const HINT2_COST_REWATCH = 1;

export function hint1Unlocked(wrongAttempts: number): boolean {
  return wrongAttempts >= HINT1_FREE_AFTER_WRONG;
}

export function hint2Unlocked(wrongAttempts: number, rewatchBudget: number): boolean {
  return wrongAttempts >= HINT1_FREE_AFTER_WRONG && rewatchBudget >= HINT2_COST_REWATCH;
}

export function revealHintIndex(wrongAttempts: number, rewatchBudget: number): 1 | 2 | null {
  if (wrongAttempts < HINT1_FREE_AFTER_WRONG) return null;
  if (rewatchBudget >= HINT2_COST_REWATCH) return 2;
  return 1;
}

export function rewatchBudgetAfterSpend(budget: number): number {
  return Math.max(0, budget - HINT2_COST_REWATCH);
}