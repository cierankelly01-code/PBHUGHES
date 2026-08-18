/**
 * Job status flow (BUILD_PROMPT.md §9a): one big button that always shows
 * the NEXT step — never a dropdown of all states.
 */

export const JOB_STATUSES = [
  "enquiry",
  "booked",
  "in_progress",
  "done",
  "invoiced",
  "paid",
] as const;

export type JobStatus = (typeof JOB_STATUSES)[number];

/** How each state reads on screen — plain English, no jargon. */
export const STATUS_LABELS: Record<JobStatus, string> = {
  enquiry: "New enquiry",
  booked: "Booked in",
  in_progress: "On the go",
  done: "Done",
  invoiced: "Invoiced",
  paid: "Paid",
};

/** What the big advance button says in each state. */
export const ADVANCE_LABELS: Record<JobStatus, string | null> = {
  enquiry: "Book it in",
  booked: "Start the job",
  in_progress: "Mark as done",
  done: "Mark as invoiced",
  invoiced: "Mark as paid",
  paid: null,
};

export function nextStatus(current: JobStatus): JobStatus | null {
  const i = JOB_STATUSES.indexOf(current);
  return i >= 0 && i < JOB_STATUSES.length - 1 ? JOB_STATUSES[i + 1] : null;
}

export function isJobStatus(value: string): value is JobStatus {
  return (JOB_STATUSES as readonly string[]).includes(value);
}
