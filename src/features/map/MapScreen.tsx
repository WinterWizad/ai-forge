"use client";

import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  FlaskConical,
  GitBranch,
  GitFork,
  Hammer,
  Lock,
  Play,
  Skull,
  Sparkles,
} from "lucide-react";
import { Tag } from "@/lib/ui/Tag";
import { GridUnderlay } from "@/lib/ui/SectionLabel";
import { useViewStore } from "@/lib/state/useViewStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { useReviewStore } from "@/lib/state/useReviewStore";
import { useOnboardingStore } from "@/lib/state/useOnboardingStore";
import { modules, tracks, contentVersion } from "@/content";
import {
  isTrackDone,
  isTrackUnlocked,
  moduleState,
  type ProgressSnapshot,
} from "@/lib/domain/unlock";
import { recommendNext, type GuidanceModule } from "@/lib/domain/guidance";
import type { ReviewCard } from "@/lib/domain/srs.ts";
import { dueForModule } from "@/lib/domain/review.ts";
import { todayKey } from "@/lib/domain/streak.ts";
import type { ContentModule, Track, TrackId } from "@/types";

const CORE_SPINE: TrackId[] = ["T1", "T2", "T3", "T4"];
const BRANCH_SPINE: TrackId[] = ["T5", "T7", "T6"];

const COLORS: Record<string, string> = {
  brand: "var(--p-brand)",
  sky: "#38bdf8",
  lime: "#a3e635",
  amber: "#fbbf24",
  violet: "#a78bfa",
  teal: "#2dd4bf",
  rose: "#fb7185",
};

type NodePhase = "locked" | "ready" | "active" | "done" | "gate";

interface NodeInfo {
  phase: NodePhase;
  lessonsDone: number;
  lessonsTotal: number;
  gatePassed: boolean;
}

function nodeInfo(
  mod: ContentModule,
  tr: Track,
  snap: ProgressSnapshot,
): NodeInfo {
  const st = moduleState(mod, tr, tracks, modules, snap);
  const lessonsDone = mod.lessons.filter((l) => snap.completedLessons.includes(l.id)).length;
  const lessonsTotal = mod.lessons.length;
  const gatePassed = snap.passedCheckpoints.includes(mod.checkpoint.id);
  let phase: NodePhase = st;
  if (st !== "locked" && lessonsDone === lessonsTotal && !gatePassed) phase = "gate";
  return { phase, lessonsDone, lessonsTotal, gatePassed };
}

const PHASE_LABEL: Record<NodePhase, string> = {
  locked: "LOCKED",
  ready: "READY",
  active: "IN PROGRESS",
  done: "FORGED",
  gate: "GATE OPEN",
};

function trackColor(tr: Track): string {
  return COLORS[tr.colorKey] ?? "var(--p-brand)";
}

function Road({ color = "var(--p-brand)" }: { color?: string }) {
  return (
    <div className="flex w-11 shrink-0 items-center self-stretch">
      <div className="relative flex-1">
        <span
          className="absolute inset-x-0 top-1/2 h-0 border-t-2 border-dashed"
          style={{ borderColor: color }}
          aria-hidden="true"
        />
        <ChevronRight
          className="absolute right-0 top-1/2 size-4 -translate-y-1/2"
          style={{ color }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function Trace({ color }: { color: string }) {
  return (
    <span
      className="my-1.5 block h-6 w-0.5 shrink-0 opacity-40"
      style={{ background: color }}
      aria-hidden="true"
    />
  );
}

function StatusDot({ color }: { color: string }) {
  return (
    <span
      className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border border-surface-0"
      style={{ background: color }}
      aria-hidden="true"
    />
  );
}

function TrackStatusChip({ tr, snap }: { tr: Track; snap: ProgressSnapshot }) {
  if (isTrackDone(tr, modules, snap)) return <Tag tone="success">DONE</Tag>;
  if (isTrackUnlocked(tr, tracks, modules, snap)) return <Tag tone="info">OPEN</Tag>;
  return <Tag>LOCKED</Tag>;
}

interface ColumnProps {
  tr: Track;
  snap: ProgressSnapshot;
  kind: "core" | "branch";
  onOpen: (mod: ContentModule) => void;
  openPractice: (moduleId: string) => void;
  openCheckpoint: (moduleId: string) => void;
  openLab: (moduleId: string) => void;
  openStudy: (moduleId: string) => void;
  reviewCards: ReviewCard[];
  today: string;
}

function TrackColumn({
  tr,
  snap,
  kind,
  onOpen,
  openPractice,
  openCheckpoint,
  openLab,
  openStudy,
  reviewCards,
  today,
}: ColumnProps) {
  const color = trackColor(tr);
  const trackMods = modules.filter((m) => m.trackId === tr.id);
  const unlockable = isTrackUnlocked(tr, tracks, modules, snap);
  const modifier = kind === "core" ? "rounded-full" : "rounded-md";

  return (
    <section className="w-60 shrink-0 sm:w-64">
      <header className="flex items-center gap-2.5">
        <span
          className="relative grid size-10 shrink-0 rotate-45 place-items-center border-2"
          style={{ borderColor: color, color }}
          aria-hidden="true"
        >
          <span className="-rotate-45 text-base leading-none">{tr.glyph}</span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="label-mono text-[10px] text-text-muted">
            {kind === "core" ? "CORE TRACK" : "BRANCH"}
            {tr.flagship ? " · FLAGSHIP" : ""}
          </p>
          <p className="truncate text-sm font-bold leading-tight" title={tr.title}>
            {tr.id} · {tr.short}
            <span className="label-mono ml-1 text-[10px] font-normal text-text-muted">
              ~{tr.estWeeks}w
            </span>
          </p>
        </div>
        <TrackStatusChip tr={tr} snap={snap} />
      </header>

      <ol className="mt-5 flex flex-col">
        {trackMods.length === 0 ? (
          <li className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <span className="grid size-11 place-items-center rounded-full border border-dashed border-hairline-strong text-text-muted">
                <GitBranch className="size-4" aria-hidden="true" />
              </span>
              <Trace color={color} />
            </div>
            <div className="min-w-0 flex-1 border border-dashed border-hairline-strong bg-surface-0/50 px-3 py-2.5">
              <p className="text-xs font-semibold">
                {unlockable ? "Modules forging" : "Gate closed"}
              </p>
              <p className="text-[11px] leading-snug text-text-secondary">
                {unlockable
                  ? "This track&apos;s levels are being forged."
                  : `Unlocks after ${tr.prereqs.map((p) => p.toUpperCase()).join(", ")}`}
              </p>
            </div>
          </li>
        ) : (
          trackMods.map((mod, i) => {
            const info = nodeInfo(mod, tr, snap);
            const displayNo = i + 1;
            const isLast = i === trackMods.length - 1;
            const hasReviewDue = dueForModule(reviewCards, mod.id, today).length > 0;
            return (
              <li key={mod.id} className="flex items-stretch gap-3">
                <div className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => onOpen(mod)}
                    aria-label={`${displayNo} ${mod.title} — ${PHASE_LABEL[info.phase]}`}
                    title={mod.title}
                    className={`relative grid size-11 shrink-0 place-items-center text-sm font-bold transition-colors ${modifier} ${
                      info.phase === "done"
                        ? "border-2 text-surface-0"
                        : info.phase === "gate"
                          ? "border-2 border-[var(--status-warning)] text-[var(--status-warning)]"
                          : info.phase === "active"
                            ? "border-2 border-brand text-brand"
                            : info.phase === "locked"
                              ? "border border-hairline text-text-muted"
                              : "border-2 border-hairline-strong text-ink"
                    }`}
                    style={
                      info.phase === "done"
                        ? { background: color, borderColor: color }
                        : info.phase === "active"
                          ? { background: "color-mix(in srgb, var(--p-brand) 14%, transparent)" }
                          : undefined
                    }
                  >
                    {info.phase === "done" ? (
                      <Check className="size-5" aria-hidden="true" />
                    ) : info.phase === "gate" ? (
                      <Skull className="size-5" aria-hidden="true" />
                    ) : info.phase === "locked" ? (
                      <Lock className="size-4" aria-hidden="true" />
                    ) : (
                      displayNo
                    )}
                    {info.phase === "gate" && (
                      <span
                        className="absolute -bottom-1 -right-1 size-3.5 rotate-45 border border-[var(--status-warning)] bg-[var(--status-warning)]"
                        aria-hidden="true"
                      />
                    )}
                    {info.phase === "ready" && <StatusDot color="var(--p-brand)" />}
                  </button>
                  {!isLast && <Trace color={color} />}
                </div>

                <div className="mb-1 min-w-0 flex-1 border border-hairline bg-surface-0 md:mb-2">
                  <button
                    type="button"
                    onClick={() => onOpen(mod)}
                    className="block w-full px-3 pb-2 pt-2 text-left transition-colors hover:bg-surface-1/60"
                  >
                    <p className="line-clamp-2 text-sm font-semibold leading-tight">{mod.title}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="label-mono text-[10px] text-text-muted">
                        {info.lessonsDone}/{info.lessonsTotal} LESSONS
                      </span>
                      <span className="label-mono text-[10px] text-text-secondary">
                        PHASE {mod.phase}
                      </span>
                      {hasReviewDue && (
                        <span className="label-mono text-[10px] text-[var(--status-warning)]">
                          REVIEW DUE
                        </span>
                      )}
                    </p>
                  </button>
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-hairline px-3 py-1.5">
                    {info.gatePassed ? (
                      <Tag tone="success">CHECKPOINT ✓</Tag>
                    ) : info.phase === "gate" ? (
                      <Tag tone="warning">GATE OPEN · 75%</Tag>
                    ) : info.phase === "locked" ? (
                      <Tag>DEFAULT DENY</Tag>
                    ) : (
                      <Tag>GATE · 75%</Tag>
                    )}
                    {info.phase !== "locked" && (
                      <button
                        type="button"
                        onClick={() => openPractice(mod.id)}
                        aria-label={`Practice ${mod.title}`}
                        className="flex items-center gap-1 border border-hairline-strong px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-text-secondary hover:border-ink hover:text-ink"
                      >
                        <Play className="size-3" aria-hidden="true" />
                        Practice
                      </button>
                    )}
                    {info.phase === "gate" && (
                      <button
                        type="button"
                        onClick={() => openCheckpoint(mod.id)}
                        aria-label={`Take the ${mod.checkpoint.title} boss`}
                        className="flex items-center gap-1 border border-[var(--status-warning)] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--status-warning)] hover:border-ink hover:text-ink"
                      >
                        <Skull className="size-3" aria-hidden="true" />
                        Boss
                      </button>
                    )}
                    {info.phase !== "locked" && mod.lab && (
                      <button
                        type="button"
                        onClick={() => openLab(mod.id)}
                        aria-label={`Open lab ${mod.lab.title}`}
                        className="flex items-center gap-1 border border-hairline-strong px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-text-secondary hover:border-ink hover:text-ink"
                      >
                        <FlaskConical className="size-3" aria-hidden="true" />
                        Lab
                      </button>
                    )}
                    {info.phase !== "locked" && (
                      <button
                        type="button"
                        onClick={() => openStudy(mod.id)}
                        aria-label={`Study ${mod.title}`}
                        className="flex items-center gap-1 border border-hairline-strong px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-text-secondary hover:border-ink hover:text-ink"
                      >
                        <BookOpen className="size-3" aria-hidden="true" />
                        Study
                      </button>
                    )}
                    {info.phase !== "locked" && !info.gatePassed && !info.lessonsDone && (
                      <Sparkles
                        className="ml-auto size-3 text-brand"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              </li>
            );
          })
        )}
      </ol>
    </section>
  );
}

export function MapScreen() {
  const showToast = useViewStore((s) => s.showToast);
  const openLesson = useViewStore((s) => s.openLesson);
  const openPractice = useViewStore((s) => s.openPractice);
  const openCheckpoint = useViewStore((s) => s.openCheckpoint);
  const openLab = useViewStore((s) => s.openLab);
  const openStudy = useViewStore((s) => s.openStudy);
  const goal = useOnboardingStore((s) => s.goal);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const passedCheckpoints = useProgressStore((s) => s.passedCheckpoints);
  const reviewCards = useReviewStore((s) => s.cards);
  const today = todayKey();

  const snap: ProgressSnapshot = { completedLessons, passedCheckpoints };
  const guidanceModules: GuidanceModule[] = modules.map((m) => ({
    id: m.id,
    trackId: m.trackId,
    title: m.title,
    lessons: m.lessons.map((l) => ({ id: l.id, title: l.title })),
    checkpoint: { id: m.checkpoint.id, title: m.checkpoint.title },
  }));
  const next = recommendNext({
    snapshot: snap,
    tracks,
    modules: guidanceModules,
    dueReviews: [],
    goal: goal ?? undefined,
  });

  const coreTracks = CORE_SPINE.map((id) => tracks.find((t) => t.id === id)).filter(
    (t): t is Track => Boolean(t),
  );
  const branchTracks = BRANCH_SPINE.map((id) => tracks.find((t) => t.id === id)).filter(
    (t): t is Track => Boolean(t),
  );

  function onOpen(mod: ContentModule) {
    const tr = tracks.find((t) => t.id === mod.trackId);
    if (!tr) return;
    const info = nodeInfo(mod, tr, snap);
    if (info.phase === "locked") {
      const idx = tr.modules.findIndex((m) => m === mod.id);
      const prev = idx > 0 ? tr.modules[idx - 1] : null;
      showToast(prev ? `Locked — gates up after ${prev.toUpperCase()}` : "Locked", "info");
      return;
    }
    if (info.phase === "gate") {
      openCheckpoint(mod.id);
      return;
    }
    const todo = mod.lessons.find((l) => !snap.completedLessons.includes(l.id));
    openLesson(mod.id, todo?.id ?? mod.lessons[0].id);
  }

  const columnProps = {
    snap,
    onOpen,
    openPractice,
    openCheckpoint,
    openLab,
    openStudy,
    reviewCards,
    today,
  };

  return (
    <main className="mx-auto min-h-dvh w-full max-w-[var(--container-max)] px-4 pb-28 pt-6 sm:px-6">
      <header className="anim-fade flex items-end justify-between gap-3">
        <div>
          <p className="label-mono text-text-muted">FORGE MAP · FR-020</p>
          <h1 className="text-2xl font-bold tracking-tight">The spine</h1>
        </div>
        <span className="label-mono text-[10px] text-text-muted">content v{contentVersion}</span>
      </header>

      <section className="relative mt-5 overflow-hidden border border-hairline bg-surface-1">
        <GridUnderlay className="opacity-30" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="label-mono text-text-muted">SMART NEXT · RECOMMENDED ACTION</p>
            {next.kind === "branch" ? <Tag tone="warning">BRANCH OFFER</Tag> : undefined}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-lg font-bold tracking-tight">{next.title}</h2>
              <p className="mt-1 text-sm text-text-secondary">{next.reason}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (next.kind === "gate") {
                  const mod = modules.find((m) => m.id === next.moduleId);
                  if (mod && next.moduleId) openCheckpoint(next.moduleId);
                } else if (next.kind === "lesson" || next.kind === "branch") {
                  if (next.moduleId && next.lessonId) openLesson(next.moduleId, next.lessonId);
                } else {
                  showToast("No unlocked lesson remains — more content is being forged.", "info");
                }
              }}
              className={`flex items-center gap-2 border px-4 py-2.5 text-sm font-semibold transition-colors ${
                next.kind === "complete"
                  ? "border-hairline text-text-muted"
                  : "border-ink bg-ink text-white"
              }`}
            >
              {next.kind === "complete" ? "All forged" : "Continue"}
              {next.kind === "complete" ? null : <ArrowRight className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </section>

      <section className="anim-fade relative mt-6 overflow-hidden border border-hairline bg-surface-1">
        <GridUnderlay className="opacity-20" />
        <div className="relative overflow-x-auto px-4 py-5 sm:px-6">
          <div className="mx-auto" style={{ minWidth: 1180 }}>
            <div className="flex items-center gap-4">
              <p className="label-mono text-[10px] text-text-muted">LEGEND</p>
              <span className="flex items-center gap-1.5 text-[10px] text-text-secondary">
                <span className="size-2 rounded-full border border-hairline-strong" /> LOCKED
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-text-secondary">
                <span className="size-2 rounded-full" style={{ background: "var(--p-brand)" }} />
                READY
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-text-secondary">
                <span className="size-2 rounded-full border-2 border-brand" /> ACTIVE
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-text-secondary">
                <span className="size-2 rounded-full bg-[var(--status-success)]" /> FORGED
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-text-secondary">
                <span className="size-2 rotate-45 bg-[var(--status-warning)]" /> GATE
              </span>
              <span className="label-mono ml-auto hidden text-[10px] text-text-muted sm:block">
                THE TRACE · A NODE, A GATE, A ROAD
              </span>
            </div>

            <p className="label-mono mt-5 text-[10px] text-text-muted">
              CORE SPINE · T1 → T2 → T3 → T4
            </p>
            <div className="mt-4 flex items-start gap-1.5">
              {coreTracks.map((tr, i) => (
                <div key={tr.id} className="flex items-start gap-1.5">
                  <TrackColumn tr={tr} kind="core" {...columnProps} />
                  {i < coreTracks.length - 1 && <Road />}
                </div>
              ))}
            </div>

            <div className="mt-9 flex items-center gap-3 border-t border-dashed border-hairline-strong pt-5">
              <GitFork className="size-4 shrink-0 text-brand" aria-hidden="true" />
              <p className="label-mono text-[10px] text-text-muted">
                BRANCH FORK · AFTER THE CORE SPINE
              </p>
              <span className="h-px flex-1 border-t border-dashed border-hairline-strong" />
            </div>
            <div className="mt-5 flex items-start gap-1.5">
              {branchTracks.map((tr, i) => (
                <div key={tr.id} className="flex items-start gap-1.5">
                  <TrackColumn tr={tr} kind="branch" {...columnProps} />
                  {i < branchTracks.length - 1 && <Road />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-8 flex items-center justify-between border-t border-hairline pt-4">
        <p className="label-mono text-[10px] text-text-muted">
          mastery floor 75% · best-of · retry is free
        </p>
        <Hammer className="size-4 text-text-muted" aria-hidden="true" />
      </footer>
    </main>
  );
}