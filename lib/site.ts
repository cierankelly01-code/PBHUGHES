/**
 * Single source of truth for business facts.
 * Values come from env where they exist so a tracked phone number or a
 * confirmed founding year can be swapped in without touching code.
 * `{{...}}` strings are deliberate, visible placeholders — never invent
 * real-looking data (BUILD_PROMPT.md §0).
 */

const phone = process.env.NEXT_PUBLIC_PHONE ?? "{{PHONE}}";
const email = process.env.NEXT_PUBLIC_EMAIL ?? "{{EMAIL}}";

export const site = {
  name: "PB Hughes Services",
  tagline: "Complete Building Maintenance",
  phone,
  /** tel: href — strips spaces; falls back to /contact while phone is a placeholder */
  phoneHref: phone.startsWith("{{") ? "/contact" : `tel:${phone.replace(/\s+/g, "")}`,
  phoneIsReal: !phone.startsWith("{{"),
  email,
  emailIsReal: !email.startsWith("{{"),
  serviceArea: "Solihull & the West Midlands",
  gasSafeNo: process.env.NEXT_PUBLIC_GAS_SAFE_NO ?? "",
  // 1976 = "50 years" taken literally (Cieran's call, 2026-08) — env var
  // overrides once Matthew confirms the real year
  foundingYear: process.env.NEXT_PUBLIC_FOUNDING_YEAR ?? "1976",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

/** "since 1976" when the year is confirmed via env, otherwise "for 50 years" */
export function heritageLine(): string {
  return site.foundingYear ? `since ${site.foundingYear}` : "for 50 years";
}
