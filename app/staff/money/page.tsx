import Link from "next/link";
import { getSupabaseServer } from "@/lib/supabase/server";
import { toggleInvoicePaid } from "@/app/staff/actions";
import { formatGBP, isOverdue, totalOutstanding } from "@/lib/money";

export const metadata = { title: "Who owes us" };
export const dynamic = "force-dynamic";

/** §9b — unpaid list, oldest first, overdue highlighted, total on top. */
export default async function MoneyPage() {
  const supabase = await getSupabaseServer();
  const { data } = supabase
    ? await supabase
        .from("invoices")
        .select("*, jobs (id, customer_name, job_type)")
        .order("date_sent", { ascending: true })
    : { data: [] };

  const invoices = data ?? [];
  const unpaid = invoices.filter((i) => !i.paid);
  const recentlyPaid = invoices.filter((i) => i.paid).slice(-5).reverse();
  const today = new Date().toISOString().slice(0, 10);
  const outstanding = totalOutstanding(invoices);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-navy-900">Who owes us</h1>

      <p className="tnum mt-4 rounded-md bg-navy-900 px-5 py-5 text-on-navy">
        <span className="block text-xs font-bold uppercase tracking-[0.15em] text-on-navy-soft">
          Total outstanding
        </span>
        <span className="mt-1 block font-display text-4xl font-bold">{formatGBP(outstanding)}</span>
      </p>

      {unpaid.length === 0 ? (
        <p className="mt-8 text-lg font-semibold text-ok">
          Nobody owes us a penny. Enjoy it while it lasts.
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {unpaid.map((inv) => {
            const overdue = isOverdue(inv, today);
            return (
              <li
                key={inv.id}
                className={`rounded-md border p-4 shadow-[var(--shadow-card)] ${
                  overdue ? "border-[var(--color-danger)] bg-danger-soft" : "border-line bg-card"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-navy-900">
                      {inv.jobs?.customer_name ?? "Unknown job"}
                    </p>
                    <p className="tnum mt-0.5 text-sm text-ink-soft">
                      #{inv.invoice_number} · sent{" "}
                      {new Date(inv.date_sent).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                      })}
                      {overdue ? (
                        <strong className="ml-1 font-bold text-danger">
                          · over 30 days
                        </strong>
                      ) : null}
                    </p>
                  </div>
                  <p className="tnum shrink-0 font-display text-xl font-bold text-navy-900">
                    {formatGBP(inv.amount)}
                  </p>
                </div>
                <div className="mt-3 flex gap-2">
                  <form action={toggleInvoicePaid} className="flex-1">
                    <input type="hidden" name="invoice_id" value={inv.id} />
                    <input type="hidden" name="paid" value="true" />
                    <button
                      type="submit"
                      className="w-full rounded-sm bg-[var(--color-ok)] py-3 font-bold text-white active:opacity-90"
                    >
                      Paid ✓
                    </button>
                  </form>
                  {inv.jobs?.id ? (
                    <Link
                      href={`/staff/jobs/${inv.jobs.id}`}
                      className="flex-1 rounded-sm border border-line bg-card py-3 text-center font-semibold text-ink-soft active:bg-paper-deep"
                    >
                      See job
                    </Link>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {recentlyPaid.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-ink-faint">
            Recently paid
          </h2>
          <ul className="mt-3 space-y-2">
            {recentlyPaid.map((inv) => (
              <li
                key={inv.id}
                className="flex items-center justify-between rounded-sm border border-line bg-paper-deep/60 px-4 py-3 text-sm"
              >
                <span className="text-ink-soft">
                  {inv.jobs?.customer_name ?? "Unknown"} · #{inv.invoice_number}
                </span>
                <span className="tnum font-semibold text-ok">{formatGBP(inv.amount)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
