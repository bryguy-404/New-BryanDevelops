"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { GoogleReview } from "@/app/api/google-reviews/route";

type Attribution = { provider: string; providerUrl: string | null };
type ReviewsResponse = { reviews: GoogleReview[]; attributions: Attribution[] };

const columnsByCount: Record<number, string> = {
  1: "max-w-xl mx-auto",
  2: "sm:grid-cols-2 max-w-4xl mx-auto",
};

function Stars({ rating, size = "w-4 h-4" }: { rating: number; size?: string }) {
  return (
    <p className="flex gap-0.5 text-[#fbbc04]" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} className={`${size} ${i < rating ? "" : "opacity-25"}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8L10 1.5z" />
        </svg>
      ))}
    </p>
  );
}

function Avatar({ review, size = "w-10 h-10" }: { review: GoogleReview; size?: string }) {
  return review.authorPhotoUrl ? (
    // eslint-disable-next-line @next/next/no-img-element -- Google-hosted avatar; must not be copied or re-served
    <img src={review.authorPhotoUrl} alt="" loading="lazy" referrerPolicy="no-referrer" className={`${size} rounded-full shrink-0`} />
  ) : (
    <span className={`${size} rounded-full shrink-0 bg-neutral-800 text-white text-sm font-semibold flex items-center justify-center`} aria-hidden="true">
      {review.authorName.charAt(0).toUpperCase()}
    </span>
  );
}

function Byline({ review, dark = false }: { review: GoogleReview; dark?: boolean }) {
  return (
    <span className="min-w-0 text-xs">
      <span className={`block text-sm font-semibold truncate ${dark ? "text-white" : "text-neutral-900"}`}>
        {review.authorUrl ? (
          <a href={review.authorUrl} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
            {review.authorName}
          </a>
        ) : (
          review.authorName
        )}
      </span>
      <span className={`tag-line ${dark ? "text-neutral-400" : "text-neutral-500"}`}>
        {review.relativeTime && <span>{review.relativeTime}</span>}
        {review.reviewUrl && (
          <a
            href={review.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold hover:underline underline-offset-4 ${dark ? "text-[#a594ff]" : "text-[#5000ff]"}`}
          >
            View on Google<span className="sr-only">: review by {review.authorName}</span>
          </a>
        )}
      </span>
    </span>
  );
}

/** Review text, shortened when long so one review doesn't stretch the layout; the full text stays on the page. */
function ReviewText({ text, clamp, className, dark = false }: { text: string; clamp: string; className: string; dark?: boolean }) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > 240;
  return (
    <>
      <blockquote id={id} className={`whitespace-pre-line ${className} ${isLong && !expanded ? clamp : ""}`}>
        {text}
      </blockquote>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-controls={id}
          className={`mt-2 self-start text-sm font-semibold hover:underline underline-offset-4 ${dark ? "text-[#a594ff]" : "text-[#5000ff]"}`}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </>
  );
}

/** The newest review, large on a dark card. */
function FeaturedReview({ review }: { review: GoogleReview }) {
  return (
    <figure className="card-dark h-full p-8 sm:p-10 flex flex-col">
      <Stars rating={review.rating} size="w-5 h-5" />
      <ReviewText text={review.text} clamp="line-clamp-[9]" dark className="mt-6 text-white text-lg sm:text-xl leading-relaxed" />
      <div className="flex-1 min-h-8" aria-hidden="true" />
      <figcaption className="pt-6 border-t border-white/10 flex items-center gap-3">
        <Avatar review={review} size="w-12 h-12" />
        <Byline review={review} dark />
      </figcaption>
    </figure>
  );
}

function CompactReview({ review }: { review: GoogleReview }) {
  return (
    <figure className="card-light p-6 h-full flex flex-col">
      <figcaption className="flex items-center gap-3">
        <Avatar review={review} />
        <Byline review={review} />
        <span className="ml-auto self-start">
          <Stars rating={review.rating} size="w-3.5 h-3.5" />
        </span>
      </figcaption>
      <ReviewText text={review.text} clamp="line-clamp-3" className="mt-4 text-neutral-700 text-sm leading-relaxed" />
    </figure>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <figure className="card-light p-7 h-full flex flex-col">
      <Stars rating={review.rating} />
      <ReviewText text={review.text} clamp="line-clamp-6" className="mt-4 text-neutral-700 leading-relaxed" />
      <div className="flex-1 min-h-6" aria-hidden="true" />
      <figcaption className="pt-5 border-t border-neutral-200/80 flex items-center gap-3">
        <Avatar review={review} />
        <Byline review={review} />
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
  const [lead, ...rest] = reviews;

  return (
    <section id="reviews" className="relative py-24 sm:py-32 bg-white border-t border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-3">What clients say.</h2>
            <p className="text-lg text-neutral-600">Reviews left on Google by businesses I&apos;ve worked with.</p>
          </div>
          {/* Official wordmark, unmodified */}
          {/* eslint-disable-next-line @next/next/no-img-element -- small static brand mark */}
          <img src="/google-wordmark.png" alt="Google" width={92} height={30} loading="lazy" className="shrink-0" />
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
          // Three or more: the newest review leads, the rest sit beside it.
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              <FeaturedReview review={lead} />
            </div>
            <ul className="lg:col-span-2 grid grid-cols-1 gap-6">
              {rest.map((review, i) => (
                <li key={review.reviewUrl ?? i}>
                  <CompactReview review={review} />
                </li>
              ))}
            </ul>
          </div>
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
