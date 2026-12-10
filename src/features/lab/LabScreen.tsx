"use client";

import { useRef, useState } from "react";
import { ArrowLeft, Eye, FlaskConical, X } from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Card } from "@/lib/ui/Card";
import { Tag } from "@/lib/ui/Tag";
import { getLab, getModule } from "@/content";
import { useViewStore } from "@/lib/state/useViewStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { flushWrites } from "@/lib/storage/zustand";
import { verifyText, type VerifyResult } from "@/lib/domain/verifier.ts";
import type { ScaffoldLevel } from "@/types";

const LAB_XP = 30;

const SCAFFOLD_RULES: Record<ScaffoldLevel, { rule: string; hints: boolean }> = {
  high: { rule: "Training wheels: the brief carries worked hints. The hint panel is expanded.", hints: true },
  medium: { rule: "Half scaffolding: requirements listed, hints hidden until you ask.", hints: true },
  low: { rule: "Clean sheet: the brief only. Governance is enforced by the verifier, not the hints.", hints: false },
};

export function LabScreen() {
  const labRef = useViewStore((s) => s.lab);
  const closeLab = useViewStore((s) => s.closeLab);
  const showToast = useViewStore((s) => s.showToast);
  const startLevelUp = useViewStore((s) => s.startLevelUp);
  const recordXp = useGamificationStore((s) => s.recordXp);
  const registerActivity = useGamificationStore((s) => s.registerActivity);

  const mod = labRef ? getModule(labRef.moduleId) : undefined;
  const lab = labRef ? getLab(labRef.moduleId) : undefined;

  const [paste, setPaste] = useState("");
  const [tradeoff, setTradeoff] = useState("");
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [showHints, setShowHints] = useState(lab?.scaffold === "high");
  const xpGiven = useRef(false);

  if (!mod || !lab) {
    return (
      <main className="mx-auto grid min-h-dvh w-full max-w-2xl place-items-center px-4">
        <div className="text-center">
          <p className="label-mono text-text-muted">NO LAB LOADED</p>
          <p className="mt-2 text-text-secondary">This module has no lab yet.</p>
          <Button className="mt-6" onClick={closeLab}>
            Back to the map
          </Button>
        </div>
      </main>
    );
  }

  const scaffold = SCAFFOLD_RULES[lab.scaffold];
  const l = lab;

  function submit() {
    const res = verifyText(paste, l.verifier);
    setResult(res);
    if (res.passed && tradeoff.trim() !== "" && !xpGiven.current) {
      xpGiven.current = true;
      const xp = recordXp(LAB_XP);
      registerActivity();
      void flushWrites();
      if (xp.granted > 0 && xp.leveled) {
        showToast(`Level ${xp.level}!`, "success");
        startLevelUp();
      } else {
        showToast("Lab verified — +30 XP", "success");
      }
    }
  }

  function quit() {
    void flushWrites();
    closeLab();
  }

  const ready = paste.trim() !== "" && tradeoff.trim() !== "";

  return (
    <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 py-4 sm:py-6">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={quit}
          aria-label="Quit lab"
          className="grid size-9 place-items-center border border-hairline hover:border-hairline-strong"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <p className="label-mono text-text-muted">{mod.id.toUpperCase()} · LAB</p>
          <h1 className="truncate text-lg font-bold tracking-tight">{lab.title}</h1>
        </div>
        <span className="ml-auto flex shrink-0 items-center gap-2">
          <Tag tone="brand">
            <FlaskConical className="mr-1 inline size-3.5" aria-hidden="true" /> +{LAB_XP} XP
          </Tag>
          <Tag tone={lab.scaffold === "low" ? "error" : lab.scaffold === "medium" ? "warning" : "info"}>
            SCAFFOLD {lab.scaffold.toUpperCase()}
          </Tag>
        </span>
      </header>

      <section className="mt-5 border border-hairline bg-surface-1 p-4">
        <p className="label-mono text-[10px] text-text-muted">BRIEF</p>
        <ul className="mt-2 space-y-2">
          {lab.brief.map((line) => (
            <li key={line} className="flex gap-2 text-sm text-text-secondary">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-hairline pt-3 text-sm text-text-muted">{scaffold.rule}</p>
      </section>

      {scaffold.hints && (
        <section className="mt-4">
          <button
            type="button"
            onClick={() => setShowHints((s) => !s)}
            className="flex w-full items-center justify-between border border-hairline bg-surface-1 px-4 py-3 text-left"
            aria-expanded={showHints}
          >
            <span className="text-sm font-semibold">Requirements & hints</span>
            <Eye className="size-4 text-text-muted" aria-hidden="true" />
          </button>
          {showHints && (
            <div className="space-y-2 border-x border-b border-hairline bg-surface-2 p-4">
              {lab.requirements.map((r) => (
                <div key={r.line}>
                  <p className="text-sm font-medium text-text-primary">{r.line}</p>
                  <p className="text-xs text-text-muted">{r.hint}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="mt-4 space-y-3">
        <div>
          <p className="label-mono text-[10px] text-text-muted">THE VERIFIER CHECKS</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {lab.verifier.kind === "regexes" ? (
              lab.verifier.patterns.map((p) => (
                <span
                  key={p.label}
                  className="border border-hairline bg-surface-1 px-2 py-1 text-[11px] text-text-muted"
                >
                  {p.label}
                </span>
              ))
            ) : (
              <span className="border border-hairline bg-surface-1 px-2 py-1 text-[11px] text-text-muted">
                valid JSON
              </span>
            )}
          </div>
        </div>

        <textarea
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          rows={6}
          placeholder="Paste your lab output for the verifier…"
          aria-label="Lab output"
          className="w-full resize-y whitespace-pre border border-hairline bg-surface-0 p-3 font-mono text-sm text-text-primary focus:border-brand focus:outline-none"
        />

        <div>
          <p className="label-mono text-[10px] text-text-muted">TRADEOFF LINE · REQUIRED</p>
          <textarea
            value={tradeoff}
            onChange={(e) => setTradeoff(e.target.value)}
            rows={2}
            placeholder={lab.tradeoffPrompt}
            aria-label={lab.tradeoffPrompt}
            className="mt-2 w-full resize-none border border-hairline bg-surface-0 p-3 text-sm focus:border-brand focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="brand" onClick={submit} disabled={!ready} leadingIcon={<FlaskConical className="size-4" aria-hidden="true" />}>
            Submit to verifier
          </Button>
          <Button variant="ghost" onClick={quit}>
            Back to the map
          </Button>
        </div>
      </section>

      {result && (
        <section className="mt-6">
          <LabReport result={result} />
        </section>
      )}
    </main>
  );
}

function LabReport({ result }: { result: VerifyResult }) {
  if (result.passed) {
    return (
      <Card eyebrow="LAB VERIFIED" title={`Passed full validation${result.max > 1 ? ` (${result.score}/${result.max})` : ""}`} accent>
        <p className="mt-3 text-sm text-text-secondary">
          The verifier accepted every check. The tradeoff line is on record. +{LAB_XP} XP claimed.
        </p>
      </Card>
    );
  }
  return (
    <Card eyebrow="VERIFIER REJECTED" title="Not all checks passed">
      <div className="mt-3 space-y-2">
        {result.failures.map((f) => (
          <p key={f} className="flex items-center gap-2 text-sm text-text-secondary">
            <X className="size-4 shrink-0 text-[var(--status-error)]" aria-hidden="true" />
            {f}
          </p>
        ))}
      </div>
      <p className="mt-3 text-sm text-text-muted">
        Edit the paste and submit again — there is no penalty for iterating on a lab.
      </p>
    </Card>
  );
}