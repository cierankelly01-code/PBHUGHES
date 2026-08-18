import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: `Heating & gas, plumbing, bathrooms, refurbs, extensions, roofing and landlord maintenance across ${site.serviceArea} — one family firm, the whole job.`,
};

export default function ServicesPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section>
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24">
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.22em] text-steel">
            What we do
          </p>
          <h1
            data-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="mt-5 max-w-[16ch] text-[length:var(--text-display)] font-bold leading-[1.02] tracking-[-0.025em] text-navy-900"
          >
            If it&rsquo;s part of a house, we do it.
          </h1>
          <p
            data-reveal
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            className="mt-6 max-w-[54ch] text-[length:var(--text-lead)] text-ink-soft"
          >
            Gas engineers by qualification, building maintenance by trade.
            Fifty years of jobs from a dripping tap to a double-storey
            extension — all run by the same family firm.
          </p>

          {/* anchor index */}
          <nav aria-label="Services on this page" data-reveal style={{ "--reveal-delay": "220ms" } as React.CSSProperties} className="mt-10 flex flex-wrap gap-2">
            {services.map((s) => (
              <a
                key={s.anchor}
                href={`#${s.anchor}`}
                className="rounded-sm border border-line bg-card px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors duration-[var(--dur-micro)] hover:border-navy-700 hover:text-navy-800"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ============ SERVICE SECTIONS ============ */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <div className="space-y-0">
            {services.map((s, i) => (
              <article
                key={s.anchor}
                id={s.anchor}
                data-reveal
                className="grid scroll-mt-28 gap-4 border-t border-line py-12 last:border-b sm:grid-cols-[6rem_1fr] lg:grid-cols-[6rem_1fr_1.2fr] lg:gap-10"
              >
                <span className="tnum font-display text-3xl font-bold text-steel">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-[0.95rem] font-medium text-steel">{s.blurb}</p>
                </div>
                <p className="text-ink-soft sm:col-start-2 lg:col-start-3 lg:row-start-1 lg:self-center">
                  {s.detail}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-md border border-line bg-card p-8 shadow-[var(--shadow-card)]" data-reveal>
            <p className="max-w-[56ch] font-display text-xl font-bold text-navy-900">
              Not sure which of those your job is? Neither are half the people
              who ring us. Describe the problem — we&rsquo;ll tell you what it
              needs.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={site.phoneHref}
                className="tnum rounded-sm bg-navy-800 px-6 py-3.5 text-lg font-semibold text-on-navy transition-colors duration-[var(--dur-micro)] hover:bg-navy-700"
              >
                Call {site.phone}
              </a>
              <Link href="/contact" className="link-under py-3.5 font-semibold text-navy-800">
                Send us the details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ LANDLORD CROSS-SELL ============ */}
      <section className="bg-navy-900 text-on-navy">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-16 sm:px-8">
          <div>
            <h2 data-reveal className="text-[length:var(--text-h3)] font-bold">
              Landlord with more than one property?
            </h2>
            <p data-reveal className="mt-2 max-w-[48ch] text-on-navy-soft">
              There&rsquo;s a whole different way we work for portfolios — refurbs,
              certificates and maintenance under one roof.
            </p>
          </div>
          <Link
            data-reveal
            href="/landlords"
            className="rounded-sm bg-paper px-6 py-3.5 font-semibold text-navy-900 transition-transform duration-[var(--dur-micro)] hover:-translate-y-0.5"
          >
            The landlord page
          </Link>
        </div>
      </section>
    </>
  );
}
