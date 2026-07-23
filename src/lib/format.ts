import type { Confidence, UpdateCategory } from "@/lib/types";

const IST = "Asia/Kolkata";

/** "12 min ago" / "3 hrs ago" / "21 Jul". Deterministic input, so no hydration drift. */
export function timeAgo(iso: string, now: number = Date.now()): string {
  const then = Date.parse(iso);
  if (!Number.isFinite(then)) return "";
  const mins = Math.round((now - then) / 60000);

  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs === 1 ? "" : "s"} ago`;
  const days = Math.round(hrs / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  return formatDate(iso);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: IST,
  }).format(new Date(iso));
}

export function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: IST,
  }).format(new Date(iso));
}

export const confidenceLabel: Record<Confidence, string> = {
  verified: "Verified",
  developing: "Developing",
  unverified: "Unverified",
  false: "Debunked",
};

export const confidenceBlurb: Record<Confidence, string> = {
  verified: "Two or more independent sources, or a first-party document.",
  developing: "One credible source. We're still confirming.",
  unverified: "Circulating widely. We could not confirm it.",
  false: "Checked and found to be untrue.",
};

export const categoryLabel: Record<UpdateCategory, string> = {
  protest: "On the ground",
  police: "Police",
  official: "Official",
  legal: "Legal",
  logistics: "Getting around",
  media: "Coverage",
};
