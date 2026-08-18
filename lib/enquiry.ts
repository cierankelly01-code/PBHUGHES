import { z } from "zod";

/**
 * Enquiry parsing/anti-abuse logic, kept pure so it's unit-testable
 * (BUILD_PROMPT.md §7 — tests on validation, honeypot, rate limit).
 * The /api/enquiry route is a thin shell around these.
 */

const trimmed = z.string().trim();

const base = {
  name: trimmed.min(1).max(200),
  phone: trimmed
    .min(1)
    .max(50)
    .refine((v) => v.replace(/\D/g, "").length >= 7, "phone must contain at least 7 digits"),
  email: trimmed.max(320).email(),
  message: trimmed.min(1).max(10_000),
};

const contactSchema = z.object({
  kind: z.literal("contact"),
  ...base,
  job_type: trimmed.min(1).max(100),
});

const landlordSchema = z.object({
  kind: z.literal("landlord"),
  ...base,
  property_count: trimmed.min(1).max(20),
  postcode_area: trimmed.min(1).max(20),
  need: trimmed.min(1).max(100),
});

const enquirySchema = z.discriminatedUnion("kind", [contactSchema, landlordSchema]);

export type Enquiry = z.infer<typeof enquirySchema>;

export type ParseResult = { ok: true; data: Enquiry } | { ok: false; error: string };

export function parseEnquiry(input: unknown): ParseResult {
  const result = enquirySchema.safeParse(input);
  if (!result.success) {
    return { ok: false, error: result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ") };
  }
  return { ok: true, data: result.data };
}

/** Bots fill every field — humans never see the off-screen "company" input. */
export function isHoneypotTripped(value: string | null | undefined): boolean {
  return Boolean(value && value.length > 0);
}

/** Fixed-window in-memory rate limiter. Fine for a single-instance Docker deploy. */
export class RateLimiter {
  private hits = new Map<string, { count: number; windowStart: number }>();
  constructor(private opts: { max: number; windowMs: number }) {}

  allow(key: string, now: number = Date.now()): boolean {
    const entry = this.hits.get(key);
    if (!entry || now - entry.windowStart >= this.opts.windowMs) {
      this.hits.set(key, { count: 1, windowStart: now });
      return true;
    }
    entry.count += 1;
    return entry.count <= this.opts.max;
  }
}

/** Blocks identical (kind, phone, message) submissions inside a short window. */
export class DuplicateGuard {
  private seen = new Map<string, number>();
  constructor(private windowMs: number) {}

  isDuplicate(
    payload: { kind: string; phone: string; message: string },
    now: number = Date.now(),
  ): boolean {
    const key = `${payload.kind}|${payload.phone}|${payload.message}`;
    const last = this.seen.get(key);
    this.seen.set(key, now);
    return last !== undefined && now - last < this.windowMs;
  }
}
