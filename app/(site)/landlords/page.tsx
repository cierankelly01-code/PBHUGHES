import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import LandlordEnquiryForm from "@/components/site/LandlordEnquiryForm";
import { GasSafeBadge } from "@/components/site/Pending";
import { supabaseConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "For landlords & investors",
  description: `One firm from completion day to tenant move-in — refurbs, extensions, CP12 gas safety certificates and portfolio maintenance across ${site.serviceArea}.`,
};

const JOURNEY = [
  {
    n: "01",
    title: "You buy it",
    body: "Send us the address before you've picked the keys up. We'll walk it with you, tell you straight what it needs and what it doesn't, and price the lot as one job — not fifteen separate quotes.",
  },
  {
    n: "02",
    title: "We refurb it",
    body: "Heating, electrics, plastering, bathrooms, kitchens, decoration — and if it needs more room to hit the rent you want, we build the extension too. One firm on site, one call when you want an update.",
  },
  {
    n: "03",
    title: "We certify it",
    body: "We're gas engineers, so the CP12 gas safety certificate is done in-house, not booked through somebody else. The property hands over rent-ready with the paperwork that lets a tenant move in.",
  },
  {
    n: "04",
    title: "We keep it earning",
    body: "Tenant rings about a boiler? That call comes to us. Reactive repairs, planned upkeep between tenancies, and certificates renewed on time, every year, across every property you own.",
  },
] as const;

export default function LandlordsPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="bg-navy-900 text-on-navy">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.22em] text-on-navy-soft">
            For landlords & investors
          </p>
          <h1
            data-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="mt-5 max-w-[17ch] text-[length:var(--text-display)] font-bold leading-[1.04] tracking-[-0.025em]"
          >
            From completion day to tenant move&#8209;in.
          </h1>
          <p
            data-reveal
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            className="mt-6 max-w-[54ch] text-[length:var(--text-lead)] text-on-navy-soft"
          >
            — and every callout after. One firm that takes the property off your
            hands the day you buy it and hands it back earning rent.
          </p>
          <div
            data-reveal
            style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#enquiry"
              className="rounded-sm bg-paper px-6 py-3.5 text-lg font-semibold text-navy-900 transition-transform duration-[var(--dur-micro)] hover:-translate-y-0.5"
            >
              {supabaseConfigured || site.phoneIsReal
                ? "Book a portfolio walkthrough"
                : "What a walkthrough covers"}
            </a>
            {site.phoneIsReal ? (
              <a href={site.phoneHref} className="link-under tnum py-3.5 font-semibold">
                or call {site.phone}
              </a>
            ) : null}
          </div>
          <div
            data-reveal
            style={{ "--reveal-delay": "300ms" } as React.CSSProperties}
            className="mt-6"
          >
            <GasSafeBadge tone="navy" />
          </div>
        </div>
      </section>

      {/* ============ THE JOURNEY ============ */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <h2 data-reveal className="max-w-[20ch] text-[length:var(--text-h2)] text-navy-900">
            The whole job, in the order it happens.
          </h2>
          <div className="mt-14 space-y-0">
            {JOURNEY.map((step) => (
              <article
                key={step.n}
                data-reveal
                className="grid gap-4 border-t border-line py-10 last:border-b sm:grid-cols-[5rem_1fr] sm:gap-8"
              >
                <span className="tnum font-display text-3xl font-bold text-ink-faint">{step.n}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-ink-soft">{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CP12 PROMISE — the retention hook ============ */}
      <section className="bg-navy-900 text-on-navy">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-[length:var(--space-section)] sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p data-reveal className="text-xs font-semibold uppercase tracking-[0.22em] text-on-navy-soft">
              Gas safety, handled in-house
            </p>
            <h2 data-reveal className="mt-4 max-w-[16ch] text-[length:var(--text-h1)]">
              You&rsquo;ll never chase a CP12 again.
            </h2>
            <p data-reveal className="mt-5 max-w-[56ch] text-[length:var(--text-lead)] text-on-navy-soft">
              Every certificate date across your portfolio goes into our
              tracking system the day we issue it. When one is six weeks from
              running out, we ring you and book the renewal — before it lapses,
              not after.
            </p>
          </div>
          <div data-reveal className="rounded-md border border-line-navy bg-navy-800 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-on-navy-soft">
              How a cert year looks
            </p>
            <ul className="mt-5 space-y-4 text-[0.95rem]">
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--color-ok)]" />
                Certificate issued — date logged, expiry tracked
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--color-warn)]" />
                Six weeks out — we call you, renewal booked
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-on-navy" />
                Renewed — new cert issued, clock restarts
              </li>
            </ul>
            <p className="mt-6 border-t border-line-navy pt-5 text-sm text-on-navy-soft">
              A lapsed CP12 means a tenant you legally can&rsquo;t keep and a
              void you didn&rsquo;t plan. We don&rsquo;t let it get there.
            </p>
          </div>
        </div>
      </section>

      {/* ============ PORTFOLIO MAINTENANCE ============ */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <h2 data-reveal className="max-w-[18ch] text-[length:var(--text-h2)] text-navy-900">
            One number for the whole portfolio.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
            <div data-reveal className="bg-card p-8">
              <h3 className="font-display text-2xl font-bold text-navy-900">Reactive</h3>
              <p className="mt-3 text-ink-soft">
                Boiler down, leak through the ceiling, tenant locked out of hot
                water. Your tenants can ring us directly — you get told what
                happened and what it cost, not woken up at 7am to arrange it.
              </p>
            </div>
            <div
              data-reveal
              style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
              className="bg-card p-8"
            >
              <h3 className="font-display text-2xl font-bold text-navy-900">Planned</h3>
              <p className="mt-3 text-ink-soft">
                Between tenancies is when the money-saving work happens: boiler
                services, repaints, the bathroom that&rsquo;s one tenancy from
                failing. We flag it before it&rsquo;s an emergency callout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ENQUIRY FORM ============ */}
      <section id="enquiry" className="scroll-mt-24 border-t border-line bg-paper-deep/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-[length:var(--space-section)] sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 data-reveal className="max-w-[14ch] text-[length:var(--text-h2)] text-navy-900">
              Tell us about your portfolio.
            </h2>
            <p data-reveal className="mt-5 max-w-[44ch] text-ink-soft">
              One property or thirty. Just bought or long held. Tell us
              what&rsquo;s on your plate and we&rsquo;ll come back with how
              we&rsquo;d run it — and what it&rsquo;d cost.
            </p>
            {site.phoneIsReal ? (
              <p data-reveal className="mt-6 text-sm text-ink-faint">
                Prefer to talk?{" "}
                <a href={site.phoneHref} className="link-under tnum font-semibold text-navy-800">
                  {site.phone}
                </a>
              </p>
            ) : null}
            {/* proof where the decision happens — capabilities, not invented numbers */}
            <ul data-reveal className="mt-8 space-y-3 border-t border-line pt-6 text-[0.95rem] text-ink-soft">
              <li className="flex items-baseline gap-3">
                <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 translate-y-[-1px] rounded-full bg-navy-700" />
                CP12s issued in-house by Gas Safe registered engineers
              </li>
              <li className="flex items-baseline gap-3">
                <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 translate-y-[-1px] rounded-full bg-navy-700" />
                Every cert date tracked — renewal call before it lapses
              </li>
              <li className="flex items-baseline gap-3">
                <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 translate-y-[-1px] rounded-full bg-navy-700" />
                Photo log kept on every job across your portfolio
              </li>
            </ul>
          </div>
          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <LandlordEnquiryForm />
          </div>
        </div>
      </section>

      {/* ============ CROSS-LINK ============ */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <p data-reveal className="text-ink-soft">
            Want to see the standard first?{" "}
            <Link href="/projects" className="link-under font-semibold text-navy-800">
              Look at recent refurbs
            </Link>{" "}
            or{" "}
            <Link href="/about" className="link-under font-semibold text-navy-800">
              read who you&rsquo;d be dealing with
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
