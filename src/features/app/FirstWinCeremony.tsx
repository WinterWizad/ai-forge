"use client";

import { Flame, Zap, Check } from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Tag } from "@/lib/ui/Tag";
import { useViewStore } from "@/lib/state/useViewStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { asset } from "@/lib/basePath";
import { levelForXp, XP_PER_LEVEL } from "@/lib/domain/xp";

export function FirstWinCeremony() {
  const ceremony = useViewStore((s) => s.ceremony);
  const endCeremony = useViewStore((s) => s.endCeremony);
  const go = useViewStore((s) => s.go);
  const xp = useGamificationStore((s) => s.xpTotal);
  const streak = useGamificationStore((s) => s.streakCount);

  if (ceremony !== "firstwin") return null;
  const level = levelForXp(xp, XP_PER_LEVEL);

  function continueToHome() {
    endCeremony();
    go("home");
  }

  return (
    <div className="fixed inset-0 z-[var(--z-boss)] grid place-items-center bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] p-4 backdrop-blur-sm">
      <div className="anim-pop relative w-full max-w-sm overflow-hidden border border-hairline-strong bg-surface-1 text-center shadow-md">
        <div className="relative h-44 overflow-hidden bg-surface-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/brand/first-win.png")}
            alt="Anvil struck, sparks of light rising"
            className="h-full w-full object-cover"
            width={640}
            height={320}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,.35))]" />
        </div>
        <div className="p-6">
          <Tag tone="brand">FIRST FORGE</Tag>
          <h2 className="mt-3 text-2xl font-bold tracking-tight">
            You shipped.
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Your first artifact landed in the portfolio. This is the whole game:
            build, gate, ship.
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="flex items-center gap-1.5 border border-hairline px-3 py-2">
              <Zap className="size-4 text-brand" aria-hidden="true" />
              <span className="numeric text-sm font-semibold">+40 XP</span>
            </span>
            <span className="flex items-center gap-1.5 border border-hairline px-3 py-2">
              <Flame className="size-4 text-brand" aria-hidden="true" />
              <span className="numeric text-sm font-semibold">{streak} day streak</span>
            </span>
          </div>
          <p className="label-mono mt-4 text-text-muted">level {level} · {xp} xp</p>
          <Button variant="primary" className="mt-5 w-full" onClick={continueToHome} trailingIcon={<Check className="size-4" aria-hidden="true" />}>
            Keep forging
          </Button>
        </div>
      </div>
    </div>
  );
}