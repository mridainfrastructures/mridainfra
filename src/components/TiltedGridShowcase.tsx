"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
import { useSiteContent } from "@/components/SiteContent";

export default function TiltedGridShowcase() {
  const gallery = useSiteContent().gallery;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null || gallery.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.length,
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, gallery.length]);

  const activePhoto =
    lightboxIndex !== null ? gallery[lightboxIndex] : null;

  return (
    <>
      <TiltedGridHero
        images={gallery}
        onImageClick={(_img, idx) => setLightboxIndex(idx)}
        className="h-[480px] w-full rounded-[30px] border border-border bg-background shadow-[0_12px_36px_rgba(17,17,20,0.05)] sm:h-[560px]"
      >
        <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-between py-10 text-center sm:py-12">
          <div className="px-6">
            <h3 className="text-balance font-sans text-3xl font-normal tracking-tight text-foreground sm:text-5xl">
              Inside our projects
            </h3>
          </div>

          <div className="px-6">
            <p className="max-w-md text-balance text-xs text-muted-foreground sm:text-sm">
              Explore the woodwork, lighting and furniture in homes we’ve completed across Andhra Pradesh and Telangana.
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-[#3F3F46] uppercase">
              Click or tap any photo to inspect full view
            </p>
          </div>
        </div>
      </TiltedGridHero>

      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt || "Design showcase image preview"}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close showcase preview"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous showcase photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + gallery.length) % gallery.length,
                  );
                }}
                className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next showcase photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % gallery.length);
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
              src={activePhoto.src}
              alt={activePhoto.alt || "Completed Mrida Infra design"}
              className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-3 text-center">
              <p className="font-mono text-[10px] tracking-[0.22em] text-white uppercase">
                Design Showcase, {lightboxIndex + 1} / {gallery.length}
              </p>
              {activePhoto.alt && (
                <p className="mt-1 text-sm font-medium text-white sm:text-base">
                  {activePhoto.alt}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
