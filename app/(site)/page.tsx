import Link from "next/link";
import { site, heritageLine } from "@/lib/site";
import { services } from "@/lib/services";
import { featuredProjects } from "@/lib/projects";
import { testimonials } from "@/lib/testimonials";
import PhotoSlot from "@/components/site/PhotoSlot";
import { GasSafeBadge, PhoneCta } from "@/components/site/Pending";
import { supabaseConfigured } from "@/lib/env";

export default function HomePage() {
  return (
    <>
      {/* ============ HERO — the heritage thesis ============ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <p
              data-reveal
              className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-faint"
            >
              Family run {`·`} {site.serviceArea}
            </p>
            <h1
              data-reveal
              style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
              className="mt-5 max-w-[15ch] text-[length:var(--text-display)] font-bold leading-[1.02] tracking-[-0.025em] text-navy-900"
            >
              Building and maintaining homes {heritageLine()}.
            </h1>
            <p
              data-reveal
              style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
              className="mt-6 max-w-[52ch] text-[length:var(--text-lead)] text-ink-soft"
            >
              Gas engineers by trade, builders by family. Three generations of
              Hughes covering {site.serviceArea} — from a leaking rad to a full
              refurb.
            </p>
            <div
              data-reveal
              style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <PhoneCta />
              <Link
                href={site.phoneIsReal ? "/contact" : "/services"}
                className="link-under py-3.5 font-semibold text-navy-800"
              >
                {site.phoneIsReal ? "Get a quote" : "See what we do"}
              </Link>
            </div>
            <div
              data-reveal
              style={{ "--reveal-delay": "300ms" } as React.CSSProperties}
              className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              <GasSafeBadge />
              <p className="text-sm text-ink-faint">Answered by a Hughes, not a call centre.</p>
            </div>
          </div>

          {/* trust plate — the brass-plaque moment, steel not brass */}
          <aside
            data-reveal
            style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
            className="self-start lg:mt-12"
          >
            <div className="rounded-md border border-line bg-card p-8 shadow-[var(--shadow-raised)]">
              <p className="font-display text-5xl font-bold tracking-tight text-navy-900">
                50<span className="text-ink-faint">yrs</span>
              </p>
              <p className="mt-1 text-sm text-ink-soft">in the trade, three generations deep</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-5 text-[0.95rem]">
                <li className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 translate-y-[-1px] rounded-full bg-navy-700" />
                  Gas Safe registered
                  {site.gasSafeNo ? <span className="tnum text-ink-faint"> No. {site.gasSafeNo}</span> : null}
                </li>
                <li className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 translate-y-[-1px] rounded-full bg-navy-700" />
                  Fully insured
                </li>
                <li className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 translate-y-[-1px] rounded-full bg-navy-700" />
                  Founded by Phil, run by Matthew, joined by Will
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* ============ SERVICES OVERVIEW ============ */}
      <section className="border-t border-line bg-paper-deep/60">
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 data-reveal className="max-w-[16ch] text-[length:var(--text-h2)] text-navy-900">
              One firm, the whole job.
            </h2>
            <Link data-reveal href="/services" className="link-under mb-2 font-semibold text-navy-800">
              Everything we do
            </Link>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Link
                key={s.anchor}
                href={`/services#${s.anchor}`}
                data-reveal
                style={{ "--reveal-delay": `${(i % 4) * 80}ms` } as React.CSSProperties}
                className="group bg-card p-6 transition-colors duration-[var(--dur-transition)] hover:bg-navy-900"
              >
                <span className="tnum block text-xs font-semibold text-ink-faint group-hover:text-on-navy-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-4 block font-display text-xl font-bold text-navy-900 group-hover:text-on-navy">
                  {s.title}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-ink-soft group-hover:text-on-navy-soft">
                  {s.blurb}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LANDLORD CALLOUT — highest-LTV visitor self-selects here ============ */}
      <section className="bg-navy-900 text-on-navy">
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.22em] text-on-navy-soft">
            For landlords & investors
          </p>
          <h2 data-reveal className="mt-4 max-w-[18ch] text-[length:var(--text-h1)] text-on-navy">
            Buy it Monday. We&rsquo;ll make it rent-ready.
          </h2>
          <p
            data-reveal
            className="mt-5 max-w-[58ch] text-[length:var(--text-lead)] text-on-navy-soft"
          >
            One firm from completion day to tenant move-in — and every callout
            after. Refurbs, extensions, gas safety certificates, ongoing
            maintenance across your whole portfolio.
          </p>
          <ol data-reveal className="mt-10 flex flex-wrap gap-x-2 gap-y-3 text-[0.95rem] font-semibold">
            {["Buy", "Refurb", "Certify", "Maintain"].map((step, i, arr) => (
              <li key={step} className="flex items-center gap-2">
                <span className="rounded-sm border border-line-navy px-3.5 py-1.5">{step}</span>
                {i < arr.length - 1 ? (
                  <span aria-hidden="true" className="text-on-navy-soft">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-10">
            <Link
              href="/landlords"
              className="inline-block rounded-sm bg-paper px-6 py-3.5 font-semibold text-navy-900 transition-transform duration-[var(--dur-micro)] hover:-translate-y-0.5"
            >
              How we work with landlords
            </Link>
          </div>
        </div>
      </section>

      {/* ============ FEATURED PROJECTS ============ */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 data-reveal className="text-[length:var(--text-h2)] text-navy-900">
              Recent work
            </h2>
            <Link data-reveal href="/projects" className="link-under mb-2 font-semibold text-navy-800">
              All projects
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {featuredProjects.map((p, i) => (
              <Link
                key={p.slug}
                href="/projects"
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                className="group"
              >
                <PhotoSlot
                  src={p.images[0]}
                  alt={p.title}
                  label={`Photo: ${p.title.replace("[PLACEHOLDER] ", "")}`}
                  placeholder={p.placeholder}
                />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">
                  {p.type} {`·`} {p.location}
                </p>
                <p className="link-under mt-1.5 inline-block font-display text-lg font-bold text-navy-900">
                  {p.title.replace("[PLACEHOLDER] ", "")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS — real reviews only; honest empty state ============ */}
      <section className="border-t border-line bg-paper-deep/60">
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <h2 data-reveal className="text-[length:var(--text-h2)] text-navy-900">
            References, not reviews.
          </h2>
          {testimonials.length > 0 ? (
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <figure
                  key={t.name}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                  className="rounded-md border border-line bg-card p-7 shadow-[var(--shadow-card)]"
                >
                  <blockquote className="text-[1.05rem] leading-relaxed text-ink">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 border-t border-line pt-4">
                    <span className="font-semibold text-navy-900">{t.name}</span>
                    <span className="block text-sm text-ink-faint">{t.context}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-10">
              <p data-reveal className="max-w-[60ch] text-[length:var(--text-lead)] text-ink-soft">
                After 50 years, most of our work comes from people telling
                their neighbours. We&rsquo;d rather you checked us out properly
                than read quotes a website could have made up:
              </p>
              <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
                {site.gasSafeNo ? (
                  <a
                    data-reveal
                    href="https://www.gassaferegister.co.uk/find-an-engineer/"
                    rel="noopener"
                    target="_blank"
                    className="group bg-card p-6 transition-colors duration-[var(--dur-transition)] hover:bg-navy-900"
                  >
                    <span className="block font-display text-lg font-bold text-navy-900 group-hover:text-on-navy">
                      Look us up on the Gas Safe register
                    </span>
                    <span className="tnum mt-2 block text-sm text-ink-soft group-hover:text-on-navy-soft">
                      Search No. {site.gasSafeNo} on the official register — run
                      by the regulator, not by us.
                    </span>
                  </a>
                ) : (
                  <div data-reveal className="bg-card p-6">
                    <span className="block font-display text-lg font-bold text-navy-900">
                      Check us on the Gas Safe register
                    </span>
                    <span className="mt-2 block text-sm text-ink-soft">
                      Our registration number is being added to this page — ask
                      us for it and look us up on the official register.
                    </span>
                  </div>
                )}
                <Link
                  data-reveal
                  style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
                  href="/contact"
                  className="group bg-card p-6 transition-colors duration-[var(--dur-transition)] hover:bg-navy-900"
                >
                  <span className="block font-display text-lg font-bold text-navy-900 group-hover:text-on-navy">
                    Ask us for references
                  </span>
                  <span className="mt-2 block text-sm text-ink-soft group-hover:text-on-navy-soft">
                    We&rsquo;ll put you in touch with recent customers directly.
                  </span>
                </Link>
                <Link
                  data-reveal
                  style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
                  href="/projects"
                  className="group bg-card p-6 transition-colors duration-[var(--dur-transition)] hover:bg-navy-900"
                >
                  <span className="block font-display text-lg font-bold text-navy-900 group-hover:text-on-navy">
                    Judge the work itself
                  </span>
                  <span className="mt-2 block text-sm text-ink-soft group-hover:text-on-navy-soft">
                    Before-and-after photos of real jobs, as they come in.
                  </span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============ CLOSE ============ */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <h2 data-reveal className="max-w-[16ch] text-[length:var(--text-h1)] text-navy-900">
            Tell us what needs doing.
          </h2>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-4">
            <PhoneCta />
            {supabaseConfigured ? (
              <Link href="/contact" className="link-under py-3.5 font-semibold text-navy-800">
                Or send the details over
              </Link>
            ) : null}
          </div>
          <div data-reveal className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <GasSafeBadge />
            <p className="text-sm text-ink-faint">Straight answer, honest price. No obligation.</p>
          </div>
        </div>
      </section>
    </>
  );
}
