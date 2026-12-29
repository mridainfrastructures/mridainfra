"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VillaSketchBackground from "@/components/VillaSketchBackground";
import type { PortfolioSpace } from "@/data/architecturalData";
import { useSiteContent } from "@/components/SiteContent";

function PortfolioCategoryCard({
  space,
  onOpenLightbox,
}: {
  space: PortfolioSpace;
  onOpenLightbox: (space: PortfolioSpace, index: number) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const images = space.images;
  const current = images[activeIndex] || images[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <article className="light-glass-card group overflow-hidden rounded-[26px]">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-black/10 bg-white">
        <button
          type="button"
          onClick={() => onOpenLightbox(space, activeIndex)}
          aria-label={`Inspect ${current.caption} in ${space.name}`}
          className="h-full w-full text-left"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </button>

        {/* Photo counter and full-screen preview */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
          <span className="rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-white">
            {activeIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={() => onOpenLightbox(space, activeIndex)}
            aria-label={`Open full view of ${current.caption}`}
            className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full bg-transparent text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Carousel Prev/Next Controls */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${space.name} image`}
              className="absolute left-2.5 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-transparent text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${space.name} image`}
              className="absolute right-2.5 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-transparent text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 pb-2.5 pt-8">
          <p className="truncate text-xs font-medium text-white">
            {current.caption}
          </p>
        </div>
      </div>

      {/* Clickable Thumbnail Strip */}
      <div className="grid grid-cols-5 gap-1.5 border-b border-black/10 bg-white p-2.5">
        {images.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${space.name} variation ${idx + 1}: ${img.caption}`}
            className={`relative aspect-[16/10] overflow-hidden rounded-lg border transition-all ${
              idx === activeIndex
                ? "border-[#3F3F46] ring-2 ring-[#3F3F46]/35"
                : "border-black/10 opacity-70 hover:opacity-100"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      <div className="p-6">
        <h2 className="mb-1.5 text-xl font-normal text-[#111114]">
          {space.name}
        </h2>
        <p className="text-xs leading-relaxed text-[#52525B] sm:text-sm">
          {space.description}
        </p>
      </div>
    </article>
  );
}

export default function PortfolioPage() {
  const { portfolio: PORTFOLIO_SPACES } = useSiteContent();
  const filters = ["All", ...PORTFOLIO_SPACES.map((space) => space.name)];
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<{
    space: PortfolioSpace;
    index: number;
  } | null>(null);

  const visibleSpaces =
    activeFilter === "All"
      ? PORTFOLIO_SPACES
      : PORTFOLIO_SPACES.filter((s) => s.name === activeFilter);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.space.images.length,
              }
            : null
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.space.images.length) %
                  prev.space.images.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const activeLightboxImage = lightbox
    ? lightbox.space.images[lightbox.index]
    : null;

  return (
    <main className="relative min-h-screen bg-[#FAF9F6] text-[#111114]">
      <VillaSketchBackground />
      <Navbar />

      <div className="relative z-10 pt-28 sm:pt-36">
        <section className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="font-sans text-4xl font-semibold tracking-tight text-[#111114] sm:text-6xl">
                Browse our interior design portfolio
              </h1>
            </div>
            <span className="light-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#111114] uppercase">
              <span>{PORTFOLIO_SPACES.length} Portfolio Categories</span>
            </span>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="mb-10 flex flex-wrap gap-2.5">
            {filters.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-all ${
                    isSelected
                      ? "bg-[#111114] font-medium text-white shadow"
                      : "light-glass-card text-[#52525B] hover:text-[#111114]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {activeFilter === "All" ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleSpaces.map((space) => (
                <PortfolioCategoryCard
                  key={space.name}
                  space={space}
                  onOpenLightbox={(s, index) => setLightbox({ space: s, index })}
                />
              ))}
            </div>
          ) : (
            visibleSpaces.map((space) => (
              <div key={space.name} className="space-y-8">
                <div className="light-glass-card rounded-[26px] p-6 sm:p-8">
                  <h2 className="font-sans text-3xl font-semibold tracking-tight text-[#111114]">
                    {space.name}
                    <span className="ml-3 text-sm font-normal tracking-normal text-[#52525B]">{space.images.length} {space.images.length === 1 ? "photo" : "photos"}</span>
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#52525B]">
                    {space.description}
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {space.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setLightbox({ space, index: idx })}
                      className="light-glass-card group overflow-hidden rounded-[22px] text-left transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111114] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                          <ZoomIn className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 p-4">
                        <span className="text-sm font-medium text-[#111114]">
                          {img.caption}
                        </span>
                        <span className="font-mono text-[10px] text-[#3F3F46]">
                          0{idx + 1}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}

          <div className="light-glass-card mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[26px] p-7">
            <div>
              <h3 className="font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                Want custom 3D layouts for your home?
              </h3>
              <p className="mt-1 text-sm text-[#52525B]">
                Share your floor plan and budget with our design team.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#111114] px-6 py-3 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#3F3F46]"
            >
              <span>Request Custom Quote</span>
            </Link>
          </div>
        </section>
      </div>

      {lightbox && activeLightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.space.name} image viewer`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Close image preview"
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {lightbox.space.images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index:
                            (prev.index - 1 + prev.space.images.length) %
                            prev.space.images.length,
                        }
                      : null
                  );
                }}
                className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index:
                            (prev.index + 1) % prev.space.images.length,
                        }
                      : null
                  );
                }}
                className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="relative flex max-h-[88vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeLightboxImage.src}
              alt={activeLightboxImage.alt}
              className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-3 text-center">
              <p className="font-mono text-[10px] tracking-[0.22em] text-white uppercase">
                {lightbox.space.name}, {lightbox.index + 1} /{" "}
                {lightbox.space.images.length}
              </p>
              <p className="mt-1 text-sm font-medium text-white sm:text-base">
                {activeLightboxImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
