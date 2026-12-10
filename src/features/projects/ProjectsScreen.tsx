"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  Award,
  BarChart3,
  Check,
  FolderOpen,
  Lock,
  Rocket,
  ScrollText,
  Target,
} from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Card } from "@/lib/ui/Card";
import { Tag } from "@/lib/ui/Tag";
import { GridUnderlay } from "@/lib/ui/SectionLabel";
import { PROJECTS, CAPSTONE_KITS, KIT_ROTATION_NOTICE, QUESTS, modules, tracks, contentVersion } from "@/content";
import { useViewStore } from "@/lib/state/useViewStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { useProjectsStore } from "@/lib/state/useProjectsStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { projectUnlock, portfolioSummary, questDone } from "@/lib/domain/projects";
import { getModule } from "@/content";
import type { AcademyProject, CapstoneKit, TrackId } from "@/types";

const TOOLTIP_TRACK: TrackId[] = ["T1", "T2", "T3", "T4", "T5", "T6", "T7"];

const XpLineChart = dynamic(() => import("./charts").then((m) => m.XpLineChart), {
  ssr: false,
});
const MasteryBars = dynamic(() => import("./charts").then((m) => m.MasteryBars), {
  ssr: false,
});

type View = "ladder" | "portfolio" | "quests";

function kitFor(projectId: string): CapstoneKit | undefined {
  const p = PROJECTS.find((x) => x.id === projectId);
  return p?.capstoneKitId ? CAPSTONE_KITS.find((k) => k.id === p.capstoneKitId) : undefined;
}

function LadderView() {
  const openProject = useViewStore((s) => s.openProject);
  const showToast = useViewStore((s) => s.showToast);
  const passedCheckpoints = useProgressStore((s) => s.passedCheckpoints);
  const submitted = useProjectsStore((s) => s.submittedIds());
  const stateOf = (p: AcademyProject) =>
    projectUnlock(p, { passedCheckpoints, submitted }, (mid) => {
      const m = getModule(mid);
      return m?.checkpoint?.id ?? null;
    });

  return (
    <div className="space-y-6">
      {TOOLTIP_TRACK.map((tid) => {
        const tr = tracks.find((t) => t.id === tid);
        const projs = PROJECTS.filter((p) => p.trackId === tid);
        if (!tr || projs.length === 0) return null;
        return (
          <section key={tid}>
            <p className="label-mono mb-3 text-[10px] text-text-muted">
              {tid} · {tr.title.toUpperCase()} · PROJECT LADDER
            </p>
            <div className="space-y-3">
              {projs.map((p) => {
                const st = stateOf(p);
                const kit = kitFor(p.id);
                return (
                  <div key={p.id} className="border border-hairline bg-surface-1 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2">
                          <span className="label-mono text-[11px] text-brand">{p.id}</span>
                          {p.stage === "capstone" ? (
                            <Tag tone="warning">CAPSTONE</Tag>
                          ) : (
                            <Tag>MID-TRACK</Tag>
                          )}
                          {st === "done" ? <Tag tone="success">SUBMITTED</Tag> : null}
                        </p>
                        <h3 className="mt-1 text-base font-bold tracking-tight">{p.title}</h3>
                        <p className="mt-1 text-sm text-text-secondary">{p.demoSkill}</p>
                        <p className="mt-2 text-sm leading-relaxed text-text-primary">{p.brief}</p>
                        {kit && (
                          <p className="label-mono mt-2 text-[10px] text-text-muted">
                            kit {kit.version} · rotates quarterly
                          </p>
                        )}
                      </div>
                      <Button
                        variant={st === "ready" ? "primary" : st === "done" ? "ghost" : "secondary"}
                        size="sm"
                        onClick={() =>
                          st === "ready"
                            ? openProject(p.id)
                            : showToast(
                                st === "done" ? `${p.id} already submitted` : `${p.id} — gates up first`,
                                st === "done" ? "success" : "info",
                              )
                        }
                        leadingIcon={st === "ready" ? <FolderOpen className="size-4" aria-hidden="true" /> : <Lock className="size-4" aria-hidden="true" />}
                      >
                        {st === "ready" ? "Open" : st === "done" ? "Done" : "Locked"}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function PortfolioView() {
  const artifacts = useProgressStore((s) => s.artifacts);
  const passedCheckpoints = useProgressStore((s) => s.passedCheckpoints);
  const submissions = useProjectsStore((s) => s.submissions);
  const xpHistory = useGamificationStore((s) => s.xpHistory);
  const xpTotal = useGamificationStore((s) => s.xpTotal);

  const summary = portfolioSummary({
      passedCheckpoints,
      modules,
      submittedProjects: PROJECTS.filter((p) => submissions[p.id]),
      kits: CAPSTONE_KITS,
      moduleCheckpoint: (mid) => getModule(mid)?.checkpoint?.id ?? null,
    });

  const masteryOrder: Array<{ id: TrackId }> = TOOLTIP_TRACK.map((id) => ({ id } as { id: TrackId }));

  return (
    <div className="space-y-4">
      <Card eyebrow="GRADUATION BAR · FR-080" title="Portfolio spine">
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {summary.bars.map((b) => (
            <div
              key={b.label}
              className={`flex items-center justify-between border px-3 py-2.5 ${
                b.value ? "border-[var(--status-success)] bg-surface-0" : "border-hairline bg-surface-0/50"
              }`}
            >
              <span className="text-sm text-text-secondary">{b.label}</span>
              {b.value ? (
                <Check className="size-4 text-[var(--status-success)]" aria-hidden="true" />
              ) : (
                <span className="size-4 rounded-full border border-hairline-strong" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card eyebrow="PROGRESSION · LOCAL ONLY" title="XP over time">
        {xpHistory.length >= 2 ? (
          <div className="mt-3 h-40">
            <XpLineChart points={xpHistory} />
          </div>
        ) : (
          <p className="mt-3 text-sm text-text-secondary">
            Forge a few more proven outcomes and your cumulative XP line appears here ({xpTotal} XP so far).
          </p>
        )}
      </Card>

      <Card eyebrow="MASTERY BY TRACK" title="Per-track checkpoint mastery">
        {masteryOrder.some(({ id }) => (summary.trackMastery[id] ?? 0) > 0) ? (
          <div className="mt-3 h-44">
            <MasteryBars data={masteryOrder.map(({ id }) => ({ track: id, mastery: summary.trackMastery[id] ?? 0 }))} />
          </div>
        ) : (
          <p className="mt-3 text-sm text-text-secondary">
            Pass any checkpoint boss and the per-track bars fill with your real mastery.
          </p>
        )}
      </Card>

      <section>
        <p className="label-mono mb-3 text-[10px] text-text-muted">FORGED ARTIFACTS · {artifacts.length}</p>
        {artifacts.length === 0 ? (
          <p className="border border-hairline bg-surface-1 p-4 text-sm text-text-secondary">
            No artifacts forged yet — every lesson yields an artifact.
          </p>
        ) : (
          <div className="space-y-2">
            {artifacts.map((a) => (
              <div key={a.id} className="flex items-center justify-between border border-hairline bg-surface-1 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{a.title}</p>
                  <p className="label-mono text-[10px] text-text-muted">{a.moduleId.toUpperCase()}</p>
                </div>
                <Tag tone="success">ARTIFACT</Tag>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <p className="label-mono mb-3 text-[10px] text-text-muted">SUBMITTED PROJECTS · {Object.keys(submissions).length}</p>
        {Object.keys(submissions).length === 0 ? (
          <p className="border border-hairline bg-surface-1 p-4 text-sm text-text-secondary">
            No projects submitted yet — the ladder is open.
          </p>
        ) : (
          <div className="space-y-2">
            {Object.values(submissions).map((s) => {
              const p = PROJECTS.find((x) => x.id === s.projectId);
              return (
                <div key={s.projectId} className="border border-hairline bg-surface-1 p-3">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                    {p?.title ?? s.projectId}
                    {p?.stage === "capstone" ? <Tag tone="warning">CAPSTONE</Tag> : null}
                  </p>
                  <p className="label-mono mt-1 text-[10px] text-text-muted">{s.provenance}</p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function QuestsView() {
  const showToast = useViewStore((s) => s.showToast);
  const passedCheckpoints = useProgressStore((s) => s.passedCheckpoints);
  const artifacts = useProgressStore((s) => s.artifacts);
  const streak = useGamificationStore((s) => s.streakCount);
  const submitted = useProjectsStore((s) => s.submittedIds());
  return (
    <div className="space-y-3">
      <p className="text-sm text-text-secondary">
        Side-quests never gate the spine — they reward proven outcomes with a little extra XP.
      </p>
      {QUESTS.map((q) => {
        const done = questDone(q, {
          checkpoints: passedCheckpoints.length,
          artifacts: artifacts.length,
          streak,
          projects: submitted.length,
        });
        return (
          <div key={q.id} className="flex items-start justify-between gap-3 border border-hairline bg-surface-1 p-4">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2">
                <span className="label-mono text-[10px] text-brand">{q.family.toUpperCase()}</span>
                {done ? <Tag tone="success">EARNED</Tag> : null}
                <span className="label-mono text-[10px] text-text-muted">+{q.rewardXp} XP</span>
              </p>
              <h3 className="mt-1 text-sm font-bold tracking-tight">{q.title}</h3>
              <p className="mt-1 text-xs text-text-secondary">{q.prove}</p>
            </div>
            {done ? (
              <Check className="mt-1 size-4 shrink-0 text-[var(--status-success)]" aria-hidden="true" />
            ) : (
              <button
                type="button"
                onClick={() => showToast("Proven outcomes only — earn the need first.", "info")}
                className="label-mono shrink-0 text-[10px] uppercase tracking-wide text-text-muted hover:text-ink"
              >
                How?
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ProjectsScreen() {
  const [view, setView] = useState<View>("ladder");

  return (
    <main className="mx-auto min-h-dvh w-full max-w-[var(--container-max)] px-4 pb-28 pt-6 sm:px-6">
      <header className="anim-fade flex items-end justify-between gap-3">
        <div>
          <p className="label-mono text-text-muted">BUILD · FR-052/053/080</p>
          <h1 className="text-2xl font-bold tracking-tight">Projects, portfolio &amp; capstones</h1>
        </div>
        <span className="label-mono text-[10px] text-text-muted">content v{contentVersion}</span>
      </header>

      <div className="mt-5 flex gap-1 border border-hairline bg-surface-1 p-1" role="tablist" aria-label="Projects views">
        {(
          [
            { id: "ladder", label: "Ladder", icon: Rocket },
            { id: "portfolio", label: "Portfolio", icon: BarChart3 },
            { id: "quests", label: "Quests", icon: Award },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          const active = view === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setView(t.id)}
              className={`flex flex-1 items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-semibold transition-colors ${
                active ? "bg-ink text-white" : "text-text-secondary hover:text-ink"
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
              {t.label}
            </button>
          );
        })}
      </div>

      <section className="anim-rise mt-6">
        {view === "ladder" ? <LadderView /> : view === "portfolio" ? <PortfolioView /> : <QuestsView />}
      </section>

      {view === "ladder" && (
        <div className="relative mt-8 overflow-hidden border border-hairline bg-surface-1">
          <GridUnderlay className="opacity-30" />
          <div className="relative flex items-start gap-3 p-4">
            <ScrollText className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
            <p className="text-sm text-text-secondary">{KIT_ROTATION_NOTICE}</p>
          </div>
        </div>
      )}

      {view === "portfolio" && (
        <div className="mt-8 flex items-center gap-2 border-t border-hairline pt-4">
          <Target className="size-4 text-brand" aria-hidden="true" />
          <p className="label-mono text-[10px] text-text-muted">
            GRADUATION = a deployed, eval-backed, capstone-passing portfolio · local only, zero network
          </p>
        </div>
      )}

      <footer className="mt-4 flex items-center gap-2 pt-2">
        <BarChart3 className="size-4 text-text-muted" aria-hidden="true" />
        <p className="text-[11px] text-text-muted">
          Recharts renders client-side only — charts stay offline and lazy-loaded.
        </p>
      </footer>
    </main>
  );
}