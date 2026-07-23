import { NextResponse } from "next/server";

import {
  getUpdates,
  isShowingSeedData,
  lastUpdatedAt,
  replaceUpdates,
} from "@/lib/source";
import type { Confidence, Update, UpdateCategory } from "@/lib/types";

/**
 * GET  /api/updates  — public read, used by the live feed.
 * POST /api/updates  — ingest endpoint for the scraper project.
 *
 * The scraper sends its complete current list; we replace the store wholesale.
 * That keeps dedupe and ranking in the scraper, where the raw data lives.
 *
 *   curl -X POST http://localhost:3000/api/updates \
 *     -H "authorization: Bearer $INGEST_TOKEN" \
 *     -H "content-type: application/json" \
 *     -d '{"updates":[ ... ]}'
 */

const CONFIDENCES: Confidence[] = ["verified", "developing", "unverified", "false"];
const CATEGORIES: UpdateCategory[] = [
  "protest",
  "police",
  "official",
  "legal",
  "logistics",
  "media",
];

export async function GET() {
  const [updates, seed, updatedAt] = await Promise.all([
    getUpdates(),
    isShowingSeedData(),
    lastUpdatedAt(),
  ]);

  return NextResponse.json(
    { updates, seed, updatedAt },
    { headers: { "cache-control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const token = process.env.INGEST_TOKEN;
  if (!token) {
    // Fail closed. An unset token must never mean "anyone may write".
    return NextResponse.json(
      { error: "Ingest is not configured. Set INGEST_TOKEN." },
      { status: 503 },
    );
  }
  if (request.headers.get("authorization") !== `Bearer ${token}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body must be JSON" }, { status: 400 });
  }

  const raw = (body as { updates?: unknown })?.updates;
  if (!Array.isArray(raw)) {
    return NextResponse.json({ error: "Expected { updates: [...] }" }, { status: 400 });
  }

  const errors: string[] = [];
  const updates: Update[] = [];

  raw.forEach((item, i) => {
    const problem = validate(item, i);
    if (problem) errors.push(problem);
    else updates.push(normalise(item as Update));
  });

  if (errors.length) {
    return NextResponse.json({ error: "Validation failed", errors }, { status: 422 });
  }

  await replaceUpdates(updates);
  return NextResponse.json({ ok: true, count: updates.length });
}

function validate(item: unknown, i: number): string | null {
  const at = `updates[${i}]`;
  if (typeof item !== "object" || item === null) return `${at}: not an object`;
  const u = item as Record<string, unknown>;

  for (const field of ["id", "headline", "summary"] as const) {
    if (typeof u[field] !== "string" || !(u[field] as string).trim()) {
      return `${at}.${field}: required non-empty string`;
    }
  }
  if (!CONFIDENCES.includes(u.confidence as Confidence)) {
    return `${at}.confidence: must be one of ${CONFIDENCES.join(", ")}`;
  }
  if (!CATEGORIES.includes(u.category as UpdateCategory)) {
    return `${at}.category: must be one of ${CATEGORIES.join(", ")}`;
  }
  if (typeof u.occurredAt !== "string" || !Number.isFinite(Date.parse(u.occurredAt))) {
    return `${at}.occurredAt: must be an ISO 8601 date string`;
  }
  if (!Array.isArray(u.sources)) return `${at}.sources: must be an array`;
  for (const [j, s] of (u.sources as unknown[]).entries()) {
    const src = s as Record<string, unknown>;
    if (typeof src?.name !== "string" || typeof src?.url !== "string") {
      return `${at}.sources[${j}]: needs name and url`;
    }
    if (!/^https?:\/\//i.test(src.url as string)) {
      return `${at}.sources[${j}].url: must be http(s)`;
    }
  }
  // The whole point of the site — don't let an unsourced item claim to be verified.
  if (u.confidence === "verified" && (u.sources as unknown[]).length === 0) {
    return `${at}: confidence "verified" requires at least one source`;
  }
  return null;
}

function normalise(u: Update): Update {
  return {
    id: u.id.trim(),
    headline: u.headline.trim(),
    summary: u.summary.trim(),
    category: u.category,
    confidence: u.confidence,
    occurredAt: new Date(u.occurredAt).toISOString(),
    location: u.location?.trim() || undefined,
    sources: u.sources.map((s) => ({
      name: s.name.trim(),
      url: s.url,
      publishedAt: Number.isFinite(Date.parse(s.publishedAt ?? ""))
        ? new Date(s.publishedAt).toISOString()
        : new Date(u.occurredAt).toISOString(),
      official: s.official === true,
    })),
    pinned: u.pinned === true,
    scrapedFrom: u.scrapedFrom ?? null,
  };
}
