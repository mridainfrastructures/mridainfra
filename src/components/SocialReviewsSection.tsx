import { MapPin, Star } from "lucide-react";
import type { SocialAndReviewsPayload } from "@/lib/socialReviews";

function GoogleGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.23 1.16-3.25 0-6.01-2.19-6.99-5.15H1.01v3.14C3.03 21.15 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.01 14c-.25-.73-.39-1.52-.39-2.34s.14-1.61.39-2.34V6.18H1.01A11.98 11.98 0 0 0 0 11.66c0 1.93.46 3.76 1.01 5.48L5.01 14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.03 2.85 1.01 6.18l4 3.14c.98-2.96 3.74-4.57 6.99-4.57Z"
      />
    </svg>
  );
}

export default function SocialReviewsSection({
  initialData,
}: {
  initialData: SocialAndReviewsPayload;
}) {
  const { google } = initialData;
  if (google.status !== "live" || !google.reviews.length) return null;
  return (
    <section
      id="social-reviews"
      className="relative border-t border-black/10 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-sans text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#111114] sm:text-5xl">
              Crafted homes. Real client voices.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={google.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="light-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#111114] uppercase hover:text-[#3F3F46]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#3F3F46]" />
              <span>Google Business Page</span>
            </a>
          </div>
        </div>
        <div className="light-glass-card rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 border-b border-black/10 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm">
                <GoogleGlyph />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                  Google reviews for {google.businessName}
                </p>
                {google.rating !== null && (
                  <div className="mt-1 flex flex-wrap items-center gap-2.5">
                    <span className="font-sans text-3xl font-medium text-[#111114]">
                      {google.rating.toFixed(1)}
                    </span>
                    <div
                      className="flex items-center gap-0.5 text-[#D97706]"
                      aria-label={`${google.rating.toFixed(1)} out of 5 stars on Google`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.round(google.rating || 0)
                              ? "fill-current"
                              : "text-black/15"
                          }`}
                        />
                      ))}
                    </div>
                    {google.userRatingCount !== null && (
                      <span className="font-mono text-xs text-[#52525B]">
                        ({google.userRatingCount} verified Google reviews)
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={google.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-medium text-[#111114] transition-colors hover:bg-[#111114] hover:text-white"
              >
                <span>Read &amp; Leave Review on Google</span>
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {google.reviews.slice(0, 6).map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-[22px] border border-black/10 bg-white p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#D97706]">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-3.5 w-3.5 ${
                            idx < rev.rating ? "fill-current" : "text-black/15"
                          }`}
                        />
                      ))}
                    </div>
                    {rev.relativeTimeDescription && (
                      <span className="font-mono text-[10px] text-[#52525B]">
                        {rev.relativeTimeDescription}
                      </span>
                    )}
                  </div>
                  <p className="line-clamp-5 text-xs leading-relaxed text-[#3F3F46] sm:text-sm">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3 border-t border-black/10 pt-3.5">
                  {rev.authorPhotoUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={rev.authorPhotoUrl}
                      alt={`${rev.authorName} Google reviewer portrait`}
                      loading="lazy"
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3F3F46]/15 font-mono text-xs font-medium text-[#3F3F46]">
                      {rev.authorName.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    {rev.authorProfileUrl ? (
                      <a
                        href={rev.authorProfileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="block truncate text-xs font-medium text-[#111114] hover:text-[#3F3F46]"
                      >
                        {rev.authorName}
                      </a>
                    ) : (
                      <p className="truncate text-xs font-medium text-[#111114]">
                        {rev.authorName}
                      </p>
                    )}
                    <p className="font-mono text-[9px] tracking-[0.16em] text-[#52525B] uppercase">
                      Verified Google Review
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
