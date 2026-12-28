import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieSettingsTrigger from "@/components/CookieSettingsTrigger";
import { MRIDA_CONTACT } from "@/data/architecturalData";

export const metadata = {
  description:
    "Details on cookies and browser storage used on the Mrida Infra website and how to manage your consent preferences.",
};

const COOKIE_CATEGORIES = [
  {
    code: "01. Strictly Essential",
    status: "Always Active",
    title: "Core Navigation & Consent Storage",
    detail:
      "Stores your cookie consent choice (`mrida_cookie_consent_v1`) in local browser storage so the consent banner respects your selection across pages and visits.",
  },
  {
    code: "02. Preferences",
    status: "Optional (Consent-Based)",
    title: "Interface & Viewing Preferences",
    detail:
      "Remembers optional non-essential UI settings—such as preferred gallery filters or showcase views—when you choose to accept preference storage.",
  },
  {
    code: "03. Performance Insights",
    status: "Optional (Consent-Based)",
    title: "Site Reliability & Media Delivery",
    detail:
      "Supports anonymized diagnostics of page load performance and responsive media delivery without selling or sharing browsing history with advertising networks.",
  },
];

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-white text-[#111114]">
      <Navbar />

      <div className="relative bg-white pt-28 sm:pt-36">
        <section className="mx-auto max-w-[1040px] px-5 pb-24 sm:px-8 lg:px-12">
          <h1 className="font-sans text-4xl font-semibold tracking-tight text-[#111114] sm:text-6xl">
            Cookie Policy
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
            Effective Date: December 17, 2026 | Entity: {MRIDA_CONTACT.company}
          </p>

          <div className="light-glass-card mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[24px] p-6">
            <div className="max-w-xl">
              <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                Manage Your Consent Anytime
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                You can review, accept, or limit cookies to essential storage at
                any time using the preference controls below or from the footer.
              </p>
            </div>
            <CookieSettingsTrigger
              label="Open Cookie Settings"
              className="rounded-full bg-[#111114] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#3F3F46]"
            />
          </div>

          <div className="mt-8 space-y-5">
            {COOKIE_CATEGORIES.map((cat) => (
              <section
                key={cat.code}
                className="light-glass-card rounded-[24px] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                    {cat.code}
                  </p>
                  <span className="rounded-full border border-black/10 bg-white px-3 py-0.5 font-mono text-[10px] text-[#52525B]">
                    {cat.status}
                  </span>
                </div>
                <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                  {cat.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  {cat.detail}
                </p>
              </section>
            ))}

            <section className="light-glass-card rounded-[24px] p-6 sm:p-8">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                04. Browser Controls &amp; Related Policies
              </p>
              <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                Clearing Cookies in Your Browser
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                Most web browsers let you view, block, or clear cookies and
                local site storage via browser privacy settings. For details on
                how inquiry data is handled, visit our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-[#3F3F46] underline underline-offset-2 hover:text-[#111114]"
                >
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/terms-of-service"
                  className="font-medium text-[#3F3F46] underline underline-offset-2 hover:text-[#111114]"
                >
                  Terms of Service
                </Link>
                .
              </p>
            </section>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
