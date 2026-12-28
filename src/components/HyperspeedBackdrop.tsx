"use client";

import React from "react";
import Hyperspeed from "@/components/ui/Hyperspeed";

export default function HyperspeedBackdrop({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative bg-white text-[#111114] [overflow-x:clip]">
      {/* Sticky full-viewport White Light-Theme Hyperspeed Canvas spanning down to the very end of the footer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-white">
          <Hyperspeed
            curve="winding"
            curvature={1.15}
            speed={1.05}
            boost={3}
            fov={114}
            boostFov={145}
            lanes={5}
            roadWidth={26}
            medianWidth={4}
            density={75}
            trailLength={1.35}
            lightSize={1.25}
            poles={34}
            poleHeight={1.2}
            dust={300}
            glow={0.8}
            reflections={0.55}
            roadOpacity={0.14}
            steer={0.35}
            tailColors={["#d856bf", "#6750a2", "#c247ac"]}
            headColors={["#03b3c3", "#0e5ea5", "#324555"]}
            poleColors={["#03b3c3"]}
            interactive={false}
            roadColor="#efeff2"
            lineColor="#d0d0d7"
            theme="light"
          />
          {/* Subtle top/bottom fade & whisper-light veil so expanded trails stay crisp behind dark text */}
          <div className="absolute inset-0 bg-white/25" />
        </div>
      </div>

      {/* Foreground Light-Theme Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
