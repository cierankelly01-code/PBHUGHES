import { NextRequest, NextResponse } from "next/server";
import {
  DuplicateGuard,
  isHoneypotTripped,
  parseEnquiry,
  RateLimiter,
} from "@/lib/enquiry";
import { getServerClient } from "@/lib/supabase/admin";
import { sendEnquiryNotification } from "@/lib/email";

/**
 * Handles both the contact and landlord forms as native (no-JS) POSTs.
 * Success → 303 redirect to /thanks. Failure → redirect back with ?error=.
 */

const limiter = new RateLimiter({ max: 5, windowMs: 10 * 60_000 });
const dupes = new DuplicateGuard(60_000);

function backTo(kind: string, req: NextRequest, error: string) {
  const path = kind === "landlord" ? "/landlords" : "/contact";
  return NextResponse.redirect(new URL(`${path}?error=${error}`, req.url), 303);
}

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const raw = Object.fromEntries(form.entries());
  const kind = typeof raw.kind === "string" ? raw.kind : "contact";

  // honeypot — pretend success so bots learn nothing
  if (isHoneypotTripped(typeof raw.company === "string" ? raw.company : "")) {
    return NextResponse.redirect(new URL("/thanks", req.url), 303);
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";
  if (!limiter.allow(ip)) {
    return backTo(kind, req, "rate");
  }

  const parsed = parseEnquiry(raw);
  if (!parsed.ok) {
    return backTo(kind, req, "invalid");
  }
  const enquiry = parsed.data;

  if (dupes.isDuplicate(enquiry)) {
    // double click of the submit button — treat as success, first one landed
    return NextResponse.redirect(new URL("/thanks", req.url), 303);
  }

  const supabase = getServerClient();
  if (!supabase) {
    return backTo(kind, req, "unavailable");
  }

  const { error } =
    enquiry.kind === "landlord"
      ? await supabase.from("landlord_enquiries").insert({
          name: enquiry.name,
          phone: enquiry.phone,
          email: enquiry.email,
          property_count: enquiry.property_count,
          postcode_area: enquiry.postcode_area,
          need: enquiry.need,
          message: enquiry.message,
        })
      : await supabase.from("enquiries").insert({
          name: enquiry.name,
          phone: enquiry.phone,
          email: enquiry.email,
          job_type: enquiry.job_type,
          message: enquiry.message,
          source: "contact",
        });

  if (error) {
    console.error("Enquiry insert failed:", error.message);
    return backTo(kind, req, "unavailable");
  }

  await sendEnquiryNotification(enquiry);
  return NextResponse.redirect(new URL("/thanks", req.url), 303);
}
