import { Capacitor } from "@capacitor/core";
import { Preferences } from "@capacitor/preferences";
import type { StorageAdapter } from "./adapter";

export const localStorageAdapter: StorageAdapter = {
  async get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  async set(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* quota/storage unavailable - best effort */
    }
  },
  async remove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
  async keys() {
    try {
      return Object.keys(window.localStorage);
    } catch {
      return [];
    }
  },
};

export const capacitorPreferencesAdapter: StorageAdapter = {
  async get(key) {
    const r = await Preferences.get({ key });
    return r.value;
  },
  async set(key, value) {
    await Preferences.set({ key, value });
  },
  async remove(key) {
    await Preferences.remove({ key });
  },
  async keys() {
    const r = await Preferences.keys();
    return r.keys;
  },
};

let _adapter: StorageAdapter | null = null;

export function getAdapter(): StorageAdapter {
  if (_adapter) return _adapter;
  const native =
    typeof window !== "undefined" &&
    typeof Capacitor !== "undefined" &&
    Capacitor.isNativePlatform();
  _adapter = native ? capacitorPreferencesAdapter : localStorageAdapter;
  return _adapter;
}