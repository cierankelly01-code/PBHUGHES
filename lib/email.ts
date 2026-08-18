import { Resend } from "resend";
import type { Enquiry } from "./enquiry";

/**
 * Notification layer — env-gated: without RESEND_API_KEY nothing sends and
 * nothing throws (the enquiry is still stored; the portal inbox is the
 * workflow layer, email is just the nudge).
 */

const FROM = process.env.RESEND_FROM ?? "PB Hughes Website <onboarding@resend.dev>";
const TO = process.env.NOTIFY_EMAIL;

export async function sendEnquiryNotification(enquiry: Enquiry): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key || !TO) return;

  const resend = new Resend(key);
  const isLandlord = enquiry.kind === "landlord";

  const lines = [
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Email: ${enquiry.email}`,
    ...(isLandlord
      ? [
          `Properties: ${enquiry.property_count}`,
          `Postcode area: ${enquiry.postcode_area}`,
          `Needs: ${enquiry.need}`,
        ]
      : [`Job type: ${enquiry.job_type}`]),
    "",
    enquiry.message,
  ];

  try {
    await resend.emails.send({
      from: FROM,
      to: TO,
      subject: isLandlord
        ? `Landlord enquiry — ${enquiry.name} (${enquiry.postcode_area})`
        : `Website enquiry — ${enquiry.name}`,
      text: lines.join("\n"),
    });
  } catch (err) {
    // never fail the user's submission because the email bounced
    console.error("Resend notification failed:", err);
  }
}
