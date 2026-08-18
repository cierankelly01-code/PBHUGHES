import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabaseServer } from "@/lib/supabase/server";
import {
  addJobNote,
  advanceJob,
  addInvoice,
  promoteJobToWebsite,
  togglePhotoOnWebsite,
} from "@/app/staff/actions";
import { ADVANCE_LABELS, STATUS_LABELS, type JobStatus } from "@/lib/jobs";
import { formatGBP } from "@/lib/money";

export const metadata = { title: "Job" };
export const dynamic = "force-dynamic";

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const supabase = await getSupabaseServer();
  if (!supabase) notFound();

  const [{ data: job }, { data: notes }, { data: photos }, { data: invoices }] =
    await Promise.all([
      supabase.from("jobs").select("*").eq("id", id).single(),
      supabase.from("job_notes").select("*").eq("job_id", id).order("created_at", { ascending: false }),
      supabase.from("job_photos").select("*").eq("job_id", id).order("created_at", { ascending: false }),
      supabase.from("invoices").select("*").eq("job_id", id).order("created_at", { ascending: false }),
    ]);
  if (!job) notFound();

  const status = job.status as JobStatus;
  const advanceLabel = ADVANCE_LABELS[status];
  const mapsQuery = encodeURIComponent([job.address, job.postcode].filter(Boolean).join(", "));
  const storageBase = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/job-photos/`;
  const { default: PhotoUploader } = await import("@/components/staff/PhotoUploader");

  return (
    <div className="space-y-8">
      <div>
        <Link href="/staff" className="text-sm font-semibold text-ink-faint">
          ← All jobs
        </Link>
        <div className="mt-2 flex items-start justify-between gap-4">
          <h1 className="font-display text-3xl font-bold text-navy-900">{job.customer_name}</h1>
          <span className="mt-1 shrink-0 rounded-xs bg-paper-deep px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
            {STATUS_LABELS[status]}
          </span>
        </div>
        <p className="mt-1 text-ink-soft">{job.job_type}</p>
        {job.description ? <p className="mt-2 text-[0.95rem] text-ink-soft">{job.description}</p> : null}
      </div>

      {error === "nophotos" ? (
        <p role="alert" className="rounded-sm border border-[var(--color-warn)] bg-warn-soft px-4 py-3 text-[0.95rem] font-medium text-warn">
          Turn on &ldquo;Show on website&rdquo; for at least one photo first, then add it to the website.
        </p>
      ) : null}
      {error === "invoice" ? (
        <p role="alert" className="rounded-sm border border-[var(--color-danger)] bg-danger-soft px-4 py-3 text-[0.95rem] font-medium text-danger">
          The invoice needs a number, an amount and a date.
        </p>
      ) : null}

      {/* tap-to-call / tap-to-navigate — the two things needed from a van */}
      <div className="grid grid-cols-2 gap-3">
        {job.phone ? (
          <a
            href={`tel:${String(job.phone).replace(/\s+/g, "")}`}
            className="flex min-h-[56px] items-center justify-center gap-2 rounded-sm bg-navy-800 font-semibold text-on-navy active:bg-navy-700"
          >
            Call {job.customer_name.split(" ")[0]}
          </a>
        ) : null}
        {mapsQuery ? (
          <a
            href={`https://maps.google.com/?q=${mapsQuery}`}
            target="_blank"
            rel="noopener"
            className="flex min-h-[56px] items-center justify-center gap-2 rounded-sm border border-line bg-card font-semibold text-navy-800 active:bg-paper-deep"
          >
            Open in Maps
          </a>
        ) : null}
      </div>

      {/* THE one big button — always the next step, never a dropdown */}
      {advanceLabel ? (
        <form action={advanceJob}>
          <input type="hidden" name="id" value={job.id} />
          <input type="hidden" name="current" value={status} />
          <button
            type="submit"
            className="w-full rounded-sm bg-[var(--color-ok)] px-6 py-5 text-xl font-bold text-white active:opacity-90"
          >
            {advanceLabel}
          </button>
        </form>
      ) : (
        <p className="rounded-sm bg-ok-soft px-4 py-4 text-center text-lg font-bold text-ok">
          Job finished and paid. Nice one.
        </p>
      )}

      {/* invoices on this job */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-ink-faint">Invoices</h2>
        {(invoices ?? []).length > 0 ? (
          <ul className="mt-3 space-y-2">
            {(invoices ?? []).map((inv) => (
              <li key={inv.id} className="flex items-center justify-between rounded-sm border border-line bg-card px-4 py-3">
                <span className="font-semibold text-navy-900">#{inv.invoice_number}</span>
                <span className="tnum">{formatGBP(inv.amount)}</span>
                <span className={`text-sm font-bold ${inv.paid ? "text-ok" : "text-warn"}`}>
                  {inv.paid ? "Paid" : "Unpaid"}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        {(status === "done" || status === "invoiced") ? (
          <form action={addInvoice} className="mt-3 grid grid-cols-2 gap-3 rounded-md border border-line bg-card p-4">
            <input type="hidden" name="job_id" value={job.id} />
            <div>
              <label className="label" htmlFor="inv-no">Invoice no.</label>
              <input className="input" id="inv-no" name="invoice_number" type="text" required />
            </div>
            <div>
              <label className="label" htmlFor="inv-amount">Amount (£)</label>
              <input className="input tnum" id="inv-amount" name="amount" type="number" step="0.01" min="0.01" required inputMode="decimal" />
            </div>
            <div className="col-span-2">
              <label className="label" htmlFor="inv-date">Date sent</label>
              <input className="input tnum" id="inv-date" name="date_sent" type="date" required />
            </div>
            <button type="submit" className="col-span-2 rounded-sm bg-navy-800 py-3.5 font-semibold text-on-navy">
              Log invoice
            </button>
          </form>
        ) : null}
      </section>

      {/* photos */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-ink-faint">Photos</h2>
        <div className="mt-3">
          <PhotoUploader jobId={job.id} />
        </div>
        {(photos ?? []).length > 0 ? (
          <>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {(photos ?? []).map((photo) => (
                <li key={photo.id} className="overflow-hidden rounded-md border border-line bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element -- storage URL, sized by container */}
                  <img
                    src={`${storageBase}${photo.storage_path}`}
                    alt="Job photo"
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <form action={togglePhotoOnWebsite} className="p-2">
                    <input type="hidden" name="photo_id" value={photo.id} />
                    <input type="hidden" name="job_id" value={job.id} />
                    <input type="hidden" name="show" value={photo.show_on_website ? "false" : "true"} />
                    <button
                      type="submit"
                      className={`w-full rounded-xs px-2 py-2.5 text-xs font-bold ${
                        photo.show_on_website
                          ? "bg-ok-soft text-ok"
                          : "bg-paper-deep text-ink-faint"
                      }`}
                    >
                      {photo.show_on_website ? "✓ Showing on website" : "Show on website?"}
                    </button>
                  </form>
                </li>
              ))}
            </ul>
            {["done", "invoiced", "paid"].includes(status) ? (
              <form action={promoteJobToWebsite} className="mt-4">
                <input type="hidden" name="job_id" value={job.id} />
                <button
                  type="submit"
                  className="w-full rounded-sm border border-navy-700 py-3.5 font-semibold text-navy-800 active:bg-paper-deep"
                >
                  Add to website projects
                </button>
              </form>
            ) : null}
          </>
        ) : null}
      </section>

      {/* notes — append-only log */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-ink-faint">Notes</h2>
        <form action={addJobNote} className="mt-3 flex gap-2">
          <input type="hidden" name="job_id" value={job.id} />
          <label htmlFor="note-body" className="sr-only">Add a note</label>
          <input
            className="input"
            id="note-body"
            name="body"
            type="text"
            placeholder="e.g. Parts ordered, back Thursday"
            required
          />
          <button type="submit" className="shrink-0 rounded-sm bg-navy-800 px-5 font-semibold text-on-navy">
            Add
          </button>
        </form>
        {(notes ?? []).length > 0 ? (
          <ul className="mt-4 space-y-3">
            {(notes ?? []).map((note) => (
              <li key={note.id} className="rounded-sm border border-line bg-card px-4 py-3">
                <p className="text-[0.95rem]">{note.body}</p>
                <p className="tnum mt-1 text-xs text-ink-faint">
                  {note.author ? `${note.author} · ` : ""}
                  {new Date(note.created_at).toLocaleString("en-GB", {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-ink-faint">No notes yet.</p>
        )}
      </section>
    </div>
  );
}
