"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  Eye,
  Lightbulb,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Card } from "@/lib/ui/Card";
import { Tag } from "@/lib/ui/Tag";
import { getModule, getPractices } from "@/content";
import { useViewStore } from "@/lib/state/useViewStore";
import { useReviewStore } from "@/lib/state/useReviewStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { useGeminiStore } from "@/lib/state/useGeminiStore";
import { flushWrites } from "@/lib/storage/zustand";
import { attemptSeed, makeVariant, type Variant } from "@/lib/domain/variants.ts";
import { baseSeedFor, gradeItem, type GradeResult } from "@/lib/domain/grading.ts";
import { revealHintIndex } from "@/lib/domain/hints.ts";
import { llmComplete, DEFAULT_DAILY_BUDGET } from "@/lib/llm/service";
import { defaultRegistry } from "@/lib/llm/registry";
import { isRestrictedRegion } from "@/lib/llm/cloudGeminiProvider";
import type { QuizItem } from "@/types";

const XP_PER_SOLVE = 15;

interface Run {
  item: QuizItem;
  attempt: number;
  wrong: number;
  selected: number[];
  fillText: string;
  lastGrade: GradeResult | null;
  solved: boolean;
  xpGranted: boolean;
  revealed: [boolean, boolean];
}

function freshRun(item: QuizItem): Run {
  return {
    item,
    attempt: 0,
    wrong: 0,
    selected: [],
    fillText: "",
    lastGrade: null,
    solved: false,
    xpGranted: false,
    revealed: [false, false],
  };
}

function variantFor(run: Run): Variant {
  return makeVariant(run.item, attemptSeed(baseSeedFor(run.item), run.attempt));
}

export function PracticeScreen() {
  const practiceRef = useViewStore((s) => s.practice);
  const closePractice = useViewStore((s) => s.closePractice);
  const showToast = useViewStore((s) => s.showToast);
  const startLevelUp = useViewStore((s) => s.startLevelUp);
  const recordXp = useGamificationStore((s) => s.recordXp);
  const registerActivity = useGamificationStore((s) => s.registerActivity);
  const recordPracticeAnswer = useReviewStore((s) => s.recordPracticeAnswer);
  const spendRewatch = useReviewStore((s) => s.spendRewatch);
  const rewatchBudget = useReviewStore((s) => s.rewatchBudget);

  const mod = practiceRef ? getModule(practiceRef.moduleId) : undefined;
  const basePractices = useMemo(() => getPractices(mod?.id ?? ""), [mod?.id]);

  const [runs, setRuns] = useState<Run[]>(() => basePractices.map(freshRun));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [activityLogged, setActivityLogged] = useState(false);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gemini = useGeminiStore();
  const [regionRestricted] = useState(() => {
    try {
      return isRestrictedRegion(Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch {
      return false;
    }
  });
  const [aiExplain, setAiExplain] = useState<string | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const aiAbort = useRef<AbortController | null>(null);

  const aiOn =
    gemini.enabled && gemini.acked && gemini.apiKey.length > 0 && !regionRestricted;

  useEffect(() => () => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    aiAbort.current?.abort();
  }, []);

  const run = runs[index];
  const variant = run ? variantFor(run) : null;
  const total = runs.length;

  if (!mod || runs.length === 0) {
    return (
      <main className="mx-auto grid min-h-dvh w-full max-w-2xl place-items-center px-4">
        <div className="text-center">
          <p className="label-mono text-text-muted">NO PRACTICE LOADED</p>
          <p className="mt-2 text-text-secondary">This module has no practice items yet.</p>
          <Button className="mt-6" onClick={closePractice}>
            Back to the map
          </Button>
        </div>
      </main>
    );
  }

  function patch(next: Partial<Run> | ((r: Run) => Partial<Run>)) {
    setRuns((rs) =>
      rs.map((r, i) =>
        i === index ? { ...r, ...(typeof next === "function" ? next(r) : next) } : r,
      ),
    );
  }

  function shuffleRetry() {
    patch((r) => ({ attempt: r.attempt + 1, selected: [], fillText: "" }));
  }

  function submit() {
    if (!run || !variant || !mod) return;
    const input: number | number[] | string =
      run.item.kind === "fill" ? run.fillText : run.selected;
    const grade = gradeItem(run.item, variant, input);
    const isFirstCorrectOfItem = !run.solved && grade.correct;
    patch((r) => ({
      lastGrade: grade,
      solved: grade.correct || r.solved,
      wrong: grade.correct ? r.wrong : r.wrong + 1,
    }));
    if (isFirstCorrectOfItem) {
      const xp = recordXp(XP_PER_SOLVE);
      recordPracticeAnswer({ practiceId: run.item.id, moduleId: mod.id });
      if (!activityLogged) {
        registerActivity();
        setActivityLogged(true);
      }
      setRuns((rs) =>
        rs.map((r, i) =>
          i === index ? { ...r, lastGrade: grade, solved: true, xpGranted: true } : r,
        ),
      );
      if (xp.granted > 0 && xp.leveled) {
        showToast(`Level ${xp.level}!`, "success");
        startLevelUp();
      }
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
      advanceTimer.current = setTimeout(() => {
        if (index + 1 >= total) {
          setFinished(true);
        } else {
          setIndex((i) => i + 1);
        }
      }, 900);
    }
  }

  function revealHint(hintIdx: 0 | 1) {
    if (run.revealed[hintIdx]) return;
    if (hintIdx === 1 && !spendRewatch()) {
      showToast("No rewatch tokens left — forge artifacts to earn more.", "info");
      return;
    }
    patch((r) => {
      const revealed: [boolean, boolean] = [r.revealed[0], r.revealed[1]];
      revealed[hintIdx] = true;
      return { revealed };
    });
  }

  function quit() {
    void flushWrites();
    closePractice();
  }

  async function explainMistake() {
    if (!run || !variant || aiBusy) return;
    const controller = new AbortController();
    aiAbort.current = controller;
    setAiBusy(true);
    try {
      const chosen =
        run.item.kind === "fill"
          ? run.fillText || "(left blank)"
          : run.selected.map((p) => variant.options[p]?.text).filter(Boolean).join("; ") ||
            "(nothing selected)";
      const result = await llmComplete(
        "llm-04",
        {
          prompt: run.item.prompt,
          chosen,
          authoredExplanation: run.item.explode,
          authoredHint: run.item.hints[0],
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
      setAiExplain(result.ok ? result.value.explanation : run.item.explode);
    } finally {
      setAiBusy(false);
    }
  }

  function restart() {
    setRuns(basePractices.map(freshRun));
    setIndex(0);
    setFinished(false);
  }

  const hintAvailable = run ? revealHintIndex(run.wrong, rewatchBudget) : null;

  return (
    <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 py-4 sm:py-6">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={quit}
          aria-label="Quit practice"
          className="grid size-9 place-items-center border border-hairline hover:border-hairline-strong"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <p className="label-mono text-text-muted">{mod.id.toUpperCase()} · PRACTICE</p>
          <h1 className="truncate text-lg font-bold tracking-tight">{mod.title}</h1>
        </div>
        <span className="ml-auto flex shrink-0 items-center gap-2">
          <Tag tone="brand">+{XP_PER_SOLVE} XP</Tag>
          <Tag tone={rewatchBudget > 0 ? "info" : "neutral"}>
            <Eye className="mr-1 inline size-3.5" aria-hidden="true" /> {rewatchBudget}
          </Tag>
        </span>
      </header>

      {!finished ? (
        <>
          <div
            className="mt-6 flex items-center gap-2"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={index + (run?.solved ? 1 : 0)}
            aria-label="Practice progress"
          >
            <span className="label-mono text-[10px] text-text-muted">
              {Math.min(index + 1, total)}/{total}
            </span>
            <div className="flex flex-1 gap-1">
              {runs.map((r, i) => (
                <span
                  key={r.item.id}
                  className={`h-1.5 flex-1 transition-colors ${
                    r.solved
                      ? "bg-[var(--status-success)]"
                      : i < index
                        ? "bg-hairline-strong"
                        : i === index
                          ? "bg-brand"
                          : "bg-surface-3"
                  }`}
                />
              ))}
            </div>
          </div>

          <section className="mt-5">
            <p className="label-mono text-[10px] text-text-muted">
              {run.item.kind.toUpperCase()} · BLOOM {run.item.bloom}
              {run.attempt > 0 && <span> · ATTEMPT {run.attempt + 1}</span>}
            </p>
            <h2 className="mt-2 text-xl font-bold leading-snug tracking-tight">
              {run.item.prompt}
            </h2>

            {variant && (
              <QuizChooser
                run={run}
                variant={variant}
                onChange={patch}
              />
            )}

            {run.revealed.some(Boolean) && (
              <div className="mt-4 space-y-2">
                {run.revealed[0] && (
                  <p className="border-l-2 border-brand bg-brand-soft/40 p-3 text-sm text-text-secondary">
                    <Lightbulb className="mr-2 inline size-4 text-brand" aria-hidden="true" />
                    {run.item.hints[0]}
                  </p>
                )}
                {run.revealed[1] && (
                  <p className="border-l-2 border-[var(--status-warning)] bg-surface-2 p-3 text-sm text-text-secondary">
                    <Lightbulb className="mr-2 inline size-4 text-[var(--status-warning)]" aria-hidden="true" />
                    {run.item.hints[1]}
                  </p>
                )}
              </div>
            )}

            {run.lastGrade && (
              <FeedbackBar grade={run.lastGrade} explode={run.item.explode} />
            )}

            {run.lastGrade && !run.lastGrade.correct && aiOn && (
              <div className="anim-rise border border-hairline bg-surface-1 p-3">
                {aiExplain ? (
                  <>
                    <p className="label-mono text-[10px] text-text-muted">
                      AI·ASSIST · MAY BE WRONG · LLM-04
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {aiExplain}
                    </p>
                  </>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => void explainMistake()}
                    disabled={aiBusy}
                  >
                    <Sparkles className="size-4" aria-hidden="true" />
                    {aiBusy ? "Explaining…" : "Explain why I got it wrong (AI)"}
                  </Button>
                )}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                variant="brand"
                onClick={submit}
                disabled={run.solved}
                leadingIcon={run.solved ? <Check className="size-4" aria-hidden="true" /> : <Sparkles className="size-4" aria-hidden="true" />}
              >
                {run.solved ? "Solved" : "Check"}
              </Button>
              {!run.solved && run.wrong >= 1 ? (
                <Button
                  variant="secondary"
                  onClick={shuffleRetry}
                  leadingIcon={<RefreshCw className="size-4" aria-hidden="true" />}
                >
                  Shuffle & retry
                </Button>
              ) : null}
              {!run.solved && hintAvailable !== null ? (
                <Button variant="ghost" size="sm" onClick={() => revealHint((hintAvailable - 1) as 0 | 1)}>
                  <Lightbulb className="size-4" aria-hidden="true" />
                  Hint {hintAvailable}
                  {hintAvailable === 2 && (
                    <>
                      <Eye className="size-3.5" aria-hidden="true" /> 1
                    </>
                  )}
                </Button>
              ) : null}
            </div>
          </section>
        </>
      ) : (
        <SessionSummary
          runs={runs}
          modTitle={mod.title}
          onRestart={restart}
          onQuit={quit}
        />
      )}
    </main>
  );
}

function FeedbackBar({ grade, explode }: { grade: GradeResult; explode: string }) {
  return (
    <div
      className={`mt-4 border-l-2 p-3 text-sm ${
        grade.correct
          ? "border-[var(--status-success)] bg-[var(--p-success-soft)]"
          : "border-[var(--status-error)] bg-[var(--p-error-soft)]"
      }`}
    >
      <p className={`font-semibold ${grade.correct ? "text-[var(--status-success)]" : "text-[var(--status-error)]"}`}>
        {grade.correct ? "Correct" : "Not quite"}
        {grade.max > 1 ? ` · ${grade.score}/${grade.max}` : ""}
      </p>
      <p className="mt-1 text-text-secondary">{explode}</p>
    </div>
  );
}

interface ChooserProps {
  run: Run;
  variant: Variant;
  onChange(_: Partial<Run> | ((r: Run) => Partial<Run>)): void;
}

function QuizChooser({ run, variant, onChange }: ChooserProps) {
  const kind = run.item.kind;
  if (kind === "fill") {
    return (
      <input
        value={run.fillText}
        onChange={(e) => onChange({ fillText: e.target.value })}
        disabled={run.solved}
        placeholder="Type your answer…"
        aria-label="Your answer"
        className="mt-4 w-full border border-hairline bg-surface-1 p-3 text-base focus:border-brand focus:outline-none"
      />
    );
  }

  const toggle = (p: number) =>
    onChange((r) => {
      if (kind === "mcq") return { selected: [p] };
      const has = r.selected.includes(p);
      return {
        selected: has ? r.selected.filter((x) => x !== p) : [...r.selected, p],
      };
    });

  const opts = variant.options;

  if (kind === "order") {
    const placed = new Set(run.selected);
    const remaining = opts.map((_, p) => p).filter((p) => !placed.has(p));
    return (
      <div className="mt-4">
        {run.selected.length > 0 && (
          <div className="mb-3">
            <p className="label-mono mb-1.5 text-[10px] text-text-muted">YOUR SEQUENCE</p>
            <div className="flex flex-wrap gap-2">
              {run.selected.map((p, slot) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => toggle(p)}
                  disabled={run.solved}
                  className={`flex items-center gap-2 border px-3 py-2 text-sm ${
                    run.lastGrade && slot < run.lastGrade.score
                      ? "border-[var(--status-success)] text-[var(--status-success)]"
                      : "border-ink bg-ink text-white"
                  }`}
                >
                  <span className="label-mono text-[10px] opacity-70">{slot + 1}</span>
                  {opts[p].text}
                  {!run.solved && <X className="size-3 opacity-60" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </div>
        )}
        <p className="label-mono mb-1.5 text-[10px] text-text-muted">TAP IN ORDER</p>
        <div className="flex flex-wrap gap-2">
          {remaining.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => toggle(p)}
              disabled={run.solved}
              className="border border-hairline-strong bg-surface-1 px-3 py-2 text-sm hover:border-ink"
            >
              {opts[p].text}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-2">
      {kind === "classify" && (
        <p className="label-mono text-[10px] text-text-muted">SELECT ALL THAT APPLY</p>
      )}
      {opts.map((o, p) => {
        const active = run.selected.includes(p);
        const chosenWrong = run.lastGrade !== null && Boolean(run.lastGrade) && run.selected.includes(p) && !o.correct;
        return (
          <button
            key={p}
            type="button"
            onClick={() => toggle(p)}
            disabled={run.solved}
            aria-pressed={active}
            className={[
              "flex w-full items-center justify-between gap-3 border px-3 py-3 text-left text-base transition-colors",
              run.solved
                ? o.correct
                  ? "border-[var(--status-success)] bg-[var(--p-success-soft)]"
                  : chosenWrong
                    ? "border-[var(--status-error)] bg-[var(--p-error-soft)]"
                    : "border-hairline"
                : active
                  ? "border-[var(--p-brand)] bg-brand-soft/40"
                  : "border-hairline bg-surface-1 hover:border-hairline-strong",
            ].join(" ")}
          >
            <span>{o.text}</span>
            {active && <Check className="size-4 shrink-0 text-brand" aria-hidden="true" />}
            {run.solved && o.correct && (
              <Check className="size-4 shrink-0 text-[var(--status-success)]" aria-hidden="true" />
            )}
            {run.solved && chosenWrong && (
              <X className="size-4 shrink-0 text-[var(--status-error)]" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}

function SessionSummary({
  runs,
  modTitle,
  onRestart,
  onQuit,
}: {
  runs: Run[];
  modTitle: string;
  onRestart(): void;
  onQuit(): void;
}) {
  const solved = runs.filter((r) => r.solved).length;
  const xp = solved * XP_PER_SOLVE;
  return (
    <section className="mt-10">
      <Card eyebrow="SESSION COMPLETE" title={`${modTitle} — practice`} accent>
        <div className="mt-4 flex items-end gap-6">
          <div>
            <p className="label-mono text-[10px] text-text-muted">SOLVED</p>
            <p className="text-3xl font-black tracking-tight">
              {solved}
              <span className="text-lg font-medium text-text-muted">/{runs.length}</span>
            </p>
          </div>
          <div>
            <p className="label-mono text-[10px] text-text-muted">EARNED</p>
            <p className="text-3xl font-black tracking-tight text-brand">+{xp} XP</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-text-secondary">
          Your answers were scheduled into the AI Forge review deck — they will resurface on
          the day they are due.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="brand" onClick={onRestart} leadingIcon={<RefreshCw className="size-4" aria-hidden="true" />}>
            Practice again
          </Button>
          <Button variant="secondary" onClick={onQuit}>
            Back to the map
          </Button>
        </div>
      </Card>
    </section>
  );
}