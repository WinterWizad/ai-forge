"use client";

import { Flame, Shield } from "lucide-react";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { STREAK_SAVE_BUDGET, STREAK_SAVE_WINDOW_DAYS } from "@/lib/domain/streak";

export function StreakFlame() {
  const streak = useGamificationStore((s) => s.streakCount);
  const savesUsed = useGamificationStore((s) => s.streakSavesUsed);

  if (streak <= 0) return null;
  const savesLeft = Math.max(0, STREAK_SAVE_BUDGET - savesUsed);

  return (
    <span className="flex items-center gap-1 border border-hairline px-2.5 py-1.5">
      <Flame className="size-4 text-brand" aria-hidden="true" />
      <span className="numeric text-sm font-semibold">{streak}</span>
      <span className="label-mono text-[10px] text-text-muted">DAY</span>
      {savesLeft > 0 && (
        <span
          className="ml-1 flex items-center gap-1 border-l border-hairline pl-1.5"
          title={`${savesLeft} streak save${savesLeft === 1 ? "" : "s"} left in the ${STREAK_SAVE_WINDOW_DAYS}-day window`}
        >
          <Shield className="size-3.5 text-text-secondary" aria-hidden="true" />
          <span className="numeric text-[11px] text-text-secondary">{savesLeft}/{STREAK_SAVE_BUDGET}</span>
        </span>
      )}
    </span>
  );
}