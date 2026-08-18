import { describe, expect, it } from "vitest";
import { addTwelveMonths, certStatus, DUE_SOON_DAYS } from "./certs";

describe("addTwelveMonths (default CP12 expiry)", () => {
  it("adds a year to a normal date", () => {
    expect(addTwelveMonths("2026-03-15")).toBe("2027-03-15");
  });

  it("handles year boundaries", () => {
    expect(addTwelveMonths("2026-12-31")).toBe("2027-12-31");
  });

  it("clamps 29 Feb to 28 Feb in a non-leap year", () => {
    expect(addTwelveMonths("2028-02-29")).toBe("2029-02-28");
  });
});

describe("certStatus", () => {
  const today = "2026-08-18";

  it("is ok when expiry is more than 6 weeks out", () => {
    expect(certStatus("2027-08-01", today)).toBe("ok");
  });

  it("is due-soon inside the 6-week window", () => {
    expect(certStatus("2026-09-01", today)).toBe("due-soon");
  });

  it("is due-soon exactly 6 weeks (42 days) out", () => {
    expect(certStatus("2026-09-29", today)).toBe("due-soon");
  });

  it("is ok exactly 43 days out", () => {
    expect(certStatus("2026-09-30", today)).toBe("ok");
  });

  it("is due-soon on the expiry day itself", () => {
    expect(certStatus("2026-08-18", today)).toBe("due-soon");
  });

  it("is expired the day after expiry", () => {
    expect(certStatus("2026-08-17", today)).toBe("expired");
  });

  it("exports the 6-week threshold the landlord page promises", () => {
    expect(DUE_SOON_DAYS).toBe(42);
  });
});
