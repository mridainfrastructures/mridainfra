"use client";

import React from "react";
import { openCookieBanner } from "@/components/CookieConsentBanner";

export default function CookieSettingsTrigger({
  className = "",
  label = "Cookie Preferences",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={openCookieBanner}
      className={className}
    >
      {label}
    </button>
  );
}
