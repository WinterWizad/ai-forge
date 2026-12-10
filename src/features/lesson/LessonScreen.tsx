"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Hammer,
  NotebookText,
  Play,
} from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Card } from "@/lib/ui/Card";
import { Tag } from "@/lib/ui/Tag";
import { getLesson, getModule, type LessonBlock } from "@/content";
import { useViewStore } from "@/lib/state/useViewStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { useReviewStore } from "@/lib/state/useReviewStore";
import { flushWrites } from "@/lib/storage/zustand";
import { StudyCardView } from "@/features/study/StudyCardView";

function Block({ block }: { block: LessonBlock }) {
  switch (block.kind) {
    case "text":
      return <p className="text-base leading-relaxed text-text-primary">{block.text}</p>;
    case "code":
      return (
        <div>
          <pre className="overflow-x-auto border border-hairline bg-surface-2 p-4 font-mono text-sm leading-relaxed">
            {block.code}
          </pre>
          {block.caption && (
            <p className="mt-1.5 text-xs text-text-muted">{block.caption}</p>
          )}
        </div>
      );
    case "example":
      return (
        <div className="border border-hairline bg-surface-1 p-4">
          <p className="label-mono text-[10px] text-text-muted">EXAMPLE</p>
          <p className="mt-1 text-sm font-semibold tracking-tight">{block.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{block.body}</p>
        </div>
      );
    case "callout":
      return (
        <div
          className={`border-l-2 p-4 text-sm ${
            block.variant === "currentness"
              ? "border-[var(--status-info)] bg-surface-2"
              : block.variant === "tip"
                ? "border-brand bg-brand-soft/40"
                : "border-hairline-strong bg-surface-2"
          }`}
        >
          {block.variant === "tip" && <Tag tone="brand">TIP</Tag>}
          {block.variant === "currentness" && <Tag tone="info">CURRENT · VERIFIED</Tag>}
          {block.variant === "note" && <Tag>NOTE</Tag>}
          <p className="mt-2 text-text-secondary">{block.text}</p>
        </div>
      );
    case "diagram":
      return (
        <figure className="border border-hairline bg-surface-0 p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.src}
            alt={block.alt}
            className="h-auto w-full object-contain"
            width={960}
            height={540}
            loading="lazy"
          />
          {block.caption && (
            <figcaption className="mt-2 text-xs text-text-muted">{block.caption}</figcaption>
          )}
        </figure>
      );
  }
}

type StepKind = "block" | "artifact" | "done";

interface Step {
  kind: StepKind;
  blockIndex: number;
  title: string;
}

export function LessonScreen() {
  const lessonRef = useViewStore((s) => s.lesson);
  const closeLesson = useViewStore((s) => s.closeLesson);
  const openPractice = useViewStore((s) => s.openPractice);
  const startCeremony = useViewStore((s) => s.startCeremony);
  const showToast = useViewStore((s) => s.showToast);

  const opened =
    lessonRef &&
    (() => {
      const m = getModule(lessonRef.moduleId);
      if (!m) return null;
      const l = getLesson(lessonRef.moduleId, lessonRef.lessonId);
      return l ? { m, l } : null;
    })();

  const artifacts = useProgressStore((s) => s.artifacts);
  const forgeArtifact = useProgressStore((s) => s.forgeArtifact);
  const completeLesson = useProgressStore((s) => s.completeLesson);
  const recordXp = useGamificationStore((s) => s.recordXp);
  const registerActivity = useGamificationStore((s) => s.registerActivity);
  const grantRewatch = useReviewStore((s) => s.grantRewatch);

  const [draft, setDraft] = useState("");
  const [step, setStep] = useState(0);
  const [acked, setAcked] = useState(false);
  const [justForged, setJustForged] = useState(false);
  const [notesSeen, setNotesSeen] = useState(false);

  if (!opened) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <Button onClick={closeLesson}>Back to Today</Button>
      </div>
    );
  }

  const { m: mod, l: les } = opened;
  const blocks = les.blocks;

  const steps: Step[] = [
    ...blocks.map((_, i) => ({ kind: "block" as const, blockIndex: i, title: `Step ${i + 1}` })),
    { kind: "artifact" as const, blockIndex: blocks.length, title: "Forge" },
    { kind: "done" as const, blockIndex: blocks.length + 1, title: "Done" },
  ];
  const current = steps[Math.min(step, steps.length - 1)];
  const totalSteps = steps.length;
  const blockStepCount = blocks.length;
  const isText = current.kind === "block" && blocks[current.blockIndex].kind === "text";
  const canNext =
    current.kind === "done"
      ? true
      : current.kind === "artifact"
        ? Boolean(draft.trim())
        : !isText || acked;

  async function forge() {
    const title = draft.trim();
    if (!title) return;
    const isFirst = artifacts.length === 0;
    forgeArtifact(title, mod.id);
    completeLesson(les.id);
    recordXp(40);
    registerActivity();
    grantRewatch();
    await flushWrites();
    setJustForged(true);
    setDraft("");
    setStep((s) => Math.min(s + 1, steps.length - 1));
    setAcked(false);
    if (isFirst) startCeremony();
    else showToast("Artifact forged. +40 XP · +1 rewatch token", "success");
  }

  function quit(success = false) {
    void flushWrites();
    if (success) showToast("Lesson complete — back to Today", "success");
    closeLesson();
  }

  const showNotes = !notesSeen;

  return (
    <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 py-4 sm:py-6">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => quit()}
          aria-label="Back to Today"
          className="grid size-9 place-items-center border border-hairline hover:border-hairline-strong"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <p className="label-mono text-text-muted">{mod.id.toUpperCase()} · LESSON</p>
          <h1 className="truncate text-lg font-bold tracking-tight">{les.title}</h1>
        </div>
        <span className="ml-auto flex shrink-0 items-center gap-2">
          <Tag tone="neutral">{les.minutes} min</Tag>
        </span>
      </header>

      <div
        className="mt-6 flex items-center gap-2"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totalSteps - 1}
        aria-valuenow={step}
        aria-label="Lesson progress"
      >
        <div className="flex flex-1 gap-1">
          {steps.slice(0, -1).map((s, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-none ${
                i < step ? "bg-[var(--status-success)]" : i === step ? "bg-brand" : "bg-surface-3"
              }`}
            />
          ))}
        </div>
        <span className="label-mono text-[10px] text-text-muted">
          {Math.min(step + 1, totalSteps - 1)}/{totalSteps - 1}
        </span>
      </div>

      {current.kind === "done" ? (
        <section className="mt-8">
          <Card eyebrow="LESSON FORGED" title={les.title} accent>
            <div className="mt-3 space-y-2 text-sm text-text-secondary">
              <p>
                Artifact forged, lesson recorded in your tracker, review got +1 rewatch token.
              </p>
              <p>
                Now press the muscle memory: run this module&apos;s practice session — it feeds
                your review deck.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                variant="brand"
                leadingIcon={<Play className="size-4" aria-hidden="true" />}
                onClick={() => {
                  void flushWrites();
                  openPractice(mod.id);
                }}
              >
                Practice this module
              </Button>
              <Button variant="secondary" onClick={() => quit(true)}>
                Back to Today
              </Button>
            </div>
            {showNotes && (
              <div className="mt-6 space-y-4 border-t border-hairline pt-5">
                <NotesCards
                  mod={mod}
                  onShow={() => setNotesSeen(true)}
                />
              </div>
            )}
            <div className="mt-6 border-t border-hairline pt-5">
              <p className="label-mono text-[10px] text-text-muted">STUDY CARD · FR-030</p>
              <div className="mt-2">
                <StudyCardView study={mod.study} />
              </div>
            </div>
          </Card>
        </section>
      ) : (
        <>
          <section className="mt-6 min-h-[40vh]">
            <p className="label-mono text-[10px] text-text-muted">
              {current.kind === "artifact"
                ? "ONE-LINE ARTIFACT · FR-020"
                : `${current.blockIndex + 1} / ${blockStepCount} · ${blocks[current.blockIndex].kind.toUpperCase()}`}
            </p>
            <div className="mt-3">
              {current.kind === "artifact" ? (
                <Card eyebrow="FORGE YOUR ARTIFACT" title={les.oneLineArtifactPrompt} accent>
                  <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={3}
                    placeholder="Write it in your own words. No right answer — just real thinking."
                    aria-label="Artifact draft"
                    className="mt-3 w-full resize-y border border-hairline bg-surface-1 p-3 text-base focus:border-brand focus:outline-none"
                  />
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-xs text-text-muted">
                      +40 XP · +1 rewatch token · completes the lesson
                    </p>
                    <Button
                      variant="brand"
                      onClick={forge}
                      disabled={!draft.trim()}
                      leadingIcon={<Hammer className="size-4" aria-hidden="true" />}
                    >
                      Forge {justForged ? "again" : "artifact"}
                    </Button>
                  </div>
                </Card>
              ) : (
                <div className="anim-fade">
                  <Block block={blocks[current.blockIndex]} />
                </div>
              )}
            </div>
          </section>

          <footer className="mt-6 flex items-center justify-between gap-3 border-t border-hairline pt-4">
            <div className="flex items-center gap-2 text-xs text-text-muted">
              {isText && !acked && <NotebookText className="size-4" aria-hidden="true" />}
              {isText && !acked ? "Read it, feel it — then lock in." : null}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {step > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                  Back
                </Button>
              )}
              <Button
                variant={current.kind === "artifact" && !draft.trim() ? "secondary" : "primary"}
                size="sm"
                disabled={isText && !acked ? false : !canNext}
                trailingIcon={!(isText && !acked) && current.kind !== "artifact" ? <ArrowRight className="size-4" aria-hidden="true" /> : undefined}
                leadingIcon={isText && !acked ? <Check className="size-4" aria-hidden="true" /> : undefined}
                onClick={() => {
                  if (isText && !acked) {
                    setAcked(true);
                    return;
                  }
                  setStep((s) => Math.min(s + 1, steps.length - 1));
                  setAcked(false);
                }}
              >
                {isText && !acked ? "Got it" : "Next"}
              </Button>
            </div>
          </footer>
        </>
      )}
    </main>
  );
}

function NotesCards({
  mod,
  onShow,
}: {
  mod: NonNullable<ReturnType<typeof getModule>>;
  onShow(): void;
}) {
  useEffect(() => {
    onShow();
  }, [onShow]);
  return (
    <>
      <p className="label-mono text-[10px] text-text-muted">FIELD NOTES · FR-022</p>
      <ul className="space-y-3">
        {mod.fieldNotes.map((n, i) => (
          <li key={i} className="border border-hairline bg-surface-1 p-3">
            <p className="text-sm leading-relaxed text-text-primary">{n.takeaway}</p>
            <p className="label-mono mt-1.5 text-[10px] text-text-muted">{n.source}</p>
          </li>
        ))}
      </ul>
      <div className="border border-hairline-strong bg-surface-2 p-3 text-xs">
        <p className="label-mono text-[10px] text-text-muted">UPDATE NOTE</p>
        <p className="mt-1.5 text-text-secondary">
          Verified <span className="font-semibold">{mod.updateNote.verifiedAt}</span> against{" "}
          <span className="font-semibold">{mod.updateNote.against}</span>.
          {mod.updateNote.whatChanged && (
            <span className="mt-1 block">Changed: {mod.updateNote.whatChanged}</span>
          )}
        </p>
      </div>
    </>
  );
}