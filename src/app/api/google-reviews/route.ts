import { NextResponse } from "next/server";

// Reviews are read from Google on request and never stored, so this route is always dynamic.
export const dynamic = "force-dynamic";

const MIN_RATING = 5;
const TIMEOUT_MS = 6000;

export type GoogleReview = {
  rating: number;
  text: string;
  authorName: string;
  authorUrl: string | null;
  authorPhotoUrl: string | null;
  publishedAt: string | null;
  relativeTime: string | null;
  reviewUrl: string | null;
};

type Attribution = { provider: string; providerUrl: string | null };

const noStore = { "Cache-Control": "no-store" };

function fail(code: string, status: number) {
  return NextResponse.json({ reviews: [], attributions: [], error: code }, { status, headers: noStore });
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function httpsUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function isoDate(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const time = Date.parse(value);
  return Number.isNaN(time) ? null : new Date(time).toISOString();
}

function normalizeReview(raw: unknown): GoogleReview | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const author = (r.authorAttribution ?? {}) as Record<string, unknown>;
  const original = (r.originalText ?? {}) as Record<string, unknown>;
  const translated = (r.text ?? {}) as Record<string, unknown>;

  const rating = typeof r.rating === "number" ? r.rating : 0;
  const body = text(original.text) || text(translated.text);
  const authorName = text(author.displayName);
  if (rating < MIN_RATING || !body || !authorName) return null;

  return {
    rating,
    text: body,
    authorName,
    authorUrl: httpsUrl(author.uri),
    authorPhotoUrl: httpsUrl(author.photoUri),
    publishedAt: isoDate(r.publishTime),
    relativeTime: text(r.relativePublishTimeDescription) || null,
    reviewUrl: httpsUrl(r.googleMapsUri),
  };
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return fail("not_configured", 503);

  let response: Response;
  try {
    response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "reviews,attributions",
        },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    );
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return fail(timedOut ? "upstream_timeout" : "upstream_unreachable", 502);
  }

  if (!response.ok) {
    // Google's status only; its message can echo request details, so it is not passed on.
    return fail(`upstream_${response.status}`, 502);
  }

  const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;
  if (!data) return fail("upstream_invalid", 502);

  const reviews = (Array.isArray(data.reviews) ? data.reviews : [])
    .map(normalizeReview)
    .filter((review): review is GoogleReview => review !== null)
    .sort((a, b) => {
      if (!a.publishedAt) return b.publishedAt ? 1 : 0;
      if (!b.publishedAt) return -1;
      return b.publishedAt.localeCompare(a.publishedAt);
    });

  const attributions: Attribution[] = (Array.isArray(data.attributions) ? data.attributions : [])
    .map((raw): Attribution | null => {
      if (!raw || typeof raw !== "object") return null;
      const a = raw as Record<string, unknown>;
      const provider = text(a.provider);
      return provider ? { provider, providerUrl: httpsUrl(a.providerUri) } : null;
    })
    .filter((a): a is Attribution => a !== null);

  return NextResponse.json({ reviews, attributions }, { headers: noStore });
}
