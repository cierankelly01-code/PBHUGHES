import Link from "next/link";
import { site } from "@/lib/site";
import { supabaseConfigured } from "@/lib/env";

/**
 * One consistent treatment for every pending business fact — the text
 * counterpart of PhotoSlot's labelled photo blocks. A client reviewing the
 * build sees a designed "to confirm" state, never a raw {{TOKEN}}.
 */
export function PendingChip({ label, tone = "light" }: { label: string; tone?: "light" | "navy" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-xs border border-dashed px-2 py-0.5 align-middle text-[0.7rem] font-sans font-semibold uppercase tracking-[0.12em] ${
        tone === "navy"
          ? "border-on-navy-soft/50 text-on-navy-soft"
          : "border-steel-light text-ink-faint"
      }`}
    >
      {label} — to confirm
    </span>
  );
}

/** Email link that never ships a mailto:{{EMAIL}} */
export function EmailLink({ className = "", tone = "light" }: { className?: string; tone?: "light" | "navy" }) {
  if (!site.emailIsReal) return <PendingChip label="Email" tone={tone} />;
  return (
    <a href={`mailto:${site.email}`} className={className}>
      {site.email}
    </a>
  );
}

/**
 * Primary call CTA. With a real number it's a tel: button showing the
 * number; until then it's an honest "Get a quote" → /contact, so a
 * {{PHONE}} token is never a button label.
 */
export function PhoneCta({
  variant = "navy-on-paper",
  className = "",
}: {
  /** navy-on-paper: solid navy button · paper-on-navy: paper button on navy ground */
  variant?: "navy-on-paper" | "paper-on-navy";
  className?: string;
}) {
  const base =
    variant === "paper-on-navy"
      ? "rounded-sm bg-paper px-6 py-3.5 text-lg font-semibold text-navy-900 transition-transform duration-[var(--dur-micro)] hover:-translate-y-0.5"
      : "rounded-sm bg-navy-800 px-6 py-3.5 text-lg font-semibold text-on-navy transition-colors duration-[var(--dur-micro)] hover:bg-navy-700";
  if (site.phoneIsReal) {
    return (
      <a href={site.phoneHref} className={`tnum ${base} ${className}`}>
        Call {site.phone}
      </a>
    );
  }
  // no phone yet: "Get a quote" only if the form is live behind /contact —
  // a CTA must never promise more than the page can deliver
  return (
    <Link href="/contact" className={`${base} ${className}`}>
      {supabaseConfigured ? "Get a quote" : "How to reach us"}
    </Link>
  );
}

/** Gas Safe proof, designed for placement beside CTAs. */
export function GasSafeBadge({ tone = "light" }: { tone?: "light" | "navy" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-semibold ${
        tone === "navy" ? "text-on-navy-soft" : "text-ink-soft"
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-6 w-6 items-center justify-center rounded-full text-[0.6rem] font-bold ${
          tone === "navy" ? "bg-paper text-navy-900" : "bg-navy-800 text-on-navy"
        }`}
      >
        GS
      </span>
      Gas Safe registered{" "}
      {site.gasSafeNo ? (
        <span className="tnum font-normal opacity-80">No. {site.gasSafeNo}</span>
      ) : (
        <PendingChip label="Reg. no." tone={tone} />
      )}
    </span>
  );
}
