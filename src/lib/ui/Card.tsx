import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  eyebrow?: string;
  title?: ReactNode;
  footer?: ReactNode;
  interactive?: boolean;
  accent?: boolean;
}

export function Card({
  eyebrow,
  title,
  footer,
  interactive = false,
  accent = false,
  className = "",
  children,
  ...rest
}: CardProps) {
  return (
    <div
      {...rest}
      className={`relative border border-hairline bg-surface-1 p-4 sm:p-6 ${
        interactive
          ? "transition-colors duration-[var(--dur-base)] hover:border-hairline-strong"
          : ""
      } ${accent ? "border-l-2 border-l-brand" : ""} ${className}`}
    >
      {eyebrow ? <p className="label-mono mb-2 text-text-muted">{eyebrow}</p> : null}
      {title ? <h3 className="text-xl font-semibold tracking-tight">{title}</h3> : null}
      {title ? <div className="mt-3 text-text-secondary">{children}</div> : children}
      {footer ? (
        <div className="mt-4 border-t border-hairline pt-4">{footer}</div>
      ) : null}
    </div>
  );
}
