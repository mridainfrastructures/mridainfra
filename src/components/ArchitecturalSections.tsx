"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { X } from "lucide-react";
import { useSiteContent } from "./SiteContent";
import {
  COMPLETE_SERVICES,
  MATERIAL_STAGES,
  PORTFOLIO_SPACES,
  type PortfolioSpace,
} from "@/data/architecturalData";
import TiltedGridShowcase from "./TiltedGridShowcase";
import ProjectAnalyticsSection from "./ProjectAnalyticsSection";
import ProcessFlowchartSection from "./ProcessFlowchartSection";
import SocialReviewsSection from "./SocialReviewsSection";
import Footer from "./Footer";
import type { SocialAndReviewsPayload } from "@/lib/socialReviews";

function SpacePhotos({ space, index }: { space: PortfolioSpace; index: number }) {
  const frame = React.useRef<HTMLButtonElement>(null);
  const overlay = React.useRef<HTMLImageElement>(null);
  const viewer = React.useRef<HTMLDialogElement>(null);
  const visible = useInView(frame);
  const [photo, setPhoto] = React.useState<PortfolioSpace["images"][number] | null>(null);
  const [first, second] = space.images;
  if (!first) return null;

  function openPhoto() {
    // During the crossfade, open whichever image is more visible.
    const opacity = overlay.current ? Number(getComputedStyle(overlay.current).opacity) : 0;
    setPhoto(second && opacity >= 0.5 ? second : first);
    viewer.current?.showModal();
  }

  return (
    <>
      <button
        ref={frame}
        type="button"
        aria-label={`View current ${space.name} photo`}
        aria-haspopup="dialog"
        className="relative mb-5 block aspect-video w-full cursor-zoom-in overflow-hidden rounded-2xl bg-white"
        onClick={openPhoto}
      >
        <Image fill src={first.src} alt={first.alt} className="object-cover" />
        {second && (
          <Image
            ref={overlay}
            fill
            src={second.src}
            alt={second.alt}
            className="space-crossfade object-cover opacity-0"
            style={{
              animationDelay: `${(index % 3) * 0.45}s`,
              animationPlayState: visible && !photo ? "running" : "paused",
            }}
          />
        )}
      </button>
      <dialog
        ref={viewer}
        aria-label={`${space.name} photo`}
        className="space-viewer fixed inset-0 m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90"
        onClose={() => setPhoto(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close();
        }}
      >
        {photo && (
          <Image
            width={1600}
            height={900}
            src={photo.src}
            alt={photo.alt}
            className="h-auto max-h-[88dvh] w-auto max-w-[96vw] rounded-lg"
          />
        )}
        <button
          type="button"
          aria-label="Close photo"
          onClick={() => viewer.current?.close()}
          className="fixed right-4 top-4 grid size-11 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
        >
          <X size={22} />
        </button>
      </dialog>
    </>
  );
}

export default function ArchitecturalSections({
  socialData,
}: {
  socialData: SocialAndReviewsPayload;
}) {
  const { portfolio } = useSiteContent();
  return (
    <div className="bg-white text-[#111114]">
      {/* SECTION 1: DESIGN SHOWCASE (#architecture) */}
      <section
        id="architecture"
        className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
      >
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-sans text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#111114] sm:text-5xl">
              A look inside our completed homes
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#3F3F46] uppercase transition-colors hover:text-[#111114]"
          >
            <span>View Full Portfolio</span>
          </Link>
        </div>

        <TiltedGridShowcase />
      </section>

      {/* SECTION 2: WHY MRIDA INFRA (#materials) */}
      <section
        id="materials"
        className="relative border-t border-black/10 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-sans text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#111114] sm:text-5xl">
                What to expect when you build with us
              </h2>
            </div>
            <Link
              href="/why-mrida"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#3F3F46] uppercase transition-colors hover:text-[#111114]"
            >
              <span>Explore Heritage & Values</span>
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MATERIAL_STAGES.map((item, i) => (
              <motion.article
                key={item.code}
                initial={{ y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0, margin: "140px 0px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="light-glass-card group overflow-hidden rounded-[26px] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 w-full overflow-hidden border-b border-black/10 bg-white">
                  <Image
                    fill
                    src={item.imageUrl}
                    alt={`${item.title} — ${item.origin}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="mb-1 text-base font-medium text-[#111114]">
                    {item.title}
                  </h3>
                  <p className="mb-2 font-mono text-[10px] text-[#52525B]">
                    {item.origin}
                  </p>
                  <p className="text-xs leading-relaxed text-[#52525B]">
                    {item.detail}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PORTFOLIO SPACES (#furniture) */}
      <section
        id="furniture"
        className="relative mx-auto max-w-[1440px] border-t border-black/10 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
      >
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-sans text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#111114] sm:text-5xl">
              Signature spaces crafted for everyday living.
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="light-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#111114] uppercase hover:text-[#3F3F46]"
          >
            <span>View Full Portfolio</span>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_SPACES.map((space, idx) => (
            <motion.div
              key={space.name}
              initial={{ y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0, margin: "140px 0px" }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="light-glass-card rounded-[26px] p-6"
            >
              <SpacePhotos
                space={portfolio.find((item) => item.name === space.name) ?? space}
                index={idx}
              />
              <h3 className="mb-1.5 text-xl font-normal text-[#111114]">
                {space.name}
              </h3>
              <p className="text-xs leading-relaxed text-[#52525B] sm:text-sm">
                {space.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECT DATA ANALYTICS & PIE CHART (#analytics) */}
      <ProjectAnalyticsSection />

      {/* END-TO-END PROCESS FLOWCHART (#process-flowchart) */}
      <ProcessFlowchartSection />

      {/* SECTION 4: SERVICES (#lighting) */}
      <section
        id="lighting"
        className="relative border-t border-black/10 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-sans text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#111114] sm:text-5xl">
                Our design and construction services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#3F3F46] uppercase transition-colors hover:text-[#111114]"
            >
              <span>Explore All Services</span>
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPLETE_SERVICES.map((service) => (
              <Link
                key={service.code}
                href="/services"
                className="light-glass-card group overflow-hidden rounded-[24px] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-black/10 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.imageUrl}
                    alt={`${service.title} service by Mrida Infra — ${service.subtitle}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-base font-medium text-[#111114]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                    {service.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SocialReviewsSection initialData={socialData} />

      <Footer />
    </div>
  );
}
