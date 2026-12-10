import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "brand" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--action-bg)] text-[var(--action-fg)] hover:bg-[var(--action-hover)]",
  brand:
    "bg-[var(--action-brand-bg)] text-[var(--action-brand-fg)] hover:bg-[var(--p-brand-hover)]",
  secondary:
    "bg-transparent text-ink border border-hairline-strong hover:border-ink",
  ghost: "bg-transparent text-ink hover:bg-surface-3",
  danger:
    "bg-transparent text-error border border-error hover:bg-[var(--p-error-soft)]",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-11 px-6 text-base",
  lg: "h-13 px-8 text-base",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  leadingIcon,
  trailingIcon,
  className = "",
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-none font-semibold transition-colors duration-[var(--dur-micro)] ease-[var(--ease-standard)] disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[var(--action-disabled-bg)] disabled:text-[var(--action-disabled-fg)] ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin border-2 border-current border-t-transparent rounded-full"
        />
      ) : (
        leadingIcon
      )}
      {children}
      {!loading && trailingIcon}
    </button>
  );
}
