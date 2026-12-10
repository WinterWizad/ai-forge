"use client";

import { ArrowLeft, BookOpen } from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Card } from "@/lib/ui/Card";
import { getModule } from "@/content";
import { useViewStore } from "@/lib/state/useViewStore";
import { StudyCardView, StudyHeaderTag } from "./StudyCardView";

export function StudyScreen() {
  const studyRef = useViewStore((s) => s.study);
  const closeStudy = useViewStore((s) => s.closeStudy);
  const showToast = useViewStore((s) => s.showToast);

  const mod = studyRef?.moduleId ? getModule(studyRef.moduleId) : undefined;

  if (!mod) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <Button onClick={closeStudy}>Back to Map</Button>
      </div>
    );
  }

  return (
    <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 py-4 sm:py-6">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            void closeStudy();
            showToast("Study card closed — back to Map", "info");
          }}
          aria-label="Back to Map"
          className="grid size-9 place-items-center border border-hairline hover:border-hairline-strong"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <p className="label-mono text-text-muted">{mod.id.toUpperCase()} · STUDY CARD</p>
          <h1 className="truncate text-lg font-bold tracking-tight">{mod.title}</h1>
        </div>
        <span className="ml-auto flex shrink-0 items-center gap-2">
          <StudyHeaderTag />
        </span>
      </header>

      <section className="mt-6">
        <Card eyebrow="REFERENCE · SELF-STUDY" title="Skim it before practice, re-read it before the gate" accent>
          <div className="mt-3">
            <p className="flex items-center gap-1.5 text-sm text-text-secondary">
              <BookOpen className="size-4 text-brand" aria-hidden="true" />
              Outcome: {mod.outcome}
            </p>
          </div>
        </Card>
      </section>

      <section className="mt-6">
        <StudyCardView study={mod.study} />
      </section>

      <footer className="mt-6 flex items-center justify-between gap-3 border-t border-hairline pt-4">
        <p className="text-xs text-text-muted">Verified {mod.updateNote.verifiedAt} · {mod.updateNote.against}</p>
        <Button variant="secondary" size="sm" onClick={() => closeStudy()}>
          Back to Map
        </Button>
      </footer>
    </main>
  );
}