"use client";

import React, { useState } from "react";
import { motion, type Transition } from "framer-motion";

export interface VariableFontHoverProps {
  label: string;
  fromFontVariationSettings: string;
  toFontVariationSettings: string;
  transition?: Transition;
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center" | number;
  className?: string;
  onClick?: () => void;
}

function getStaggerIndex(
  index: number,
  total: number,
  staggerFrom: "first" | "last" | "center" | number
): number {
  if (staggerFrom === "first") return index;
  if (staggerFrom === "last") return Math.max(0, total - 1 - index);
  if (staggerFrom === "center") {
    const center = (total - 1) / 2;
    return Math.abs(center - index);
  }
  return Math.abs(staggerFrom - index);
}

export function VariableFontHover({
  label,
  fromFontVariationSettings,
  toFontVariationSettings,
  transition = { type: "spring", duration: 0.4, bounce: 0 },
  staggerDuration = 0.03,
  staggerFrom = "center",
  className = "",
  onClick,
}: VariableFontHoverProps) {
  const [isHovered, setIsHovered] = useState(false);
  const chars = label.split("");

  return (
    <motion.span
      className={`inline-flex items-center select-none ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      aria-label={label}
    >
      {chars.map((char, i) => {
        const delay =
          getStaggerIndex(i, chars.length, staggerFrom) * staggerDuration;

        return (
          <motion.span
            key={`${char}-${i}`}
            aria-hidden="true"
            className="inline-block"
            initial={{ fontVariationSettings: fromFontVariationSettings }}
            animate={{
              fontVariationSettings: isHovered
                ? toFontVariationSettings
                : fromFontVariationSettings,
            }}
            transition={{
              ...transition,
              delay,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        );
      })}
    </motion.span>
  );
}
