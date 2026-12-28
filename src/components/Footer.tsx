"use client";

import React from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import CookieSettingsTrigger from "@/components/CookieSettingsTrigger";
import { MRIDA_CONTACT } from "@/data/architecturalData";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    ariaLabel: "Follow Mrida Infra on Instagram",
    href: MRIDA_CONTACT.instagram,
    Icon: Instagram,
  },
  {
    label: "YouTube",
    ariaLabel: "Subscribe to Mrida Infra on YouTube",
    href: MRIDA_CONTACT.youtube,
    Icon: Youtube,
  },
  {
    label: "Facebook",
    ariaLabel: "Follow Mrida Infra on Facebook",
    href: MRIDA_CONTACT.facebook,
    Icon: Facebook,
  },
] as const;

export default function Footer() {
  return (
    <footer
      id="details"
      className="relative overflow-hidden bg-[#E2E9F1] text-[#111114]"
    >
      {/* Bright high-key editorial architectural interior emerging in the lower showcase band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/footer-highkey.jpg?v=2"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[62%_bottom] md:object-bottom"
        />
        {/* Smooth fade from white -> #E2E9F1 sky for footer links, clearing into full bright interior below */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0%, #E2E9F1 16%, rgba(226, 233, 241, 0.96) 41%, rgba(226, 233, 241, 0.55) 55%, rgba(226, 233, 241, 0.08) 72%, rgba(226, 233, 241, 0) 86%)",
          }}
        />
        {/* Subtle bottom light veil so copyright & Return to Top stay legible on bright travertine */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.55) 70%, rgba(255, 255, 255, 0.72) 100%)",
          }}
        />
      </div>

      {/* Top #E2E9F1 Link & Dossier Zone */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-20 sm:px-8 sm:pt-28 lg:px-12">
        <div className="grid gap-10 border-b border-[#111114]/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mrida-logo.png"
                alt="Mrida Infra architectural emblem logo"
                className="h-7 w-auto object-contain brightness-0"
              />
              <span className="font-sans text-sm font-semibold tracking-[0.2em] text-[#111114] uppercase">
                {MRIDA_CONTACT.company}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#3F3F46]">
              End-to-end architecture, complete construction, and bespoke
              interiors across Andhra Pradesh &amp; Telangana.
            </p>
            <div className="mt-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#52525B] uppercase">
                Follow Us
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                {SOCIAL_LINKS.map(({ label, ariaLabel, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ariaLabel}
                    title={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111114]/15 bg-white/70 text-[#111114] transition-all hover:border-[#111114] hover:bg-[#111114] hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Studio Address & Consultation */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#52525B]" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#52525B] uppercase">
                  Studio Address
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#111114]">
                  {MRIDA_CONTACT.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#52525B]" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#52525B] uppercase">
                  Phone
                </p>
                <div className="mt-1 flex flex-col gap-1 text-sm leading-relaxed text-[#111114]">
                  {MRIDA_CONTACT.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, "")}`}
                      className="transition-colors hover:text-[#52525B]"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#52525B]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#52525B] uppercase">
                  Email &amp; Web
                </p>
                <div className="mt-1 flex flex-col items-start gap-1">
                  <a
                    href={`mailto:${MRIDA_CONTACT.email}`}
                    className="break-all text-sm leading-relaxed text-[#111114] transition-colors hover:text-[#52525B]"
                  >
                    {MRIDA_CONTACT.email}
                  </a>
                  <a
                    href={MRIDA_CONTACT.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm leading-relaxed text-[#3F3F46] transition-colors hover:text-[#111114]"
                  >
                    mridainfra.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#52525B] uppercase">
              Explore
            </p>
            <nav
              aria-label="Footer Navigation"
              className="mt-3 flex flex-col gap-2 text-sm text-[#3F3F46]"
            >
              <Link href="/" className="transition-colors hover:text-[#111114]">
                Overview
              </Link>
              <Link
                href="/about"
                className="transition-colors hover:text-[#111114]"
              >
                About Us
              </Link>
              <Link
                href="/how-it-works"
                className="transition-colors hover:text-[#111114]"
              >
                How It Works
              </Link>
              <Link
                href="/portfolio"
                className="transition-colors hover:text-[#111114]"
              >
                Portfolio
              </Link>
              <Link
                href="/services"
                className="transition-colors hover:text-[#111114]"
              >
                Services
              </Link>
              <Link
                href="/contact"
                className="transition-colors hover:text-[#111114]"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Legal & Preferences */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#52525B] uppercase">
              Legal
            </p>
            <nav
              aria-label="Legal Navigation"
              className="mt-3 flex flex-col gap-2 text-sm text-[#3F3F46]"
            >
              <Link
                href="/privacy-policy"
                className="transition-colors hover:text-[#111114]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="transition-colors hover:text-[#111114]"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookie-policy"
                className="transition-colors hover:text-[#111114]"
              >
                Cookie Policy
              </Link>
              <CookieSettingsTrigger
                label="Cookie Settings"
                className="text-left text-sm text-[#3F3F46] transition-colors hover:text-[#111114]"
              />
            </nav>
          </div>
        </div>

        {/* Open Airy High-Key Architectural Interior Breathing Space */}
        <div className="h-44 sm:h-60 lg:h-72" aria-hidden="true" />

        {/* Subtle Bottom Attribution */}
        <div className="border-t border-[#111114]/15 py-6">
          <p className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#18181B] uppercase">
            © 2026 {MRIDA_CONTACT.company}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
