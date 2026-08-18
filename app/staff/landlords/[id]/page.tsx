import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabaseServer } from "@/lib/supabase/server";
import { createCertificate, createProperty } from "@/app/staff/actions";
import { certStatus, daysUntil, type CertStatus } from "@/lib/certs";

export const metadata = { title: "Landlord" };
export const dynamic = "force-dynamic";

const PILL: Record<CertStatus, { text: string; cls: string }> = {
  ok: { text: "Cert OK", cls: "bg-ok-soft text-ok" },
  "due-soon": { text: "Due soon", cls: "bg-warn-soft text-warn" },
  expired: { text: "EXPIRED", cls: "bg-danger-soft text-danger" },
};

export default async function LandlordDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await getSupabaseServer();
  if (!supabase) notFound();

  const { data: landlord } = await supabase
    .from("landlords")
    .select("*, properties (*, certificates (*))")
    .eq("id", id)
    .single();
  if (!landlord) notFound();

  const today = new Date().toISOString().slice(0, 10);
  const properties = (landlord.properties ?? []) as Array<{
    id: string;
    address: string;
    postcode: string;
    certificates: Array<{
      id: string;
      cert_type: string;
      cert_date: string;
      expiry_date: string;
    }>;
  }>;

  return (
    <div className="space-y-8">
      <div>
        <Link href="/staff/landlords" className="text-sm font-semibold text-ink-faint">
          ← All landlords
        </Link>
        <h1 className="mt-2 font-display text-3xl font-bold text-navy-900">{landlord.name}</h1>
        {landlord.notes ? <p className="mt-1 text-sm text-ink-soft">{landlord.notes}</p> : null}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {landlord.phone ? (
          <a
            href={`tel:${String(landlord.phone).replace(/\s+/g, "")}`}
            className="flex min-h-[56px] items-center justify-center rounded-sm bg-navy-800 font-semibold text-on-navy active:bg-navy-700"
          >
            Call {String(landlord.name).split(" ")[0]}
          </a>
        ) : null}
        {landlord.email ? (
          <a
            href={`mailto:${landlord.email}`}
            className="flex min-h-[56px] items-center justify-center rounded-sm border border-line bg-card font-semibold text-navy-800 active:bg-paper-deep"
          >
            Email
          </a>
        ) : null}
      </div>

      <section>
        <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-ink-faint">Properties</h2>
        {properties.length === 0 ? (
          <p className="mt-3 text-sm text-ink-faint">No properties on record yet.</p>
        ) : (
          <ul className="mt-3 space-y-4">
            {properties.map((prop) => {
              // newest cert decides the pill
              const latest = [...prop.certificates].sort((a, b) =>
                b.expiry_date.localeCompare(a.expiry_date),
              )[0];
              const status = latest ? certStatus(latest.expiry_date, today) : null;
              return (
                <li key={prop.id} className="rounded-md border border-line bg-card p-4 shadow-[var(--shadow-card)]">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-navy-900">{prop.address}</p>
                      <p className="text-sm text-ink-soft">{prop.postcode}</p>
                    </div>
                    {status ? (
                      <span className={`shrink-0 rounded-xs px-2.5 py-1 text-xs font-bold ${PILL[status].cls}`}>
                        {PILL[status].text}
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-xs bg-paper-deep px-2.5 py-1 text-xs font-bold text-ink-faint">
                        No cert
                      </span>
                    )}
                  </div>

                  {latest ? (
                    <p className="tnum mt-2 text-sm text-ink-soft">
                      {latest.cert_type} expires{" "}
                      {new Date(latest.expiry_date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                      {status === "due-soon"
                        ? ` — ${daysUntil(latest.expiry_date, today)} days left`
                        : ""}
                    </p>
                  ) : null}

                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm font-semibold text-navy-800">
                      + Log a new cert
                    </summary>
                    <form action={createCertificate} className="mt-3 space-y-3">
                      <input type="hidden" name="property_id" value={prop.id} />
                      <input type="hidden" name="landlord_id" value={landlord.id} />
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="label" htmlFor={`ct-${prop.id}`}>Type</label>
                          <input className="input" id={`ct-${prop.id}`} name="cert_type" type="text" defaultValue="CP12" />
                        </div>
                        <div>
                          <label className="label" htmlFor={`cd-${prop.id}`}>Cert date</label>
                          <input className="input tnum" id={`cd-${prop.id}`} name="cert_date" type="date" required />
                        </div>
                      </div>
                      <div>
                        <label className="label" htmlFor={`ce-${prop.id}`}>
                          Expiry (leave blank for 12 months)
                        </label>
                        <input className="input tnum" id={`ce-${prop.id}`} name="expiry_date" type="date" />
                      </div>
                      <button type="submit" className="w-full rounded-sm bg-navy-800 py-3 font-semibold text-on-navy">
                        Save cert
                      </button>
                    </form>
                  </details>
                </li>
              );
            })}
          </ul>
        )}

        <details className="mt-4 rounded-md border border-line bg-card p-5">
          <summary className="cursor-pointer font-semibold text-navy-800">+ Add a property</summary>
          <form action={createProperty} className="mt-4 space-y-4">
            <input type="hidden" name="landlord_id" value={landlord.id} />
            <div>
              <label className="label" htmlFor="pr-address">Address</label>
              <input className="input" id="pr-address" name="address" type="text" required />
            </div>
            <div>
              <label className="label" htmlFor="pr-postcode">Postcode</label>
              <input className="input" id="pr-postcode" name="postcode" type="text" />
            </div>
            <button type="submit" className="w-full rounded-sm bg-navy-800 py-3.5 font-semibold text-on-navy">
              Save property
            </button>
          </form>
        </details>
      </section>
    </div>
  );
}
