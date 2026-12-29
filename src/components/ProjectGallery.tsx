"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn, X } from "lucide-react";

export interface GalleryPhoto {
  src: string;
  title: string;
  category: string;
  orientation: "landscape" | "portrait";
}

export const COMPLETED_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: "/media/gallery/gallery-01.webp",
    title: "Arched Teak Foyer Partition & Niches",
    category: "Living & Joinery",
    orientation: "landscape",
  },
  {
    src: "/media/gallery/gallery-02.webp",
    title: "Fluted Wood & Marble Media Wall",
    category: "Living Room",
    orientation: "landscape",
  },
  {
    src: "/media/gallery/gallery-03.webp",
    title: "Custom Drapery & Profile Ceiling Lighting",
    category: "Curtains & Ceilings",
    orientation: "landscape",
  },
  {
    src: "/media/gallery/gallery-04.webp",
    title: "Ashtalakshmi Carved Brass & Fluted Glass Pooja Room",
    category: "Divine Room",
    orientation: "portrait",
  },
  {
    src: "/media/gallery/gallery-05.webp",
    title: "Charcoal & Teak L-Shaped Modular Kitchen",
    category: "Modular Kitchen",
    orientation: "portrait",
  },
  {
    src: "/media/gallery/gallery-06.webp",
    title: "Glass Balustrade Staircase & Timber Divider",
    category: "Staircase & Millwork",
    orientation: "portrait",
  },
  {
    src: "/media/gallery/gallery-07.webp",
    title: "Statuario Marble TV Wall with Brass Inlay",
    category: "Living Room",
    orientation: "portrait",
  },
  {
    src: "/media/gallery/gallery-08.webp",
    title: "Scalloped Arch Wardrobe & Window Bay Seat",
    category: "Bedroom & Carpentry",
    orientation: "portrait",
  },
  {
    src: "/media/gallery/gallery-09.webp",
    title: "Backlit Floating Study & Showcase Unit",
    category: "Custom Carpentry",
    orientation: "portrait",
  },
];

export default function ProjectGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const widePhotos = COMPLETED_GALLERY_PHOTOS.filter(
    (p) => p.orientation === "landscape"
  );
  const tallPhotos = COMPLETED_GALLERY_PHOTOS.filter(
    (p) => p.orientation === "portrait"
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % COMPLETED_GALLERY_PHOTOS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + COMPLETED_GALLERY_PHOTOS.length) %
              COMPLETED_GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const activePhoto =
    lightboxIndex !== null ? COMPLETED_GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <div id="gallery" className="mt-10 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[#52525B]">
          Click any photo to inspect full view
        </span>
      </div>

      {/* Row 1: 3 Wide Landscape Architectural Shots */}
      <div className="grid gap-4 sm:grid-cols-3">
        {widePhotos.map((photo) => {
          const idx = COMPLETED_GALLERY_PHOTOS.indexOf(photo);
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-video w-full overflow-hidden rounded-[22px] border border-black/10 bg-white text-left shadow-[0_8px_24px_rgba(17,17,20,0.04)] transition-shadow hover:shadow-[0_14px_34px_rgba(17,17,20,0.1)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={`${photo.title} — ${photo.category} project by Mrida Infra`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 pt-10">
                <span className="font-mono text-[9px] tracking-[0.2em] text-white uppercase">
                  {photo.category}
                </span>
                <p className="mt-0.5 text-sm font-medium text-white">
                  {photo.title}
                </p>
              </div>
              <span className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#111114] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Row 2: 6 Vertical Portrait Architectural Shots */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {tallPhotos.map((photo) => {
          const idx = COMPLETED_GALLERY_PHOTOS.indexOf(photo);
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[3/5] w-full overflow-hidden rounded-[22px] border border-black/10 bg-white text-left shadow-[0_8px_24px_rgba(17,17,20,0.04)] transition-shadow hover:shadow-[0_14px_34px_rgba(17,17,20,0.1)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={`${photo.title} — ${photo.category} project by Mrida Infra`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3.5 pt-10">
                <span className="font-mono text-[9px] tracking-[0.18em] text-white uppercase">
                  {photo.category}
                </span>
                <p className="mt-0.5 line-clamp-2 text-xs font-medium leading-snug text-white">
                  {photo.title}
                </p>
              </div>
              <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-[#111114] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                <ZoomIn className="h-3 w-3" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery preview"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + COMPLETED_GALLERY_PHOTOS.length) %
                  COMPLETED_GALLERY_PHOTOS.length
              );
            }}
            className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <div
            className="relative flex max-h-[88vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhoto.src}
              alt={`${activePhoto.title} — ${activePhoto.category} full view by Mrida Infra`}
              className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-3 text-center">
              <p className="font-mono text-[10px] tracking-[0.22em] text-white uppercase">
                {activePhoto.category}, {lightboxIndex + 1} /{" "}
                {COMPLETED_GALLERY_PHOTOS.length}
              </p>
              <p className="mt-1 text-sm font-medium text-white sm:text-base">
                {activePhoto.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex + 1) % COMPLETED_GALLERY_PHOTOS.length
              );
            }}
            className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
