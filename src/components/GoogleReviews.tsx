"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { GoogleReview } from "@/app/api/google-reviews/route";

type Attribution = { provider: string; providerUrl: string | null };
type ReviewsResponse = { reviews: GoogleReview[]; attributions: Attribution[] };

const columnsByCount: Record<number, string> = {
  1: "max-w-xl mx-auto",
  2: "sm:grid-cols-2 max-w-4xl mx-auto",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 max-w-5xl mx-auto",
};

function Stars({ rating }: { rating: number }) {
  return (
    <p className="flex gap-0.5 text-[#fbbc04]" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < rating ? "" : "opacity-25"}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8L10 1.5z" />
        </svg>
      ))}
    </p>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const textId = useId();
  const [expanded, setExpanded] = useState(false);
  // Long reviews are shortened so one of them doesn't stretch the whole row; the full text stays on the page.
  const isLong = review.text.length > 280;
  const name = review.authorUrl ? (
    <a href={review.authorUrl} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
      {review.authorName}
    </a>
  ) : (
    review.authorName
  );

  return (
    <figure className="card-light p-7 h-full flex flex-col">
      <Stars rating={review.rating} />
      <blockquote
        id={textId}
        className={`mt-4 text-neutral-700 leading-relaxed whitespace-pre-line ${isLong && !expanded ? "line-clamp-6" : ""}`}
      >
        {review.text}
      </blockquote>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-controls={textId}
          className="mt-2 self-start text-sm font-semibold text-[#5000ff] hover:underline underline-offset-4"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
      <div className="flex-1 min-h-6" aria-hidden="true" />
      <figcaption className="pt-5 border-t border-neutral-200/80 flex items-center gap-3">
        {review.authorPhotoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- Google-hosted avatar; must not be copied or re-served
          <img
            src={review.authorPhotoUrl}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full shrink-0"
          />
        ) : (
          <span className="w-10 h-10 rounded-full shrink-0 bg-neutral-900 text-white text-sm font-semibold flex items-center justify-center" aria-hidden="true">
            {review.authorName.charAt(0).toUpperCase()}
          </span>
        )}
        <span className="min-w-0 text-xs">
          <span className="block text-neutral-900 text-sm font-semibold truncate">{name}</span>
          <span className="tag-line text-neutral-500">
            {review.relativeTime && <span>{review.relativeTime}</span>}
            {review.reviewUrl && (
              <a
                href={review.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#5000ff] hover:underline underline-offset-4"
              >
                View on Google<span className="sr-only">: review by {review.authorName}</span>
              </a>
            )}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Live Google reviews for the business. Renders nothing until real reviews arrive,
 * so the page is unchanged if the connection is missing or Google returns none.
 */
export default function GoogleReviews() {
  const sentinel = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<ReviewsResponse | null>(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const controller = new AbortController();
    let requested = false;

    const load = () => {
      if (requested) return;
      requested = true;
      fetch("/api/google-reviews", { signal: controller.signal, cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((json: ReviewsResponse | null) => {
          if (json && Array.isArray(json.reviews) && json.reviews.length > 0) setData(json);
        })
        .catch(() => {});
    };

    if (!("IntersectionObserver" in window)) {
      load();
      return () => controller.abort();
    }
    // Start a little before the section scrolls in, once per page view.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  if (!data) return <div ref={sentinel} aria-hidden="true" />;

  const { reviews, attributions } = data;
  const grid = columnsByCount[reviews.length];

  return (
    <section id="reviews" className="relative py-24 sm:py-32 bg-white border-t border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-14">
          {/* Official wordmark, unmodified */}
          {/* eslint-disable-next-line @next/next/no-img-element -- small static brand mark */}
          <img src="/google-wordmark.png" alt="Google" width={92} height={30} loading="lazy" className="mx-auto mb-5" />
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-4">What clients say.</h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Reviews left on Google by businesses I&apos;ve worked with.
          </p>
        </div>

        {grid ? (
          <ul className={`grid grid-cols-1 gap-6 ${grid}`}>
            {reviews.map((review, i) => (
              <li key={review.reviewUrl ?? i}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        ) : (
          // Five or more would leave an uneven grid, so they sit in one swipeable row instead.
          <ul className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 lg:-mx-12 lg:px-12" tabIndex={0} aria-label="Google reviews">
            {reviews.map((review, i) => (
              <li key={review.reviewUrl ?? i} className="snap-start shrink-0 w-[19rem] sm:w-[22rem]">
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 text-center">
          {/* Google's credit, kept visible and never translated. Bryan asked for it this small; Google's own guidance is 12px or larger. */}
          <p style={{ fontFamily: "Roboto, Arial, sans-serif", fontSize: 9, letterSpacing: "normal", color: "#5E5E5E" }}>
            Five-star reviews from Google&apos;s selection, newest first.{" "}
            <span translate="no" className="whitespace-nowrap">Google Maps</span>
          </p>
          {attributions.length > 0 && (
            <p className="mt-1 text-neutral-500 text-xs">
              {attributions.map((a, i) => (
                <span key={a.provider}>
                  {i > 0 && ", "}
                  {a.providerUrl ? (
                    <a href={a.providerUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      {a.provider}
                    </a>
                  ) : (
                    a.provider
                  )}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
