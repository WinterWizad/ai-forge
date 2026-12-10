export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  variant?: "xp" | "mastery";
  size?: "sm" | "md" | "lg";
}

const heights = { sm: "h-1.5", md: "h-2", lg: "h-3" } as const;

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = true,
  variant = "xp",
  size = "md",
}: ProgressBarProps) {
  const pct = max <= 0 ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
  const fill = variant === "mastery" ? "var(--mastery)" : "var(--xp-fill)";
  const track = variant === "mastery" ? "var(--mastery-track)" : "var(--xp-track)";

  return (
    <div>
      {label || showValue ? (
        <div className="mb-2 flex items-baseline justify-between gap-3">
          {label ? <span className="label-mono text-text-muted">{label}</span> : <span />}
          {showValue ? (
            <span className="numeric text-sm text-text-secondary">
              {Math.round(value)}/{max}
            </span>
          ) : null}
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label ?? "progress"}
        className={`w-full overflow-hidden ${heights[size]}`}
        style={{ background: track }}
      >
        <div
          className={`h-full transition-[width] duration-[var(--dur-base)] ease-[var(--ease-standard)]`}
          style={{ width: `${pct}%`, background: fill }}
        />
      </div>
    </div>
  );
}
