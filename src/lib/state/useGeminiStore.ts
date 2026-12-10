import { create } from "zustand";
import { persist } from "zustand/middleware";
import { zustandStorage } from "@/lib/storage/zustand";
import { STORAGE_KEYS } from "@/lib/storage/adapter";
import { withMigration } from "@/lib/storage/migrations";

const DEFAULT_MODEL = "gemini-2.0-flash";

export interface GeminiStore {
  /** Device-only BYOK key. Never logged, never exported, never bundled. */
  apiKey: string;
  /** Explicit opt-in: calls happen only while enabled AND acked AND key present. */
  enabled: boolean;
  /** 18+ / "my own Google account & key" acknowledgement (Report 09 §2.5). */
  acked: boolean;
  model: string;
  setKey(key: string): void;
  setAcked(v: boolean): void;
  toggleEnabled(): void;
  removeKey(): void;
  reset(): void;
}

export const useGeminiStore = create<GeminiStore>()(
  persist(
    (set) => ({
      apiKey: "",
      enabled: false,
      acked: false,
      model: DEFAULT_MODEL,
      setKey: (apiKey) => set({ apiKey: apiKey.trim() }),
      setAcked: (acked) => set({ acked }),
      toggleEnabled: () => set((s) => ({ enabled: !s.enabled })),
      removeKey: () =>
        set({ apiKey: "", enabled: false }),
      reset: () => set({ apiKey: "", enabled: false, acked: false }),
    }),
    {
      name: STORAGE_KEYS.gemini,
      version: 1,
      storage: zustandStorage(),
      migrate: withMigration(STORAGE_KEYS.gemini, 1, {
        apiKey: "",
        enabled: false,
        acked: false,
        model: DEFAULT_MODEL,
      }),
      partialize: (s) => ({
        apiKey: s.apiKey,
        enabled: s.enabled,
        acked: s.acked,
        model: s.model,
      }),
    },
  ),
);