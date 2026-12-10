"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  GraduationCap,
  ListChecks,
  Lock,
  PackageCheck,
  PenLine,
  Send,
  Sparkles,
  Star,
} from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Tag } from "@/lib/ui/Tag";
import { PROJECTS, CAPSTONE_KITS } from "@/content";
import { useViewStore } from "@/lib/state/useViewStore";
import { useProjectsStore } from "@/lib/state/useProjectsStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { useGeminiStore } from "@/lib/state/useGeminiStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import {
  projectUnlock,
  gradeProjectRubic,
  type GradeOutcome,
} from "@/lib/domain/projects";
import { getModule } from "@/content";
import { PROJECT_XP } from "@/lib/domain/xp";
import { llmComplete, DEFAULT_DAILY_BUDGET } from "@/lib/llm/service";
import { defaultRegistry } from "@/lib/llm/registry";
import { isRestrictedRegion } from "@/lib/llm/cloudGeminiProvider";
import type { Llm11Value } from "@/lib/llm/types";
import type { AcademyProject } from "@/types";

const SCALE = [1, 2, 3, 4] as const;

function missingGates(p: AcademyProject) {
  const passed = useProgressStore.getState().passedCheckpoints;
  const submitted = useProjectsStore.getState().submittedIds();
  const state = projectUnlock(
    p,
    { passedCheckpoints: passed, submitted },
    (mid) => getModule(mid)?.checkpoint?.id ?? null,
  );
  return {
    state,
    needModules: p.prereqModuleIds.filter(
      (mid) => !passed.includes(getModule(mid)?.checkpoint?.id ?? mid),
    ),
    needProjects: (p.prereqProjectIds ?? []).filter((pid) => !submitted.includes(pid)),
  };
}

export function ProjectDetailScreen() {
  const projectRef = useViewStore((s) => s.project);
  const closeProject = useViewStore((s) => s.closeProject);
  const showToast = useViewStore((s) => s.showToast);
  const startLevelUp = useViewStore((s) => s.startLevelUp);
  const submitProject = useProjectsStore((s) => s.submitProject);
  const submissionFor = useProjectsStore((s) => s.submissionFor);
  const recordXp = useGamificationStore((s) => s.recordXp);
  const registerActivity = useGamificationStore((s) => s.registerActivity);

  const project = projectRef
    ? PROJECTS.find((p) => p.id === projectRef.projectId)
    : undefined;
  const kit = project?.capstoneKitId
    ? CAPSTONE_KITS.find((k) => k.id === project.capstoneKitId)
    : undefined;

  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [scores, setScores] = useState<Record<string, number>>({});
  const [pasted, setPasted] = useState("");
  const gemini = useGeminiStore();
  const [regionRestricted] = useState(() => {
    try {
      return isRestrictedRegion(Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch {
      return false;
    }
  });
  const [aiRows, setAiRows] = useState<Llm11Value | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiNote, setAiNote] = useState<string | null>(null);
  const aiAbort = useRef<AbortController | null>(null);

  useEffect(() => () => aiAbort.current?.abort(), []);

  const aiOn =
    gemini.enabled && gemini.acked && gemini.apiKey.length > 0 && !regionRestricted;

  async function askAiFeedback() {
    if (!project || aiBusy) return;
    const controller = new AbortController();
    aiAbort.current = controller;
    setAiBusy(true);
    setAiNote(null);
    try {
      const result = await llmComplete(
        "llm-11",
        {
          projectId: project.id,
          projectTitle: project.title,
          brief: project.brief,
          rubric: project.rubric.map((r) => ({
            criterion: r.criterion,
            weight: r.weight,
            pass: r.pass,
            excellent: r.excellent,
          })),
          artifact: pasted,
        },
        {
          registry: defaultRegistry,
          config: () => ({
            cloud: aiOn,
            apiKey: gemini.apiKey,
            model: gemini.model,
            dailyBudget: DEFAULT_DAILY_BUDGET,
          }),
          signal: controller.signal,
          resolveTimezone: () => Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
      );
      if (result.ok) {
        setAiRows(result.value);
        setAiNote(
          result.provider === "cloud-gemini"
            ? result.cached
              ? "Cloud draft (cached)"
              : "Cloud draft"
            : "Built-in guidance",
        );
      } else {
        setAiRows(null);
        setAiNote(result.reason === "unavailable" ? "unavailable" : `unavailable (${result.reason})`);
      }
    } finally {
      setAiBusy(false);
    }
  }

  const submission = project ? submissionFor(project.id) : undefined;
  const grade: GradeOutcome | null =
    project && Object.keys(scores).length > 0 ? gradeProjectRubic(project, scores) : null;

  if (!project) {
    return (
      <main className="mx-auto grid min-h-dvh w-full max-w-2xl place-items-center px-4">
        <div className="text-center">
          <p className="label-mono text-text-muted">PROJECT NOT FOUND</p>
          <Button className="mt-6" onClick={closeProject}>
            Back to the ladder
          </Button>
        </div>
      </main>
    );
  }

  const gate = missingGates(project);
  const p = project;
  const allChecked = p.checklist.every((c) => checked[c]);
  const allScored = p.rubric.every((c) => scores[c.id] != null);

  function submit() {
    if (!pasted.trim()) {
      showToast("Paste in the deliverable you built — that proof is the submission.", "error");
      return;
    }
    if (!allChecked) {
      showToast("Tick every checklist box you honestly verified.", "error");
      return;
    }
    if (!allScored) return;
    const result = submitProject({
      project: p,
      checklist: p.checklist.filter((c) => checked[c]),
      rubricScores: scores,
      pasted,
      model: "self-reported",
      verifiedAt: new Date().toISOString(),
    });
    if (!result) {
      showToast("Gates or rubric bar not passed — review before submitting.", "error");
      return;
    }
    const xp = recordXp(PROJECT_XP);
    registerActivity();
    showToast(`${p.id} submitted · +${PROJECT_XP} XP`, "success");
    if (xp.leveled) startLevelUp();
    closeProject();
  }

  const locked = gate.state !== "ready";

  return (
    <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-28 pt-6 sm:px-6">
      <header className="anim-fade flex items-center gap-3">
        <button
          type="button"
          onClick={closeProject}
          aria-label="Back to the ladder"
          className="border border-hairline-strong p-2 text-ink transition-colors hover:border-ink"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
        <div>
          <p className="label-mono text-[10px] text-text-muted">
            {project.trackId} · {project.stage === "capstone" ? "CAPSTONE" : "MID-TRACK"} · {project.id}
          </p>
          <h1 className="text-xl font-bold tracking-tight">{project.title}</h1>
        </div>
      </header>

      {locked ? (
        <div className="anim-rise mt-6 border border-hairline bg-surface-1 p-6">
          <div className="flex items-center gap-2">
            <Lock className="size-4 text-text-muted" aria-hidden="true" />
            <p className="label-mono text-[10px] text-text-muted">PROJECT LOCKED — GATES UP FIRST</p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.brief}</p>
          {gate.needModules.length > 0 && (
            <div className="mt-5">
              <p className="label-mono mb-2 text-[10px] text-text-muted">MISSING CHECKPOINT GATES</p>
              <ul className="space-y-1.5">
                {gate.needModules.map((mid) => (
                  <li key={mid} className="label-mono text-[11px] text-text-primary">
                    {mid.toUpperCase()}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {gate.needProjects.length > 0 && (
            <div className="mt-4">
              <p className="label-mono mb-2 text-[10px] text-text-muted">MISSING PROJECT PREREQS</p>
              <ul className="space-y-1.5">
                {gate.needProjects.map((pid) => (
                  <li key={pid} className="label-mono text-[11px] text-text-primary">
                    {pid}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-5 text-sm text-text-secondary">
            Finish the track gates (and any capstone prerequisites) up the ladder, then this project unlocks.
          </p>
          <Button className="mt-5" variant="secondary" onClick={closeProject}>
            Back to the ladder
          </Button>
        </div>
      ) : submission ? (
        <div className="anim-rise mt-6 border border-hairline bg-surface-1 p-6">
          <div className="flex items-center gap-2">
            <PackageCheck className="size-4 text-[var(--status-success)]" aria-hidden="true" />
            <p className="label-mono text-[10px] text-text-muted">SUBMITTED</p>
          </div>
          <p className="label-mono mt-2 text-[10px] text-text-muted">{submission.provenance}</p>
          <p className="mt-4 text-sm text-text-secondary">
            {project.stage === "capstone"
              ? "This capstone clears the graduation bar for its track. Your portfolio spine card is checked."
              : "This mid-track project is banked. The capstone later in the track reuses these skills."}
          </p>
          <Button className="mt-5" variant="secondary" onClick={closeProject}>
            Back to the ladder
          </Button>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <section className="anim-rise">
            <p className="text-sm leading-relaxed text-text-primary">{project.brief}</p>
            {kit ? (
              <div className="mt-4 border border-hairline bg-surface-1 p-4">
                <p className="flex flex-wrap items-center gap-2">
                  <GraduationCap className="size-4 text-brand" aria-hidden="true" />
                  <span className="label-mono text-[10px] text-text-muted">
                    CAPSTONE KIT · {kit.version}
                  </span>
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  <span className="font-semibold text-ink">{kit.persona}</span> · {kit.dataset}
                </p>
                <ul className="mt-3 space-y-1">
                  {kit.slos.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-text-secondary">
                      <Check className="mt-0.5 size-3 shrink-0 text-[var(--status-success)]" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="label-mono mt-3 text-[10px] text-text-muted">
                  kit rotates quarterly · verified {kit.verifiedAt}
                </p>
              </div>
            ) : null}
          </section>

          <section className="anim-rise">
            <div className="flex items-center gap-2">
              <PenLine className="size-4 text-brand" aria-hidden="true" />
              <h2 className="label-mono text-[10px] text-text-muted">BUILD IT · YOUR PROOF</h2>
            </div>
            <p className="mt-2 text-sm text-text-secondary">{project.submissionPrompt}</p>
            <textarea
              value={pasted}
              onChange={(e) => setPasted(e.target.value)}
              spellCheck={false}
              rows={6}
              aria-label="Your deliverable proof"
              placeholder="Drop the artifact you actually built — script, eval, dataset, deployed URL — the more concrete the better."
              className="mt-3 w-full resize-y border border-hairline bg-surface-0 p-3 text-sm text-ink outline-none focus:border-hairline-strong"
            />
          </section>

          <section className="anim-rise">
            <div className="flex items-center gap-2">
              <ListChecks className="size-4 text-brand" aria-hidden="true" />
              <h2 className="label-mono text-[10px] text-text-muted">CHECKLIST · VERIFY EACH</h2>
            </div>
            <div className="mt-3 space-y-2">
              {project.checklist.map((c) => (
                <label
                  key={c}
                  className="flex cursor-pointer items-start gap-3 border border-hairline bg-surface-1 p-3 text-sm text-text-primary transition-colors hover:border-hairline-strong"
                >
                  <input
                    type="checkbox"
                    checked={checked[c] ?? false}
                    onChange={(e) => setChecked((x) => ({ ...x, [c]: e.target.checked }))}
                    className="mt-0.5 size-4 accent-[var(--brand)]"
                  />
                  <span>{c}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="anim-rise">
            <div className="flex items-center gap-2">
              <Star className="size-4 text-brand" aria-hidden="true" />
              <h2 className="label-mono text-[10px] text-text-muted">SELF-RUBRIC · HONEST SCORES</h2>
            </div>
            <div className="mt-3 space-y-3">
              {project.rubric.map((c) => (
                <div key={c.id} className="border border-hairline bg-surface-1 p-3">
                  <p className="text-sm font-semibold">
                    {c.criterion}
                    <span className="label-mono ml-2 text-[10px] text-text-muted">w {Math.round(c.weight * 100)}%</span>
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">
                    <span className="font-semibold text-text-primary">Pass — </span>
                    {c.pass}
                  </p>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    <span className="font-semibold text-text-primary">Great — </span>
                    {c.excellent}
                  </p>
                  <div className="mt-2 flex gap-2" role="radiogroup" aria-label={`Rubric score for ${c.criterion}`}>
                    {SCALE.map((n) => {
                      const selected = scores[c.id] === n;
                      return (
                        <button
                          key={n}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setScores((x) => ({ ...x, [c.id]: n }))}
                          className={`label-mono h-9 flex-1 border text-[11px] transition-colors ${
                            selected
                              ? "border-brand bg-brand/10 text-ink"
                              : "border-hairline bg-surface-0 text-text-secondary hover:border-hairline-strong"
                          }`}
                        >
                          {n}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {grade && allScored ? (
            <div className="anim-rise flex flex-wrap items-center gap-3 border border-hairline bg-surface-1 p-4">
              <p className="label-mono text-[10px] text-text-muted">LIVE GRADE</p>
              <span
                className={`label-mono text-lg font-bold ${
                  grade.passes ? "text-[var(--status-success)]" : "text-[var(--status-warning)]"
                }`}
              >
                {grade.overall.toFixed(2)}
              </span>
              {grade.rows.some((r) => r.score < 2) && (
                <Tag tone="error">
                  min under 2.00 (
                  {grade.rows.filter((r) => r.score < 2).map((r) => r.criterion.toUpperCase()).join(", ")})
                </Tag>
              )}
              <p className="text-xs text-text-secondary">
                bar: overall ≥ 3.00 · no score under 2.00
              </p>
            </div>
          ) : null}

          <div className="anim-rise border border-hairline bg-surface-1 p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-text-muted" aria-hidden="true" />
              <p className="label-mono text-[10px] text-text-muted">
                RUBRIC FEEDBACK · LLM-11 — DRAFT ONLY · MAY BE WRONG
              </p>
            </div>
            <p className="label-mono mt-1 text-[10px] text-text-muted">
              award {PROJECT_XP} XP on verified submission
            </p>

            {aiOn ? (
              <>
                {aiRows ? (
                  <div className="mt-3 space-y-2 border-t border-hairline pt-3">
                    {aiRows.rows.map((row, i) => (
                      <div key={i} className="border border-hairline bg-surface-0 p-3">
                        <p className="flex items-center justify-between text-sm">
                          <span className="font-semibold">{row.criterion}</span>
                          <span className="label-mono text-[11px] text-text-muted">{row.score}/4</span>
                        </p>
                        {row.quote ? (
                          <p className="mt-1 border-l-2 border-hairline-strong pl-2 text-xs italic text-text-secondary">
                            “{row.quote}”
                          </p>
                        ) : null}
                        <p className="mt-1 text-xs text-text-secondary">{row.note}</p>
                      </div>
                    ))}
                    <p className="label-mono text-[10px] text-text-muted">{aiRows.overallNote}</p>
                  </div>
                ) : null}
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-hairline pt-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={aiBusy || !pasted.trim()}
                    onClick={() => void askAiFeedback()}
                    leadingIcon={<Sparkles className="size-4" aria-hidden="true" />}
                  >
                    {aiBusy ? "Reading…" : aiRows ? "Re-read draft" : "Draft a reading"}
                  </Button>
                  {aiNote ? <Tag tone="neutral">{aiNote}</Tag> : null}
                </div>
                <p className="mt-2 text-[11px] text-text-muted">
                  Assistive draft only — grades, bar and XP stay deterministic.
                </p>
              </>
            ) : (
              <p className="mt-2 text-xs text-text-secondary">
                AI draft readings need an optional Gemini key (Settings · AI Assist).
                Without it you self-grade against the rubric, which is always authoritative.
              </p>
            )}
          </div>

          <Button
            className="w-full"
            size="lg"
            disabled={!allChecked || !allScored || !pasted.trim()}
            onClick={submit}
            trailingIcon={<Send className="size-4" aria-hidden="true" />}
          >
            Submit {project.id}
          </Button>
        </div>
      )}
    </main>
  );
}