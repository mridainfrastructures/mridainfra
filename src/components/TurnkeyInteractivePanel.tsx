"use client";

import React, { useState } from "react";
import { Layers, Sliders } from "lucide-react";
import {
  ARCHITECTURE_LAYERS,
  CONSTRUCTION_STAGES_SCHEDULE,
  TOTAL_FRAMES,
  getFrameUrl,
} from "@/data/architecturalData";

export default function TurnkeyInteractivePanel() {
  const [selectedLayerId, setSelectedLayerId] = useState(
    ARCHITECTURE_LAYERS[0].id
  );
  const [manualFrame, setManualFrame] = useState(1);
  const [useManualScrub, setUseManualScrub] = useState(false);

  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId) ||
    ARCHITECTURE_LAYERS[0];

  const previewFrame = useManualScrub ? manualFrame : activeLayer.frame;

  const handleSelectLayer = (layerId: string, frame: number) => {
    setUseManualScrub(false);
    setSelectedLayerId(layerId);
    setManualFrame(frame);
  };

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-3.5 lg:col-span-4">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const isSelected = !useManualScrub && layer.id === selectedLayerId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => handleSelectLayer(layer.id, layer.frame)}
                className={`w-full rounded-[24px] p-5 text-left transition-all duration-300 ${
                  isSelected
                    ? "light-glass-card scale-[1.01] ring-1 ring-[#3F3F46]/50"
                    : "light-glass-card opacity-80 hover:opacity-100"
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#3F3F46] uppercase">
                    {layer.elevation}
                  </span>
                  <span className="font-mono text-[10px] text-[#52525B]">
                    F{String(layer.frame).padStart(3, "0")}
                  </span>
                </div>
                <h3 className="text-base font-medium text-[#111114]">
                  {layer.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                  {layer.summary}
                </p>
              </button>
            );
          })}
        </div>

        <div className="light-glass-card rounded-[30px] p-4 sm:p-6 lg:col-span-8">
          <div className="relative aspect-video w-full overflow-hidden rounded-[22px] bg-[#efeff2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getFrameUrl(previewFrame)}
              alt={`${activeLayer.name} — ${activeLayer.elevation} build phase visualization`}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
              <div className="light-glass-pill rounded-full px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#111114] uppercase">
                <Layers className="mr-1.5 inline h-3 w-3 text-[#3F3F46]" />
                {useManualScrub
                  ? `Manual Phase Inspection, F${String(manualFrame).padStart(3, "0")}`
                  : `${activeLayer.name}, ${activeLayer.elevation}`}
              </div>
            </div>
          </div>

          <div className="light-glass-card mt-5 rounded-[22px] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <label
                htmlFor="frame-scrubber"
                className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#52525B] uppercase"
              >
                <Sliders className="h-3.5 w-3.5 text-[#3F3F46]" />
                <span>Interactive Build-Stage Scrubber</span>
              </label>
              <span className="font-mono text-[11px] font-medium text-[#111114]">
                FRAME {String(previewFrame).padStart(3, "0")} / {TOTAL_FRAMES}
              </span>
            </div>
            <input
              id="frame-scrubber"
              type="range"
              min={1}
              max={TOTAL_FRAMES}
              value={previewFrame}
              onChange={(e) => {
                setUseManualScrub(true);
                setManualFrame(Number(e.target.value));
              }}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-black/15 accent-[#3F3F46]"
            />
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {activeLayer.specs.map((spec) => (
                <div
                  key={spec}
                  className="rounded-2xl border border-black/10 bg-white/70 px-3.5 py-2.5 font-mono text-[10px] text-[#3F3F46]"
                >
                  {spec}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stages of Construction & Execution Schedule */}
      <div className="light-glass-card mt-12 overflow-hidden rounded-[28px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 px-6 py-5">
          <div>
            <h3 className="mt-1 text-lg font-medium text-[#111114]">
              Stages of Construction &amp; Delivery
            </h3>
          </div>
          <span className="light-glass-pill rounded-full px-3.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#111114] uppercase">
            6 Supervised Phases
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead>
              <tr className="border-b border-black/10 font-mono text-[10px] tracking-[0.2em] text-[#71717A] uppercase">
                <th className="px-6 py-4">Stage</th>
                <th className="px-6 py-4">Construction / Interior Phase</th>
                <th className="px-6 py-4">Key Deliverables</th>
                <th className="px-6 py-4">Supervision</th>
                <th className="px-6 py-4">Milestone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {CONSTRUCTION_STAGES_SCHEDULE.map((row) => (
                <tr
                  key={row.code}
                  className="transition-colors hover:bg-black/[0.03]"
                >
                  <td className="px-6 py-4 font-mono text-[11px] font-medium text-[#3F3F46]">
                    {row.code}
                  </td>
                  <td className="px-6 py-4 font-medium text-[#111114]">
                    {row.phase}
                  </td>
                  <td className="px-6 py-4 text-[#52525B]">{row.deliverable}</td>
                  <td className="px-6 py-4 font-mono text-[11px] text-[#52525B]">
                    {row.oversight}
                  </td>
                  <td className="px-6 py-4 font-mono text-[11px] font-medium text-[#111114]">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
