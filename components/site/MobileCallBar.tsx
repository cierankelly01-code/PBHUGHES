"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { supabaseConfigured } from "@/lib/env";

/**
 * Sticky bottom call bar on phones — appears after the hero is scrolled past
 * so it never doubles the hero CTA. Safe-area padded for notched phones.
 */
export default function MobileCallBar() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // a bar urging "how to reach us" is noise on the contact page itself —
  // there it only earns its place if it can place a call
  if (pathname === "/contact" && !site.phoneIsReal) return null;

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 grid gap-px border-t border-line-navy bg-line-navy pb-[env(safe-area-inset-bottom)] transition-transform duration-[var(--dur-transition)] ease-[var(--ease-enter)] sm:hidden ${
        site.phoneIsReal ? "grid-cols-2" : "grid-cols-1"
      } ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      {site.phoneIsReal ? (
        <a
          href={site.phoneHref}
          tabIndex={show ? 0 : -1}
          className="flex min-h-[52px] items-center justify-center gap-2 bg-navy-900 text-[0.95rem] font-semibold text-on-navy"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
          </svg>
          Call us
        </a>
      ) : null}
      <Link
        href="/contact"
        tabIndex={show ? 0 : -1}
        className="flex min-h-[52px] items-center justify-center bg-navy-800 text-[0.95rem] font-semibold text-on-navy"
      >
        {supabaseConfigured ? "Get a quote" : "How to reach us"}
      </Link>
    </div>
  );
}
