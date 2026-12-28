"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { VariableFontHover } from "@/components/ui/variable-font-hover";

const NAV_ITEMS = [
  { label: "Overview", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

function subscribeToPosition(update: () => void) {
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  return () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
  };
}

function pastHero() {
  const stage = document.getElementById("overview");
  return !!stage && stage.getBoundingClientRect().bottom <= 96;
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolledPastHero = useSyncExternalStore(subscribeToPosition, pastHero, () => false);
  const isOverLight = pathname !== "/" || scrolledPastHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isOverLight
          ? "border-b border-black/10 bg-white shadow-[0_1px_12px_rgba(17,17,20,0.05)]"
          : "bg-gradient-to-b from-black/75 via-black/45 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        {/* Left: Transparent MRIDA INFRA Logo */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className={`group flex items-center gap-3 text-left transition-all duration-300 ${
            isOverLight ? "" : "drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mrida-logo.png"
            alt="Mrida Infra architectural emblem logo"
            className={`h-7 w-auto object-contain transition-all duration-300 group-hover:opacity-85 sm:h-8 ${
              isOverLight ? "brightness-0" : "brightness-0 invert"
            }`}
          />
          <span
            className={`font-sans text-sm font-medium tracking-[0.2em] uppercase transition-colors duration-300 sm:text-base ${
              isOverLight ? "text-[#3F3F46]" : "text-white"
            }`}
          >
            MRIDA INFRA
          </span>
        </Link>

        {/* Center: VariableFontHover Multi-Page Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-1 text-[13px] tracking-[0.12em] ${
                  isOverLight ? "" : "text-glass-legible font-medium"
                }`}
              >
                <VariableFontHover
                  label={item.label}
                  fromFontVariationSettings="'wght' 400"
                  toFontVariationSettings="'wght' 700"
                  staggerDuration={0.03}
                  staggerFrom="center"
                  className={`cursor-pointer transition-colors duration-300 ${
                    isOverLight
                      ? isActive
                        ? "text-[#111114]"
                        : "text-[#52525B] group-hover:text-[#111114]"
                      : isActive
                        ? "text-white"
                        : "text-white/95 group-hover:text-white"
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] transition-all duration-300 ${
                    isOverLight ? "bg-[#111114]" : "bg-white"
                  } ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={`group hidden items-center gap-1.5 rounded-full border px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 sm:inline-flex ${
              isOverLight
                ? "border-[#111114] bg-white text-[#111114] hover:bg-[#111114] hover:text-white"
                : "border-white/90 bg-transparent text-white hover:bg-white hover:text-[#111114]"
            }`}
          >
            <span>Free Consultation</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border lg:hidden ${
              isOverLight
                ? "border-black/15 bg-white/85 text-[#111114]"
                : "border-white/25 bg-[#050505]/70 text-white"
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mx-4 rounded-2xl border border-black/10 bg-white/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2 text-sm tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? "bg-[#3F3F46]/10 font-medium text-[#3F3F46]"
                      : "text-[#52525B] hover:bg-black/5 hover:text-[#111114]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#111114] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase"
            >
              <span>Book Free Consultation</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
