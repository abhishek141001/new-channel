import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, Inter } from "next/font/google";

import { Footer, SeedNotice } from "@/components/Layout";
import { Nav } from "@/components/Nav";
import { isShowingSeedData } from "@/lib/source";

import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["700", "800", "900"],
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  title: {
    default: "Awaaz Delhi — verified updates on the student protests",
    template: "%s · Awaaz Delhi",
  },
  description:
    "Verified news, safety advisories, and travel information for the student protests in Delhi. Every item is labelled by how well we could source it.",
  openGraph: {
    title: "Awaaz Delhi",
    description:
      "Verified updates, safety advisories, and travel info for the Delhi student protests.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

/**
 * Every route reads the updates store, and stale protest information is worse
 * than no information. Render on each request across the whole tree.
 */
export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1e6" },
    { media: "(prefers-color-scheme: dark)", color: "#100e0c" },
  ],
};

/**
 * Runs before paint so a returning dark-mode visitor never sees a cream flash.
 * Must stay small and synchronous.
 */
const THEME_SCRIPT = `
try {
  var t = localStorage.getItem('theme');
  if (t === 'dark' || (!t && matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }
} catch (e) {}
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const seed = await isShowingSeedData();

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${archivo.variable} ${inter.variable} ${instrument.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="focus:bg-fg focus:text-bg sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-60 focus:rounded-full focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {seed && <SeedNotice />}
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
