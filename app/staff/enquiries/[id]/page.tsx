import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabaseServer } from "@/lib/supabase/server";
import { makeJobFromEnquiry, markEnquiryHandled } from "@/app/staff/actions";

export const metadata = { title: "Enquiry" };
export const dynamic = "force-dynamic";

export default async function EnquiryDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ t?: string }>;
}) {
  const { id } = await params;
  const { t } = await searchParams;
  const table = t === "landlord_enquiries" ? "landlord_enquiries" : "enquiries";

  const supabase = await getSupabaseServer();
  if (!supabase) notFound();
  const { data: enq } = await supabase.from(table).select("*").eq("id", id).single();
  if (!enq) notFound();

  const isLandlord = table === "landlord_enquiries";

  return (
    <div className="space-y-6">
      <div>
        <Link href="/staff/enquiries" className="text-sm font-semibold text-ink-faint">
          ← All enquiries
        </Link>
        <h1 className="mt-2 font-display text-3xl font-bold text-navy-900">{enq.name}</h1>
        <p className="tnum mt-1 text-sm text-ink-faint">
          {new Date(enq.created_at).toLocaleString("en-GB", {
            weekday: "short",
            day: "numeric",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
          })}
          {" · "}
          {isLandlord ? "Landlord form" : "Contact form"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <a
          href={`tel:${String(enq.phone).replace(/\s+/g, "")}`}
          className="flex min-h-[56px] items-center justify-center rounded-sm bg-navy-800 font-semibold text-on-navy active:bg-navy-700"
        >
          Call {String(enq.name).split(" ")[0]}
        </a>
        <a
          href={`mailto:${enq.email}`}
          className="flex min-h-[56px] items-center justify-center rounded-sm border border-line bg-card font-semibold text-navy-800 active:bg-paper-deep"
        >
          Email
        </a>
      </div>

      <dl className="space-y-3 rounded-md border border-line bg-card p-5">
        <div>
          <dt className="text-xs font-bold uppercase tracking-[0.15em] text-ink-faint">Phone</dt>
          <dd className="tnum mt-0.5 font-semibold">{enq.phone}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-[0.15em] text-ink-faint">Email</dt>
          <dd className="mt-0.5 font-semibold break-all">{enq.email}</dd>
        </div>
        {isLandlord ? (
          <>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.15em] text-ink-faint">Properties</dt>
              <dd className="mt-0.5 font-semibold">{enq.property_count} · {enq.postcode_area}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.15em] text-ink-faint">Needs</dt>
              <dd className="mt-0.5 font-semibold">{enq.need}</dd>
            </div>
          </>
        ) : (
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.15em] text-ink-faint">Job type</dt>
            <dd className="mt-0.5 font-semibold">{enq.job_type}</dd>
          </div>
        )}
        <div>
          <dt className="text-xs font-bold uppercase tracking-[0.15em] text-ink-faint">Message</dt>
          <dd className="mt-0.5 whitespace-pre-wrap">{enq.message}</dd>
        </div>
      </dl>

      <form action={makeJobFromEnquiry}>
        <input type="hidden" name="enquiry_id" value={enq.id} />
        <input type="hidden" name="table" value={table} />
        <button
          type="submit"
          className="w-full rounded-sm bg-[var(--color-ok)] px-6 py-5 text-xl font-bold text-white active:opacity-90"
        >
          Make this a job
        </button>
      </form>

      {enq.status === "new" ? (
        <form action={markEnquiryHandled}>
          <input type="hidden" name="enquiry_id" value={enq.id} />
          <input type="hidden" name="table" value={table} />
          <button
            type="submit"
            className="w-full rounded-sm border border-line bg-card py-3.5 font-semibold text-ink-soft active:bg-paper-deep"
          >
            Mark as handled (no job needed)
          </button>
        </form>
      ) : null}
    </div>
  );
}
