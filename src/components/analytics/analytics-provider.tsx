"use client";

import { GoogleAnalytics, sendGAEvent } from "@next/third-parties/google";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { AnalyticsEvent, AnalyticsEventName } from "@/lib/analytics/events";
import { validClarityProjectId, validGaMeasurementId } from "@/lib/analytics/config";

type ConsentChoice = "unset" | "granted" | "denied";
type AnalyticsContextValue = { track: (event: AnalyticsEvent) => void };

const consentKey = "duy-anh-analytics-consent";
const consentEvent = "duy-anh-analytics-consent-change";
const AnalyticsContext = createContext<AnalyticsContextValue>({
  track: () => undefined,
});
let inMemoryChoice: ConsentChoice = "unset";
const gaId = validGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
const configuredClarityId = validClarityProjectId(process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID);
const clarityPrivacyReviewed = process.env.NEXT_PUBLIC_CLARITY_PRIVACY_REVIEWED === "true";
const clarityId = clarityPrivacyReviewed ? configuredClarityId : "";

function readChoice(): ConsentChoice {
  try {
    const stored = window.localStorage.getItem(consentKey);
    if (stored === "granted" || stored === "denied") return stored;
  } catch {
    return inMemoryChoice;
  }
  return inMemoryChoice;
}

function subscribeToChoice(callback: () => void) {
  const onStorage = () => {
    const storedChoice = readChoice();
    if (gaId && (storedChoice === "granted" || storedChoice === "denied")) {
      updateGoogleConsent(storedChoice);
    }
    callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(consentEvent, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(consentEvent, callback);
  };
}

function persistChoice(choice: ConsentChoice) {
  inMemoryChoice = choice;
  try {
    if (choice === "unset") window.localStorage.removeItem(consentKey);
    else window.localStorage.setItem(consentKey, choice);
  } catch {
    // Keep the selected choice for this page view when storage is unavailable.
  }
  window.dispatchEvent(new Event(consentEvent));
}

function hasGoogleDataLayer(): boolean {
  return Array.isArray((window as unknown as Record<string, unknown>).dataLayer);
}

function updateGoogleConsent(choice: Exclude<ConsentChoice, "unset">) {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("consent", "update", {
    analytics_storage: choice,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export function useAnalytics() {
  return useContext(AnalyticsContext);
}

export function AnalyticsEvent({ name }: { name: "view_project" | "view_thought" }) {
  const { track } = useAnalytics();
  useEffect(() => {
    track({ name });
  }, [name, track]);
  return null;
}

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  const choice = useSyncExternalStore(subscribeToChoice, readChoice, () => "unset");
  const clarityClient = useRef<typeof import("@microsoft/clarity").default | null>(null);
  const clarityInitialized = useRef(false);
  const pendingGaEvents = useRef<AnalyticsEvent[]>([]);
  const pendingClarityEvents = useRef<AnalyticsEventName[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const configured = Boolean(gaId || clarityId);

  useEffect(() => {
    if (!clarityId) return;
    let cancelled = false;

    if (choice === "granted") {
      import("@microsoft/clarity").then(({ default: clarity }) => {
        if (cancelled) return;
        if (!clarityInitialized.current) {
          clarity.init(clarityId);
          clarityInitialized.current = true;
        }
        clarity.consentV2({ ad_Storage: "denied", analytics_Storage: "granted" });
        clarityClient.current = clarity;
        for (const eventName of pendingClarityEvents.current.splice(0)) clarity.event(eventName);
      });
    } else if (choice === "denied" && clarityInitialized.current && clarityClient.current) {
      clarityClient.current.consentV2({ ad_Storage: "denied", analytics_Storage: "denied" });
    }

    return () => {
      cancelled = true;
    };
  }, [choice]);

  useEffect(() => {
    if (choice !== "granted") {
      pendingGaEvents.current = [];
      pendingClarityEvents.current = [];
      return;
    }
    if (!gaId) {
      pendingGaEvents.current = [];
      return;
    }

    let attempts = 0;
    const interval = window.setInterval(() => {
      attempts += 1;
      if (!hasGoogleDataLayer()) {
        if (attempts >= 100) window.clearInterval(interval);
        return;
      }
      for (const event of pendingGaEvents.current.splice(0)) {
        sendGAEvent("event", event.name, "parameters" in event ? event.parameters : {});
      }
      if (pendingGaEvents.current.length === 0) window.clearInterval(interval);
    }, 50);

    return () => window.clearInterval(interval);
  }, [choice]);

  const setChoice = useCallback((nextChoice: Exclude<ConsentChoice, "unset">) => {
    if (gaId) updateGoogleConsent(nextChoice);
    persistChoice(nextChoice);
    setSettingsOpen(false);
  }, []);

  const track = useCallback((event: AnalyticsEvent) => {
    if (choice !== "granted") return;
    if (gaId) {
      if (hasGoogleDataLayer()) {
        sendGAEvent("event", event.name, "parameters" in event ? event.parameters : {});
      } else {
        pendingGaEvents.current.push(event);
      }
    }
    if (clarityId) {
      if (clarityClient.current) clarityClient.current.event(event.name);
      else pendingClarityEvents.current.push(event.name);
    }
  }, [choice]);

  const context = useMemo(() => ({ track }), [track]);

  return (
    <AnalyticsContext.Provider value={context}>
      {children}
      {choice === "granted" && gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      {configured ? (
        <aside
          aria-label="Analytics privacy choices"
          className="fixed bottom-4 right-4 z-50 max-w-[min(24rem,calc(100vw-2rem))]"
        >
          {choice === "unset" || settingsOpen ? (
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-lg">
              <h2 className="font-editorial text-xl">Privacy choices</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Choose whether {gaId && clarityId ? "Google Analytics and Microsoft Clarity" : gaId ? "Google Analytics" : "Microsoft Clarity"} may measure visits and interactions. Clarity may collect masked session recordings and heatmaps. Custom events do not include personal details.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  className="inline-flex min-h-11 items-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent"
                  onClick={() => setChoice("granted")}
                  type="button"
                >
                  Allow analytics
                </button>
                <button
                  className="inline-flex min-h-11 items-center rounded-full border border-border px-4 py-2 text-sm font-semibold"
                  onClick={() => setChoice("denied")}
                  type="button"
                >
                  Decline
                </button>
                {choice !== "unset" ? (
                  <button className="inline-flex min-h-11 items-center px-3 py-2 text-sm text-muted underline underline-offset-4" onClick={() => setSettingsOpen(false)} type="button">
                    Close
                  </button>
                ) : null}
              </div>
            </div>
          ) : (
            <button
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-muted shadow-sm hover:text-foreground"
              onClick={() => setSettingsOpen(true)}
              type="button"
            >
              Privacy settings
            </button>
          )}
        </aside>
      ) : null}
    </AnalyticsContext.Provider>
  );
}
