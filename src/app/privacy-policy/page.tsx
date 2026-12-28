import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MRIDA_CONTACT } from "@/data/architecturalData";

export const metadata = {
  description:
    "How Mrida Infra collects, uses, stores, and protects information shared through consultation inquiries and website interactions.",
};

const SECTIONS = [
  {
    code: "01",
    title: "Information We Collect",
    body: [
      "When you submit an inquiry or request a consultation through our Contact page, we collect only the details you voluntarily provide—such as your full name, phone number, email address, project city or location, preferred design style, and project brief.",
      "We also store your cookie consent preference locally in your browser so you are not repeatedly prompted on every visit.",
    ],
  },
  {
    code: "02",
    title: "How We Use Your Information",
    body: [
      "Your submitted details are used strictly to schedule consultations, prepare project estimations, coordinate site inspections, and communicate regarding architectural, construction, or end-to-end interior services across Andhra Pradesh and Telangana.",
      "We do not sell, rent, or trade your personal contact information to third-party data brokers or external marketing lists.",
    ],
  },
  {
    code: "03",
    title: "WhatsApp & Direct Communication",
    body: [
      "If you choose to initiate a conversation via our click-to-chat WhatsApp button, telephone numbers, or direct email link, any information you share in those channels is handled for client inquiry support and governed by the respective communication provider's security policies.",
    ],
  },
  {
    code: "04",
    title: "Data Retention & Security",
    body: [
      "We retain inquiry and project correspondence only for as long as necessary to fulfill client communication, prepare architectural proposals, or meet applicable legal and contractual record-keeping obligations.",
      "Reasonable administrative and technical safeguards are maintained to prevent unauthorized access, alteration, or disclosure of client records.",
    ],
  },
  {
    code: "05",
    title: "Your Privacy Rights",
    body: [
      "You may request access to, correction of, or deletion of personal information you have submitted to Mrida Infra at any time by writing to our studio email or calling our office.",
      "You may also manage or withdraw non-essential browser storage preferences using the Cookie Preferences control in our footer or your browser settings.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-[#111114]">
      <Navbar />

      <div className="relative bg-white pt-28 sm:pt-36">
        <section className="mx-auto max-w-[1040px] px-5 pb-24 sm:px-8 lg:px-12">
          <h1 className="font-sans text-4xl font-semibold tracking-tight text-[#111114] sm:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
            Effective Date: December 17, 2026 | Entity: {MRIDA_CONTACT.company} (
            {MRIDA_CONTACT.address}, {MRIDA_CONTACT.region})
          </p>

          <div className="mt-10 space-y-6">
            {SECTIONS.map((sec) => (
              <section
                key={sec.code}
                className="light-glass-card rounded-[24px] p-6 sm:p-8"
              >
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                  Section {sec.code}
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
                Section 06. Contact for Privacy Requests
              </p>
              <h2 className="mt-1.5 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                Questions or Data Deletion Requests
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                To request a copy or deletion of your inquiry details, contact{" "}
                <a
                  href={`mailto:${MRIDA_CONTACT.email}`}
                  className="font-medium text-[#3F3F46] underline underline-offset-2 hover:text-[#111114]"
                >
                  {MRIDA_CONTACT.email}
                </a>{" "}
                or call {MRIDA_CONTACT.phones[0]}. You can also review our{" "}
                <Link
                  href="/cookie-policy"
                  className="font-medium text-[#3F3F46] underline underline-offset-2 hover:text-[#111114]"
                >
                  Cookie Policy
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
