import { MessageSquareText } from "lucide-react";
import type { ToastTone } from "@/lib/state/useViewStore";
import { useViewStore } from "@/lib/state/useViewStore";

const toneClass: Record<ToastTone, string> = {
  success: "bg-[var(--status-success)]",
  info: "bg-[var(--status-info)]",
  error: "bg-[var(--status-error)]",
};

export function ToastHost() {
  const toast = useViewStore((s) => s.toast);
  const dismiss = useViewStore((s) => s.dismissToast);

  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[var(--z-toast)] flex justify-center px-4">
      <button
        type="button"
        onClick={dismiss}
        className="anim-pop pointer-events-auto flex max-w-md items-center gap-3 border border-hairline-strong bg-surface-2 px-4 py-3 shadow-md"
        aria-live="polite"
      >
        <span className={`size-2 shrink-0 rounded-full ${toneClass[toast.tone]}`} />
        <MessageSquareText className="size-4 shrink-0 text-text-secondary" aria-hidden="true" />
        <span className="text-sm font-medium">{toast.message}</span>
      </button>
    </div>
  );
}