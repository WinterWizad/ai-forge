/**
 * STORE-001 — per-key storage budgets (the key-size guard).
 *
 * localStorage and Capacitor Preferences both penalize oversized values
 * (quota errors, slow launches, truncated reads). Every persisted zustand
 * slice therefore owns a budget far above its honest size:
 *
 * - `checkStorageBudget` hard-fails in tests, so a runaway slice can never
 *   ship silently;
 * - `warnStorageBudget` runs warn-only on the write path (`zustand.ts`), so
 *   production never drops a write — it only leaves a trace.
 */
import { STORAGE_KEYS } from "./adapter.ts";

export const DEFAULT_STORAGE_BUDGET_BYTES = 256 * 1024;

export const STORAGE_BUDGET_BYTES: Record<string, number> = {
  // Key + flags only, never content.
  [STORAGE_KEYS.gemini]: 16 * 1024,
  // A handful of booleans / small scalars.
  [STORAGE_KEYS.settings]: 16 * 1024,
  [STORAGE_KEYS.onboarding]: 16 * 1024,
  [STORAGE_KEYS.app]: 64 * 1024,
  [STORAGE_KEYS.gamification]: 64 * 1024,
  // Grow with use: checkpoint stats, SRS cards, pasted proofs.
  [STORAGE_KEYS.progress]: 256 * 1024,
  [STORAGE_KEYS.reviews]: 256 * 1024,
  [STORAGE_KEYS.projects]: 256 * 1024,
};

export function utf8Bytes(s: string): number {
  return new TextEncoder().encode(s).length;
}

export interface BudgetCheck {
  key: string;
  bytes: number;
  budget: number;
  ok: boolean;
}

export function checkStorageBudget(key: string, json: string): BudgetCheck {
  const budget = STORAGE_BUDGET_BYTES[key] ?? DEFAULT_STORAGE_BUDGET_BYTES;
  const bytes = utf8Bytes(json);
  return { key, bytes, budget, ok: bytes <= budget };
}

export interface BudgetRow extends BudgetCheck {
  overBy: number;
}

export function storageSizeReport(entries: Record<string, string>): {
  rows: BudgetRow[];
  totalBytes: number;
  over: BudgetRow[];
} {
  const rows = Object.entries(entries).map(([key, json]) => {
    const check = checkStorageBudget(key, json);
    return { ...check, overBy: Math.max(0, check.bytes - check.budget) };
  });
  return {
    rows,
    totalBytes: rows.reduce((n, r) => n + r.bytes, 0),
    over: rows.filter((r) => !r.ok),
  };
}

/** Warn-only guard for the write path — never throws, never drops. */
export function warnStorageBudget(key: string, json: string): BudgetCheck {
  const check = checkStorageBudget(key, json);
  if (!check.ok) {
    console.warn(
      `[storage] ${key} exceeds budget: ${check.bytes}B > ${check.budget}B — write kept, investigate bloat`,
    );
  }
  return check;
}
