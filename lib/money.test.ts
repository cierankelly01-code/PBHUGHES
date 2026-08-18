import { describe, expect, it } from "vitest";
import { formatGBP, isOverdue, totalOutstanding } from "./money";
import { ADVANCE_LABELS, isJobStatus, nextStatus } from "./jobs";

describe("totalOutstanding", () => {
  it("sums only unpaid invoices", () => {
    expect(
      totalOutstanding([
        { amount: 100, paid: false, date_sent: "2026-08-01" },
        { amount: 250.5, paid: false, date_sent: "2026-08-02" },
        { amount: 999, paid: true, date_sent: "2026-08-03" },
      ]),
    ).toBe(350.5);
  });

  it("handles Postgres numeric-as-string amounts", () => {
    expect(
      totalOutstanding([
        { amount: "120.25", paid: false, date_sent: "2026-08-01" },
        { amount: "79.75", paid: false, date_sent: "2026-08-02" },
      ]),
    ).toBe(200);
  });

  it("is zero when everything is paid", () => {
    expect(totalOutstanding([{ amount: 500, paid: true, date_sent: "2026-08-01" }])).toBe(0);
  });
});

describe("isOverdue", () => {
  const today = "2026-08-18";

  it("is overdue when unpaid past 30 days", () => {
    expect(isOverdue({ amount: 1, paid: false, date_sent: "2026-07-01" }, today)).toBe(true);
  });

  it("is not overdue at exactly 30 days", () => {
    expect(isOverdue({ amount: 1, paid: false, date_sent: "2026-07-19" }, today)).toBe(false);
  });

  it("is overdue at 31 days", () => {
    expect(isOverdue({ amount: 1, paid: false, date_sent: "2026-07-18" }, today)).toBe(true);
  });

  it("paid invoices are never overdue", () => {
    expect(isOverdue({ amount: 1, paid: true, date_sent: "2026-01-01" }, today)).toBe(false);
  });
});

describe("formatGBP", () => {
  it("formats with pound sign and two decimals", () => {
    expect(formatGBP(1234.5)).toBe("£1,234.50");
    expect(formatGBP("99")).toBe("£99.00");
  });
});

describe("job status flow", () => {
  it("advances through the full lifecycle in order", () => {
    expect(nextStatus("enquiry")).toBe("booked");
    expect(nextStatus("booked")).toBe("in_progress");
    expect(nextStatus("in_progress")).toBe("done");
    expect(nextStatus("done")).toBe("invoiced");
    expect(nextStatus("invoiced")).toBe("paid");
  });

  it("paid is terminal", () => {
    expect(nextStatus("paid")).toBeNull();
    expect(ADVANCE_LABELS.paid).toBeNull();
  });

  it("validates status strings from the database", () => {
    expect(isJobStatus("booked")).toBe(true);
    expect(isJobStatus("cancelled")).toBe(false);
  });
});
