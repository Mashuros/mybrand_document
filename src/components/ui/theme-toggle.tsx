"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/components/analytics/analytics-provider";

type Theme = "light" | "dark";
const storageKey = "duy-anh-theme";
const themeChangeEvent = "duy-anh-theme-change";
let fallbackTheme: Theme = "light";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

function getTheme(): Theme {
  try {
    const storedTheme = localStorage.getItem(storageKey);
    if (storedTheme === "dark" || storedTheme === "light") return storedTheme;
  } catch {
    return fallbackTheme;
  }
  return fallbackTheme;
}

function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(themeChangeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(themeChangeEvent, callback);
  };
}

export function ThemeToggle() {
  const { track } = useAnalytics();
  const theme = useSyncExternalStore<Theme>(subscribeToTheme, getTheme, () => "light");

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    fallbackTheme = nextTheme;
    applyTheme(nextTheme);
    track({ name: "theme_change", parameters: { theme: nextTheme } });
    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch {
      // Theme still applies for this page view when storage is unavailable.
    }
    window.dispatchEvent(new Event(themeChangeEvent));
  }

  return (
    <Button
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      aria-pressed={theme === "dark"}
      className="min-h-11 shrink-0 gap-2 px-3"
      onClick={toggleTheme}
      variant="secondary"
    >
      <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
        {theme === "light" ? (
          <path d="M20.1 15.2A8.4 8.4 0 0 1 8.8 3.9 8.4 8.4 0 1 0 20.1 15.2Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
          </>
        )}
      </svg>
      <span className="text-xs font-semibold">{theme === "light" ? "Dark" : "Light"}</span>
    </Button>
  );
}
