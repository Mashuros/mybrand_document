"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useAnalytics } from "@/components/analytics/analytics-provider";
import type { AnalyticsEvent } from "@/lib/analytics/events";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  events: AnalyticsEvent[];
};

export function TrackedLink({ events, onClick, ...props }: TrackedLinkProps) {
  const { track } = useAnalytics();
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    for (const event of events) track(event);
    onClick?.(event);
  }

  return <a {...props} onClick={handleClick} />;
}
