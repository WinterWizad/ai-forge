import { create } from "zustand";
import { persist } from "zustand/middleware";
import { zustandStorage } from "@/lib/storage/zustand";
import { STORAGE_KEYS } from "@/lib/storage/adapter";
import { withMigration } from "@/lib/storage/migrations";

export interface SettingsStore {
  notificationsEnabled: boolean;
  reducedMotion: boolean;
  quietMode: boolean;
  toggleNotifications(): void;
  toggleReducedMotion(): void;
  toggleQuietMode(): void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      notificationsEnabled: false,
      reducedMotion: false,
      quietMode: false,
      toggleNotifications: () =>
        set((s) => ({ notificationsEnabled: !s.notificationsEnabled })),
      toggleReducedMotion: () =>
        set((s) => {
          const next = !s.reducedMotion;
          document.documentElement.classList.toggle("reduce-motion", next);
          return { reducedMotion: next };
        }),
      toggleQuietMode: () => set((s) => ({ quietMode: !s.quietMode })),
    }),
    {
      name: STORAGE_KEYS.settings,
      version: 1,
      storage: zustandStorage(),
      migrate: withMigration(STORAGE_KEYS.settings, 1, {
        notificationsEnabled: false,
        reducedMotion: false,
        quietMode: false,
      }),
      partialize: (s) => ({
        notificationsEnabled: s.notificationsEnabled,
        reducedMotion: s.reducedMotion,
        quietMode: s.quietMode,
      }),
    },
  ),
);