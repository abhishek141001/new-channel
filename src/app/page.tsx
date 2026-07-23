import Link from "next/link";

import { ConfidenceBadge } from "@/components/Badge";
import { CTA, Section } from "@/components/Layout";
import { Ticker } from "@/components/Ticker";
import { UpdatesFeed } from "@/components/UpdatesFeed";
import { demands, helplines, protestSites } from "@/lib/data/seed";
import { formatDate, formatTime } from "@/lib/format";
import { getUpdates } from "@/lib/source";

export default async function Home() {
  const updates = await getUpdates();
  const latest = updates[0];
  const counts = {
    verified: updates.filter((u) => u.confidence === "verified").length,
    developing: updates.filter((u) => u.confidence === "developing").length,
    flagged: updates.filter(
      (u) => u.confidence === "unverified" || u.confidence === "false",
    ).length,
  };

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="border-line border-b">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="text-kicker text-signal mb-5 flex items-center gap-2">
              <span className="pulse-dot bg-signal size-2 rounded-full" />
              Delhi · Student protests · Live
            </p>

            <h1 className="text-display text-6xl text-balance sm:text-7xl md:text-8xl">
              Know what&apos;s
              <br />
              <span className="text-signal">real</span> before
              <br />
              you <span className="font-serif font-normal italic">show up.</span>
            </h1>

            <p className="text-muted mt-7 max-w-lg text-lg leading-relaxed text-pretty">
              One page for the Delhi student protests: what actually happened, how to get
              there, what to carry, what your rights are, and which forward in your group
              chat is nonsense.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <CTA href="/updates">Live updates</CTA>
              <CTA href="/advisory" variant="outline">
                Read the safety brief
              </CTA>
            </div>

            <dl className="border-line mt-12 grid max-w-lg grid-cols-3 gap-4 border-t pt-8">
              {(
                [
                  ["Verified", counts.verified, "text-leaf"],
                  ["Developing", counts.developing, "text-amber"],
                  ["Flagged", counts.flagged, "text-signal"],
                ] as const
              ).map(([label, value, colour]) => (
                <div key={label}>
                  <dt className="text-kicker text-muted">{label}</dt>
                  <dd className={`text-display mt-1 text-4xl tabular-nums ${colour}`}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Poster-style status card. Deliberately loud — it's the one thing
              someone checking their phone on the way over actually needs. */}
          <aside className="relative">
            {/* Border and shadow sit on the outer element so they use the page's
                colours; panel-ink re-points the surface vars only inside. */}
            <div className="border-fg shadow-hard rotate-[1.2deg] overflow-hidden rounded-2xl border-2">
              <div className="panel-ink p-6 sm:p-8">
                <p className="text-kicker text-amber">Right now</p>

                <p className="text-display mt-4 text-4xl sm:text-5xl">
                  Check before
                  <br />
                  you travel.
                </p>

                <p className="text-bg/70 mt-4 text-sm leading-relaxed">
                  Assembly points, road closures, and metro gate status in Central Delhi
                  change the same morning. Anything more than a few hours old is a guess.
                </p>

                <div className="border-bg/20 mt-6 space-y-3 border-t pt-6 text-sm">
                  <Row label="Usual venue" value="Jantar Mantar" />
                  <Row label="Nearest metro" value="Patel Chowk · Janpath" />
                  <Row
                    label="Last update"
                    value={
                      latest
                        ? `${formatDate(latest.occurredAt)}, ${formatTime(latest.occurredAt)}`
                        : "—"
                    }
                  />
                </div>

                <Link
                  href="/reach"
                  className="bg-amber font-display text-fg mt-7 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition hover:gap-3"
                >
                  How to get there
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            <span className="text-kicker border-fg bg-signal absolute -bottom-3 left-6 -rotate-1 rounded-full border-2 px-3 py-1.5 text-white">
              Not affiliated with any party
            </span>
          </aside>
        </div>
      </section>

      <Ticker
        items={[
          "Carry water",
          "Tell someone where you are",
          "Check the advisory before you leave",
          "Don't forward what you can't source",
          "Know your rights",
          "Look after each other",
        ]}
      />

      {/* ------------------------------------------------------------- latest */}
      <Section
        kicker="The feed"
        title="What we could"
        accent="actually confirm."
        lede="Newest first. Each item carries its sources and a label telling you how far we got in checking it. If we couldn't confirm something, we say so instead of quietly dropping it."
      >
        <UpdatesFeed initial={updates} limit={4} />
        <div className="mt-8">
          <CTA href="/updates" variant="outline">
            See the full feed
          </CTA>
        </div>
      </Section>

      {/* ------------------------------------------------------- before you go */}
      <Section
        tone="surface"
        kicker="Before you go"
        title="Two things worth"
        accent="ten minutes."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {[
            {
              href: "/reach",
              n: "01",
              title: "Getting there",
              body: "Assembly points, the nearest metro station and gate, walking times, and what usually gets closed first.",
            },
            {
              href: "/advisory",
              n: "02",
              title: "Safety & rights",
              body: "What to carry, what to do if you're separated, and what you're entitled to if you're stopped or detained.",
            },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group border-line bg-surface hover:border-fg hover:shadow-hard rounded-xl border p-6 transition hover:-translate-y-1"
            >
              <p className="text-display text-signal text-3xl">{c.n}</p>
              <h3 className="text-display mt-4 text-2xl">{c.title}</h3>
              <p className="text-muted mt-3 text-[15px] leading-relaxed">{c.body}</p>
              <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
                Open
                <span
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------------------ demands */}
      <Section
        tone="ink"
        kicker="What is being asked for"
        title="Five demands."
        lede="Written out plainly, so you can decide what you think about them instead of guessing from a placard."
      >
        <ol className="max-w-3xl">
          {demands.map((d) => (
            <li
              key={d.n}
              className="border-bg/15 flex gap-5 border-b py-7 last:border-0 sm:gap-8"
            >
              <span className="text-display text-amber shrink-0 text-4xl tabular-nums sm:text-5xl">
                {String(d.n).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-display text-xl sm:text-2xl">{d.title}</h3>
                <p className="text-bg/70 mt-2 leading-relaxed">{d.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <CTA href="/demands" variant="outline">
            Read the full text
          </CTA>
        </div>
      </Section>

      {/* -------------------------------------------------------------- where */}
      <Section
        kicker="Where things happen"
        title="The places"
        accent="that matter."
        lede="Status changes daily. Treat this as a starting point, then check the day's advisory."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {protestSites.map((s) => (
            <div key={s.id} className="border-line bg-surface rounded-xl border p-6">
              <p className="text-kicker text-muted">{s.area}</p>
              <h3 className="text-display mt-2 text-2xl">{s.name}</h3>
              <p className="text-muted mt-3 text-sm leading-relaxed">{s.blurb}</p>
              <p className="mt-4 text-sm">
                <span className="font-semibold">Nearest metro:</span> {s.metro[0].station}{" "}
                ({s.metro[0].walkMins} min walk)
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <CTA href="/reach" variant="outline">
            Full travel guide
          </CTA>
        </div>
      </Section>

      {/* ----------------------------------------------------------- helplines */}
      <Section tone="surface" kicker="If something goes wrong" title="Save these now.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {helplines.map((h) => (
            <a
              key={h.id}
              href={h.href}
              className="border-line bg-surface hover:border-fg hover:shadow-hard-sm flex items-center justify-between gap-4 rounded-xl border p-5 transition"
            >
              <span>
                <span className="block font-semibold">{h.name}</span>
                <span className="text-muted block text-xs">{h.detail}</span>
              </span>
              <span className="text-display text-signal shrink-0 text-2xl tabular-nums">
                {h.display}
              </span>
            </a>
          ))}
        </div>
      </Section>

      {/* -------------------------------------------------------------- method */}
      <Section kicker="How this works" title="We label everything.">
        <div className="grid max-w-3xl gap-4">
          {(["verified", "developing", "unverified", "false"] as const).map((c) => (
            <div
              key={c}
              className="border-line bg-surface flex flex-col gap-3 rounded-xl border p-5 sm:flex-row sm:items-center"
            >
              <ConfidenceBadge confidence={c} className="w-fit shrink-0" />
              <p className="text-muted text-[15px]">
                {
                  {
                    verified:
                      "Two or more independent credible sources, or a first-party document like a court order or an official notice.",
                    developing:
                      "One credible source. We're publishing because it's useful, and we'll upgrade or pull it as it firms up.",
                    unverified:
                      "Circulating widely enough that ignoring it is worse than listing it. We could not confirm it. Don't act on it.",
                    false:
                      "We checked and it isn't true. Listed so you have something to send back to the group chat.",
                  }[c]
                }
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <CTA href="/method" variant="outline">
            Our full method
          </CTA>
        </div>
      </Section>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-bg/55">{label}</span>
      <span className="text-right font-semibold">{value}</span>
    </div>
  );
}
