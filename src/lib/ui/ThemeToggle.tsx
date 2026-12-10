"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Button } from "./Button";

type Theme = "light" | "dark";

const THEME_EVENT = "ai-forge-theme";

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ai_forge:theme", next);
    } catch {
      /* storage unavailable - theme is non-critical */
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, [theme]);

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      {theme === "dark" ? "LIGHT" : "DARK"}
    </Button>
  );
}
