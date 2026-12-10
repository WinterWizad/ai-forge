import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="label-mono text-text-muted">{children}</span>
      <span className="h-px flex-1 bg-hairline" />
    </div>
  );
}

export function GridUnderlay({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid-underlay pointer-events-none absolute inset-0 opacity-60 ${className}`}
    />
  );
}
