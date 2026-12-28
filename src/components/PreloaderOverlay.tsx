"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PreloaderOverlayProps {
  visible: boolean;
  progress: number; // 0..100
}

export default function PreloaderOverlay({
  visible,
  progress,
}: PreloaderOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-6"
        >
          <div className="pointer-events-none absolute inset-0 bg-radial-architectural" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative flex w-full max-w-sm flex-col items-center text-center"
          >
            <div className="mb-6 flex items-center gap-2.5">
              <span className="h-2 w-2 rotate-45 border border-white" />
              <span className="font-mono text-[10px] tracking-[0.34em] text-white uppercase">
                Architectural Visualization
              </span>
            </div>

            <h1 className="mb-2 text-lg font-light tracking-[0.22em] text-white uppercase sm:text-xl">
              INTERIOR <span className="text-white">/</span> ARCHITECTURE
            </h1>
            <p className="mb-8 text-xs tracking-wide text-white/50">
              Calibrating 300-frame structural sequence
            </p>

            {/* Hairline Progress Bar */}
            <div className="relative h-[1px] w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[#3F3F46] via-white to-white"
                initial={{ width: "0%" }}
                animate={{ width: `${Math.min(100, Math.round(progress))}%` }}
                transition={{ ease: "easeOut", duration: 0.2 }}
              />
            </div>

            <div className="mt-3 flex w-full items-center justify-between font-mono text-[10px] tracking-[0.2em] text-white/45">
              <span>BUFFERING SEQUENCE</span>
              <span className="text-white">{Math.round(progress)}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
