"use client";

import { X } from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Tag } from "@/lib/ui/Tag";
import { useViewStore } from "@/lib/state/useViewStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { levelForXp, xpIntoLevel, XP_PER_LEVEL } from "@/lib/domain/xp";

export function LevelUpCeremony() {
  const ceremony = useViewStore((s) => s.ceremony);
  const endCeremony = useViewStore((s) => s.endCeremony);
  const xp = useGamificationStore((s) => s.xpTotal);

  if (ceremony !== "levelup") return null;
  const level = levelForXp(xp, XP_PER_LEVEL);
  const into = xpIntoLevel(xp, XP_PER_LEVEL);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Level ${level} reached`}
      className="fixed inset-0 z-[var(--z-boss)] grid place-items-center bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] p-4 backdrop-blur-sm"
    >
      <div className="anim-pop relative w-full max-w-sm overflow-hidden border border-hairline-strong bg-surface-1 text-center shadow-md">
        <button
          type="button"
          aria-label="Dismiss level-up"
          onClick={endCeremony}
          className="absolute right-3 top-3 flex size-8 items-center justify-center border border-hairline bg-surface-2 text-text-secondary hover:text-ink"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
        <div className="relative flex h-36 items-center justify-center overflow-hidden bg-surface-3">
          <div className="spark-glow flex size-16 items-center justify-center border border-brand bg-surface-1">
            <span className="numeric text-3xl font-bold text-brand">LV {level}</span>
          </div>
          <div className="label-mono absolute bottom-3 right-3 text-[10px] text-text-muted">
            {into}/{XP_PER_LEVEL} to LV {level + 1}
          </div>
        </div>
        <div className="p-6">
          <Tag tone="brand">LEVEL UP</Tag>
          <h2 className="mt-3 text-2xl font-bold tracking-tight">
            Forged again.
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Proven work levels you up — this number is earned, never bought.
          </p>
          <p className="label-mono mt-4 text-text-muted">level {level} · {xp} xp</p>
          <Button variant="primary" className="mt-5 w-full" onClick={endCeremony}>
            Keep forging
          </Button>
        </div>
      </div>
    </div>
  );
}