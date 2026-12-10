import { useOnboardingStore } from "@/lib/state/useOnboardingStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { useSettingsStore } from "@/lib/state/useSettingsStore";
import { markHydrated } from "@/lib/state/useAppStore";
import { getAdapter, capacitorPreferencesAdapter } from "@/lib/storage/adapters";

export async function bootstrap(): Promise<void> {
  await Promise.all([
    useOnboardingStore.persist.rehydrate(),
    useProgressStore.persist.rehydrate(),
    useGamificationStore.persist.rehydrate(),
    useSettingsStore.persist.rehydrate(),
  ]);
  markHydrated(getAdapter() === capacitorPreferencesAdapter ? "capacitor" : "local");
}