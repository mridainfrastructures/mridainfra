import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  CORE_VALUES,
  MATERIAL_STAGES,
  WHY_CHOOSE_MRIDA,
} from "@/data/architecturalData";

export const metadata = {
  description:
    "Four decades of construction expertise, 5-year warranty, transparent pricing, and client-centric interior craftsmanship.",
};

export default function WhyMridaPage() {
  return (
    <main className="min-h-screen bg-white text-[#111114]">
      <Navbar />

      <div className="relative bg-white pt-28 sm:pt-36">
          <section className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
            <div className="mb-14 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <h1 className="font-sans text-4xl font-semibold tracking-tight text-[#111114] sm:text-6xl">
                  Four decades of experience in construction
                </h1>
                <p className="mt-6 text-sm leading-relaxed text-[#3F3F46] sm:text-base">
                  Mrida Infra carries forward the construction legacy of{" "}
                  <span className="font-medium text-[#111114]">
                    Suresh Margani
                  </span>
                  , a pillar in the industry for over four decades. Inspired by
                  his expertise,{" "}
                  <span className="font-medium text-[#111114]">
                    Vinay Margani
                  </span>{" "}
                  expanded into modern interiors, uniting tradition with
                  precision design.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                  Our architects and engineers work on homes and commercial buildings across Andhra Pradesh and Telangana.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="light-glass-card overflow-hidden rounded-[28px] p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/hero-reference.webp"
                    alt="Mrida Infra bespoke interior craftsmanship"
                    className="aspect-video w-full rounded-[20px] object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="mb-8 font-sans text-3xl font-semibold tracking-tight text-[#111114] sm:text-4xl">
                Six commitments behind every handover.
              </h2>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {WHY_CHOOSE_MRIDA.map((item) => (
                  <div
                    key={item.title}
                    className="light-glass-card rounded-[24px] p-6"
                  >
                    <span className="font-mono text-[10px] tracking-[0.24em] text-[#3F3F46]">
                      {item.code}
                    </span>
                    <h3 className="mt-2 text-lg font-medium text-[#111114]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="mb-8 font-sans text-3xl font-semibold tracking-tight text-[#111114] sm:text-4xl">
                Materials, pricing and delivery
              </h2>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {MATERIAL_STAGES.map((item) => (
                  <article
                    key={item.code}
                    className="light-glass-card group overflow-hidden rounded-[26px]"
                  >
                    <div className="relative h-44 w-full overflow-hidden border-b border-black/10 bg-white">
                      <Image
                        fill
                        src={item.imageUrl}
                        alt={`${item.title} — ${item.origin}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-medium text-[#111114]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="light-glass-card rounded-[28px] p-7 sm:p-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-sans text-3xl font-semibold tracking-tight text-[#111114]">
                  Core Values
                </h2>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#3F3F46] uppercase hover:text-[#111114]"
                >
                  <span>Explore Portfolio</span>
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {CORE_VALUES.map((v) => (
                  <div key={v.title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3F3F46]" />
                    <div>
                      <h3 className="text-base font-medium text-[#111114]">
                        {v.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                        {v.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <Footer />

    </main>
  );
}
