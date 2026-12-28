import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TurnkeyInteractivePanel from "@/components/TurnkeyInteractivePanel";

export const metadata = {
  description:
    "End-to-end construction, interior & structural integration, and budget-friendly customizations by Mrida Infra.",
};

export default function TurnkeyPage() {
  return (
    <main className="min-h-screen bg-white text-[#111114]">
      <Navbar />

      <div className="relative bg-white pt-28 sm:pt-36">
          <section className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
            <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h1 className="font-sans text-4xl font-semibold tracking-tight text-[#111114] sm:text-6xl">
                  Turnkey construction and interior design
                </h1>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
                We coordinate drawings, structural work and interior finishes against one schedule and budget.
              </p>
            </div>

            <TurnkeyInteractivePanel />

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              <div className="light-glass-card rounded-[26px] p-7">
                <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                  Project Planning & Execution
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                  Every successful project starts with a well-structured plan
                  and ends with flawless execution. Architects, engineers, and
                  project managers coordinate every phase without delays or
                  compromises.
                </p>
              </div>

              <div className="light-glass-card rounded-[26px] p-7">
                <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                  Interior & Structural Integration
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                  Aligning design aesthetics with structural stability—every
                  element from wall structures and MEP lines to furniture
                  placement works in complete harmony.
                </p>
              </div>

              <div className="light-glass-card rounded-[26px] p-7">
                <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                  Budget-Friendly Customizations
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                  Personalized, high-quality interior and construction solutions
                  with smart space planning, cost-effective durable materials,
                  and zero hidden costs.
                </p>
              </div>
            </div>

            <div className="light-glass-card mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[26px] p-7">
              <div>
                <h3 className="font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                  Planning a custom home or commercial build?
                </h3>
                <p className="mt-1 text-sm text-[#52525B]">
                  Schedule a free consultation with our team across Andhra
                  Pradesh & Telangana.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#111114] px-6 py-3 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#3F3F46]"
              >
                <span>Book Free Consultation</span>
              </Link>
            </div>
          </section>
        </div>

        <Footer />

    </main>
  );
}
