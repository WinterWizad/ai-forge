import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";
import { flushWrites } from "@/lib/storage/zustand";
import { useGamificationStore } from "@/lib/state/useGamificationStore";

/**
 * M7 — lifecycle save/flush (FR-091).
 * Web: flush pending writes the instant the tab hides or is torn down.
 * Native: flush on `pause`; on `resume` reconcile the day key against UTC so
 * XP caps and streaks stay honest across a kill/relaunch.
 * Returns a cleanup function (handlers are idempotent anyway).
 */

export function registerLifecycleHandlers(): () => void {
  const flush = () => void flushWrites();
  const resume = () => {
    flush();
    useGamificationStore.getState().reconcile();
  };

  if (typeof Capacitor !== "undefined" && Capacitor.isNativePlatform()) {
    void App.addListener("pause", flush);
    void App.addListener("resume", resume);
    return () => {
      void App.removeAllListeners();
    };
  }

  if (typeof document !== "undefined") {
    const onVis = () => {
      if (document.visibilityState === "hidden") flush();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", flush);
    window.addEventListener("beforeunload", flush);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", flush);
      window.removeEventListener("beforeunload", flush);
    };
  }

  return () => {};
}