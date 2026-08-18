import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { certStatus, daysUntil, DUE_SOON_DAYS } from "@/lib/certs";
import { getServerClient } from "@/lib/supabase/admin";

/**
 * CP12 renewal engine (BUILD_PROMPT.md §8b).
 * Coolify scheduled job hits this daily:
 *   curl -H "Authorization: Bearer $CRON_SECRET" https://DOMAIN/api/cron/cert-reminders
 * Emails Matthew every cert expiring within 6 weeks (or already expired).
 * v1 deliberately notifies the business, not the landlord — Matthew makes
 * the call personally.
 */

interface CertRow {
  id: string;
  cert_type: string;
  cert_date: string;
  expiry_date: string;
  properties: {
    address: string;
    postcode: string;
    landlords: { name: string; phone: string; email: string } | null;
  } | null;
}

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const auth = req.headers.get("authorization");
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const supabase = getServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "supabase not configured" }, { status: 503 });
  }

  const today = new Date().toISOString().slice(0, 10);

  const { data, error } = await supabase
    .from("certificates")
    .select(
      "id, cert_type, cert_date, expiry_date, properties (address, postcode, landlords (name, phone, email))",
    )
    .order("expiry_date", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const due = ((data ?? []) as unknown as CertRow[]).filter(
    (c) => certStatus(c.expiry_date, today) !== "ok",
  );

  if (due.length === 0) {
    return NextResponse.json({ ok: true, due: 0, emailed: false });
  }

  const lines = due.map((c) => {
    const days = daysUntil(c.expiry_date, today);
    const when = days < 0 ? `EXPIRED ${-days} day(s) ago` : `expires in ${days} day(s)`;
    const prop = c.properties;
    const landlord = prop?.landlords;
    return [
      `${prop?.address ?? "unknown address"}${prop?.postcode ? `, ${prop.postcode}` : ""}`,
      `  ${c.cert_type} ${when} (${c.expiry_date})`,
      landlord ? `  Landlord: ${landlord.name} — ${landlord.phone}` : "  Landlord: not on record",
    ].join("\n");
  });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL;
  let emailed = false;

  if (key && to) {
    const resend = new Resend(key);
    await resend.emails.send({
      from: process.env.RESEND_FROM ?? "PB Hughes Website <onboarding@resend.dev>",
      to,
      subject: `${due.length} gas certificate${due.length === 1 ? "" : "s"} need attention`,
      text: [
        `Certificates expired or expiring within ${DUE_SOON_DAYS} days:`,
        "",
        ...lines,
        "",
        "Ring the landlord and book the renewal — the portal has the numbers.",
      ].join("\n"),
    });
    emailed = true;
  }

  return NextResponse.json({ ok: true, due: due.length, emailed });
}
