"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/updates", label: "Live updates" },
  { href: "/reach", label: "Getting there" },
  { href: "/advisory", label: "Safety" },
  { href: "/demands", label: "The demands" },
  { href: "/help", label: "Help" },
];

/**
 * The current theme lives on <html> (set by the pre-paint script in the root
 * layout), not in React state — so which glyph shows is decided by CSS. That
 * keeps the button hydration-safe with no effect and no first-paint flicker.
 */
function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Private mode or storage disabled — the toggle still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="border-line bg-surface hover:bg-surface-2 grid size-9 shrink-0 place-items-center rounded-full border text-sm transition"
    >
      <span aria-hidden className="dark:hidden">
        ☾
      </span>
      <span aria-hidden className="hidden dark:inline">
        ☀
      </span>
    </button>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Don't let the page scroll behind the open sheet.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="border-line bg-bg/85 sticky top-0 z-50 border-b backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="mr-auto flex items-center gap-2.5">
          <span className="bg-signal font-display grid size-8 place-items-center rounded-md text-[15px] font-extrabold text-white">
            आ
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight">
              Awaaz Delhi
            </span>
            <span className="text-muted text-[10px] font-medium tracking-[0.14em] uppercase">
              Verified · Student-led
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-fg text-bg"
                      : "text-muted hover:bg-surface-2 hover:text-fg"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <ThemeToggle />

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="border-line bg-surface grid size-9 place-items-center rounded-full border lg:hidden"
        >
          <span aria-hidden className="text-base leading-none">
            {open ? "✕" : "☰"}
          </span>
        </button>
      </nav>

      {open && (
        <div className="border-line bg-bg border-t lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {LINKS.map((l) => (
              <li key={l.href} className="border-line/60 border-b last:border-0">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display flex items-center justify-between py-3.5 text-xl font-bold tracking-tight"
                >
                  {l.label}
                  <span aria-hidden className="text-signal">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
