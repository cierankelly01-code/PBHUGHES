import Link from "next/link";
import { getSupabaseServer } from "@/lib/supabase/server";

export const metadata = { title: "Enquiries" };
export const dynamic = "force-dynamic";

interface InboxItem {
  id: string;
  table: "enquiries" | "landlord_enquiries";
  created_at: string;
  name: string;
  summary: string;
  isNew: boolean;
}

/** §9d — both enquiry tables in one inbox, newest first, unread state. */
export default async function EnquiriesPage() {
  const supabase = await getSupabaseServer();
  const [general, landlord] = supabase
    ? await Promise.all([
        supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("landlord_enquiries").select("*").order("created_at", { ascending: false }),
      ])
    : [{ data: [] }, { data: [] }];

  const items: InboxItem[] = [
    ...(general.data ?? []).map((e) => ({
      id: e.id as string,
      table: "enquiries" as const,
      created_at: e.created_at as string,
      name: e.name as string,
      summary: `${e.job_type} — ${e.message}`,
      isNew: e.status === "new",
    })),
    ...(landlord.data ?? []).map((e) => ({
      id: e.id as string,
      table: "landlord_enquiries" as const,
      created_at: e.created_at as string,
      name: `${e.name} (landlord)`,
      summary: `${e.need}, ${e.property_count} properties, ${e.postcode_area} — ${e.message}`,
      isNew: e.status === "new",
    })),
  ].sort((a, b) => b.created_at.localeCompare(a.created_at));

  const newCount = items.filter((i) => i.isNew).length;

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-navy-900">Enquiries</h1>
      <p className="mt-1 text-ink-soft">
        {newCount > 0 ? `${newCount} new from the website.` : "Nothing new from the website."}
      </p>

      {items.length === 0 ? (
        <p className="mt-10 text-ink-soft">
          When someone fills in a form on the website, it lands here.
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {items.map((item) => (
            <li key={`${item.table}-${item.id}`}>
              <Link
                href={`/staff/enquiries/${item.id}?t=${item.table}`}
                className={`block rounded-md border p-4 shadow-[var(--shadow-card)] active:bg-paper-deep ${
                  item.isNew ? "border-navy-700 bg-card" : "border-line bg-paper-deep/60"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className={`font-display text-lg font-bold ${item.isNew ? "text-navy-900" : "text-ink-soft"}`}>
                    {item.name}
                  </p>
                  {item.isNew ? (
                    <span className="shrink-0 rounded-xs bg-navy-800 px-2 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-on-navy">
                      New
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{item.summary}</p>
                <p className="tnum mt-1.5 text-xs text-ink-faint">
                  {new Date(item.created_at).toLocaleString("en-GB", {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
