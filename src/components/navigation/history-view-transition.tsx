"use client";

import { useEffect } from "react";

export function HistoryViewTransition() {
  useEffect(() => {
    let clearHistoryTransition: number | undefined;

    function handlePopState() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      document.documentElement.dataset.historyNavigation = "true";
      window.clearTimeout(clearHistoryTransition);
      clearHistoryTransition = window.setTimeout(() => {
        delete document.documentElement.dataset.historyNavigation;
      }, 220);
    }

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.clearTimeout(clearHistoryTransition);
      delete document.documentElement.dataset.historyNavigation;
    };
  }, []);

  return null;
}
