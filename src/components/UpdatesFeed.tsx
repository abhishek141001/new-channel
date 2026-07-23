"use client";

import { useCallback, useEffect, useState } from "react";

import { UpdateCard } from "@/components/UpdateCard";
import { categoryLabel, confidenceLabel } from "@/lib/format";
import type { Confidence, Update, UpdateCategory } from "@/lib/types";
import { useNow } from "@/lib/useNow";

const CONFIDENCES: Confidence[] = ["verified", "developing", "unverified", "false"];
const CATEGORIES: UpdateCategory[] = [
  "protest",
  "police",
  "official",
  "legal",
  "logistics",
  "media",
];

/** How often we re-ask the server. The scraper writes far less often than this. */
const POLL_MS = 60_000;

export function UpdatesFeed({
  initial,
  limit,
  only,
  emptyMessage = "Nothing matches that filter right now.",
}: {
  initial: Update[];
  /** Set on the home page to show a teaser; omit for the full feed with filters. */
  limit?: number;
  /**
   * Restrict to certain categories. Applied to polled data as well as the
   * server-rendered set, so a page pinned to one topic stays pinned as it
   * refreshes. Used by /reach to show only travel-affecting items.
   */
  only?: UpdateCategory[];
  /** Shown when nothing qualifies — a section that just vanishes reads as broken. */
  emptyMessage?: string;
}) {
  const [updates, setUpdates] = useState(initial);
  const [conf, setConf] = useState<Confidence | "all">("all");
  const [cat, setCat] = useState<UpdateCategory | "all">("all");
  const [refreshing, setRefreshing] = useState(false);
  const now = useNow();

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/updates", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.updates)) setUpdates(data.updates);
      }
    } catch {
      // Offline or flaky network — keep showing what we already have.
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const id = setInterval(refresh, POLL_MS);
    // Catch up immediately when the tab comes back rather than waiting a minute.
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refresh]);

  const filtered = updates
    .filter((u) => !only || only.includes(u.category))
    .filter(
      (u) =>
        (conf === "all" || u.confidence === conf) && (cat === "all" || u.category === cat),
    );
  const shown = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {limit === undefined && (
        <div className="mb-6 space-y-3">
          <FilterRow
            label="Trust"
            options={[
              { value: "all", label: "Everything" },
              ...CONFIDENCES.map((c) => ({ value: c, label: confidenceLabel[c] })),
            ]}
            value={conf}
            onChange={(v) => setConf(v as Confidence | "all")}
          />
          <FilterRow
            label="Topic"
            options={[
              { value: "all", label: "All topics" },
              ...CATEGORIES.map((c) => ({ value: c, label: categoryLabel[c] })),
            ]}
            value={cat}
            onChange={(v) => setCat(v as UpdateCategory | "all")}
          />

          <div className="text-muted flex items-center gap-3 pt-1 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="pulse-dot bg-leaf size-2 rounded-full" />
              Auto-refreshing every minute
            </span>
            <button
              type="button"
              onClick={refresh}
              disabled={refreshing}
              className="border-line hover:bg-surface-2 rounded-full border px-2.5 py-1 font-medium transition disabled:opacity-50"
            >
              {refreshing ? "Checking…" : "Refresh now"}
            </button>
            <span className="ml-auto tabular-nums">
              {shown.length} of {updates.length}
            </span>
          </div>
        </div>
      )}

      {shown.length === 0 ? (
        <p className="border-line text-muted rounded-xl border border-dashed p-8 text-center text-sm">
          {emptyMessage}
        </p>
      ) : (
        <div className="space-y-4">
          {shown.map((u) => (
            <UpdateCard key={u.id} update={u} now={now} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-kicker text-muted w-12 shrink-0">{label}</span>
      {/* Horizontal scroll rather than wrapping — reads as a filter rail on phones. */}
      <div className="-mx-1 flex [scrollbar-width:none] gap-1.5 overflow-x-auto px-1 pb-1 [&::-webkit-scrollbar]:hidden">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            aria-pressed={value === o.value}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
              value === o.value
                ? "border-fg bg-fg text-bg"
                : "border-line bg-surface text-muted hover:border-fg/40 hover:text-fg"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
