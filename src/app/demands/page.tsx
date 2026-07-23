import type { Metadata } from "next";

import { CTA, PageHeader, Section } from "@/components/Layout";
import { demands } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "The demands",
  description:
    "What the Delhi student protests are asking for, written out in plain language.",
};

export default function DemandsPage() {
  return (
    <>
      <PageHeader
        kicker="What is being asked for"
        title="The"
        accent="demands."
        lede="Set out in plain language so you can make up your own mind. We're describing what is being demanded, not endorsing it."
      />

      <Section>
        <ol className="max-w-3xl">
          {demands.map((d) => (
            <li key={d.n} className="border-line border-b py-10 last:border-0">
              <div className="flex gap-6 sm:gap-10">
                <span className="text-display text-signal shrink-0 text-5xl tabular-nums sm:text-6xl">
                  {String(d.n).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-display text-2xl text-balance sm:text-3xl">
                    {d.title}
                  </h2>
                  <p className="text-muted mt-3 text-lg leading-relaxed text-pretty">
                    {d.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface" kicker="Context" title="Why this, why now.">
        <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
          {[
            [
              "The cost is measured in years",
              "A cancelled exam is not an inconvenience. For candidates near an age or attempt limit, one cancelled cycle can close a route permanently.",
            ],
            [
              "It keeps happening",
              "The specific complaint changes; the pattern of leak, denial, cancellation, and silence does not. That repetition is what the demands are aimed at.",
            ],
            [
              "Nobody senior has been named",
              "Arrests have generally reached couriers and intermediaries. The demand is for accountability at the level that designed and signed off on the process.",
            ],
            [
              "There is no standing forum",
              "Affected candidates have no body they can take a grievance to and get an answer from within a deadline. Right now the only available channel is the street.",
            ],
          ].map(([title, body]) => (
            <div key={title} className="border-line bg-surface rounded-xl border p-6">
              <h3 className="text-display text-xl">{title}</h3>
              <p className="text-muted mt-2.5 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <p className="text-muted mt-10 max-w-3xl text-sm leading-relaxed">
          This page summarises demands as they have been publicly stated. Where a demand
          has been revised, we&apos;ll note the change rather than replace the text
          silently.
        </p>

        <div className="mt-8">
          <CTA href="/updates">Follow what happens next</CTA>
        </div>
      </Section>
    </>
  );
}
