import type { Metadata } from "next";

import { PageHeader, Section } from "@/components/Layout";
import { advisories } from "@/lib/data/seed";
import type { Advisory } from "@/lib/types";

export const metadata: Metadata = {
  title: "Safety & rights",
  description:
    "What to carry, what to do if you're separated, and what you're entitled to if you're stopped or detained at a protest in Delhi.",
};

const GROUPS: {
  kind: Advisory["kind"];
  heading: string;
  accent: string;
  tint: string;
}[] = [
  {
    kind: "do",
    heading: "Do this",
    accent: "text-leaf",
    tint: "border-leaf/30 bg-leaf-soft/40",
  },
  {
    kind: "know",
    heading: "Know this",
    accent: "text-slate",
    tint: "border-slate/30 bg-slate-soft/40",
  },
  {
    kind: "dont",
    heading: "Don't do this",
    accent: "text-signal",
    tint: "border-signal/30 bg-signal-soft/40",
  },
];

export default function AdvisoryPage() {
  return (
    <>
      <PageHeader
        kicker="Before you go"
        title="Safety &"
        accent="your rights."
        lede="Most of what goes wrong at a large gathering is heat, separation, and a dead phone — not the thing you're picturing. Sort those three first."
      />

      {GROUPS.map((group, gi) => {
        const items = advisories.filter((a) => a.kind === group.kind);
        return (
          <Section
            key={group.kind}
            tone={gi % 2 === 1 ? "surface" : "bg"}
            kicker={`${items.length} things`}
            title={group.heading}
          >
            <div className="grid gap-4 md:grid-cols-2">
              {items.map((a) => (
                <div key={a.id} className={`rounded-xl border p-6 ${group.tint}`}>
                  <h3 className={`font-display text-xl font-bold ${group.accent}`}>
                    {a.title}
                  </h3>
                  <p className="text-fg/80 mt-2.5 leading-relaxed">{a.body}</p>
                </div>
              ))}
            </div>
          </Section>
        );
      })}

      <Section tone="ink" kicker="If you are stopped" title="Stay boring.">
        <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
          {[
            [
              "Ask what this is",
              "Detention and arrest are different things with different rules. Ask which one is happening and on what grounds. Ask calmly, once.",
            ],
            [
              "Get word out",
              "You are entitled to have someone informed of where you are. Give the number you memorised, not the one in your phone.",
            ],
            [
              "Don't sign what you haven't read",
              "Read it. If you can't read it, say so and ask for it to be read to you before you sign anything.",
            ],
            [
              "Don't resist physically",
              "Whatever the merits, physical resistance changes the charge and the story. Comply, note the details, contest it afterwards.",
            ],
          ].map(([title, body]) => (
            <div key={title}>
              <h3 className="font-display text-amber text-xl font-bold">{title}</h3>
              <p className="text-bg/70 mt-2 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <p className="border-bg/20 text-bg/70 mt-10 max-w-3xl rounded-xl border p-5 text-sm leading-relaxed">
          <strong className="text-bg">
            This is general information, not legal advice.
          </strong>{" "}
          Your situation depends on facts we don&apos;t have, and on whether prohibitory
          orders are in force that day. For actual advice, contact a lawyer or the Legal
          Services Authority helpline on{" "}
          <a href="tel:15100" className="text-amber font-semibold">
            15100
          </a>
          .
        </p>
      </Section>
    </>
  );
}
