import { ConfidenceBadge, Chip } from "@/components/Badge";
import { categoryLabel, formatDate, formatTime, timeAgo } from "@/lib/format";
import type { Update } from "@/lib/types";

/**
 * `now` is null until the client has mounted — before that we show the absolute
 * timestamp, which is identical on server and client, so hydration stays clean.
 */
export function UpdateCard({ update, now }: { update: Update; now: number | null }) {
  const stamp =
    now === null
      ? `${formatDate(update.occurredAt)}, ${formatTime(update.occurredAt)}`
      : timeAgo(update.occurredAt, now);

  return (
    <article
      className={`bg-surface relative rounded-xl border p-5 transition sm:p-6 ${
        update.pinned ? "border-signal/50 ring-signal/20 ring-1" : "border-line"
      }`}
    >
      {update.pinned && (
        <span className="text-kicker bg-signal absolute -top-2.5 left-5 rounded-full px-2.5 py-1 text-[10px] text-white">
          Pinned
        </span>
      )}

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <ConfidenceBadge confidence={update.confidence} />
        <Chip>{categoryLabel[update.category]}</Chip>
        {update.location && <Chip>📍 {update.location}</Chip>}
        <span className="text-muted ml-auto text-xs font-medium tabular-nums">
          {stamp}
        </span>
      </div>

      <h3 className="font-display text-xl leading-tight font-bold tracking-tight text-balance sm:text-2xl">
        {update.headline}
      </h3>

      <p className="text-muted mt-2 text-[15px] leading-relaxed">{update.summary}</p>

      {update.sources.length > 0 ? (
        <div className="border-line mt-4 flex flex-wrap items-center gap-2 border-t pt-4">
          <span className="text-kicker text-muted">Sources</span>
          {update.sources.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="border-line bg-surface-2 hover:border-fg hover:bg-fg hover:text-bg inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition"
            >
              {s.official && (
                <span aria-hidden title="Official source">
                  🏛
                </span>
              )}
              {s.name}
              <span aria-hidden className="opacity-60">
                ↗
              </span>
            </a>
          ))}
        </div>
      ) : (
        <p className="border-line text-muted mt-4 border-t pt-4 text-xs">
          No source we could stand behind. Treat this as noise until it moves up.
        </p>
      )}
    </article>
  );
}
