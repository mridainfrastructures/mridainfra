"use client";

import React, { useEffect, useRef } from "react";
import { MRIDA_CONTACT } from "@/data/architecturalData";
import { FlowButton } from "@/components/ui/flow-button";
import SplitText from "@/components/ui/SplitText";

export default function ScrollytellingStage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Guarantee muted state before autoplay on iOS/Android mobile webviews
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    const tryPlay = () => {
      if (document.hidden) return;
      video.muted = true;
      if (video.paused) {
        video.play().catch(() => {
          // Ignore autoplay promise rejections if browser defers until interaction
        });
      }
    };

    document.addEventListener("visibilitychange", tryPlay);
    window.addEventListener("pageshow", tryPlay);
    tryPlay();

    let rafId = 0;
    const syncBar = () => {
      if (progressBarRef.current && video.duration > 0) {
        const pct = Math.min(100, (video.currentTime / video.duration) * 100);
        progressBarRef.current.style.width = `${pct.toFixed(1)}%`;
      }
      if (!video.paused && !video.ended) {
        rafId = requestAnimationFrame(syncBar);
      }
    };

    const onPlay = () => {
      if (!rafId) rafId = requestAnimationFrame(syncBar);
    };

    const onPauseOrEnded = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    video.addEventListener("loadedmetadata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPauseOrEnded);
    video.addEventListener("ended", onPauseOrEnded);
    window.addEventListener("touchstart", tryPlay, { once: true, passive: true });
    window.addEventListener("pointerdown", tryPlay, { once: true, passive: true });

    if (!video.paused) {
      rafId = requestAnimationFrame(syncBar);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", tryPlay);
      window.removeEventListener("pageshow", tryPlay);
      video.removeEventListener("loadedmetadata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPauseOrEnded);
      video.removeEventListener("ended", onPauseOrEnded);
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("pointerdown", tryPlay);
    };
  }, []);

  return (
    <section
      id="overview"
      className="relative w-full overflow-hidden bg-[#050505]"
    >
      {/* Opening frame fallback before video streams */}
      <picture>
        <source media="(max-width: 767px)" srcSet="/media/hero-poster-mobile.webp" />
        <img
          src="/media/hero-poster-desktop.webp"
          alt="Mrida Infra architectural pavilion transforming into a completed luxury living space"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {/* Full-screen Dismantle-to-Furnished Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Architectural transformation video from structural disassembly to a fully furnished luxury living room"
        className="pointer-events-none absolute inset-0 z-[1] block h-full w-full object-cover"
      >
        <source media="(max-width: 767px)" src="/media/hero-mobile.mp4" type="video/mp4" />
        <source src="/media/hero-desktop.mp4" type="video/mp4" />
      </video>

      {/* Editorial Edge Scrims for Sharp Contrast */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/25 sm:from-black/80 sm:via-black/25 sm:to-black/25" />

      {/* Bottom Split Editorial Hero Layout */}
      <div className="pointer-events-none relative z-20 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-12 pt-24 sm:min-h-screen sm:px-8 sm:pb-10 lg:px-12 lg:pb-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex items-start lg:flex-1">
            <SplitText
              tag="h1"
              text="Spaces with purpose. Built with precision."
              className="pointer-events-auto text-balance font-sans text-[clamp(1.5rem,8.35vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] lg:text-[min(5.15vw,4.625rem)]"
              effect="rise"
              splitType="words"
              delay={65}
              duration={0.85}
              staggerFrom="start"
              trigger="load"
              hoverEffect="lift"
              accentColor="#FFFFFF"
              textAlign="left"
            />
          </div>

          <div className="max-w-xl lg:w-[42%] lg:max-w-[490px]">
            <p className="font-sans text-sm font-normal leading-[1.6] tracking-[0.005em] text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-[15px]">
              We turn ideas into thoughtfully designed, carefully engineered
              spaces, bringing architecture, interiors, and construction
              together under one roof.
            </p>

            <div className="mt-5">
              <FlowButton
                text="Contact Us"
                href={`https://wa.me/${MRIDA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                  "Hello Mrida Infra, I would like to discuss an architecture or interior design project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="Contact Us on WhatsApp (opens in a new tab)"
                className="pointer-events-auto border-white/85 bg-white/95 text-[#111114] shadow-[0_10px_28px_rgba(0,0,0,0.35)] hover:border-white/30"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Video Playback Indicator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-white/15">
        <div
          ref={progressBarRef}
          className="h-full bg-white"
          style={{ width: "0%" }}
        />
      </div>
    </section>
  );
}
