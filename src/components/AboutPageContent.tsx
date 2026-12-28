"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import LeadershipSpotlight from "@/components/LeadershipSpotlight";
import GlassSurface from "@/components/ui/GlassSurface";
import SplitText from "@/components/ui/SplitText";
import { OUR_MISSION, OUR_VALUES } from "@/data/architecturalData";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function AboutPageContent() {
  return (
    <div className="relative pt-28 sm:pt-36">
      <section className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
        {/* Hero Intro */}
        <motion.div
          initial={{ y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-14 max-w-3xl"
        >
          <div>
            <SplitText
              tag="h1"
              text="About Mrida Infra"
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
            transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
            className="mt-5 text-sm leading-relaxed text-[#52525B] sm:text-base"
          >
            Mrida Infra designs and builds homes and offices across Andhra Pradesh and Telangana. Our team handles architectural drawings, construction, furniture and interior finishes.
          </motion.p>
        </motion.div>

        {/* CEO Story + Portrait + End-to-End Scope */}
        <LeadershipSpotlight />

        {/* Our Mission (5 Pillars) */}
        <div className="mb-16">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-sans text-3xl font-semibold tracking-[-0.03em] text-[#111114] sm:text-4xl">
              Our Mission
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OUR_MISSION.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0, margin: "140px 0px" }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: EASE,
                }}
                className="transition-opacity duration-300"
              >
                <GlassSurface
                  width="100%"
                  height="100%"
                  borderRadius={24}
                  refraction={false}
                  backgroundOpacity={0.62}
                  saturation={1.2}
                >
                  <div className="h-full w-full p-4 text-left">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-[#3F3F46]">
                      {item.code}
                    </span>
                    <h3 className="mt-2 font-sans text-lg font-semibold text-[#111114]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </GlassSurface>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Our Values (5 Pillars) */}
        <div className="mb-14">
          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={28}
            refraction={false}
            backgroundOpacity={0.62}
            saturation={1.2}
          >
            <div className="w-full p-5 sm:p-8">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-sans text-3xl font-semibold tracking-[-0.03em] text-[#111114] sm:text-4xl">
                    Our Values
                  </h2>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#3F3F46] uppercase transition-colors hover:text-[#111114]"
                >
                  <span>Explore Portfolio</span>
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {OUR_VALUES.map((v, idx) => (
                  <motion.div
                    key={v.title}
                    initial={{ y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0, margin: "140px 0px" }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.04,
                      ease: EASE,
                    }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3F3F46]" />
                    <div>
                      <h3 className="font-sans text-base font-semibold text-[#111114]">
                        {v.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                        {v.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </GlassSurface>
        </div>

        {/* Closing Banner */}
        <div>
          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={28}
            refraction={false}
            backgroundOpacity={0.62}
            saturation={1.2}
          >
            <div className="flex w-full flex-wrap items-center justify-between gap-6 p-5 sm:p-8">
              <div className="max-w-2xl">
                <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#111114] sm:text-3xl">
                  What are you planning to build?
                </h2>
                <p className="mt-2 text-sm text-[#52525B]">
                  Share your plans with our architects and interior designers.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#111114] px-6 py-3 text-xs font-medium tracking-[0.14em] text-white uppercase transition-all duration-300 hover:scale-[1.02] hover:bg-[#3F3F46]"
              >
                <span>Start Your Project</span>
              </Link>
            </div>
          </GlassSurface>
        </div>
      </section>
    </div>
  );
}
