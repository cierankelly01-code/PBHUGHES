"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { supabaseConfigured } from "@/lib/env";

const QUOTE_LABEL = supabaseConfigured ? "Get a quote" : "How to reach us";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/landlords", label: "Landlords" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // measured, not hard-coded: a wrapped wordmark or font-load shift would
  // otherwise open a seam between header and menu overlay
  const [menuTop, setMenuTop] = useState(73);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (open && headerRef.current) setMenuTop(headerRef.current.offsetHeight);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 transition-colors duration-[var(--dur-transition)] ${
        scrolled
          ? "bg-paper/85 backdrop-blur-md [-webkit-backdrop-filter:blur(12px)] border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <Link href="/" className="group shrink-0" aria-label={`${site.name} — home`}>
          <span className="block font-display text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
            P.&#8202;B.&nbsp;Hughes
          </span>
          <span className="block text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ink-faint">
            Complete Building Maintenance
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`link-under text-[0.95rem] font-medium ${
                pathname === item.href ? "text-navy-800 [background-size:100%_1px]" : "text-ink-soft"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="tnum rounded-sm bg-navy-800 px-4 py-2.5 text-[0.95rem] font-semibold text-on-navy transition-colors duration-[var(--dur-micro)] hover:bg-navy-700"
          >
            {site.phoneIsReal ? site.phone : QUOTE_LABEL}
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-[2px] w-6 bg-navy-900 transition-transform duration-[var(--dur-transition)] ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span className={`h-[2px] w-6 bg-navy-900 transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-[2px] w-6 bg-navy-900 transition-transform duration-[var(--dur-transition)] ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* mobile menu — full navy takeover, big Besley links, staggered settle */}
      <div
        id="mobile-menu"
        inert={!open}
        style={{ top: menuTop }}
        className={`fixed inset-x-0 bottom-0 z-40 flex flex-col bg-navy-900 transition-opacity duration-[var(--dur-transition)] lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1 px-8">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`border-b border-line-navy py-4 font-display text-3xl font-bold text-on-navy transition-[opacity,transform] duration-[var(--dur-reveal)] ease-[var(--ease-enter)] motion-reduce:transition-none ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="px-8 pb-12">
          <a
            href={site.phoneHref}
            onClick={() => setOpen(false)}
            className="tnum block rounded-sm bg-paper py-4 text-center text-lg font-bold text-navy-900"
          >
            {site.phoneIsReal ? `Call ${site.phone}` : QUOTE_LABEL}
          </a>
          <p className="mt-3 text-center text-sm text-on-navy-soft">
            Family run {`·`} {site.serviceArea}
          </p>
        </div>
      </div>
    </header>
  );
}
