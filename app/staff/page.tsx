import Link from "next/link";
import { getSupabaseServer } from "@/lib/supabase/server";
import { JOB_STATUSES, STATUS_LABELS, type JobStatus } from "@/lib/jobs";

export const metadata = { title: "Jobs" };
export const dynamic = "force-dynamic";

interface JobRow {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  postcode: string;
  job_type: string;
  description: string;
  status: JobStatus;
}

/**
 * §9a Jobs — the home screen. Stacked lists grouped by status with counts,
 * NOT kanban. One primary action: New job.
 */
export default async function StaffJobsPage() {
  const supabase = await getSupabaseServer();
  const { data } = supabase
    ? await supabase.from("jobs").select("*").order("created_at", { ascending: false })
    : { data: [] };
  const jobs = (data ?? []) as JobRow[];

  const groups = JOB_STATUSES.map((status) => ({
    status,
    jobs: jobs.filter((j) => j.status === status),
  })).filter((g) => g.status !== "paid" || g.jobs.length > 0);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold text-navy-900">Jobs</h1>
        <Link
          href="/staff/jobs/new"
          className="rounded-sm bg-navy-800 px-5 py-3 font-semibold text-on-navy hover:bg-navy-700"
        >
          + New job
        </Link>
      </div>

      {jobs.length === 0 ? (
        <p className="mt-10 text-ink-soft">
          No jobs yet. When an enquiry comes in or the phone rings, hit{" "}
          <strong>New job</strong> and it lives here from then on.
        </p>
      ) : (
        <div className="mt-6 space-y-8">
          {groups.map((group) => (
            <section key={group.status}>
              <h2 className="flex items-baseline gap-2 text-sm font-bold uppercase tracking-[0.15em] text-ink-faint">
                {STATUS_LABELS[group.status]}
                <span className="tnum rounded-xs bg-paper-deep px-2 py-0.5 text-xs">
                  {group.jobs.length}
                </span>
              </h2>
              {group.jobs.length === 0 ? (
                <p className="mt-2 text-sm text-ink-faint">Nothing here right now.</p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {group.jobs.map((job) => (
                    <li key={job.id}>
                      <Link
                        href={`/staff/jobs/${job.id}`}
                        className="block rounded-md border border-line bg-card p-4 shadow-[var(--shadow-card)] active:bg-paper-deep"
                      >
                        <p className="font-display text-lg font-bold text-navy-900">
                          {job.customer_name}
                        </p>
                        <p className="mt-0.5 text-sm text-ink-soft">
                          {job.job_type}
                          {job.address ? ` · ${job.address}` : ""}
                        </p>
                        {job.description ? (
                          <p className="mt-1 line-clamp-1 text-sm text-ink-faint">{job.description}</p>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
