import Link from "next/link";
import { site } from "@/lib/site";

/** Designed 404 — in the site's voice, not the framework's. */
export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-navy-900 px-6 text-center text-on-navy">
      <p className="font-display text-[clamp(5rem,20vw,12rem)] font-bold leading-none tracking-tight text-on-navy/20">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
        This page isn&rsquo;t where it should be.
      </h1>
      <p className="mt-4 max-w-[44ch] text-on-navy-soft">
        Happens on the best jobs. The rest of the site&rsquo;s still standing.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-sm bg-paper px-6 py-3.5 font-semibold text-navy-900 transition-transform duration-[var(--dur-micro)] hover:-translate-y-0.5"
        >
          Back to the homepage
        </Link>
        {site.phoneIsReal ? (
          <a href={site.phoneHref} className="link-under tnum py-3.5 font-semibold">
            {site.phone}
          </a>
        ) : null}
      </div>
      <nav aria-label="Site pages" className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
        {[
          ["/services", "Services"],
          ["/landlords", "Landlords"],
          ["/projects", "Projects"],
          ["/about", "Our story"],
          ["/contact", "Contact"],
        ].map(([href, label]) => (
          <Link key={href} href={href} className="link-under text-on-navy-soft">
            {label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
