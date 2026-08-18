/**
 * CP12 certificate date logic (BUILD_PROMPT.md §8b/§9c).
 * Pure date-string maths — no Date-object timezone traps: all inputs and
 * outputs are ISO `yyyy-mm-dd` strings as stored in Postgres `date` columns.
 */

/** the "we ring you before it lapses" window the landlord page promises */
export const DUE_SOON_DAYS = 42; // 6 weeks

export type CertStatus = "ok" | "due-soon" | "expired";

/** Default CP12 expiry: cert date + 12 months, 29 Feb clamped to 28 Feb. */
export function addTwelveMonths(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const targetYear = y + 1;
  const daysInTargetMonth = new Date(Date.UTC(targetYear, m, 0)).getUTCDate();
  const day = Math.min(d, daysInTargetMonth);
  return `${targetYear}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function toUTC(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

/** Whole days from `today` until `expiry` (negative = already expired). */
export function daysUntil(expiry: string, today: string): number {
  return Math.round((toUTC(expiry) - toUTC(today)) / 86_400_000);
}

export function certStatus(expiry: string, today: string): CertStatus {
  const days = daysUntil(expiry, today);
  if (days < 0) return "expired";
  if (days <= DUE_SOON_DAYS) return "due-soon";
  return "ok";
}
