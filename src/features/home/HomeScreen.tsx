"use client";

import { ArrowRight, Hammer, Zap } from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Card } from "@/lib/ui/Card";
import { ProgressBar } from "@/lib/ui/ProgressBar";
import { Tag } from "@/lib/ui/Tag";
import { GridUnderlay } from "@/lib/ui/SectionLabel";
import { StreakFlame } from "./StreakFlame";
import { BadgeTray } from "./BadgeTray";
import { LeaderboardCard } from "./LeaderboardCard";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { useOnboardingStore } from "@/lib/state/useOnboardingStore";
import { useViewStore } from "@/lib/state/useViewStore";
import { contentVersion, modules, tracks } from "@/content";
import { asset } from "@/lib/basePath";
import { levelForXp, xpIntoLevel, XP_PER_LEVEL } from "@/lib/domain/xp";
import { recommendNext, type GuidanceModule } from "@/lib/domain/guidance";
import type { ProgressSnapshot } from "@/lib/domain/unlock";
import type { TrackId } from "@/types";

export function HomeScreen() {
  const xp = useGamificationStore((s) => s.xpTotal);
  const xpToday = useGamificationStore((s) => s.xpToday);
  const artifacts = useProgressStore((s) => s.artifacts);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const passedCheckpoints = useProgressStore((s) => s.passedCheckpoints);
  const trackId = (useOnboardingStore((s) => s.trackId) ?? "T1") as TrackId;
  const goal = useOnboardingStore((s) => s.goal);

  const openLesson = useViewStore((s) => s.openLesson);
  const openCheckpoint = useViewStore((s) => s.openCheckpoint);
  const showToast = useViewStore((s) => s.showToast);
  const snap: ProgressSnapshot = { completedLessons, passedCheckpoints };
  const guidanceModules: GuidanceModule[] = modules.map((m) => ({
    id: m.id,
    trackId: m.trackId,
    title: m.title,
    lessons: m.lessons.map((l) => ({ id: l.id, title: l.title })),
    checkpoint: { id: m.checkpoint.id, title: m.checkpoint.title },
  }));
  const next = recommendNext({ snapshot: snap, tracks, modules: guidanceModules, dueReviews: [], goal: goal ?? undefined });
  const level = levelForXp(xp, XP_PER_LEVEL);
  const into = xpIntoLevel(xp, XP_PER_LEVEL);
  const hasForged = artifacts.length > 0;
  const trackTitle = tracks.find((t) => t.id === trackId)?.title ?? trackId;

  function onNext() {
    if (next.kind === "gate") {
      const mod = modules.find((m) => m.id === next.moduleId);
      if (mod && next.moduleId) openCheckpoint(next.moduleId);
    } else if (next.kind === "lesson" || next.kind === "branch") {
      if (next.moduleId && next.lessonId) openLesson(next.moduleId, next.lessonId);
    } else {
      showToast("No unlocked lesson remains — more content is being forged.", "info");
    }
  }

  return (
    <main className="mx-auto min-h-dvh w-full max-w-[var(--container-max)] px-4 pb-28 pt-6 sm:px-6">
      <header className="anim-fade flex items-center justify-between gap-3">
        <div>
          <p className="label-mono text-text-muted">TODAY</p>
          <h1 className="text-2xl font-bold tracking-tight">Back in the forge</h1>
        </div>
        <span className="flex items-center gap-2">
          <StreakFlame />
          <span className="flex items-center gap-1 border border-hairline px-2.5 py-1.5">
            <Zap className="size-4 text-brand" aria-hidden="true" />
            <span className="numeric text-sm font-semibold">{xpToday}</span>
            <span className="label-mono text-[10px] text-text-muted">TODAY</span>
          </span>
        </span>
      </header>

      {!hasForged ? (
        <section className="relative mt-6 overflow-hidden border border-hairline bg-surface-1">
          <GridUnderlay className="opacity-40" />
          <div className="relative grid gap-4 p-6 sm:grid-cols-2 sm:items-center sm:p-8">
            <div>
              <Tag tone="brand">FIRST FORGE</Tag>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Forge your first artifact — in this session.
              </h2>
              <p className="mt-3 max-w-md text-text-secondary">
                {trackTitle} is your door. The first lesson lands you a shippable
                one-liner and starts your streak. No videos. No fluff.
              </p>
              {next.kind !== "complete" ? (
                <Button
                  variant="brand"
                  size="lg"
                  className="mt-5"
                  onClick={onNext}
                  leadingIcon={<Hammer className="size-5" aria-hidden="true" />}
                >
                  Start lesson
                </Button>
              ) : (
                <Tag tone="success">Track complete — more tracks coming</Tag>
              )}
            </div>
            <div className="hidden sm:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/brand/hero.png")}
                alt="A schematic anvil on a grid with a single rising spark"
                className="ml-auto h-40 w-full max-w-xs object-cover"
                width={480}
                height={320}
              />
            </div>
          </div>
        </section>
      ) : (
        <section className="anim-rise mt-6">
          <Card eyebrow="CONTINUE" title={next.title} accent interactive>
            {next.kind !== "complete" ? (
              <>
                <p className="text-text-secondary">{next.reason}</p>
                <div className="mt-4">
                  <Button
                    variant="primary"
                    onClick={onNext}
                    trailingIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                  >
                    Continue
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-text-secondary">
                {next.reason}
              </p>
            )}
          </Card>
        </section>
      )}

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card eyebrow="LEVEL · MONO" title={`Level ${level}`}>
          <ProgressBar value={into} max={XP_PER_LEVEL} label="XP to next level" variant="xp" />
          <div className="mt-3 flex items-center justify-between text-sm text-text-secondary">
            <span className="numeric">{xp} XP total</span>
            <span className="label-mono">L{level}</span>
          </div>
        </Card>
        <Card eyebrow="THE FLOOR" title="Mastery bar">
          <p className="text-sm text-text-secondary">
            Every gate sits at <span className="font-semibold text-ink">75%</span>.
            Retry is free and the questions change — mercy keeps mastery honest.
          </p>
          <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="flex flex-col gap-1">
                {Array.from({ length: 3 }).map((_, j) => (
                  <span key={j} className="size-1.5 bg-hairline-strong" />
                ))}
              </span>
            ))}
          </div>
        </Card>
      </section>

      <section className="mt-6">
        <p className="label-mono mb-3 text-text-muted">BADGES · PROVEN OUTCOMES ONLY</p>
        <BadgeTray />
      </section>

      <section className="mt-6">
        <LeaderboardCard />
      </section>

      {hasForged && (
        <section className="mt-6">
          <p className="label-mono mb-3 text-text-muted">RECENT FORGES</p>
          <div className="space-y-3">
            {artifacts.slice(0, 4).map((a) => (
              <div key={a.id} className="flex items-center justify-between border border-hairline bg-surface-1 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{a.title}</p>
                  <p className="label-mono text-[10px] text-text-muted">
                    {a.moduleId.toUpperCase()} · {new Date(a.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <Tag tone="success">ARTIFACT</Tag>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="mt-8 flex items-center justify-between border-t border-hairline pt-4">
        <p className="label-mono text-[10px] text-text-muted">
          content v{contentVersion} · verified against live docs
        </p>
      </footer>
    </main>
  );
}