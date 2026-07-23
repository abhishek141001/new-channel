import { confidenceLabel } from "@/lib/format";
import type { Confidence } from "@/lib/types";

const tone: Record<Confidence, string> = {
  verified: "bg-leaf-soft text-leaf border-leaf/35",
  developing: "bg-amber-soft text-amber border-amber/35",
  unverified: "bg-slate-soft text-slate border-slate/35",
  false: "bg-signal-soft text-signal border-signal/35",
};

const glyph: Record<Confidence, string> = {
  verified: "✓",
  developing: "◐",
  unverified: "?",
  false: "✕",
};

export function ConfidenceBadge({
  confidence,
  className = "",
}: {
  confidence: Confidence;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase ${tone[confidence]} ${className}`}
    >
      <span aria-hidden>{glyph[confidence]}</span>
      {confidenceLabel[confidence]}
    </span>
  );
}

export function Chip({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`border-line bg-surface-2 text-muted inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${className}`}
    >
      {children}
    </span>
  );
}
