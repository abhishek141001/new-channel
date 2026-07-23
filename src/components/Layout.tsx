import Link from "next/link";

/** Shared page furniture. Server components — no interactivity in here. */

export function PageHeader({
  kicker,
  title,
  accent,
  lede,
}: {
  kicker: string;
  title: string;
  /** Rendered in italic serif after the title, like the reference layout. */
  accent?: string;
  lede?: string;
}) {
  return (
    <header className="border-line bg-surface-2/60 border-b">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-kicker text-signal mb-4">{kicker}</p>
        <h1 className="text-display text-5xl text-balance sm:text-6xl md:text-7xl">
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-signal font-serif font-normal italic">{accent}</span>
            </>
          )}
        </h1>
        {lede && (
          <p className="text-muted mt-6 max-w-2xl text-lg leading-relaxed text-pretty">
            {lede}
          </p>
        )}
      </div>
    </header>
  );
}

export function Section({
  id,
  kicker,
  title,
  accent,
  lede,
  children,
  tone = "bg",
}: {
  id?: string;
  kicker?: string;
  title?: string;
  accent?: string;
  lede?: string;
  children: React.ReactNode;
  tone?: "bg" | "surface" | "ink";
}) {
  const bg =
    tone === "ink"
      ? "panel-ink"
      : tone === "surface"
        ? "bg-surface-2/60 border-y border-line"
        : "bg-bg";

  return (
    <section id={id} className={bg}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        {(kicker || title) && (
          <div className="mb-10 max-w-3xl">
            {kicker && (
              <p
                className={`text-kicker mb-3 ${tone === "ink" ? "text-amber" : "text-signal"}`}
              >
                {kicker}
              </p>
            )}
            {title && (
              <h2 className="text-display text-4xl text-balance sm:text-5xl">
                {title}
                {accent && (
                  <>
                    {" "}
                    <span
                      className={`font-serif font-normal italic ${tone === "ink" ? "text-amber" : "text-signal"}`}
                    >
                      {accent}
                    </span>
                  </>
                )}
              </h2>
            )}
            {lede && (
              <p
                className={`mt-4 text-lg leading-relaxed text-pretty ${tone === "ink" ? "text-bg/70" : "text-muted"}`}
              >
                {lede}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function CTA({
  href,
  children,
  variant = "solid",
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
}) {
  const cls =
    variant === "solid"
      ? "bg-signal text-white border-signal hover:-translate-y-0.5"
      : "bg-transparent border-current hover:-translate-y-0.5";

  const inner = (
    <>
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </>
  );

  const className = `group inline-flex items-center gap-2 rounded-full border-2 px-5 py-3 font-display text-sm font-bold tracking-tight transition ${cls}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

export function SeedNotice() {
  return (
    <div className="border-amber/40 bg-amber-soft border-b">
      <p className="text-fg mx-auto max-w-6xl px-4 py-2.5 text-[13px] leading-snug sm:px-6">
        <strong className="font-semibold">Sample data.</strong> The news scraper
        isn&apos;t connected yet, so everything in the feed is placeholder text used to
        build the page. Nothing here is reporting.
      </p>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-line bg-surface-2/60 border-t">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <p className="font-display text-2xl font-extrabold tracking-tight">
              Awaaz Delhi
            </p>
            <p className="text-muted mt-3 max-w-sm text-sm leading-relaxed">
              An independent, student-run noticeboard for the Delhi student protests. We
              publish what we can source and label what we can&apos;t. We are not
              affiliated with any party, union, or government body.
            </p>
          </div>

          <div>
            <p className="text-kicker text-muted mb-3">The site</p>
            <ul className="space-y-2 text-sm">
              {[
                ["/updates", "Live updates"],
                ["/reach", "Getting there"],
                ["/advisory", "Safety & rights"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-muted hover:text-fg">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-kicker text-muted mb-3">Context</p>
            <ul className="space-y-2 text-sm">
              {[
                ["/demands", "The demands"],
                ["/help", "Helplines"],
                ["/method", "How we verify"],
                ["/method#submit", "Send us something"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-muted hover:text-fg">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-line text-muted mt-12 flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            Nothing on this site is legal advice. In an emergency, call{" "}
            <a href="tel:112" className="text-signal font-semibold">
              112
            </a>
            .
          </p>
          <p>Built by students, for students.</p>
        </div>
      </div>
    </footer>
  );
}
