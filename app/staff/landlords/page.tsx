import Link from "next/link";
import { getSupabaseServer } from "@/lib/supabase/server";
import { createLandlord } from "@/app/staff/actions";

export const metadata = { title: "Landlords" };
export const dynamic = "force-dynamic";

export default async function LandlordsListPage() {
  const supabase = await getSupabaseServer();
  const { data } = supabase
    ? await supabase
        .from("landlords")
        .select("id, name, phone, properties (id)")
        .order("name")
    : { data: [] };
  const landlords = data ?? [];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-navy-900">Landlords</h1>

      {landlords.length === 0 ? (
        <p className="mt-4 text-ink-soft">
          Add a landlord, then their properties, then each property&rsquo;s gas
          cert — and the reminders take care of themselves.
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {landlords.map((l) => (
            <li key={l.id}>
              <Link
                href={`/staff/landlords/${l.id}`}
                className="block rounded-md border border-line bg-card p-4 shadow-[var(--shadow-card)] active:bg-paper-deep"
              >
                <p className="font-display text-lg font-bold text-navy-900">{l.name}</p>
                <p className="mt-0.5 text-sm text-ink-soft">
                  {(l.properties ?? []).length}{" "}
                  {(l.properties ?? []).length === 1 ? "property" : "properties"}
                  {l.phone ? ` · ${l.phone}` : ""}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <details className="mt-8 rounded-md border border-line bg-card p-5">
        <summary className="cursor-pointer font-semibold text-navy-800">
          + Add a landlord
        </summary>
        <form action={createLandlord} className="mt-4 space-y-4">
          <div>
            <label className="label" htmlFor="ld-name">Name</label>
            <input className="input" id="ld-name" name="name" type="text" required />
          </div>
          <div>
            <label className="label" htmlFor="ld-phone">Phone</label>
            <input className="input" id="ld-phone" name="phone" type="tel" inputMode="tel" />
          </div>
          <div>
            <label className="label" htmlFor="ld-email">Email</label>
            <input className="input" id="ld-email" name="email" type="email" />
          </div>
          <div>
            <label className="label" htmlFor="ld-notes">Notes</label>
            <textarea className="input" id="ld-notes" name="notes" rows={2} />
          </div>
          <button type="submit" className="w-full rounded-sm bg-navy-800 py-3.5 font-semibold text-on-navy">
            Save landlord
          </button>
        </form>
      </details>
    </div>
  );
}
