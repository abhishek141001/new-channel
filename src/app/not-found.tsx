import { CTA } from "@/components/Layout";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-4 py-28 sm:px-6 sm:py-40">
      <p className="text-kicker text-signal mb-4">404</p>
      <h1 className="text-display text-5xl text-balance sm:text-6xl">
        That page doesn&apos;t{" "}
        <span className="text-signal font-serif font-normal italic">exist.</span>
      </h1>
      <p className="text-muted mt-5 text-lg">
        Either we moved it or the link was wrong. The feed is the best place to start.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <CTA href="/updates">Live updates</CTA>
        <CTA href="/" variant="outline">
          Home
        </CTA>
      </div>
    </div>
  );
}
