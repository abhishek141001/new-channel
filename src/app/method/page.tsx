import type { Metadata } from "next";

import { ConfidenceBadge } from "@/components/Badge";
import { PageHeader, Section } from "@/components/Layout";
import { confidenceBlurb } from "@/lib/format";

export const metadata: Metadata = {
  title: "How we verify",
  description:
    "The rules we follow before publishing anything, what our labels mean, and how to send us a tip or a correction.",
};

export default function MethodPage() {
  return (
    <>
      <PageHeader
        kicker="Our method"
        title="How we"
        accent="verify."
        lede="A site about verified news is worth exactly as much as its rules are public. Here are ours. Hold us to them."
      />

      <Section kicker="The labels" title="What each badge means.">
        <div className="grid max-w-3xl gap-4">
          {(["verified", "developing", "unverified", "false"] as const).map((c) => (
            <div
              key={c}
              className="border-line bg-surface flex flex-col gap-3 rounded-xl border p-6 sm:flex-row sm:items-center"
            >
              <ConfidenceBadge confidence={c} className="w-fit shrink-0" />
              <p className="text-muted text-[15px] leading-relaxed">
                {confidenceBlurb[c]}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface" kicker="The rules" title="What we hold ourselves to.">
        <ol className="max-w-3xl space-y-6">
          {[
            [
              "Two independent sources, or a document",
              "Nothing gets a green badge on one report. Two outlets running the same agency copy is one source, not two. A court order, a gazette notification, or an official notice counts on its own because it is the primary record.",
            ],
            [
              "Every item shows its sources",
              "If we can't link where something came from, it doesn't get published as verified. You should never have to take our word for it.",
            ],
            [
              "We publish uncertainty instead of hiding it",
              "When something is circulating widely and we can't confirm it, we list it and say we couldn't. Silence gets filled by whatever is loudest.",
            ],
            [
              "Corrections stay visible",
              "If we get something wrong, we mark it corrected and say what changed. We don't quietly edit a headline and move on.",
            ],
            [
              "No numbers we can't attribute",
              "Crowd sizes, detention counts, and injury figures are the easiest things to inflate in either direction. We attribute them or we leave them out.",
            ],
            [
              "No unblurred faces of individuals",
              "Wide crowd shots are fine. Identifiable close-ups of participants are not, unless they are a public figure acting publicly.",
            ],
          ].map(([title, body], i) => (
            <li key={title} className="flex gap-5 sm:gap-7">
              <span className="text-display text-signal shrink-0 text-3xl tabular-nums sm:text-4xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-display text-xl sm:text-2xl">{title}</h3>
                <p className="text-muted mt-2 leading-relaxed">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="submit" kicker="Send us something" title="Tips and corrections.">
        <div className="grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="border-fg bg-surface shadow-hard rounded-2xl border-2 p-6">
            <h3 className="text-display text-2xl">What helps</h3>
            <ul className="text-muted mt-4 space-y-3 text-[15px]">
              {[
                "A link to the original, not a screenshot of a screenshot.",
                "Where and when — as specific as you can get.",
                "The earliest version of a clip you can find.",
                "For a correction: what we said, and what it should say.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="text-signal mt-0.5 shrink-0">
                    →
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-line bg-surface-2 rounded-2xl border p-6">
            <h3 className="text-display text-2xl">Before you send</h3>
            <p className="text-muted mt-4 leading-relaxed">
              Don&apos;t send us anything that puts you at risk to obtain, and don&apos;t
              include other people&apos;s names, numbers, or faces without asking them
              first. We can&apos;t offer you legal protection and we won&apos;t pretend
              otherwise.
            </p>
            <p className="text-muted mt-4 text-sm leading-relaxed">
              A submission form and a contact address go here once the team has agreed how
              they want to receive things.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="ink" kicker="Who we are" title="An independent noticeboard.">
        <div className="text-bg/75 max-w-3xl space-y-4 text-lg leading-relaxed">
          <p>
            Awaaz Delhi is run by students. We are not affiliated with any political
            party, student union, media house, or government body, and we don&apos;t take
            money from any of them.
          </p>
          <p>
            We are not neutral about facts — a leaked paper either happened or it
            didn&apos;t. We do try to be careful about the difference between what is
            known, what is claimed, and what is being demanded, and to keep those three
            visibly separate on every page.
          </p>
          <p>
            If you think something here is wrong, tell us. That is the only mechanism this
            site has, and it only works if people use it.
          </p>
        </div>
      </Section>
    </>
  );
}
