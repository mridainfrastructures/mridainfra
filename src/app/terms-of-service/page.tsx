import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MRIDA_CONTACT } from "@/data/architecturalData";

export const metadata = {
  description:
    "Terms governing use of the Mrida Infra website, design consultations, project estimates, intellectual property, and service scope.",
};

const TERMS_SECTIONS = [
  {
    code: "01",
    title: "Use of This Website",
    body: [
      "By accessing and browsing the Mrida Infra website, you agree to use this platform strictly for lawful informational purposes—exploring architectural, construction, end-to-end build, and interior design services.",
      "You agree not to disrupt, scrape automatically at excessive load, or interfere with the security or availability of the website.",
    ],
  },
  {
    code: "02",
    title: "Consultations, Timelines & Quotations",
    body: [
      "Information displayed on this website—including general scope descriptions, sample schedules such as typical 45-day interior timelines, and 5-year interior warranty highlights—is provided as a general guide.",
      "All final project pricing, deliverables, structural specifications, payment milestones, delivery timelines, and warranty terms become binding only upon execution of a signed written agreement following site assessment and finalized design approvals.",
    ],
  },
  {
    code: "03",
    title: "Intellectual Property Rights",
    body: [
      "All architectural sketches, renders, structural concepts, completed project photographs, brand marks, and copy published on this website are the intellectual property of Mrida Infra or used with permission.",
      "You may not copy, republish, redistribute, or use website imagery or architectural plans for commercial construction without prior written consent from Mrida Infra.",
    ],
  },
  {
    code: "04",
    title: "External Links & Communication",
    body: [
      "Links to third-party platforms (such as WhatsApp or YouTube) are provided for convenience. Mrida Infra is not responsible for the availability or independent policies of external websites.",
    ],
  },
  {
    code: "05",
    title: "Limitation of Liability & Governing Law",
    body: [
      "While Mrida Infra strives to keep website information accurate and current, the site is provided on an 'as available' basis without implied warranties regarding uninterrupted availability.",
      "These terms are governed by the applicable laws of India, with jurisdiction in Andhra Pradesh, where Mrida Infra's principal office in Rajamahendravaram is located.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-white text-[#111114]">
      <Navbar />

      <div className="relative bg-white pt-28 sm:pt-36">
        <section className="mx-auto max-w-[1040px] px-5 pb-24 sm:px-8 lg:px-12">
          <h1 className="font-sans text-4xl font-semibold tracking-tight text-[#111114] sm:text-6xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
            Effective Date: December 17, 2026 | Entity: {MRIDA_CONTACT.company} (
            {MRIDA_CONTACT.address}, {MRIDA_CONTACT.region})
          </p>

          <div className="mt-10 space-y-6">
            {TERMS_SECTIONS.map((sec) => (
              <section
                key={sec.code}
                className="light-glass-card rounded-[24px] p-6 sm:p-8"
              >
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                  Clause {sec.code}
                </p>
                <h2 className="mt-1.5 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                  {sec.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#52525B]">
                  {sec.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>
            ))}

            <section className="light-glass-card rounded-[24px] p-6 sm:p-8">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                Clause 06. Contact
              </p>
              <h2 className="mt-1.5 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                Formal Project Inquiries &amp; Legal Notices
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                Questions regarding these Terms of Service may be addressed to{" "}
                <a
                  href={`mailto:${MRIDA_CONTACT.email}`}
                  className="font-medium text-[#3F3F46] underline underline-offset-2 hover:text-[#111114]"
                >
                  {MRIDA_CONTACT.email}
                </a>
                . Please also see our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-[#3F3F46] underline underline-offset-2 hover:text-[#111114]"
                >
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/cookie-policy"
                  className="font-medium text-[#3F3F46] underline underline-offset-2 hover:text-[#111114]"
                >
                  Cookie Policy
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
