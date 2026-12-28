"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import GlassSurface from "@/components/ui/GlassSurface";
import SplitText from "@/components/ui/SplitText";
import { STAGE_ICONS } from "@/components/ProcessFlowchartSection";
import { PROCESS_STAGES } from "@/data/processStages";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HowItWorksContent() {
  return (
    <div className="relative pt-28 sm:pt-36">
      <section className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
        {/* Hero Header */}
        <motion.div
          initial={{ y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-14 max-w-3xl"
        >
          <div>
            <SplitText
              tag="h1"
              text="How we design and build your home"
              className="font-sans text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-[#111114] sm:text-6xl"
              effect="rise"
              splitType="words"
              delay={35}
              duration={0.8}
              staggerFrom="start"
              trigger="load"
              accentColor="#3F3F46"
              textAlign="left"
            />
          </div>
          <motion.p
            initial={{ y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: EASE }}
            className="mt-5 text-sm leading-relaxed text-[#52525B] sm:text-base"
          >
            We start with your site, budget and priorities. Here’s how we move from the first drawings to handing over the keys.
          </motion.p>
        </motion.div>

        {/* 8-Stage End-to-End Process Grid */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[stage.iconKey];
            return (
                <motion.div
                  key={stage.code}
                  initial={{ y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0, margin: "140px 0px" }}
                  transition={{
                    duration: 0.35,
                    delay: (idx % 4) * 0.03,
                    ease: EASE,
                  }}
                  className="h-full"
                >
                  <GlassSurface
                    width="100%"
                    height="100%"
                    borderRadius={26}
                    refraction={false}
                    backgroundOpacity={0.65}
                    saturation={1.2}
                  >
                  <div className="flex h-full w-full flex-col justify-between p-2.5 text-left sm:p-3">
                    <div>
                      <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-black/10 bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={stage.image}
                          alt={stage.alt}
                          loading={idx < 4 ? "eager" : "lazy"}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#3F3F46] uppercase shadow-sm">
                          Step {stage.code}
                        </span>
                        <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#3F3F46] shadow-sm">
                          <Icon className="h-3.5 w-3.5 stroke-[1.8]" />
                        </span>
                      </div>
                      <div className="px-1 pb-1">
                        <h3 className="font-sans text-base font-semibold leading-snug tracking-tight text-[#111114] sm:text-[17px]">
                          {stage.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#3F3F46] sm:text-sm">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </GlassSurface>
              </motion.div>
            );
          })}
        </div>

        {/* Closing Manifesto Banner */}
        <div className="mt-14">
          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={28}
            refraction={false}
            backgroundOpacity={0.65}
            saturation={1.2}
          >
            <div className="flex w-full flex-wrap items-center justify-between gap-6 p-5 text-left sm:p-8">
              <div className="max-w-2xl">
                <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#111114] sm:text-3xl">
                  Let’s talk about your project
                </h2>
                <p className="mt-2 text-sm font-medium text-[#3F3F46]">
                  Tell us where you plan to build and when you’d like to move in.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111114] px-6 py-3 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#3F3F46]"
                >
                  <span>Book Free Consultation</span>
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/75 px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#111114] uppercase transition-colors hover:border-[#3F3F46] hover:text-[#3F3F46]"
                >
                  <span>Explore Portfolio</span>
                </Link>
              </div>
            </div>
          </GlassSurface>
        </div>
      </section>
    </div>
  );
}
