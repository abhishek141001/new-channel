import type { Metadata } from "next";

import { PageHeader, Section } from "@/components/Layout";
import { helplines } from "@/lib/data/seed";
import type { Helpline } from "@/lib/types";

export const metadata: Metadata = {
  title: "Helplines",
  description:
    "Emergency, medical, legal aid, and mental health helplines. Save them before you need them.",
};

const TAG_LABEL: Record<Helpline["tag"], string> = {
  emergency: "Emergency",
  medical: "Medical",
  legal: "Legal aid",
  women: "Women",
  "mental-health": "Mental health",
};

export default function HelpPage() {
  return (
    <>
      <PageHeader
        kicker="If something goes wrong"
        title="Save these"
        accent="now."
        lede="Not when you need them. Tap to call — these are national numbers and they work from any phone."
      />

      <Section>
        <div className="grid gap-4 sm:grid-cols-2">
          {helplines.map((h) => (
            <a
              key={h.id}
              href={h.href}
              className="group border-line bg-surface hover:border-fg hover:shadow-hard flex items-center gap-5 rounded-2xl border-2 p-6 transition hover:-translate-y-0.5"
            >
              <span className="text-display text-signal text-4xl tabular-nums sm:text-5xl">
                {h.display}
              </span>
              <span className="min-w-0">
                <span className="text-kicker text-muted block">{TAG_LABEL[h.tag]}</span>
                <span className="font-display mt-1 block text-lg font-bold">
                  {h.name}
                </span>
                <span className="text-muted mt-0.5 block text-sm">{h.detail}</span>
              </span>
              <span
                aria-hidden
                className="text-muted ml-auto shrink-0 text-xl transition-transform group-hover:translate-x-1"
              >
                ↗
              </span>
            </a>
          ))}
        </div>
      </Section>

      <Section tone="ink" kicker="Look after each other" title="Heat is the real risk.">
        <div className="grid max-w-4xl gap-6 sm:grid-cols-3">
          {[
            [
              "Spot it early",
              "Stopped sweating, confused, unsteady, or a headache that came on fast. Those are not 'tired'. Act on them.",
            ],
            [
              "What to do",
              "Get them into shade, get the crowd off them, loosen clothing, cool the neck and armpits, sips of water or ORS if they're conscious.",
            ],
            [
              "When to call",
              "Unconscious, confused, or not improving within minutes — call 112 and keep cooling while you wait. Don't 'see how it goes'.",
            ],
          ].map(([title, body]) => (
            <div key={title}>
              <h3 className="font-display text-amber text-xl font-bold">{title}</h3>
              <p className="text-bg/70 mt-2 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <p className="text-bg/60 mt-10 max-w-3xl text-sm">
          General first-aid guidance, not medical advice. If in doubt, call{" "}
          <a href="tel:112" className="text-amber font-semibold">
            112
          </a>
          .
        </p>
      </Section>
    </>
  );
}
