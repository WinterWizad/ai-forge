import { createJSONStorage } from "zustand/middleware";
import { getAdapter } from "./adapters";
import { warnStorageBudget } from "./limits";

const pending = new Map<string, string>();
let timer: NodeJS.Timeout | null = null;

function scheduleWrite(key: string, value: string) {
  warnStorageBudget(key, value);
  pending.set(key, value);
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    void flushWrites();
  }, 250);
}

export async function flushWrites(): Promise<void> {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (pending.size === 0) return;
  const adapter = getAdapter();
  for (const [key, value] of pending) {
    await adapter.set(key, value);
  }
  pending.clear();
}

export function zustandStorage() {
  const adapter = getAdapter();
  return createJSONStorage(() => ({
    getItem: (name: string) => adapter.get(name),
    setItem: (name: string, value: string) => {
      scheduleWrite(name, value);
      return Promise.resolve();
    },
    removeItem: (name: string) => adapter.remove(name),
  }));
}