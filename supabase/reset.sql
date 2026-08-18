-- One-command demo reset (BUILD_PROMPT.md §10).
-- Wipes ALL rows from portal + enquiry tables. Demo databases only —
-- never run this against a database holding real customer data.

truncate table
  public.website_projects,
  public.invoices,
  public.job_photos,
  public.job_notes,
  public.jobs,
  public.certificates,
  public.properties,
  public.landlords,
  public.enquiries,
  public.landlord_enquiries
restart identity cascade;
