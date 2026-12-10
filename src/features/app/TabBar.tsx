import { Flame, Map, Hammer, BookOpen, Settings, Home } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useViewStore, type Route } from "@/lib/state/useViewStore";
import { useGamificationStore } from "@/lib/state/useGamificationStore";

interface TabDef {
  key: string;
  label: string;
  icon: LucideIcon;
  soon?: boolean;
  route?: Route;
}

const tabs: TabDef[] = [
  { key: "home", label: "Today", icon: Home, route: "home" },
  { key: "map", label: "Map", icon: Map, route: "map" },
  { key: "practice", label: "Practice", icon: BookOpen, route: "practice-center" },
  { key: "build", label: "Build", icon: Hammer, route: "projects" },
  { key: "settings", label: "Settings", icon: Settings, route: "settings" },
];

export function TabBar() {
  const go = useViewStore((s) => s.go);
  const route = useViewStore((s) => s.route);
  const showToast = useViewStore((s) => s.showToast);
  const streak = useGamificationStore((s) => s.streakCount);

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-[var(--z-sticky)] border-t border-hairline bg-surface-1"
      style={{ paddingBottom: "calc(var(--safe-bottom))" }}
      aria-label="Primary"
    >
      <ul className="mx-auto flex h-[64px] max-w-[var(--container-max)] items-stretch">
        {tabs.map((tab) => {
          const active = route === tab.route;
          const Icon = tab.icon;
          return (
            <li key={tab.key} className="flex-1">
              <button
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() =>
                  tab.soon
                    ? showToast("Coming in the next milestone", "info")
                    : tab.route && go(tab.route)
                }
                className={`relative flex h-full w-full flex-col items-center justify-center gap-1 transition-colors duration-[var(--dur-micro)] ${
                  active ? "text-ink" : "text-text-muted hover:text-text-secondary"
                }`}
              >
                {tab.key === "home" && streak > 0 && (
                  <span className="absolute right-[22%] top-2 flex items-center gap-0.5 text-[var(--p-brand)]">
                    <Flame className="size-3" aria-hidden="true" />
                    <span className="numeric text-[9px] font-semibold">{streak}</span>
                  </span>
                )}
                <Icon className="size-5" aria-hidden="true" strokeWidth={2} />
                <span className="label-mono text-[10px]">{tab.label}</span>
                {active && <span className="absolute inset-x-3 top-0 h-0.5 bg-brand" />}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}