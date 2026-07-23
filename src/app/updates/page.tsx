import type { Metadata } from "next";

import { PageHeader } from "@/components/Layout";
import { UpdatesFeed } from "@/components/UpdatesFeed";
import { getUpdates } from "@/lib/source";

export const metadata: Metadata = {
  title: "Live updates",
  description:
    "Every update we have on the Delhi student protests, newest first, each labelled by how well we could source it.",
};

export default async function UpdatesPage() {
  const updates = await getUpdates();

  return (
    <>
      <PageHeader
        kicker="The feed"
        title="Live"
        accent="updates."
        lede="Newest first, pinned items on top. Filter by how much we trust something or by what it's about. The page refreshes itself every minute — you don't need to reload."
      />

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <UpdatesFeed initial={updates} />

        <p className="border-line text-muted mt-12 rounded-xl border border-dashed p-5 text-sm leading-relaxed">
          Seen something we&apos;ve missed, or got a correction? Send it over with a link
          or a timestamp — see{" "}
          <a href="/method#submit" className="text-signal font-semibold underline">
            how to submit
          </a>
          . We publish corrections rather than editing quietly.
        </p>
      </div>
    </>
  );
}
