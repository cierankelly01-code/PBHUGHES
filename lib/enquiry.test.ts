import { describe, expect, it } from "vitest";
import {
  parseEnquiry,
  isHoneypotTripped,
  RateLimiter,
  DuplicateGuard,
} from "./enquiry";

const validContact = {
  kind: "contact",
  name: "Jane Smith",
  phone: "0121 000 0000",
  email: "jane@example.com",
  job_type: "heating-gas",
  message: "Boiler is making a banging noise.",
};

const validLandlord = {
  kind: "landlord",
  name: "Sam Patel",
  phone: "07700 900000",
  email: "sam@example.com",
  property_count: "2-5",
  postcode_area: "B90",
  need: "refurb",
  message: "Just bought a terrace in Shirley, needs full refurb.",
};

describe("parseEnquiry", () => {
  it("accepts a valid contact enquiry", () => {
    const result = parseEnquiry(validContact);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.kind).toBe("contact");
      expect(result.data.name).toBe("Jane Smith");
    }
  });

  it("accepts a valid landlord enquiry", () => {
    const result = parseEnquiry(validLandlord);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.kind).toBe("landlord");
      if (result.data.kind === "landlord") {
        expect(result.data.postcode_area).toBe("B90");
      }
    }
  });

  it("rejects an unknown kind", () => {
    expect(parseEnquiry({ ...validContact, kind: "nonsense" }).ok).toBe(false);
  });

  it("rejects missing name", () => {
    expect(parseEnquiry({ ...validContact, name: "" }).ok).toBe(false);
  });

  it("rejects a bad email", () => {
    expect(parseEnquiry({ ...validContact, email: "not-an-email" }).ok).toBe(false);
  });

  it("rejects a phone number with no digits", () => {
    expect(parseEnquiry({ ...validContact, phone: "ring me" }).ok).toBe(false);
  });

  it("rejects an overlong message (10k+ chars)", () => {
    expect(parseEnquiry({ ...validContact, message: "a".repeat(10_001) }).ok).toBe(false);
  });

  it("trims whitespace from fields", () => {
    const result = parseEnquiry({ ...validContact, name: "  Jane Smith  " });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.name).toBe("Jane Smith");
  });

  it("rejects landlord enquiry missing postcode area", () => {
    expect(parseEnquiry({ ...validLandlord, postcode_area: "" }).ok).toBe(false);
  });
});

describe("isHoneypotTripped", () => {
  it("passes when the honeypot field is empty", () => {
    expect(isHoneypotTripped("")).toBe(false);
    expect(isHoneypotTripped(null)).toBe(false);
    expect(isHoneypotTripped(undefined)).toBe(false);
  });

  it("trips when a bot filled the field", () => {
    expect(isHoneypotTripped("Acme Corp")).toBe(true);
  });
});

describe("RateLimiter", () => {
  it("allows up to the limit then blocks", () => {
    const rl = new RateLimiter({ max: 3, windowMs: 60_000 });
    expect(rl.allow("1.2.3.4", 0)).toBe(true);
    expect(rl.allow("1.2.3.4", 1)).toBe(true);
    expect(rl.allow("1.2.3.4", 2)).toBe(true);
    expect(rl.allow("1.2.3.4", 3)).toBe(false);
  });

  it("tracks IPs independently", () => {
    const rl = new RateLimiter({ max: 1, windowMs: 60_000 });
    expect(rl.allow("1.1.1.1", 0)).toBe(true);
    expect(rl.allow("2.2.2.2", 0)).toBe(true);
    expect(rl.allow("1.1.1.1", 1)).toBe(false);
  });

  it("resets after the window passes", () => {
    const rl = new RateLimiter({ max: 1, windowMs: 1_000 });
    expect(rl.allow("1.2.3.4", 0)).toBe(true);
    expect(rl.allow("1.2.3.4", 500)).toBe(false);
    expect(rl.allow("1.2.3.4", 1_500)).toBe(true);
  });
});

describe("DuplicateGuard (double-submit protection)", () => {
  const payload = { kind: "contact" as const, phone: "0121", message: "hi" };

  it("allows the first submission", () => {
    const guard = new DuplicateGuard(60_000);
    expect(guard.isDuplicate(payload, 0)).toBe(false);
  });

  it("blocks an identical submission inside the window", () => {
    const guard = new DuplicateGuard(60_000);
    guard.isDuplicate(payload, 0);
    expect(guard.isDuplicate(payload, 5_000)).toBe(true);
  });

  it("allows an identical submission after the window", () => {
    const guard = new DuplicateGuard(1_000);
    guard.isDuplicate(payload, 0);
    expect(guard.isDuplicate(payload, 2_000)).toBe(false);
  });

  it("allows a different submission immediately", () => {
    const guard = new DuplicateGuard(60_000);
    guard.isDuplicate(payload, 0);
    expect(guard.isDuplicate({ ...payload, message: "different" }, 0)).toBe(false);
  });
});
