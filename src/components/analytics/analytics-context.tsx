"use client";

import { createContext, useContext, useEffect } from "react";
import type { AnalyticsEvent, AnalyticsEventName } from "@/lib/analytics/events";

export type AnalyticsContextValue = { track: (event: AnalyticsEvent) => void };

export const AnalyticsContext = createContext<AnalyticsContextValue>({
  track: () => undefined,
});

export function useAnalytics() {
  return useContext(AnalyticsContext);
}

export function AnalyticsEvent({ name }: { name: Extract<AnalyticsEventName, "view_project" | "view_thought"> }) {
  const { track } = useAnalytics();
  useEffect(() => {
    track({ name });
  }, [name, track]);
  return null;
}
