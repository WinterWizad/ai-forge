/**
 * STORE-003 — versioned migrations for persisted zustand slices.
 *
 * Each store persists with `version: N`. When the shipped version moves on,
 * zustand calls the store's `migrate` with the stored payload and its
 * version; this module decides what happens:
 *
 * - same or newer version ⇒ payload passes through untouched;
 * - older version with a complete migration chain ⇒ stepped forward;
 * - missing link or corrupt payload ⇒ `undefined`, and the store-level
 *   `withMigration` wrapper falls back to defaults instead of crashing.
 *
 * `STORE_MIGRATIONS` holds the per-key chains (empty today: every slice is
 * at version 1, so wiring is behavior-preserving by construction).
 */
import { STORAGE_KEYS } from "./adapter.ts";

export type PersistedRecord = Record<string, unknown>;
export type Migration = (state: PersistedRecord) => PersistedRecord;

export function migratePersisted(
  persisted: unknown,
  persistedVersion: number,
  currentVersion: number,
  migrations: Record<number, Migration>,
): PersistedRecord | undefined {
  if (typeof persisted !== "object" || persisted === null || Array.isArray(persisted)) {
    return undefined;
  }
  if (!Number.isInteger(persistedVersion) || persistedVersion < 0) return undefined;
  if (!Number.isInteger(currentVersion) || currentVersion < 0) return undefined;
  if (persistedVersion >= currentVersion) return { ...(persisted as PersistedRecord) };
  let state: PersistedRecord = { ...(persisted as PersistedRecord) };
  for (let v = persistedVersion; v < currentVersion; v++) {
    const step = migrations[v];
    if (typeof step !== "function") return undefined;
    state = step(state);
    if (typeof state !== "object" || state === null || Array.isArray(state)) return undefined;
  }
  return state;
}

export const STORE_MIGRATIONS: Record<string, Record<number, Migration>> = {
  [STORAGE_KEYS.app]: {},
  [STORAGE_KEYS.onboarding]: {},
  [STORAGE_KEYS.progress]: {},
  [STORAGE_KEYS.gamification]: {},
  [STORAGE_KEYS.settings]: {},
  [STORAGE_KEYS.reviews]: {},
  [STORAGE_KEYS.projects]: {},
  [STORAGE_KEYS.gemini]: {},
};

/**
 * Store-level `migrate` for zustand persist: unmigratable payloads become
 * defaults (never a crash, never a half-shape), and migrated payloads are
 * merged over defaults so newly added fields always exist.
 *
 * A stored version of `undefined` means "written before versions existed"
 * (legacy shape == current shape), so it passes through merged over
 * defaults instead of wiping the learner's data on upgrade.
 */
export function withMigration<S extends PersistedRecord>(
  key: string,
  currentVersion: number,
  fallback: S,
): (persisted: unknown, version: number | undefined) => S {
  return (persisted, version) => {
    if (version === undefined) {
      if (typeof persisted !== "object" || persisted === null) return { ...fallback };
      return { ...fallback, ...(persisted as PersistedRecord) } as S;
    }
    const next = migratePersisted(
      persisted,
      version,
      currentVersion,
      STORE_MIGRATIONS[key] ?? {},
    );
    if (!next) return { ...fallback };
    return { ...fallback, ...next } as S;
  };
}
