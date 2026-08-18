import Link from "next/link";
import { site, heritageLine } from "@/lib/site";
import { EmailLink } from "@/components/site/Pending";

/**
 * Footer as a designed destination: navy ground, oversized wordmark,
 * NAP block kept identical everywhere for local SEO.
 */
export default function Footer() {
  return (
    <footer className="bg-navy-900 text-on-navy">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
        <p className="font-display text-[clamp(2.4rem,8vw,5rem)] font-bold leading-none tracking-tight text-on-navy/95">
          P.&#8202;B.&nbsp;Hughes
        </p>
        <p className="mt-2 text-sm uppercase tracking-[0.22em] text-on-navy-soft">
          Complete Building Maintenance {`·`} {heritageLine()}
        </p>

        <div className="mt-12 grid gap-10 border-t border-line-navy pt-10 sm:grid-cols-3">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-on-navy-soft">
              Talk to us
            </h2>
            {/* NAP block — keep wording identical on every page */}
            <address className="mt-4 space-y-2 not-italic">
              <p className="font-semibold">{site.name}</p>
              <p className="text-on-navy-soft">{site.serviceArea}</p>
              {site.phoneIsReal ? (
                <p>
                  <a href={site.phoneHref} className="link-under tnum font-semibold">
                    {site.phone}
                  </a>
                </p>
              ) : null}
              <p>
                <EmailLink className="link-under text-on-navy-soft" tone="navy" />
              </p>
            </address>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-on-navy-soft">
              Find your way
            </h2>
            <ul className="mt-4 space-y-2">
              {[
                ["/services", "Services"],
                ["/landlords", "For landlords"],
                ["/projects", "Projects"],
                ["/about", "Our story"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="link-under text-on-navy-soft">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-on-navy-soft">
              The paperwork
            </h2>
            <ul className="mt-4 space-y-2 text-on-navy-soft">
              <li>
                Gas Safe registered
                {site.gasSafeNo ? <span className="tnum"> — No. {site.gasSafeNo}</span> : null}
              </li>
              <li>Fully insured</li>
              <li>
                <Link href="/privacy" className="link-under">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-line-navy pt-6 text-sm text-on-navy-soft">
          © {new Date().getFullYear()} {site.name}. Family run, three generations.
        </p>
      </div>
      {/* clearance for the fixed mobile call bar — nothing hides behind it */}
      <div aria-hidden="true" className="h-[calc(52px+env(safe-area-inset-bottom))] sm:hidden" />
    </footer>
  );
}
