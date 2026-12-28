"use client";

import React, { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PieChart as PieChartIcon } from "lucide-react";
import {
  DonutChart,
  type DonutChartSegment,
} from "@/components/ui/donut-chart";
import { useSiteContent } from "@/components/SiteContent";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectAnalyticsSection() {
  const { chart: PROJECT_ANALYTICS_BY_YEAR } = useSiteContent();
  const [selectedYear, setSelectedYear] = useState(
    PROJECT_ANALYTICS_BY_YEAR[0].year
  );
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [pinnedLabel, setPinnedLabel] = useState<string | null>(null);

  const snapshot = useMemo(
    () =>
      PROJECT_ANALYTICS_BY_YEAR.find((y) => y.year === selectedYear) ||
      PROJECT_ANALYTICS_BY_YEAR[0],
    [selectedYear, PROJECT_ANALYTICS_BY_YEAR]
  );

  const hasVerifiedData = useMemo(
    () =>
      snapshot.slices.some((s) => typeof s.count === "number" && s.count > 0),
    [snapshot]
  );

  const totalCount = useMemo(
    () =>
      snapshot.slices.reduce(
        (sum, item) => sum + (typeof item.count === "number" ? item.count : 0),
        0
      ),
    [snapshot]
  );

  // Use real counts when provided; while data is pending, render equal visual
  // segments so the animated ring remains interactive without fake numbers.
  const chartData: DonutChartSegment[] = useMemo(
    () =>
      snapshot.slices.map((item) => ({
        value: hasVerifiedData ? (item.count ?? 0) : 1,
        color: item.color,
        label: item.label,
        rawCount: item.count,
      })),
    [snapshot, hasVerifiedData]
  );

  const activeLabel = hoveredLabel ?? pinnedLabel;
  const activeSlice =
    snapshot.slices.find((s) => s.label === activeLabel) ?? null;

  const activePercentage =
    hasVerifiedData && activeSlice && totalCount > 0
      ? Math.round(((activeSlice.count ?? 0) / totalCount) * 100)
      : null;

  const handleSegmentHover = useCallback(
    (segment: DonutChartSegment | null) => {
      setHoveredLabel(segment?.label ?? null);
    },
    []
  );

  const displayLabel = activeSlice?.label ?? snapshot.year;
  const displayValue = hasVerifiedData
    ? activeSlice
      ? String(activeSlice.count ?? 0)
      : String(snapshot.totalProjects ?? totalCount)
    : "Pending";

  return (
    <section
      id="analytics"
      className="relative border-t border-black/10 bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="rounded-[28px] border border-black/10 bg-white p-5 text-left shadow-[0_12px_36px_rgba(17,17,20,0.04)] sm:p-8 lg:p-10">
            {/* Header Row */}
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-sans text-2xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#111114] sm:text-4xl">
                  Where our projects stand
                </h2>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {hasVerifiedData
                    ? "See how many projects we’ve completed and how many are at each stage."
                    : "Analytics dashboard configured across all interior & construction categories — awaiting official annual project counts."}
                </p>
              </div>

              {/* Status Badge / Switcher Pills */}
              {PROJECT_ANALYTICS_BY_YEAR.length > 1 ? (
                <div className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-white/80 p-1 shadow-sm">
                  {PROJECT_ANALYTICS_BY_YEAR.map((entry) => {
                    const isActive = entry.year === snapshot.year;
                    return (
                      <button
                        key={entry.year}
                        type="button"
                        onClick={() => {
                          setSelectedYear(entry.year);
                          setHoveredLabel(null);
                          setPinnedLabel(null);
                        }}
                        className={`whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors ${
                          isActive
                            ? "bg-[#111114] text-white shadow-sm"
                            : "text-slate-600 hover:text-[#111114]"
                        }`}
                      >
                        {entry.label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#111114] uppercase">
                  {snapshot.label}
                </span>
              )}
            </div>

            {/* Unified Single-Glass Layout (No Nested Boxes) */}
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left: Animated DonutChart directly inside the glass container */}
              <div className="flex flex-col items-center justify-center lg:col-span-5">
                <div className="mb-4 flex w-full max-w-[290px] items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-slate-600 uppercase">
                    <PieChartIcon className="h-3.5 w-3.5 text-blue-600" />
                    <span>Status Breakdown</span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {hasVerifiedData ? "Hover segment" : "Awaiting data"}
                  </span>
                </div>

                <DonutChart
                  key={snapshot.year}
                  data={chartData}
                  size={250}
                  strokeWidth={28}
                  animationDuration={1.15}
                  animationDelayPerSegment={0.07}
                  highlightOnHover={true}
                  activeSegmentLabel={activeLabel}
                  onSegmentHover={handleSegmentHover}
                  centerContent={
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={displayLabel}
                        initial={{ scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2, ease: "circOut" }}
                        className="flex flex-col items-center justify-center px-3 text-center"
                      >
                        <p className="max-w-[135px] truncate font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">
                          {displayLabel}
                        </p>
                        <p
                          className={`mt-1 font-sans font-bold tracking-tight text-[#111114] ${
                            hasVerifiedData ? "text-4xl" : "text-2xl"
                          }`}
                        >
                          {displayValue}
                        </p>
                        {activePercentage !== null ? (
                          <p className="mt-0.5 font-mono text-xs font-medium text-slate-600">
                            [{activePercentage}%]
                          </p>
                        ) : (
                          <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                            {hasVerifiedData ? "Total Projects" : "Data Pending"}
                          </p>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  }
                />
              </div>

              {/* Right: Clean Hairline-Separated KPIs & Breakdown Rows */}
              <div className="space-y-6 lg:col-span-7 lg:border-l lg:border-black/10 lg:pl-10">
                <div className="grid grid-cols-2 gap-4 border-b border-black/10 pb-6">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
                      Total Projects
                    </p>
                    <p className="mt-1.5 font-sans text-2xl font-semibold text-[#111114] sm:text-3xl">
                      {snapshot.totalProjects ?? "—"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      {snapshot.totalProjects !== null
                        ? "Completed & scheduled"
                        : "Awaiting figures"}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase">
                      Ongoing Sites
                    </p>
                    <p className="mt-1.5 font-sans text-2xl font-semibold text-[#111114] sm:text-3xl">
                      {snapshot.ongoingProjects ?? "—"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      Andhra Pradesh &amp; Telangana
                    </p>
                  </div>
                </div>

                {/* Animated Breakdown Rows */}
                <div className="space-y-1.5">
                  {snapshot.slices.map((slice, index) => {
                    const isActive = activeLabel === slice.label;
                    const pct =
                      hasVerifiedData && totalCount > 0
                        ? Math.round(((slice.count ?? 0) / totalCount) * 100)
                        : null;
                    return (
                      <motion.button
                        key={`${snapshot.year}-${slice.id}`}
                        type="button"
                        initial={{ x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0, margin: "120px 0px" }}
                        transition={{
                          delay: 0.15 + index * 0.06,
                          duration: 0.35,
                        }}
                        onMouseEnter={() => setHoveredLabel(slice.label)}
                        onMouseLeave={() => setHoveredLabel(null)}
                        onClick={() =>
                          setPinnedLabel((prev) =>
                            prev === slice.label ? null : slice.label
                          )
                        }
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-200 ${
                          isActive
                            ? "bg-slate-100/90 ring-1 ring-slate-900/10"
                            : "hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className="h-3 w-3 shrink-0 rounded-full"
                            style={{ backgroundColor: slice.color }}
                          />
                          <span className="truncate text-xs font-medium text-[#111114] sm:text-sm">
                            {slice.label}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-3 font-mono text-xs">
                          <span className="font-semibold text-[#111114]">
                            {slice.count ?? "—"}
                          </span>
                          <span className="text-right text-slate-600">
                            {pct !== null ? `${pct}%` : "Pending"}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
