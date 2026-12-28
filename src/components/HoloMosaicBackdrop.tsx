"use client";

import React from "react";
import HoloMosaic from "@/components/ui/HoloMosaic";

export default function HoloMosaicBackdrop({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative bg-white text-[#111114] [overflow-x:clip]">
      {/* Sticky full-viewport HoloMosaic WebGL2 canvas spanning down through the footer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-white">
          <HoloMosaic
            color="#ffffff"
            metalColor="#6b7280"
            spectrum="full"
            tileSize={1}
            gap={0.08}
            scatter={0.3}
            tilt={0.35}
            saturation={0.1}
            intensity={1.4}
            ripple={0.6}
            glitter={0.85}
            sheen={0.8}
            grain={0.08}
            speed={0.5}
            intro={true}
            mouseInteraction={true}
            flipOnClick={true}
            lightMode
          />
          <div className="pointer-events-none absolute inset-0 bg-white/30" />
        </div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
