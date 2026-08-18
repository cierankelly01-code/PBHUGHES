import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Got it",
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
        <p data-reveal className="text-xs font-semibold uppercase tracking-[0.22em] text-steel">
          Enquiry sent
        </p>
        <h1
          data-reveal
          style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          className="mt-5 max-w-[16ch] text-[length:var(--text-display)] font-bold leading-[1.02] text-navy-900"
        >
          Got it. We&rsquo;ll ring you back.
        </h1>
        <p
          data-reveal
          style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
          className="mt-6 max-w-[50ch] text-[length:var(--text-lead)] text-ink-soft"
        >
          Your enquiry is in. If it&rsquo;s urgent — water where it
          shouldn&rsquo;t be, no heating, smell of gas — don&rsquo;t wait for
          the callback:
        </p>
        <div data-reveal style={{ "--reveal-delay": "240ms" } as React.CSSProperties} className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={site.phoneHref}
            className="tnum rounded-sm bg-navy-800 px-6 py-3.5 text-lg font-semibold text-on-navy hover:bg-navy-700"
          >
            Call {site.phone}
          </a>
          <Link href="/" className="link-under py-3.5 font-semibold text-navy-800">
            Back to the site
          </Link>
        </div>
        <p data-reveal style={{ "--reveal-delay": "300ms" } as React.CSSProperties} className="mt-8 text-sm text-ink-faint">
          Smell gas? Call the National Gas Emergency line on 0800 111 999 first, then us.
        </p>
      </div>
    </section>
  );
}
