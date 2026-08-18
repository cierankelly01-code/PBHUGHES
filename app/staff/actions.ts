"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseServer } from "@/lib/supabase/server";
import { addTwelveMonths } from "@/lib/certs";
import { isJobStatus, nextStatus } from "@/lib/jobs";
import type { SupabaseClient } from "@supabase/supabase-js";

/** Every action re-checks auth server-side — middleware is the front door, not the lock. */
async function requireStaff(): Promise<SupabaseClient> {
  const supabase = await getSupabaseServer();
  if (!supabase) redirect("/");
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/staff/login");
  return supabase;
}

function str(form: FormData, key: string): string {
  const v = form.get(key);
  return typeof v === "string" ? v.trim() : "";
}

/* ---------------- auth ---------------- */

export async function signIn(formData: FormData) {
  const supabase = await getSupabaseServer();
  if (!supabase) redirect("/");
  const { error } = await supabase.auth.signInWithPassword({
    email: str(formData, "email"),
    password: str(formData, "password"),
  });
  if (error) redirect("/staff/login?error=1");
  redirect("/staff");
}

export async function signOut() {
  const supabase = await getSupabaseServer();
  if (supabase) await supabase.auth.signOut();
  redirect("/staff/login");
}

/* ---------------- jobs ---------------- */

export async function createJob(formData: FormData) {
  const supabase = await requireStaff();
  const { data, error } = await supabase
    .from("jobs")
    .insert({
      customer_name: str(formData, "customer_name"),
      phone: str(formData, "phone"),
      address: str(formData, "address"),
      postcode: str(formData, "postcode"),
      job_type: str(formData, "job_type"),
      description: str(formData, "description"),
      landlord_id: str(formData, "landlord_id") || null,
      status: "enquiry",
    })
    .select("id")
    .single();
  if (error || !data) redirect("/staff?error=save");
  revalidatePath("/staff");
  redirect(`/staff/jobs/${data.id}`);
}

export async function advanceJob(formData: FormData) {
  const supabase = await requireStaff();
  const id = str(formData, "id");
  const current = str(formData, "current");
  if (!id || !isJobStatus(current)) return;
  const next = nextStatus(current);
  if (!next) return;
  await supabase.from("jobs").update({ status: next }).eq("id", id).eq("status", current);
  revalidatePath(`/staff/jobs/${id}`);
  revalidatePath("/staff");
}

export async function addJobNote(formData: FormData) {
  const supabase = await requireStaff();
  const jobId = str(formData, "job_id");
  const body = str(formData, "body");
  if (!jobId || !body) return;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  await supabase.from("job_notes").insert({
    job_id: jobId,
    body,
    author: user?.email?.split("@")[0] ?? "",
  });
  revalidatePath(`/staff/jobs/${jobId}`);
}

export async function recordJobPhoto(jobId: string, storagePath: string) {
  const supabase = await requireStaff();
  await supabase.from("job_photos").insert({ job_id: jobId, storage_path: storagePath });
  revalidatePath(`/staff/jobs/${jobId}`);
}

export async function togglePhotoOnWebsite(formData: FormData) {
  const supabase = await requireStaff();
  const id = str(formData, "photo_id");
  const jobId = str(formData, "job_id");
  const show = str(formData, "show") === "true";
  if (!id) return;
  await supabase.from("job_photos").update({ show_on_website: show }).eq("id", id);
  revalidatePath(`/staff/jobs/${jobId}`);
}

/** §9a — promote a finished job + its toggled photos to the public gallery */
export async function promoteJobToWebsite(formData: FormData) {
  const supabase = await requireStaff();
  const jobId = str(formData, "job_id");
  if (!jobId) return;

  const { data: job } = await supabase.from("jobs").select("*").eq("id", jobId).single();
  if (!job) return;

  const { data: photos } = await supabase
    .from("job_photos")
    .select("storage_path")
    .eq("job_id", jobId)
    .eq("show_on_website", true);

  const paths = (photos ?? []).map((p) => p.storage_path);
  if (paths.length === 0) redirect(`/staff/jobs/${jobId}?error=nophotos`);

  await supabase.from("website_projects").upsert(
    {
      job_id: jobId,
      title: job.job_type || "Completed job",
      // postcode area only — never publish a full customer address
      location: (job.postcode as string).split(" ")[0] || "West Midlands",
      type: guessProjectType(job.job_type as string),
      description: job.description || "",
      image_paths: paths,
      published: true,
    },
    { onConflict: "job_id" },
  );
  revalidatePath("/projects");
  revalidatePath(`/staff/jobs/${jobId}`);
}

function guessProjectType(jobType: string): string {
  const t = jobType.toLowerCase();
  if (t.includes("extension")) return "Extension";
  if (t.includes("refurb")) return "Refurb";
  if (t.includes("heat") || t.includes("gas") || t.includes("boiler")) return "Heating";
  return "Maintenance";
}

/* ---------------- enquiries ---------------- */

export async function makeJobFromEnquiry(formData: FormData) {
  const supabase = await requireStaff();
  const id = str(formData, "enquiry_id");
  const table = str(formData, "table") === "landlord_enquiries" ? "landlord_enquiries" : "enquiries";
  if (!id) return;

  const { data: enq } = await supabase.from(table).select("*").eq("id", id).single();
  if (!enq) return;

  const { data: job, error } = await supabase
    .from("jobs")
    .insert({
      customer_name: enq.name,
      phone: enq.phone,
      email: enq.email,
      postcode: table === "landlord_enquiries" ? (enq.postcode_area ?? "") : "",
      job_type: table === "landlord_enquiries" ? `Landlord — ${enq.need}` : enq.job_type,
      description: enq.message,
      status: "enquiry",
      source_enquiry_id: id,
    })
    .select("id")
    .single();
  if (error || !job) return;

  await supabase.from(table).update({ status: "handled" }).eq("id", id);
  revalidatePath("/staff/enquiries");
  revalidatePath("/staff");
  redirect(`/staff/jobs/${job.id}`);
}

export async function markEnquiryHandled(formData: FormData) {
  const supabase = await requireStaff();
  const id = str(formData, "enquiry_id");
  const table = str(formData, "table") === "landlord_enquiries" ? "landlord_enquiries" : "enquiries";
  if (!id) return;
  await supabase.from(table).update({ status: "handled" }).eq("id", id);
  revalidatePath("/staff/enquiries");
}

/* ---------------- money ---------------- */

export async function addInvoice(formData: FormData) {
  const supabase = await requireStaff();
  const jobId = str(formData, "job_id");
  const amount = Number(str(formData, "amount"));
  const invoiceNumber = str(formData, "invoice_number");
  const dateSent = str(formData, "date_sent");
  if (!jobId || !invoiceNumber || !dateSent || !Number.isFinite(amount) || amount <= 0) {
    redirect(`/staff/jobs/${jobId}?error=invoice`);
  }
  await supabase.from("invoices").insert({
    job_id: jobId,
    invoice_number: invoiceNumber,
    amount,
    date_sent: dateSent,
  });
  revalidatePath("/staff/money");
  revalidatePath(`/staff/jobs/${jobId}`);
}

export async function toggleInvoicePaid(formData: FormData) {
  const supabase = await requireStaff();
  const id = str(formData, "invoice_id");
  const paid = str(formData, "paid") === "true";
  if (!id) return;
  await supabase
    .from("invoices")
    .update({ paid, date_paid: paid ? new Date().toISOString().slice(0, 10) : null })
    .eq("id", id);
  revalidatePath("/staff/money");
}

/* ---------------- landlords / properties / certs ---------------- */

export async function createLandlord(formData: FormData) {
  const supabase = await requireStaff();
  const name = str(formData, "name");
  if (!name) return;
  const { data } = await supabase
    .from("landlords")
    .insert({
      name,
      phone: str(formData, "phone"),
      email: str(formData, "email"),
      notes: str(formData, "notes"),
    })
    .select("id")
    .single();
  revalidatePath("/staff/landlords");
  if (data) redirect(`/staff/landlords/${data.id}`);
}

export async function createProperty(formData: FormData) {
  const supabase = await requireStaff();
  const landlordId = str(formData, "landlord_id");
  const address = str(formData, "address");
  if (!landlordId || !address) return;
  await supabase.from("properties").insert({
    landlord_id: landlordId,
    address,
    postcode: str(formData, "postcode"),
  });
  revalidatePath(`/staff/landlords/${landlordId}`);
}

export async function createCertificate(formData: FormData) {
  const supabase = await requireStaff();
  const propertyId = str(formData, "property_id");
  const landlordId = str(formData, "landlord_id");
  const certDate = str(formData, "cert_date");
  if (!propertyId || !certDate) return;
  // expiry defaults to +12 months but the form can override it
  const expiry = str(formData, "expiry_date") || addTwelveMonths(certDate);
  await supabase.from("certificates").insert({
    property_id: propertyId,
    cert_type: str(formData, "cert_type") || "CP12",
    cert_date: certDate,
    expiry_date: expiry,
  });
  revalidatePath(`/staff/landlords/${landlordId}`);
}
