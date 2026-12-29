"use client";

import { useRef } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import type { CustomerReview } from "@/lib/admin-store";

const defaultReviews: CustomerReview[] = [
  {
    videoUrl: "https://res.cloudinary.com/cguzqwbw/video/upload/v1798545747/mrida/reviews/1ce9055ff76bda065294.mp4",
    posterUrl: "https://res.cloudinary.com/cguzqwbw/image/upload/v1798545720/mrida/reviews/fe58de5cbc4d2027a833.webp",
    duration: "1:59",
  },
  {
    videoUrl: "https://res.cloudinary.com/cguzqwbw/video/upload/v1798545711/mrida/reviews/ed16de5b3148d940ec04.mp4",
    posterUrl: "https://res.cloudinary.com/cguzqwbw/image/upload/v1798545703/mrida/reviews/a3c18a6e0edc9d326550.webp",
    duration: "1:35",
  },
  {
    videoUrl: "https://res.cloudinary.com/cguzqwbw/video/upload/v1798545718/mrida/reviews/1b1d307ecbd183dcf43b.mp4",
    posterUrl: "https://res.cloudinary.com/cguzqwbw/image/upload/v1798545712/mrida/reviews/99d6eabb760525c32b46.webp",
    duration: "1:32",
  },
];

export default function CustomerReviews({ reviews = defaultReviews }: { reviews?: CustomerReview[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const clips = reviews.filter((clip) => clip.videoUrl && clip.posterUrl);
  if (!clips.length) return null;

  function openReview(clip: CustomerReview) {
    const video = player.current;
    if (!dialog.current || !video) return;
    video.poster = clip.posterUrl;
    video.src = clip.videoUrl;
    video.muted = false;
    dialog.current.showModal();
    // Start within the tap event. Native controls remain available if playback is blocked.
    void video.play().catch(() => video.focus());
  }

  function releaseVideo() {
    const video = player.current;
    if (!video) return;
    video.pause();
    video.removeAttribute("src");
    video.removeAttribute("poster");
    video.load();
  }

  return (
    <section aria-labelledby="customer-reviews" className="border-t border-black/10 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <h2 id="customer-reviews" className="mb-9 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] sm:mb-12 sm:text-5xl">
          Happy Customers
        </h2>
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:px-0 lg:gap-7">
          {clips.map((clip, index) => (
            <button
              key={clip.videoUrl}
              type="button"
              aria-label={`Play customer review ${clip.name || index + 1}`}
              aria-haspopup="dialog"
              onClick={() => openReview(clip)}
              className="group relative aspect-[4/5] w-[84%] shrink-0 snap-start overflow-hidden rounded-[26px] bg-zinc-900 text-left text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white sm:w-full"
            >
              <Image
                fill
                unoptimized
                src={clip.posterUrl}
                alt=""
                style={{ objectPosition: clip.posterPosition || "50% 35%" }}
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent p-5 pt-20 sm:p-3 sm:pt-16 lg:p-6 lg:pt-24">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/80 bg-black/20 backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-black group-focus-visible:bg-white group-focus-visible:text-black">
                  <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
                </span>
                <span className="text-sm font-medium lg:text-base">{clip.name || "Watch review"}</span>
                {clip.duration && <span className="ml-auto text-xs tabular-nums">{clip.duration}</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Customer review video"
        className="review-viewer fixed inset-0 m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-black/90"
        onClose={releaseVideo}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          type="button"
          aria-label="Close video"
          onClick={() => dialog.current?.close()}
          className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-black/60 hover:bg-black"
        >
          <X aria-hidden="true" size={20} />
        </button>
        <video ref={player} controls playsInline preload="none" className="block max-h-[88dvh] max-w-[94vw] rounded-xl bg-black object-contain" />
      </dialog>
    </section>
  );
}
