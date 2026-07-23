/**
 * Shared domain types.
 *
 * The scraper project (separate repo) should POST objects matching `Update`
 * to /api/updates. Nothing else in the app reads raw scraper output directly —
 * everything goes through src/lib/source.ts.
 */

/** How much we trust an item. Drives the badge colour in the UI. */
export type Confidence =
  | "verified" // 2+ independent credible sources, or first-party (court order, official notice)
  | "developing" // 1 credible source, still firming up
  | "unverified" // circulating widely, we could not confirm
  | "false"; // actively debunked

export type UpdateCategory =
  | "protest" // what is happening on the ground
  | "police" // permissions, detentions, barricades, Section 163
  | "official" // NTA / ministry / university statements
  | "legal" // courts, FIRs, petitions
  | "logistics" // metro gates, road closures, water, medical
  | "media"; // notable coverage

export interface SourceRef {
  /** Publication or handle, e.g. "The Hindu", "@DelhiPolice" */
  name: string;
  url: string;
  /** ISO 8601. When the source published, not when we scraped it. */
  publishedAt: string;
  /** Set true for police/ministry/court handles and official PDFs. */
  official?: boolean;
}

export interface Update {
  id: string;
  headline: string;
  /** 1–3 sentences. Plain language. No adjectives we can't source. */
  summary: string;
  category: UpdateCategory;
  confidence: Confidence;
  /** ISO 8601 — the time of the event itself. */
  occurredAt: string;
  /** Where it happened, e.g. "Jantar Mantar". Optional for non-spatial news. */
  location?: string;
  sources: SourceRef[];
  /** Pinned items sit above the feed regardless of time. */
  pinned?: boolean;
  /** Set by the scraper pipeline; null for hand-entered items. */
  scrapedFrom?: string | null;
}

export interface ProtestSite {
  id: string;
  name: string;
  area: string;
  blurb: string;
  /** Nearest Metro stations with the line colour and walking time. */
  metro: { station: string; line: string; walkMins: number; gate?: string }[];
  /** Google Maps deep link. */
  mapsUrl: string;
  /** Practical notes — where water is, where the medical tent is, etc. */
  notes: string[];
  status: "active" | "permitted" | "restricted" | "unknown";
}

export interface Advisory {
  id: string;
  title: string;
  body: string;
  /** "do" renders green, "dont" renders red, "know" renders neutral. */
  kind: "do" | "dont" | "know";
}

export interface Rumour {
  id: string;
  claim: string;
  verdict: "false" | "misleading" | "true" | "unproven";
  explanation: string;
  sources: SourceRef[];
  checkedAt: string;
}

export interface Helpline {
  id: string;
  name: string;
  detail: string;
  /** tel: or https: — rendered as a tappable link. */
  href: string;
  display: string;
  tag: "medical" | "legal" | "mental-health" | "women" | "emergency";
}

export interface Demand {
  n: number;
  title: string;
  body: string;
}
