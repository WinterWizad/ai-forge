"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Tag } from "@/lib/ui/Tag";
import { GridUnderlay } from "@/lib/ui/SectionLabel";
import { useOnboardingStore } from "@/lib/state/useOnboardingStore";
import { baselineScore, recommendedTrack } from "@/lib/domain/onboarding";
import { tracks } from "@/content";
import { flushWrites } from "@/lib/storage/zustand";

const GOALS = [
  { id: "hired", label: "Get hired", desc: "A portfolio that proves I can build" },
  { id: "switch", label: "Switch careers", desc: "Move into AI engineering" },
  { id: "own", label: "Build my own", desc: "Ship my own AI product" },
  { id: "upskill", label: "Level up", desc: "Get current on the field" },
];

const BASELINE = [
  "Run a terminal and debug a loop",
  "Call an LLM API or use AI in your workflow",
  "Explain what a context window is",
];

const TIME_OPTIONS = [60, 120, 240, 360, 600];

function StepDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center gap-2" role="progressbar" aria-valuenow={current + 1} aria-valuemin={1} aria-valuemax={total} aria-label="Onboarding progress">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 flex-1 rounded-none transition-colors duration-[var(--dur-base)] ${
            i < current ? "bg-brand" : i === current ? "bg-ink" : "bg-hairline"
          }`}
        />
      ))}
    </div>
  );
}

export function OnboardingScreen() {
  const s = useOnboardingStore();

  const rating = baselineScore(s.baselineAnswers);
  const minutesMinutes = s.weeklyMinutes ?? 120;

  async function finish() {
    s.finish();
    await flushWrites();
  }

  function handleContinue() {
    if (s.step === 0 && !s.goal) return;
    if (s.step === 1 && s.baselineAnswers.length < BASELINE.length) return;
    if (s.step === 3) {
      void finish();
      return;
    }
    s.next();
  }

  return (
    <main className="relative min-h-dvh overflow-hidden bg-surface-0">
      <GridUnderlay className="opacity-40" />
      <div className="relative mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 py-6 sm:px-6">
        <header className="anim-fade flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center border border-ink bg-ink text-[10px] font-bold text-brand">
              AF
            </span>
            <span className="text-sm font-bold tracking-tight">AI FORGE</span>
          </div>
          <Tag tone="brand">Setup</Tag>
        </header>

        <div className="anim-fade mt-6">
          <StepDots total={4} current={s.step} />
        </div>

        {s.step === 0 && (
          <section className="anim-rise mt-8">
            <h1 className="text-3xl font-bold tracking-tight">
              Forge the engineer who ships.
            </h1>
            <p className="mt-2 text-text-secondary">
              Four quick questions. Then we open the forge and you ship your first
              artifact in this session.
            </p>
            <div className="mt-6 space-y-3">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => s.setGoal(g.id)}
                  aria-pressed={s.goal === g.id}
                  className={`block w-full border border-hairline bg-surface-1 p-4 text-left transition-colors sm:p-6 ${
                    s.goal === g.id ? "border-brand border-l-2 border-l-brand" : "hover:border-hairline-strong"
                  }`}
                >
                  <span className="text-xl font-semibold tracking-tight">{g.label}</span>
                  <span className="mt-3 block text-sm text-text-secondary">{g.desc}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {s.step === 1 && (
          <section className="anim-rise mt-8">
            <h2 className="text-2xl font-bold tracking-tight">Where do you stand?</h2>
            <p className="mt-1 text-text-secondary">
              Self-rate 0–5. This only shapes where you start — no penalties.
            </p>
            <div className="mt-6 space-y-6">
              {BASELINE.map((question, qi) => (
                <div key={question}>
                  <p className="text-sm font-semibold">
                    {qi + 1}. {question}
                  </p>
                  <div className="mt-2 flex gap-2">
                    {Array.from({ length: 6 }).map((_, v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => s.answerBaseline(qi, v)}
                        aria-pressed={s.baselineAnswers[qi] === v}
                        className={`h-10 flex-1 border text-sm font-semibold transition-colors ${
                          s.baselineAnswers[qi] === v
                            ? "border-ink bg-ink text-white"
                            : "border-hairline hover:border-hairline-strong"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {s.step === 2 && (
          <section className="anim-rise mt-8">
            <h2 className="text-2xl font-bold tracking-tight">Pick your door.</h2>
            <p className="mt-1 text-text-secondary">
              Every track is mastery-gated at 75%. T1 unlocks everything else.
            </p>
            <div className="mt-6 space-y-3">
              {tracks.map((t) => {
                const active = s.trackId === t.id || (s.trackId === null && t.id === "T1");
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => s.pickTrack(t.id)}
                    aria-pressed={active}
                    className={`w-full border p-4 text-left transition-colors ${
                      active ? "border-ink bg-ink text-white" : "border-hairline hover:border-hairline-strong"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      <span className="flex items-center gap-3 font-semibold">
                        <span aria-hidden="true" className={active ? "text-brand" : "text-brand"}>
                          {t.glyph}
                        </span>
                        {t.short}
                      </span>
                      {t.flagship ? <Tag tone="brand">FLAGSHIP</Tag> : <span className="label-mono text-xs opacity-60">{t.id}</span>}
                    </span>
                  </button>
                );
              })}
              <p className="label-mono pt-1 text-text-muted">
                suggested for you: {recommendedTrack(rating)} {rating >= 80 ? "· strong baseline" : "· start at the spine"}
              </p>
            </div>
          </section>
        )}

        {s.step === 3 && (
          <section className="anim-rise mt-8">
            <h2 className="text-2xl font-bold tracking-tight">Your weekly budget.</h2>
            <p className="mt-1 text-text-secondary">
              We pace lessons to fit. You can change this later.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {TIME_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => s.setWeeklyMinutes(m)}
                  aria-pressed={minutesMinutes === m}
                  className={`h-12 flex-1 min-w-20 border px-3 text-sm font-semibold transition-colors ${
                    minutesMinutes === m
                      ? "border-ink bg-ink text-white"
                      : "border-hairline hover:border-hairline-strong"
                  }`}
                >
                  {m < 60 ? m : m >= 60 && m % 60 === 0 ? `${m / 60}h` : `${m}m`}
                </button>
              ))}
            </div>
            <div className="mt-8 border border-hairline bg-surface-1 p-4">
              <p className="label-mono text-text-muted">your path preview</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-mastery" /> Track{" "}
                  {s.trackId ?? "T1"} · spine first
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-hairline-strong" /> First artifact in-session
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-hairline-strong" /> ~{Math.max(1, Math.round(minutesMinutes / 30))} lessons/week
                </li>
              </ul>
            </div>
          </section>
        )}

        <div className="mt-auto flex items-center justify-between pt-8">
          <Button
            variant="ghost"
            onClick={s.back}
            disabled={s.step === 0}
            aria-hidden={s.step === 0}
            tabIndex={s.step === 0 ? -1 : 0}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            Back
          </Button>
          <Button
            variant="brand"
            onClick={handleContinue}
            disabled={
              (s.step === 0 && !s.goal) ||
              (s.step === 1 && s.baselineAnswers.length < BASELINE.length)
            }
          >
            {s.step === 3 ? "Open the forge" : "Continue"}
            <ChevronRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </main>
  );
}