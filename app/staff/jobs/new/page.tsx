import Link from "next/link";
import { createJob } from "@/app/staff/actions";
import { getSupabaseServer } from "@/lib/supabase/server";

export const metadata = { title: "New job" };
export const dynamic = "force-dynamic";

export default async function NewJobPage() {
  const supabase = await getSupabaseServer();
  const { data: landlords } = supabase
    ? await supabase.from("landlords").select("id, name").order("name")
    : { data: [] };

  return (
    <div>
      <Link href="/staff" className="text-sm font-semibold text-ink-faint">
        ← All jobs
      </Link>
      <h1 className="mt-2 font-display text-3xl font-bold text-navy-900">New job</h1>
      <p className="mt-1 text-ink-soft">Phone rang? Get it down before it&rsquo;s forgotten.</p>

      <form action={createJob} className="mt-6 space-y-5">
        <div>
          <label className="label" htmlFor="nj-name">Customer name</label>
          <input className="input" id="nj-name" name="customer_name" type="text" required />
        </div>
        <div>
          <label className="label" htmlFor="nj-phone">Phone</label>
          <input className="input" id="nj-phone" name="phone" type="tel" inputMode="tel" />
        </div>
        <div>
          <label className="label" htmlFor="nj-address">Address</label>
          <input className="input" id="nj-address" name="address" type="text" />
        </div>
        <div>
          <label className="label" htmlFor="nj-postcode">Postcode</label>
          <input className="input" id="nj-postcode" name="postcode" type="text" autoComplete="off" />
        </div>
        <div>
          <label className="label" htmlFor="nj-type">What kind of job?</label>
          <input className="input" id="nj-type" name="job_type" type="text" placeholder="e.g. Boiler swap" required />
        </div>
        <div>
          <label className="label" htmlFor="nj-desc">What needs doing?</label>
          <textarea className="input" id="nj-desc" name="description" rows={3} />
        </div>
        {(landlords ?? []).length > 0 ? (
          <div>
            <label className="label" htmlFor="nj-landlord">Landlord job? (optional)</label>
            <select className="input" id="nj-landlord" name="landlord_id" defaultValue="">
              <option value="">No — private customer</option>
              {(landlords ?? []).map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
        ) : null}
        <button
          type="submit"
          className="w-full rounded-sm bg-navy-800 px-6 py-4 text-lg font-semibold text-on-navy active:bg-navy-700"
        >
          Save job
        </button>
      </form>
    </div>
  );
}
