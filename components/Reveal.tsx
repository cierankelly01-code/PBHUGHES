"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Sitewide reveal observer. Any element with `data-reveal` fades/settles in
 * when it enters the viewport; authors stagger siblings by setting
 * `style={{ "--reveal-delay": "80ms" }}`. CSS lives in globals.css and is
 * wrapped in prefers-reduced-motion, so this is progressive enhancement only.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)");
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
