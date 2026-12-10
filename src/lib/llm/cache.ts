/**
 * NFR-COST-001 — in-memory LRU cache + per-day call budget.
 * Keeps identical requests off the wire and caps cloud spend per 24h UTC,
 * matching the payload hash (single caller is the LLM service).
 */

const LRU_MAX = 24;

const byKey = new Map<string, unknown>();
const budget = new Map<string, number>();

function dayKey(now: Date): string {
  return now.toISOString().slice(0, 10);
}

export function hashPayload(payload: string): string {
  let h = 5381;
  for (let i = 0; i < payload.length; i++) {
    h = ((h << 5) + h + payload.charCodeAt(i)) | 0;
  }
  return `${dayKey(new Date())}:${(h >>> 0).toString(36)}`;
}

export function cacheGet<T>(key: string): { hit: true; value: T } | { hit: false } {
  if (byKey.has(key)) {
    const value = byKey.get(key) as T;
    byKey.delete(key);
    byKey.set(key, value);
    return { hit: true, value };
  }
  return { hit: false };
}

export function cachePut<T>(key: string, value: T): void {
  byKey.delete(key);
  if (byKey.size >= LRU_MAX) {
    const oldest = byKey.keys().next().value;
    if (typeof oldest === "string") byKey.delete(oldest);
  }
  byKey.set(key, value);
}

export function cacheClearForTest(): void {
  byKey.clear();
  budget.clear();
}

/** Remaining calls allowed today. */
export function budgetRemaining(now: Date, cap: number): number {
  const key = dayKey(now);
  return Math.max(0, cap - (budget.get(key) ?? 0));
}

export function budgetSpend(now: Date, cap: number): boolean {
  const key = dayKey(now);
  const used = budget.get(key) ?? 0;
  if (used >= cap) return false;
  budget.set(key, used + 1);
  return true;
}

export function budgetUsed(now: Date): number {
  return budget.get(dayKey(now)) ?? 0;
}