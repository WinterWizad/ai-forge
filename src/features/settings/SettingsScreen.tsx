"use client";

import { useState } from "react";
import { KeyRound, ShieldCheck, Trash2 } from "lucide-react";
import { Button } from "@/lib/ui/Button";
import { Card } from "@/lib/ui/Card";
import { Tag } from "@/lib/ui/Tag";
import { ThemeToggle } from "@/lib/ui/ThemeToggle";
import { useSettingsStore } from "@/lib/state/useSettingsStore";
import { useGeminiStore } from "@/lib/state/useGeminiStore";
import { useOnboardingStore } from "@/lib/state/useOnboardingStore";
import { useProgressStore } from "@/lib/state/useProgressStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";
import { useAppStore } from "@/lib/state/useAppStore";
import { isRestrictedRegion } from "@/lib/llm/cloudGeminiProvider";
import { flushWrites } from "@/lib/storage/zustand";
import { contentVersion } from "@/content";

function ToggleRow({
  label,
  desc,
  checked,
  onToggle,
}: {
  label: string;
  desc: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-4 border border-hairline bg-surface-1 px-4 py-4 text-left hover:border-hairline-strong"
    >
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs text-text-muted">{desc}</span>
      </span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-none border transition-colors duration-[var(--dur-base)] ${
          checked ? "border-brand bg-brand" : "border-hairline-strong bg-surface-3"
        }`}
      >
        <span
          className={`absolute top-0.5 size-4.5 bg-white transition-[left] duration-[var(--dur-base)] ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </span>
    </button>
  );
}

export function SettingsScreen() {
  const settings = useSettingsStore();
  const gemini = useGeminiStore();
  const resetOnboarding = useOnboardingStore((s) => s.reset);
  const resetProgress = useProgressStore((s) => s.reset);
  const resetGamification = useGamificationStore((s) => s.reset);
  const resetGemini = useGeminiStore((s) => s.reset);
  const adapter = useAppStore((s) => s.adapter);
  const [confirming, setConfirming] = useState(false);
  const [keyInput, setKeyInput] = useState("");
  const [regionRestricted] = useState(() => {
    try {
      return isRestrictedRegion(Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch {
      return false;
    }
  });

  async function fullReset() {
    resetOnboarding();
    resetProgress();
    resetGamification();
    resetGemini();
    await flushWrites();
    window.location.reload();
  }

  const hasKey = gemini.apiKey.length > 0;
  const aiActive = gemini.enabled && gemini.acked && hasKey && !regionRestricted;

  function saveKey() {
    gemini.setKey(keyInput);
    setKeyInput("");
  }

  return (
    <main className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-28 pt-6 sm:px-6">
      <header className="anim-fade">
        <p className="label-mono text-text-muted">SETTINGS</p>
        <h1 className="text-2xl font-bold tracking-tight">Tune the forge</h1>
      </header>

      <section className="anim-rise mt-6 space-y-3">
        <p className="label-mono text-text-muted">APPEARANCE</p>
        <div className="flex items-center justify-between gap-4 border border-hairline bg-surface-1 px-4 py-4">
          <span>
            <span className="block text-sm font-semibold">Theme</span>
            <span className="block text-xs text-text-muted">Light / dark, works offline</span>
          </span>
          <ThemeToggle />
        </div>
        <ToggleRow
          label="Reduce motion"
          desc="Turn ceremonies into calm fades"
          checked={settings.reducedMotion}
          onToggle={settings.toggleReducedMotion}
        />
        <ToggleRow
          label="Quiet mode"
          desc="No celebrations — plain confirmations"
          checked={settings.quietMode}
          onToggle={settings.toggleQuietMode}
        />
      </section>

      <section className="mt-8 space-y-3">
        <p className="label-mono text-text-muted">NOTIFICATIONS</p>
        <ToggleRow
          label="Streak reminder"
          desc="One gentle local nudge a day (offline)"
          checked={settings.notificationsEnabled}
          onToggle={settings.toggleNotifications}
        />
      </section>

      <section className="anim-rise mt-8 space-y-3">
        <p className="label-mono text-text-muted">AI ASSIST · OPTIONAL (FR-006/007)</p>
        <div className="flex items-start gap-3 border border-hairline bg-surface-1 p-4">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-text-secondary">
            AI Forge works fully without this key — scoring, unlocking and XP are always
            deterministic. Assist never changes results; it only drafts feedback you keep
            control of. Without a key, or while offline, you get the built-in guidance.
          </p>
        </div>

        {!hasKey ? (
          <div className="border border-hairline bg-surface-1 p-4">
            <label htmlFor="gemini-key" className="block text-sm font-semibold">
              Gemini API key
            </label>
            <p className="mt-1 text-xs text-text-muted">
              Create a key in Google AI Studio, restricted to the Gemini API, then paste it.
              It stays on this device only — never bundled, logged or exported.
            </p>
            <div className="mt-3 flex gap-2">
              <input
                id="gemini-key"
                type="password"
                aria-label="Gemini API key"
                autoComplete="off"
                spellCheck={false}
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="AIza…"
                className="min-w-0 flex-1 border border-hairline bg-surface-0 p-2.5 font-mono text-sm outline-none focus:border-brand"
              />
              <Button
                variant="secondary"
                size="sm"
                disabled={keyInput.trim().length < 20}
                onClick={saveKey}
                leadingIcon={<KeyRound className="size-4" aria-hidden="true" />}
              >
                Save key
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between border border-hairline bg-surface-1 p-4">
            <span className="min-w-0">
              <span className="block text-sm font-semibold">Key saved</span>
              <span className="block truncate font-mono text-xs text-text-muted">
                ••••{gemini.apiKey.slice(-4)}
              </span>
            </span>
            <Button variant="danger" size="sm" onClick={gemini.removeKey}>
              Remove key
            </Button>
          </div>
        )}

        <ToggleRow
          label="Enable cloud assists"
          desc={
            regionRestricted
              ? "Disabled in the EEA / Switzerland / UK — Google's paid-services rule"
              : !hasKey
                ? "Add a key above first"
                : !gemini.acked
                  ? "Acknowledge the consent note below first"
                  : "Draft rubric feedback & explain-my-mistake use your key"
          }
          checked={aiActive}
          onToggle={() => {
            if (!hasKey) return;
            gemini.toggleEnabled();
          }}
        />

        {!gemini.acked && (
          <label className="flex cursor-pointer items-start gap-3 border border-hairline bg-surface-1 p-4 text-sm text-text-primary">
            <input
              type="checkbox"
              checked={gemini.acked}
              onChange={(e) => gemini.setAcked(e.target.checked)}
              className="mt-0.5 size-4 accent-[var(--brand)]"
            />
            <span>
              I&apos;m 18+ and will use my own Google account & key. Free-tier inputs may be
              used by Google to improve products; a paid/restricted key avoids that.
            </span>
          </label>
        )}
        {aiActive && (
          <Tag tone="success">AI assist active · labeled as assistive, may be wrong</Tag>
        )}
      </section>

      <section className="mt-8 space-y-3">
        <p className="label-mono text-text-muted">DATA</p>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Reset all progress</p>
              <p className="text-xs text-text-muted">
                Erases XP, streaks, artifacts, onboarding and your Gemini key. Cannot be undone.
              </p>
            </div>
            {confirming ? (
              <div className="flex gap-2">
                <Button variant="danger" size="sm" onClick={() => void fullReset()}>
                  Confirm
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
                  Keep
                </Button>
              </div>
            ) : (
              <Button
                variant="danger"
                size="sm"
                onClick={() => setConfirming(true)}
                leadingIcon={<Trash2 className="size-4" aria-hidden="true" />}
              >
                Reset
              </Button>
            )}
          </div>
        </Card>
      </section>

      <section className="mt-8">
        <p className="label-mono text-text-muted">ABOUT</p>
        <div className="mt-3 space-y-2 border border-hairline bg-surface-1 p-4 text-sm">
          <p className="flex items-center justify-between">
            <span className="text-text-muted">Version</span>
            <span className="numeric">0.1.0</span>
          </p>
          <p className="flex items-center justify-between">
            <span className="text-text-muted">Content</span>
            <span className="numeric">v{contentVersion}</span>
          </p>
          <p className="flex items-center justify-between">
            <span className="text-text-muted">Storage</span>
            <span className="label-mono">{adapter}</span>
          </p>
          <p className="flex items-center justify-between">
            <span className="text-text-muted">Network</span>
            <Tag tone="neutral">offline-first</Tag>
          </p>
        </div>
      </section>
    </main>
  );
}