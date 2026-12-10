import type { ReactNode } from "react";

type Tone = "neutral" | "success" | "warning" | "error" | "info" | "brand" | "ai";

const tones: Record<Tone, string> = {
  neutral: "border-hairline-strong text-text-secondary",
  success: "border-[var(--status-success)] text-[var(--status-success)]",
  warning: "border-[var(--status-warning)] text-[var(--status-warning)]",
  error: "border-[var(--status-error)] text-[var(--status-error)]",
  info: "border-[var(--status-info)] text-[var(--status-info)]",
  brand: "border-brand text-brand",
  ai: "border-[var(--ai-border)] bg-[var(--ai-bg)] text-[var(--ai-fg)]",
};

export function Tag({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={`label-mono inline-flex items-center rounded-sm border px-2 py-1 ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function StatusDot({ tone = "neutral" }: { tone?: Tone }) {
  const color: Record<Tone, string> = {
    neutral: "var(--text-muted)",
    success: "var(--status-success)",
    warning: "var(--status-warning)",
    error: "var(--status-error)",
    info: "var(--status-info)",
    brand: "var(--p-brand)",
    ai: "var(--ai-fg)",
  };
  return (
    <span
      aria-hidden="true"
      className="inline-block size-2 rounded-full"
      style={{ background: color[tone] }}
    />
  );
}
