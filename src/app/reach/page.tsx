import type { Metadata } from "next";

import { Chip } from "@/components/Badge";
import { CTA, PageHeader, Section } from "@/components/Layout";
import { UpdatesFeed } from "@/components/UpdatesFeed";
import { protestSites } from "@/lib/data/seed";
import { getUpdates } from "@/lib/source";
import type { ProtestSite } from "@/lib/types";

export const metadata: Metadata = {
  title: "Getting there",
  description:
    "Assembly points for the Delhi student protests, nearest metro stations and gates, walking times, and what to expect on the way.",
};

/** Delhi Metro line colours, so the chip matches the map people already know. */
const LINE_DOT: Record<string, string> = {
  Yellow: "bg-amber",
  Blue: "bg-blue-600",
  Violet: "bg-violet-600",
  Red: "bg-signal",
  Green: "bg-leaf",
  Magenta: "bg-pink-600",
};

const STATUS_COPY: Record<ProtestSite["status"], { label: string; cls: string }> = {
  active: { label: "Gathering reported", cls: "bg-leaf-soft text-leaf border-leaf/35" },
  permitted: { label: "Permitted ground", cls: "bg-leaf-soft text-leaf border-leaf/35" },
  restricted: {
    label: "Restrictions reported",
    cls: "bg-signal-soft text-signal border-signal/35",
  },
  unknown: {
    label: "Status unconfirmed",
    cls: "bg-slate-soft text-slate border-slate/35",
  },
};

/**
 * Categories that change how you travel. `police` is here alongside `logistics`
 * because barricading and prohibitory orders close roads just as effectively as
 * a metro gate shutting.
 */
const TRAVEL_CATEGORIES = ["logistics", "police"] as const;

export default async function ReachPage() {
  const updates = await getUpdates();
  const travel = updates.filter((u) =>
    (TRAVEL_CATEGORIES as readonly string[]).includes(u.category),
  );

  return (
    <>
      <PageHeader
        kicker="Logistics"
        title="Getting"
        accent="there."
        lede="Take the metro. Roads in Central Delhi close with almost no notice on protest days, and a cab that can't move is worse than a walk."
      />

      {/* Above the station cards on purpose: the static walking times are only
          useful if the station is actually open today. */}
      <Section
        kicker="Today"
        title="Before you set off."
        lede="Gate closures, diversions and barricading, newest first. Station details further down are the normal picture — these override them."
      >
        <UpdatesFeed
          initial={travel}
          only={[...TRAVEL_CATEGORIES]}
          limit={4}
          emptyMessage="No travel advisories in the last stretch. That usually means normal service — but check the official metro and traffic police feeds before you leave."
        />
        <div className="mt-8">
          <CTA href="/updates" variant="outline">
            All updates
          </CTA>
        </div>
      </Section>

      <Section tone="surface">
        <div className="space-y-6">
          {protestSites.map((site) => {
            const status = STATUS_COPY[site.status];
            return (
              <article
                key={site.id}
                className="border-line bg-surface rounded-2xl border p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-kicker text-muted">{site.area}</p>
                    <h2 className="text-display mt-2 text-3xl sm:text-4xl">
                      {site.name}
                    </h2>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold tracking-wide uppercase ${status.cls}`}
                  >
                    {status.label}
                  </span>
                </div>

                <p className="text-muted mt-4 max-w-2xl leading-relaxed">{site.blurb}</p>

                <div className="mt-7 grid gap-7 lg:grid-cols-2">
                  <div>
                    <h3 className="text-kicker text-signal mb-3">Nearest metro</h3>
                    <ul className="space-y-2.5">
                      {site.metro.map((m) => (
                        <li
                          key={m.station}
                          className="border-line bg-surface-2 flex flex-wrap items-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm"
                        >
                          <span className="font-semibold">{m.station}</span>
                          {m.line.split(" / ").map((line) => (
                            <Chip key={line}>
                              <span
                                aria-hidden
                                className={`size-2 rounded-full ${LINE_DOT[line] ?? "bg-muted"}`}
                              />
                              {line}
                            </Chip>
                          ))}
                          {m.gate && <Chip>{m.gate}</Chip>}
                          <span className="text-muted ml-auto text-xs tabular-nums">
                            ~{m.walkMins} min walk
                          </span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={site.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-fg font-display hover:bg-fg hover:text-bg mt-4 inline-flex items-center gap-2 rounded-full border-2 px-4 py-2.5 text-sm font-bold transition"
                    >
                      Open in Maps
                      <span aria-hidden>↗</span>
                    </a>
                  </div>

                  <div>
                    <h3 className="text-kicker text-signal mb-3">Worth knowing</h3>
                    <ul className="space-y-3">
                      {site.notes.map((note) => (
                        <li key={note} className="flex gap-3 text-sm leading-relaxed">
                          <span aria-hidden className="text-signal mt-0.5 shrink-0">
                            —
                          </span>
                          <span className="text-muted">{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        tone="ink"
        kicker="On the day"
        title="The short version."
        lede="If you read nothing else on this page."
      >
        <ol className="grid gap-5 sm:grid-cols-2">
          {[
            [
              "Leave earlier than you think",
              "Security checks and closed gates add half an hour that no route planner accounts for.",
            ],
            [
              "Screenshot your route",
              "Mobile data around large gatherings is unusable. An offline screenshot always loads.",
            ],
            [
              "Agree a meeting point, not a person",
              "Pick a named exit gate. 'Near the entrance' does not survive a crowd.",
            ],
            [
              "Know your way back",
              "Check which station you'll leave from and whether it's the same one you arrived at. It often isn't.",
            ],
          ].map(([title, body], i) => (
            <li key={title} className="border-bg/20 flex gap-4 rounded-xl border p-5">
              <span className="text-display text-amber shrink-0 text-3xl tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="text-bg/70 mt-1.5 text-sm leading-relaxed">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
