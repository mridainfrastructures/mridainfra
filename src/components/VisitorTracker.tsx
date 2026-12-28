"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import CookieConsentBanner from "./CookieConsentBanner";

export default function VisitorTracker() {
  const page = usePathname();
  const last = useRef("");
  useEffect(() => {
    if (page.startsWith("/admin")) return;
    function record() {
      try {
        const key = "mrida_visitor";
        if (
          !JSON.parse(localStorage.getItem("mrida_cookie_consent_v1") || "null")
            ?.analytics
        ) {
          localStorage.removeItem(key);
          last.current = "";
          return;
        }
        if (last.current === page) return;
        const visitor = localStorage.getItem(key) || crypto.randomUUID();
        localStorage.setItem(key, visitor);
        last.current = page;
        fetch("/api/visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page, visitor }),
          keepalive: true,
        }).catch(() => {});
      } catch {
        /* Storage is optional. */
      }
    }
    record();
    window.addEventListener("mrida:consent-changed", record);
    return () => window.removeEventListener("mrida:consent-changed", record);
  }, [page]);
  return page.startsWith("/admin") ? null : <CookieConsentBanner />;
}
