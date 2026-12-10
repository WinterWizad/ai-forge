import { create } from "zustand";

export interface AppState {
  schemaVersion: number;
  hydrated: boolean;
  adapter: "local" | "capacitor";
}

export const useAppStore = create<AppState>()(() => ({
  schemaVersion: 1,
  hydrated: false,
  adapter: "local",
}));

export function markHydrated(adapter: "local" | "capacitor") {
  useAppStore.setState({ hydrated: true, adapter });
}