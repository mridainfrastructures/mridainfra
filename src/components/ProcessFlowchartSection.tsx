"use client";

import React, { useCallback, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Compass,
  Hammer,
  KeyRound,
  Lamp,
  MessageSquare,
  Palette,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import { PROCESS_STAGES, type StageIconKey } from "@/data/processStages";

export const STAGE_ICONS: Record<StageIconKey, LucideIcon> = {
  consultation: MessageSquare,
  sketching: PenTool,
  planning: Compass,
  visualization: Box,
  materials: Palette,
  construction: Hammer,
  interiors: Lamp,
  handover: KeyRound,
};

export default function ProcessFlowchartSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = useCallback((direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const distance = direction === "next" ? 260 : -260;
    el.scrollBy({ left: distance, behavior: "smooth" });
  }, []);

  return (
    <section
      id="process-flowchart"
      className="relative border-t border-black/10 bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#52525B] uppercase">
              Project Execution Workflow
            </p>
            <h2 className="font-sans text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#111114] sm:text-5xl">
              From first sketch to keys in your hand.
            </h2>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#52525B] sm:text-sm">
              Follow every stage in one seamless journey from client consultation and hand sketching to site construction, custom interiors, and welcoming your family home.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTrack("prev")}
                aria-label="Scroll flowchart left"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#111114] transition-colors hover:bg-[#111114] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack("next")}
                aria-label="Scroll flowchart right"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#111114] transition-colors hover:bg-[#111114] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#F8F9FA] px-4 py-2 font-mono text-[10px] font-medium tracking-[0.18em] text-[#111114] uppercase transition-colors hover:bg-[#111114] hover:text-white"
            >
              <span>Explore How It Works</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Continuous Single-Row Architectural Flowchart Track */}
        <div
          ref={trackRef}
          role="region"
          aria-label="End-to-end architectural execution flowchart"
          className="overflow-x-auto pb-4 [scrollbar-color:rgba(17,17,20,0.2)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-black/20 [&::-webkit-scrollbar-track]:bg-transparent"
        >
          <div className="inline-flex min-w-max items-stretch gap-0 pr-4">
            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.iconKey];
              const isFinal = idx === PROCESS_STAGES.length - 1;
              const isFirst = idx === 0;

              return (
                <div key={stage.code} className="flex items-stretch">
                  {/* Single Flowchart Column: Top Spine Node + Vertical Stem + Compact Stage Box */}
                  <div className="flex w-[205px] shrink-0 flex-col sm:w-[222px]">
                    {/* Top Horizontal Pipeline Rail */}
                    <div className="relative flex items-center justify-center pb-0 pt-1">
                      {/* Left connector half-line */}
                      {!isFirst && (
                        <div
                          aria-hidden="true"
                          className="absolute left-0 right-1/2 top-1/2 h-[2px] -translate-y-1/2 bg-[#111114]/20"
                        />
                      )}
                      {/* Right connector half-line */}
                      {!isFinal && (
                        <div
                          aria-hidden="true"
                          className="absolute left-1/2 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#111114]/20"
                        />
                      )}

                      {/* Circular Flowchart Step Node */}
                      <div
                        className={`relative z-10 inline-flex h-8 items-center gap-1.5 rounded-full px-3 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase shadow-xs ${
                          isFinal
                            ? "bg-[#111114] text-white ring-4 ring-[#111114]/10"
                            : "border border-[#111114]/25 bg-white text-[#111114]"
                        }`}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        <span>{stage.code}</span>
                      </div>
                    </div>

                    {/* Vertical Diagram Stem connecting Node -> Process Box */}
                    <div
                      aria-hidden="true"
                      className="flex flex-col items-center"
                    >
                      <div className="h-3.5 w-[2px] bg-[#111114]/20" />
                      <div className="-mt-1 h-1.5 w-1.5 rotate-45 border-b-2 border-r-2 border-[#111114]/35" />
                    </div>

                    {/* Flowchart Stage Box */}
                    <article
                      className={`mt-1 flex flex-1 flex-col overflow-hidden rounded-xl border bg-white p-2.5 transition-colors duration-200 ${
                        isFinal
                          ? "border-[#111114] ring-1 ring-[#111114]/15 shadow-[0_12px_28px_rgba(17,17,20,0.08)]"
                          : "border-[#111114]/15 shadow-[0_4px_16px_rgba(17,17,20,0.04)] hover:border-[#111114]/35"
                      }`}
                    >
                      {/* Stage Real Photo */}
                      <div className="relative mb-2.5 aspect-[16/10] w-full overflow-hidden rounded-lg border border-black/10 bg-[#F4F5F7]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={stage.image}
                          alt={stage.alt}
                          loading={idx < 5 ? "eager" : "lazy"}
                          className={`h-full w-full object-cover ${
                            isFinal ? "object-[50%_20%]" : "object-center"
                          }`}
                        />
                        <span className="absolute left-1.5 top-1.5 rounded bg-white/95 px-1.5 py-0.5 font-mono text-[8px] font-semibold tracking-[0.14em] text-[#111114] uppercase shadow-xs">
                          {stage.phaseLabel}
                        </span>
                      </div>

                      {/* Stage Copy */}
                      <div className="flex flex-1 flex-col justify-between px-0.5 pb-0.5">
                        <div>
                          <h3 className="font-sans text-sm font-semibold leading-snug tracking-tight text-[#111114]">
                            {stage.shortTitle}
                          </h3>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#52525B]">
                            {stage.description}
                          </p>
                        </div>

                        {/* Flowchart Node Output / Deliverable Chip */}
                        <div
                          className={`mt-2.5 flex items-center justify-between border-t pt-2 font-mono text-[9px] tracking-[0.1em] uppercase ${
                            isFinal
                              ? "border-[#111114]/20 font-semibold text-[#111114]"
                              : "border-black/10 text-[#52525B]"
                          }`}
                        >
                          <span>{stage.outputLabel}</span>
                          {isFinal && (
                            <KeyRound
                              className="h-3 w-3 shrink-0 text-[#111114]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      </div>
                    </article>
                  </div>

                  {/* Inter-Column Directional Flow Arrow Bridge (in the same single horizontal row) */}
                  {!isFinal && (
                    <div
                      aria-hidden="true"
                      className="flex shrink-0 items-center justify-center px-1 pt-9"
                    >
                      <div className="relative flex w-7 items-center justify-center">
                        <div className="h-[2px] w-full bg-[#111114]/25" />
                        <div className="absolute flex h-5 w-5 items-center justify-center rounded-full border border-[#111114]/20 bg-white text-[#111114] shadow-xs">
                          <ArrowRight className="h-2.5 w-2.5" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
