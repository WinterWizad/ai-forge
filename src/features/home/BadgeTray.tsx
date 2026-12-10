"use client";

import { useEffect } from "react";
import { Lock, Sparkles } from "lucide-react";
import { BADGES, tierLabel } from "@/lib/domain/badges";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { levelForXp, XP_PER_LEVEL } from "@/lib/domain/xp";

export function BadgeTray() {
  const earned = useGamificationStore((s) => s.badges);
  const awarded = useGamificationStore((s) => s.awardBadges);
  const artifacts = useProgressStore((s) => s.artifacts);
  const passedCheckpoints = useProgressStore((s) => s.passedCheckpoints);
  const xp = useGamificationStore((s) => s.xpTotal);
  const streak = useGamificationStore((s) => s.streakCount);

  // badge unlocking stays honest and reactive: recompute from the underlying
  // proven outcomes whenever they change; the domain owns cumulative/ascending
  // ordering and the store action is a no-op when nothing is freshly earned.
  useEffect(() => {
    awarded({
      artifacts: artifacts.length,
      checkpoints: passedCheckpoints.length,
      labs: 0,
      streak,
      level: levelForXp(xp, XP_PER_LEVEL),
    });
  }, [artifacts.length, passedCheckpoints.length, streak, xp, awarded]);

  const awardedIds = new Set(earned);

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {BADGES.map((rule) => {
        const unlocked = awardedIds.has(rule.id);
        return (
          <div
            key={rule.id}
            className={`flex items-start gap-3 border bg-surface-1 px-4 py-3 ${
              unlocked ? "border-brand" : "border-hairline"
            }`}
          >
            <span
              className={`mt-0.5 flex size-9 shrink-0 items-center justify-center border ${
                unlocked
                  ? "border-brand bg-surface-3 text-brand"
                  : "border-hairline-strong bg-surface-2 text-text-muted"
              }`}
            >
              {unlocked ? (
                <Sparkles className="size-5" aria-hidden="true" />
              ) : (
                <Lock className="size-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <p className={`truncate text-sm font-semibold ${unlocked ? "" : "text-text-muted"}`}>
                {rule.label}
              </p>
              <p className="label-mono text-[10px] text-text-muted">
                {unlocked ? "EARNED" : "LOCKED"} · {tierLabel(rule.tier).toUpperCase()}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}