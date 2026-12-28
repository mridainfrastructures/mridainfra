import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COMPLETE_SERVICES } from "@/data/architecturalData";

export const metadata = {
  description:
    "Complete construction and interior solutions from Sketching, Architectural Design, Structural Design, Space Planning, Construction, Interior Design, Furniture, and Curtains.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-[#111114]">
      <Navbar />

      <div className="relative bg-white pt-28 sm:pt-36">
        {/* COMPLETE CONSTRUCTION SOLUTIONS (8 Services Grid) */}
        <section className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="font-sans text-4xl font-semibold tracking-tight text-[#111114] sm:text-6xl">
                Architecture, construction and interiors
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
                From Initial Concept to Final Completion — every discipline from
                first sketch and structural design to bespoke furniture and
                curtains unified under one team.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#3F3F46] uppercase transition-colors hover:text-[#111114]"
            >
              <span>Book Free Consultation</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPLETE_SERVICES.map((service) => (
              <article
                key={service.code}
                className="light-glass-card group overflow-hidden rounded-[24px] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-black/10 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.imageUrl}
                    alt={`${service.title} service by Mrida Infra — ${service.subtitle}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-medium text-[#111114]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                    {service.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="light-glass-card mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[26px] p-7">
            <div>
              <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                Planning a custom home or commercial build?
              </h2>
              <p className="mt-1 text-sm text-[#52525B]">
                Schedule a free consultation with our team across Andhra Pradesh
                &amp; Telangana.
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
