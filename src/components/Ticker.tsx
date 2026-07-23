/**
 * The scrolling strip under the header. Duplicated once so the CSS translate of
 * -50% loops seamlessly; the copy is aria-hidden so screen readers hear it once.
 */
export function Ticker({ items }: { items: string[] }) {
  if (items.length === 0) return null;

  return (
    <div className="marquee border-fg/15 bg-signal overflow-hidden border-b text-white">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((item, i) => (
              <li
                key={`${copy}-${i}`}
                className="flex items-center gap-4 py-2 text-[13px] font-medium whitespace-nowrap"
              >
                <span className="px-4">{item}</span>
                <span aria-hidden className="opacity-50">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
