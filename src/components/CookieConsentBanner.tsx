"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck, SlidersHorizontal, X } from "lucide-react";

const STORAGE_KEY = "mrida_cookie_consent_v1";

export type CookieConsentState = {
  essential: true;
  preferences: boolean;
  analytics: boolean;
  updatedAt: string;
};

export function openCookieBanner() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("mrida:open-cookie-banner"));
  }
}

function subscribeToConsent(update: () => void) {
  window.addEventListener("mrida:consent-changed", update);
  return () => window.removeEventListener("mrida:consent-changed", update);
}

function readConsent() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function parseConsent(saved: string | null): Partial<CookieConsentState> | null {
  try {
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export default function CookieConsentBanner() {
  const saved = useSyncExternalStore(subscribeToConsent, readConsent, () => undefined);
  if (saved === undefined) return null;
  return <ConsentDialog initial={parseConsent(saved)} />;
}

function ConsentDialog({ initial }: { initial: Partial<CookieConsentState> | null }) {
  const [visible, setVisible] = useState(!initial);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferencesEnabled, setPreferencesEnabled] = useState(initial?.preferences !== false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(initial?.analytics === true);

  useEffect(() => {
    const handleOpen = () => {
      setVisible(true);
    };
    window.addEventListener("mrida:open-cookie-banner", handleOpen);
    return () => {
      window.removeEventListener("mrida:open-cookie-banner", handleOpen);
    };
  }, []);

  const saveConsent = (prefs: boolean, analytics: boolean) => {
    const payload: CookieConsentState = {
      essential: true,
      preferences: prefs,
      analytics,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors in restricted environments
    }
    window.dispatchEvent(new Event("mrida:consent-changed"));
    setPreferencesEnabled(prefs);
    setAnalyticsEnabled(analytics);
    setShowCustomize(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent preferences"
      style={{ backgroundColor: "#ffffff" }}
      className="fixed left-4 right-4 top-20 z-[90] rounded-[22px] border border-black/15 bg-white p-4 text-[#111114] shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:left-auto sm:right-6 sm:w-[400px] sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3F3F46]/12 text-[#3F3F46]">
            <Cookie className="h-4 w-4" />
          </span>
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
              Privacy &amp; Cookies
            </p>
            <h2 className="text-sm font-semibold text-[#111114]">
              Your Cookie Preferences
            </h2>
          </div>
        </div>
        <button
          type="button"
          onClick={() => saveConsent(false, false)}
          aria-label="Use essential cookies only and close"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#52525B] transition-colors hover:bg-black/5 hover:text-[#111114]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2.5 text-xs leading-relaxed text-[#3F3F46]">
        Mrida Infra uses strictly essential storage to keep this site reliable
        and remember your consent choice. Review our{" "}
        <Link
          href="/cookie-policy"
          className="font-medium text-[#3F3F46] underline underline-offset-2 hover:text-[#111114]"
        >
          Cookie Policy
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy-policy"
          className="font-medium text-[#3F3F46] underline underline-offset-2 hover:text-[#111114]"
        >
          Privacy Policy
        </Link>
        .
      </p>

      {showCustomize && (
        <div className="mt-4 space-y-2.5 rounded-2xl border border-black/10 bg-white p-3.5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#111114]">
                Strictly Essential
              </p>
              <p className="text-[11px] text-[#52525B]">
                Required for navigation and saving consent status.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/5 px-2.5 py-0.5 font-mono text-[10px] text-[#111114]">
              <ShieldCheck className="h-3 w-3 text-[#3F3F46]" />
              Always On
            </span>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-black/5 pt-2.5">
            <div>
              <p className="text-xs font-medium text-[#111114]">
                Experience Preferences
              </p>
              <p className="text-[11px] text-[#52525B]">
                Remembers interface selections such as gallery filters.
              </p>
            </div>
            <input
              type="checkbox"
              checked={preferencesEnabled}
              onChange={(e) => setPreferencesEnabled(e.target.checked)}
              className="h-4 w-4 cursor-pointer accent-[#3F3F46]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-black/5 pt-2.5">
            <div>
              <p className="text-xs font-medium text-[#111114]">
                Performance Insights
              </p>
              <p className="text-[11px] text-[#52525B]">
                Helps measure page speed and media delivery quality.
              </p>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="h-4 w-4 cursor-pointer accent-[#3F3F46]"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => saveConsent(true, true)}
          className="rounded-full bg-[#111114] px-4 py-2 text-[11px] font-medium tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#3F3F46]"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => saveConsent(false, false)}
          className="rounded-full border border-black/15 bg-white px-4 py-2 text-[11px] font-medium tracking-[0.1em] text-[#111114] uppercase transition-colors hover:bg-black/5"
        >
          Essential Only
        </button>
        {showCustomize ? (
          <button
            type="button"
            onClick={() => saveConsent(preferencesEnabled, analyticsEnabled)}
            className="ml-auto rounded-full bg-[#3F3F46] px-4 py-2 text-[11px] font-medium tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#111114]"
          >
            Save Preferences
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowCustomize(true)}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-medium text-[#52525B] transition-colors hover:bg-black/5 hover:text-[#111114]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Customize</span>
          </button>
        )}
      </div>
    </aside>
  );
}
