"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import GlassSurface from "@/components/ui/GlassSurface";

const EASE = [0.22, 1, 0.36, 1] as const;

const CEO_PHOTOS = [
  {
    src: "/ceo-vinay.jpg",
    alt: "Vinay Margani — Founder & CEO of Mrida Infra (white shirt portrait)",
  },
  {
    src: "/ceo-vinay-2.jpg?v=2",
    alt: "Vinay Margani — Founder & CEO of Mrida Infra (navy blazer portrait)",
  },
] as const;

export default function LeadershipSpotlight() {
  const [activePhoto, setActivePhoto] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % CEO_PHOTOS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const allFailed = CEO_PHOTOS.every((_, idx) => failedPhotos[idx]);

  return (
    <div className="mb-20 space-y-10">
      {/* CEO & Founder Featured Story Card */}
      <div>
        <GlassSurface
          width="100%"
          height="auto"
          borderRadius={30}
          refraction={false}
          backgroundOpacity={0.62}
          saturation={1.2}
        >
          <div className="grid w-full gap-8 p-4 sm:p-8 lg:grid-cols-12 lg:items-center">
            {/* Portrait Slot (cycles between both Vinay Margani portraits every 5s) */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-black/10 bg-white">
                {!allFailed ? (
                  CEO_PHOTOS.map((photo, idx) =>
                    failedPhotos[idx] ? null : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        key={photo.src}
                        src={photo.src}
                        alt={photo.alt}
                        onError={() =>
                          setFailedPhotos((prev) => ({ ...prev, [idx]: true }))
                        }
                        className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ease-in-out ${
                          activePhoto === idx
                            ? "opacity-100"
                            : "pointer-events-none opacity-0"
                        }`}
                      />
                    )
                  )
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#3F3F46]/30 bg-white/80 text-[#3F3F46] shadow-sm">
                      <User className="h-9 w-9 stroke-[1.5]" />
                    </div>
                    <p className="mt-5 font-sans text-lg font-semibold tracking-tight text-[#111114]">
                      Vinay Margani
                    </p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                      Founder &amp; CEO, Portrait Slot
                    </p>
                    <p className="mt-3 max-w-[230px] text-xs leading-relaxed text-[#52525B]">
                      Ready for CEO photograph (<code>public/ceo-vinay.jpg</code>)
                    </p>
                  </div>
                )}

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="w-full rounded-2xl border border-white/25 bg-[#111114]/65 px-4 py-2.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.28)]">
                    <p className="font-sans text-sm font-semibold text-white">
                      Vinay Margani
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-white uppercase">
                      Founder &amp; Chief Executive Officer
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder's Story Narrative */}
            <div className="lg:col-span-7">
              <h2 className="font-sans text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#111114] sm:text-4xl">
                A Journey of Experiences. A Vision for the Future.
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#3F3F46] sm:text-base">
                <p>
                  The journey of{" "}
                  <span className="font-semibold text-[#111114]">
                    Vinay Margani
                  </span>
                  , son of{" "}
                  <span className="font-semibold text-[#111114]">
                    Suresh Margani
                  </span>
                  , has been shaped by diverse experiences, ambitions, and a
                  desire to create something meaningful.
                </p>
                <p>
                  His pursuit of the Civil Services introduced him to broader
                  perspectives on society, infrastructure, public development,
                  and the importance of building systems that serve people&apos;s
                  needs. This phase of his journey strengthened his discipline,
                  analytical thinking, and understanding of the world around
                  him.
                </p>
                <p>
                  His experience in the software industry brought another
                  dimension to his professional outlook. Working in a
                  technology-driven environment exposed him to structured
                  processes, innovation, problem-solving, and the importance of
                  bringing different elements together to achieve a common goal.
                </p>
                <p>
                  Over time, these experiences shaped a new direction. He began
                  to recognize an opportunity to bring greater coordination and
                  a more integrated approach to the way spaces are designed and
                  built.
                </p>
                <p>
                  With this vision,{" "}
                  <span className="font-semibold text-[#111114]">
                    MRIDA Infra
                  </span>{" "}
                  was founded to bring the entire journey of creating a space
                  under one roof.
                </p>
                <p>
                  Today, MRIDA Infra brings together architectural design,
                  structural engineering, space planning, construction, interior
                  design, custom furniture, and curtains through an integrated
                  approach to residential and commercial projects.
                </p>
                <p>
                  What began as a journey across different professional
                  disciplines evolved into a vision to create thoughtfully
                  designed spaces through a more connected approach to design
                  and construction.
                </p>
              </div>
            </div>
          </div>
        </GlassSurface>
      </div>

      {/* End-to-End Scope & Studio Philosophy Strip */}
      <div className="grid gap-6 lg:grid-cols-12">
        <motion.div
          initial={{ y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0, margin: "120px 0px" }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
          className="transition-transform duration-500 ease-out hover:-translate-y-1 lg:col-span-6"
        >
          <GlassSurface
            width="100%"
            height="100%"
            borderRadius={26}
            refraction={false}
            backgroundOpacity={0.62}
            saturation={1.2}
          >
            <div className="h-full w-full p-5 text-left">
              <h3 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                How our team works together
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                Our architects, engineers and interior designers work from the same plans. That lets us coordinate the structure, wiring and furniture layout before construction starts.
              </p>
            </div>
          </GlassSurface>
        </motion.div>

        <motion.div
          initial={{ y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0, margin: "120px 0px" }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
          className="transition-transform duration-500 ease-out hover:-translate-y-1 lg:col-span-6"
        >
          <GlassSurface
            width="100%"
            height="100%"
            borderRadius={26}
            refraction={false}
            backgroundOpacity={0.62}
            saturation={1.2}
          >
            <div className="h-full w-full p-5 text-left">
              <h3 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                What shapes a floor plan
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                We look at where daylight falls, how people move between rooms and how much storage they need. These details guide the placement of doors, windows and furniture.
              </p>
            </div>
          </GlassSurface>
        </motion.div>
      </div>
    </div>
  );
}
