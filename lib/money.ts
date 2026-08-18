/**
 * "Who owes us" logic (BUILD_PROMPT.md §9b). Tracking only — no VAT,
 * no PDFs in v1. Tested because it's money-adjacent.
 */

export const OVERDUE_DAYS = 30;

export interface InvoiceLike {
  amount: number | string;
  paid: boolean;
  date_sent: string; // yyyy-mm-dd
}

function toUTC(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

/** Total of unpaid invoices, in pounds. Postgres numerics arrive as strings. */
export function totalOutstanding(invoices: InvoiceLike[]): number {
  return invoices
    .filter((i) => !i.paid)
    .reduce((sum, i) => sum + Number(i.amount), 0);
}

/** Unpaid and sent more than OVERDUE_DAYS ago. */
export function isOverdue(invoice: InvoiceLike, today: string): boolean {
  if (invoice.paid) return false;
  const days = Math.round((toUTC(today) - toUTC(invoice.date_sent)) / 86_400_000);
  return days > OVERDUE_DAYS;
}

/** £1,234.56 — always two decimals, tabular-nums friendly. */
export function formatGBP(amount: number | string): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(Number(amount));
}
