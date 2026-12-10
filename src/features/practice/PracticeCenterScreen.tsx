"use client";

import { useMemo, useState } from "react";
import {
  Brain,
  Eye,
  Flame,
  Layers,
  RefreshCw,
  RotateCcw,
  Check,
} from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Tag } from "@/lib/ui/Tag";
import { useReviewStore } from "@/lib/state/useReviewStore";
import { useViewStore } from "@/lib/state/useViewStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { modules } from "@/content";
import { todayKey } from "@/lib/domain/streak";
import { makeVariant } from "@/lib/domain/variants.ts";
import { correctPositions } from "@/lib/domain/grading.ts";
import type { QuizItem } from "@/types";

interface DeckCard {
  practiceId: string;
  moduleId: string;
  item: QuizItem;
}

const DECK_CAP = 20;

function answerLines(item: QuizItem): string[] {
  const v = makeVariant(item, item.id.length); // stability doesn't matter for reveal text
  switch (item.kind) {
    case "mcq":
      return correctPositions(v.options).map((p) => v.options[p].text);
    case "classify":
      return correctPositions(v.options).map((p) => v.options[p].text);
    case "order":
      return v.fromCanonical.map((p) => v.options[p].text);
    case "fill":
      return v.options.filter((o) => o.correct).map((o) => o.text);
  }
}

function buildDeck(): DeckCard[] {
  const today = todayKey();
  const byId = new Map<string, QuizItem>();
  for (const m of modules) {
    for (const p of m.practices) byId.set(p.id, p);
  }
  const due = useReviewStore
    .getState()
    .cards.filter((c) => c.dueAt <= today)
    .sort((a, b) => (a.dueAt < b.dueAt ? -1 : a.dueAt > b.dueAt ? 1 : 0))
    .slice(0, DECK_CAP);
  const cards: DeckCard[] = [];
  for (const c of due) {
    const item = byId.get(c.practiceId);
    if (item) cards.push({ practiceId: c.practiceId, moduleId: c.moduleId, item });
  }
  return cards;
}

export function PracticeCenterScreen() {
  const go = useViewStore((s) => s.go);
  const showToast = useViewStore((s) => s.showToast);
  const answerReview = useReviewStore((s) => s.answerReview);
  const rewatchBudget = useReviewStore((s) => s.rewatchBudget);
  const streak = useGamificationStore((s) => s.streakCount);

  const deck = useMemo(() => buildDeck(), []);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState<string[]>([]);
  const [resetKey, setResetKey] = useState(0);

  const card = deck[index];

  function rate(quality: 0 | 4) {
    if (!card) return;
    answerReview(card.practiceId, quality);
    setDone((d) => [...d, card.practiceId]);
    setRevealed(false);
    if (index + 1 >= deck.length) return;
    setIndex((i) => i + 1);
  }

  function restart() {
    setIndex(0);
    setRevealed(false);
    setDone([]);
    setResetKey((k) => k + 1);
    showToast("Deck reset for the session", "info");
  }

  const remaining = deck.length - done.length;

  return (
    <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-28 pt-6 sm:px-6">
      <header className="anim-fade flex items-end justify-between gap-3">
        <div>
          <p className="label-mono text-text-muted">PRACTICE CENTER · FR-063</p>
          <h1 className="text-2xl font-bold tracking-tight">Grail review deck</h1>
        </div>
        <span className="flex shrink-0 items-center gap-2">
          <Tag tone="warning">
            <Flame className="mr-1 inline size-3.5" aria-hidden="true" /> {streak}
          </Tag>
          <Tag tone="info">
            <Eye className="mr-1 inline size-3.5" aria-hidden="true" /> {rewatchBudget}
          </Tag>
        </span>
      </header>

      <div className="mt-3 flex items-center gap-2 text-sm text-text-secondary">
        <Brain className="size-4 text-brand" aria-hidden="true" />
        <p>
          Spaced repetition over the practice you already <span className="font-semibold">proved</span> —
          it never gates the map and never mints unproven XP.
        </p>
      </div>

      {deck.length === 0 ? (
        <div className="anim-rise mt-8 border border-hairline bg-surface-1 p-6 text-center">
          <Layers className="mx-auto size-6 text-text-muted" aria-hidden="true" />
          <h2 className="mt-3 font-semibold">Nothing due right now</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Solve practice in any map module to seed the deck. Grail returns in 1–3 day intervals.
          </p>
          <Button className="mt-5" variant="secondary" onClick={() => go("map")}>
            Open the map
          </Button>
        </div>
      ) : remaining === 0 ? (
        <div className="anim-rise mt-8 border border-hairline bg-surface-1 p-6 text-center">
          <Check className="mx-auto size-6 text-[var(--status-success)]" aria-hidden="true" />
          <h2 className="mt-3 font-semibold">Deck cleared</h2>
          <p className="mt-2 text-sm text-text-secondary">
            {done.length} grail cards reviewed this session. Another lap, or seed more with real practice.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Button variant="secondary" onClick={restart} leadingIcon={<RotateCcw className="size-4" aria-hidden="true" />}>
              Lap again
            </Button>
            <Button variant="secondary" onClick={() => go("map")}>
              Keep learning
            </Button>
          </div>
        </div>
      ) : card ? (
        <div key={`${card.practiceId}-${resetKey}`} className="anim-rise mt-6">
          <div className="flex items-center justify-between gap-2">
            <p className="label-mono text-[10px] text-text-muted">
              {card.moduleId.toUpperCase()} · {card.item.kind.toUpperCase()} · BLOOM {card.item.bloom}
            </p>
            <span className="label-mono text-[10px] text-text-muted">
              {deck.length - remaining + 1}/{deck.length}
            </span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <div className="flex flex-1 gap-1">
              {deck.map((d, i) => (
                <span
                  key={d.practiceId}
                  className={`h-1.5 flex-1 ${
                    done.includes(d.practiceId) || i < index ? "bg-[var(--status-success)]" : "bg-surface-3"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-5 border border-hairline bg-surface-1 p-6">
            <h2 className="text-xl font-bold leading-snug tracking-tight">{card.item.prompt}</h2>

            {!revealed ? (
              <Button
                className="mt-6"
                variant="brand"
                leadingIcon={<Eye className="size-4" aria-hidden="true" />}
                onClick={() => setRevealed(true)}
              >
                Reveal
              </Button>
            ) : (
              <div className="mt-5 anim-rise space-y-2 border-t border-hairline pt-4">
                <p className="label-mono text-[10px] text-text-muted">ANSWER</p>
                <ul className="space-y-1.5">
                  {answerLines(card.item).map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm text-text-primary">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-[var(--status-success)]" aria-hidden="true" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {revealed && (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button
                variant="danger"
                leadingIcon={<RefreshCw className="size-4" aria-hidden="true" />}
                onClick={() => rate(0)}
              >
                Again
              </Button>
              <Button
                variant="primary"
                leadingIcon={<Check className="size-4" aria-hidden="true" />}
                onClick={() => rate(4)}
              >
                Got it
              </Button>
            </div>
          )}
        </div>
      ) : null}
    </main>
  );
}