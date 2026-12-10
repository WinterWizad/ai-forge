"use client";

import { useState } from "react";
import { ArrowLeft, Check, RotateCcw, Skull, Terminal, X } from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Card } from "@/lib/ui/Card";
import { Tag } from "@/lib/ui/Tag";
import { getCheckpoint, getModule } from "@/content";
import { useViewStore } from "@/lib/state/useViewStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { flushWrites } from "@/lib/storage/zustand";
import { makeVariant, type Variant } from "@/lib/domain/variants.ts";
import { checkpointSeeds, gradeCheckpoint, type CheckpointGrading } from "@/lib/domain/checkpoint.ts";
import type { Checkpoint, QuizItem } from "@/types";

const BOSS_XP = 80;

interface BossAnswer {
  sel: number[];
  fill: string;
}

export function CheckpointScreen() {
  const checkpointRef = useViewStore((s) => s.checkpoint);
  const closeCheckpoint = useViewStore((s) => s.closeCheckpoint);
  const showToast = useViewStore((s) => s.showToast);
  const startLevelUp = useViewStore((s) => s.startLevelUp);
  const recordXp = useGamificationStore((s) => s.recordXp);
  const registerActivity = useGamificationStore((s) => s.registerActivity);
  const passCheckpoint = useProgressStore((s) => s.passCheckpoint);
  const recordCheckpointAttempt = useProgressStore((s) => s.recordCheckpointAttempt);
  const passedCheckpoints = useProgressStore((s) => s.passedCheckpoints);
  const checkpointStats = useProgressStore((s) => s.checkpointStats);

  const mod = checkpointRef ? getModule(checkpointRef.moduleId) : undefined;
  const cp = checkpointRef ? getCheckpoint(checkpointRef.moduleId) : undefined;

  const alreadyPassed = cp ? passedCheckpoints.includes(cp.id) : false;
  const persistedAttempt = cp ? checkpointStats[cp.id]?.attempts ?? 0 : 0;

  const [attempt, setAttempt] = useState<number>(persistedAttempt);
  const [answers, setAnswers] = useState<BossAnswer[]>(() =>
    cp ? cp.items.map(() => ({ sel: [], fill: "" })) : [],
  );
  const [appText, setAppText] = useState("");
  const [report, setReport] = useState<CheckpointGrading | null>(null);
  const [activityLogged, setActivityLogged] = useState(false);

  if (!mod || !cp) {
    return (
      <main className="mx-auto grid min-h-dvh w-full max-w-2xl place-items-center px-4">
        <div className="text-center">
          <p className="label-mono text-text-muted">NO BOSS LOADED</p>
          <p className="mt-2 text-text-secondary">This module has no checkpoint yet.</p>
          <Button className="mt-6" onClick={closeCheckpoint}>
            Back to the map
          </Button>
        </div>
      </main>
    );
  }

  const seeds = checkpointSeeds(cp, attempt);
  const variants: Variant[] = cp.items.map((item, i) => makeVariant(item, seeds.seeds[i]));
  const bestRatio = checkpointStats[cp.id]?.bestRatio ?? null;
  const cpRef: Checkpoint = cp;

  const answeredCount = cp.items.filter((_, i) => {
    const a = answers[i];
    if (!a) return false;
    return cp.items[i].kind === "fill" ? a.fill.trim() !== "" : a.sel.length > 0;
  }).length;

  function patchAnswer(i: number, next: Partial<BossAnswer> | ((prev: BossAnswer) => Partial<BossAnswer>)) {
    setAnswers((as) =>
      as.map((a, k) => (k === i ? { ...a, ...(typeof next === "function" ? next(a) : next) } : a)),
    );
  }

  function submit() {
    const inputs: Array<number | number[] | string> = cpRef.items.map((item, i) =>
      item.kind === "fill" ? answers[i].fill : answers[i].sel,
    );
    const grade = gradeCheckpoint(cpRef, seeds, inputs, appText);
    recordCheckpointAttempt(cpRef.id, grade.ratio);
    setAttempt((a) => a + 1);
    if (grade.passed) {
      const firstPass = !alreadyPassed;
      if (firstPass) {
        const xp = recordXp(BOSS_XP);
        if (!activityLogged) {
          registerActivity();
          setActivityLogged(true);
        }
        if (xp.granted > 0 && xp.leveled) {
          showToast(`Level ${xp.level}!`, "success");
          startLevelUp();
        }
      }
      passCheckpoint(cpRef.id);
      void flushWrites();
      showToast(firstPass ? "Boss defeated — checkpoint passed!" : "Boss cleared again.", "success");
    }
    setReport(grade);
  }

  function retry() {
    setAnswers(cpRef.items.map(() => ({ sel: [], fill: "" })));
    setAppText("");
    setReport(null);
  }

  function quit() {
    void flushWrites();
    closeCheckpoint();
  }

  const floorPct = Math.round(cp.passBar * 100);

  return (
    <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 py-4 sm:py-6">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={quit}
          aria-label="Quit boss"
          className="grid size-9 place-items-center border border-hairline hover:border-hairline-strong"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <p className="label-mono text-text-muted">{mod.id.toUpperCase()} · BOSS</p>
          <h1 className="truncate text-lg font-bold tracking-tight">{cp.title}</h1>
        </div>
        <span className="ml-auto flex shrink-0 items-center gap-2">
          <Tag tone="brand">
            <Skull className="mr-1 inline size-3.5" aria-hidden="true" /> {BOSS_XP} XP
          </Tag>
          <Tag tone={bestRatio !== null && bestRatio >= cp.passBar ? "success" : "neutral"}>
            BEST {bestRatio !== null ? `${Math.round(bestRatio * 100)}%` : "—"}
          </Tag>
        </span>
      </header>

      {report ? (
        <BossReport
          grading={report}
          checkpointTitle={cp.title}
          items={cp.items}
          appLabel={cp.application ? "mini-app" : null}
          floorPct={floorPct}
          bestRatio={bestRatio}
          alreadyPassed={alreadyPassed}
          onRetry={retry}
          onQuit={quit}
        />
      ) : (
        <>
          <section className="mt-5 border border-hairline bg-surface-1 p-4">
            <p className="label-mono text-[10px] text-text-muted">ARRANGEMENT {attempt + 1} OF ∞ · PASS ≥ {floorPct}%</p>
            <p className="mt-2 text-sm text-text-secondary">
              The gate boss of this level. {cp.items.length} quiz items form the raw material, and the
              mini-app below proves you can produce output a verifier can grade. Every retry rolls a
              different arrangement — your best run is kept.
            </p>
          </section>

          <ol className="mt-5 space-y-5">
            {cp.items.map((item, i) => (
              <li key={item.id} className="border border-hairline bg-surface-1 p-4">
                <p className="label-mono text-[10px] text-text-muted">
                  {item.kind.toUpperCase()} · BLOOM {item.bloom}
                </p>
                <h3 className="mt-2 text-base font-bold leading-snug tracking-tight">{item.prompt}</h3>
                <BossChooser
                  item={item}
                  variant={variants[i]}
                  answer={answers[i]}
                  onChange={(next) => patchAnswer(i, next)}
                />
              </li>
            ))}
          </ol>

          <section className="mt-5 border border-hairline bg-surface-1 p-4">
            <p className="label-mono text-[10px] text-text-muted">MINI-APP · PASTE AND VERIFY</p>
            <h3 className="mt-2 text-base font-bold leading-snug tracking-tight">Build the prove-it</h3>
            <ul className="mt-2 space-y-1">
              {cp.application
                ? cp.application.brief.map((line) => (
                    <li key={line} className="flex gap-2 text-sm text-text-secondary">
                      <Terminal className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))
                : null}
            </ul>
            <textarea
              value={appText}
              onChange={(e) => setAppText(e.target.value)}
              rows={3}
              placeholder="Paste your mini-app response here…"
              aria-label="Mini-app response"
              className="mt-3 w-full resize-y whitespace-pre border border-hairline bg-surface-0 p-3 font-mono text-sm text-text-primary focus:border-brand focus:outline-none"
            />
            {cp.application && cp.application.verifier.kind === "regexes" && (
              <div className="mt-3 flex flex-wrap gap-2">
                {cp.application.verifier.patterns.map((p) => (
                  <span
                    key={p.label}
                    className="border border-hairline bg-surface-2 px-2 py-1 text-[11px] text-text-muted"
                  >
                    {p.label}
                  </span>
                ))}
              </div>
            )}
          </section>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              variant="brand"
              onClick={submit}
              disabled={answeredCount < cp.items.length}
              leadingIcon={
                answeredCount === cp.items.length ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  <Skull className="size-4" aria-hidden="true" />
                )
              }
            >
              {answeredCount === cp.items.length ? "Submit boss run" : `Answer ${answeredCount}/${cp.items.length} to fight`}
            </Button>
            <Button variant="ghost" onClick={quit}>
              Retreat to the map
            </Button>
          </div>
        </>
      )}
    </main>
  );
}

function BossChooser({
  item,
  variant,
  answer,
  onChange,
}: {
  item: QuizItem;
  variant: Variant;
  answer: BossAnswer;
  onChange(next: Partial<BossAnswer> | ((prev: BossAnswer) => Partial<BossAnswer>)): void;
}) {
  if (item.kind === "fill") {
    return (
      <input
        value={answer.fill}
        onChange={(e) => onChange({ fill: e.target.value })}
        placeholder="Type your answer…"
        aria-label="Your answer"
        className="mt-3 w-full border border-hairline bg-surface-0 p-3 text-base focus:border-brand focus:outline-none"
      />
    );
  }

  const toggle = (p: number) => {
    if (item.kind === "mcq") {
      onChange({ sel: [p] });
      return;
    }
    onChange((prev) => {
      const has = prev.sel.includes(p);
      return { sel: has ? prev.sel.filter((x) => x !== p) : [...prev.sel, p] };
    });
  };

  const opts = variant.options;

  if (item.kind === "order") {
    const placed = new Set(answer.sel);
    const remaining = opts.map((_, p) => p).filter((p) => !placed.has(p));
    return (
      <div className="mt-3">
        {answer.sel.length > 0 && (
          <div className="mb-3">
            <p className="label-mono mb-1.5 text-[10px] text-text-muted">YOUR SEQUENCE</p>
            <div className="flex flex-wrap gap-2">
              {answer.sel.map((p, slot) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => toggle(p)}
                  className="flex items-center gap-2 border border-ink bg-ink px-3 py-2 text-sm text-white"
                >
                  <span className="label-mono text-[10px] opacity-70">{slot + 1}</span>
                  {opts[p].text}
                  <X className="size-3 opacity-60" aria-hidden="true" />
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
              className="border border-hairline-strong bg-surface-0 px-3 py-2 text-sm hover:border-ink"
            >
              {opts[p].text}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3 space-y-2">
      {item.kind === "classify" && (
        <p className="label-mono text-[10px] text-text-muted">SELECT ALL THAT APPLY</p>
      )}
      {opts.map((o, p) => {
        const active = answer.sel.includes(p);
        return (
          <button
            key={p}
            type="button"
            onClick={() => toggle(p)}
            aria-pressed={active}
            className={[
              "flex w-full items-center justify-between gap-3 border px-3 py-3 text-left text-base transition-colors",
              active
                ? "border-[var(--p-brand)] bg-brand-soft/40"
                : "border-hairline bg-surface-0 hover:border-hairline-strong",
            ].join(" ")}
          >
            <span>{o.text}</span>
            {active && <Check className="size-4 shrink-0 text-brand" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

function BossReport({
  grading,
  checkpointTitle,
  items,
  appLabel,
  floorPct,
  bestRatio,
  alreadyPassed,
  onRetry,
  onQuit,
}: {
  grading: CheckpointGrading;
  checkpointTitle: string;
  items: QuizItem[];
  appLabel: string | null;
  floorPct: number;
  bestRatio: number | null;
  alreadyPassed: boolean;
  onRetry(): void;
  onQuit(): void;
}) {
  const pct = Math.round(grading.ratio * 100);
  const improved = bestRatio === null || grading.ratio > bestRatio;
  return (
    <section className="mt-8">
      <Card
        eyebrow={grading.passed ? "BOSS DEFEATED" : "BOSS HOLDS"}
        title={`${checkpointTitle} — ${pct}%`}
        accent={grading.passed}
      >
        <div className="mt-4 flex items-end gap-6">
          <div>
            <p className="label-mono text-[10px] text-text-muted">SCORE</p>
            <p className="text-3xl font-black tracking-tight">
              {grading.score}
              <span className="text-lg font-medium text-text-muted">/{grading.max}</span>
            </p>
          </div>
          <div>
            <p className="label-mono text-[10px] text-text-muted">PASS FLOOR</p>
            <p className="text-3xl font-black tracking-tight">≥ {floorPct}%</p>
          </div>
          <div>
            <p className="label-mono text-[10px] text-text-muted">BEST</p>
            <p className="text-3xl font-black tracking-tight text-brand">
              {bestRatio !== null ? `${Math.round(Math.max(bestRatio, grading.ratio) * 100)}%` : "—"}
            </p>
          </div>
        </div>

        <div
          className={`mt-4 border-l-2 p-3 text-sm ${
            grading.passed
              ? "border-[var(--status-success)] bg-[var(--p-success-soft)]"
              : "border-[var(--status-error)] bg-[var(--p-error-soft)]"
          }`}
        >
          <p className={`font-semibold ${grading.passed ? "text-[var(--status-success)]" : "text-[var(--status-error)]"}`}>
            {grading.passed
              ? alreadyPassed
                ? "Boss cleared again — best run kept."
                : "Boss defeated! The level gate is open."
              : `Below the ${floorPct}% floor — retry, the arrangement will differ.`}
          </p>
          {improved && grading.passed && (
            <p className="mt-1 text-text-secondary">New best run recorded.</p>
          )}
        </div>

        <div className="mt-5 space-y-2">
          {grading.itemResults.map((g, i) => (
            <div key={items[i].id} className="flex items-start justify-between gap-3 border border-hairline bg-surface-2 p-3">
              <p className="line-clamp-2 flex-1 text-sm text-text-secondary">{items[i].prompt}</p>
              <p className="mt-0.5 shrink-0 text-sm font-semibold">
                {g.correct ? (
                  <span className="inline-flex items-center gap-1 text-[var(--status-success)]">
                    <Check className="size-4" aria-hidden="true" /> {g.max > 1 ? `${g.score}/${g.max}` : "Correct"}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[var(--status-error)]">
                    <X className="size-4" aria-hidden="true" /> {g.max > 1 ? `${g.score}/${g.max}` : "Wrong"}
                  </span>
                )}
              </p>
            </div>
          ))}
          {grading.app && (
            <div className="flex items-start justify-between gap-3 border border-hairline bg-surface-2 p-3">
              <div>
                <p className="text-sm font-semibold">{appLabel ?? "Mini-app"}</p>
                {grading.app.failures.length > 0 && (
                  <p className="mt-1 text-xs text-text-muted">{grading.app.failures.join(" · ")}</p>
                )}
              </div>
              <p className="text-sm font-semibold">
                {grading.app.passed ? (
                  <span className="inline-flex items-center gap-1 text-[var(--status-success)]">
                    <Check className="size-4" aria-hidden="true" /> Pass
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[var(--status-error)]">
                    <X className="size-4" aria-hidden="true" /> {grading.app.score}/{grading.app.max}
                  </span>
                )}
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {!grading.passed && (
            <Button variant="brand" onClick={onRetry} leadingIcon={<RotateCcw className="size-4" aria-hidden="true" />}>
              Retry boss (new arrangement)
            </Button>
          )}
          <Button variant={grading.passed ? "brand" : "secondary"} onClick={onQuit}>
            Back to the map
          </Button>
        </div>
      </Card>
    </section>
  );
}