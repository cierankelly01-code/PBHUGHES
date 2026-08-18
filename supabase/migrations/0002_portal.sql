-- 0002: staff portal tables (BUILD_PROMPT.md §9) + CP12 engine (§8b)
-- RLS: authenticated (Matthew & Will) read/write everything;
-- anon has zero access to any of these tables.

create table public.landlords (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null default '',
  email text not null default '',
  notes text not null default ''
);

create table public.properties (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  landlord_id uuid not null references public.landlords (id) on delete cascade,
  address text not null,
  postcode text not null default ''
);

create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  property_id uuid not null references public.properties (id) on delete cascade,
  cert_type text not null default 'CP12',
  cert_date date not null,
  expiry_date date not null
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null,
  phone text not null default '',
  email text not null default '',
  address text not null default '',
  postcode text not null default '',
  job_type text not null default '',
  description text not null default '',
  status text not null default 'enquiry'
    check (status in ('enquiry','booked','in_progress','done','invoiced','paid')),
  landlord_id uuid null references public.landlords (id) on delete set null,
  source_enquiry_id uuid null
);

create table public.job_notes (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs (id) on delete cascade,
  created_at timestamptz not null default now(),
  author text not null default '',
  body text not null
);

create table public.job_photos (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs (id) on delete cascade,
  storage_path text not null,
  show_on_website boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  job_id uuid not null references public.jobs (id) on delete cascade,
  invoice_number text not null,
  amount numeric(10, 2) not null,
  date_sent date not null,
  paid boolean not null default false,
  date_paid date null
);

-- indexes for the four portal screens
create index jobs_status_idx on public.jobs (status);
create index invoices_unpaid_idx on public.invoices (paid, date_sent);
create index certificates_expiry_idx on public.certificates (expiry_date);
create index properties_landlord_idx on public.properties (landlord_id);
create index job_notes_job_idx on public.job_notes (job_id);
create index job_photos_job_idx on public.job_photos (job_id);

-- RLS
alter table public.landlords enable row level security;
alter table public.properties enable row level security;
alter table public.certificates enable row level security;
alter table public.jobs enable row level security;
alter table public.job_notes enable row level security;
alter table public.invoices enable row level security;
alter table public.job_photos enable row level security;

create policy "staff full access" on public.landlords
  for all to authenticated using (true) with check (true);
create policy "staff full access" on public.properties
  for all to authenticated using (true) with check (true);
create policy "staff full access" on public.certificates
  for all to authenticated using (true) with check (true);
create policy "staff full access" on public.jobs
  for all to authenticated using (true) with check (true);
create policy "staff full access" on public.job_notes
  for all to authenticated using (true) with check (true);
create policy "staff full access" on public.invoices
  for all to authenticated using (true) with check (true);
create policy "staff full access" on public.job_photos
  for all to authenticated using (true) with check (true);

-- staff can also delete/insert enquiries rows fully (0001 only granted select/update)
create policy "authenticated insert enquiries"
  on public.enquiries for insert to authenticated with check (true);
create policy "authenticated insert landlord enquiries"
  on public.landlord_enquiries for insert to authenticated with check (true);

-- job photo storage: public-read bucket (unguessable paths; promoted photos
-- appear on the website), staff-only writes
insert into storage.buckets (id, name, public)
values ('job-photos', 'job-photos', true)
on conflict (id) do nothing;

create policy "staff upload job photos" on storage.objects
  for insert to authenticated with check (bucket_id = 'job-photos');
create policy "staff manage job photos" on storage.objects
  for update to authenticated using (bucket_id = 'job-photos');
create policy "staff delete job photos" on storage.objects
  for delete to authenticated using (bucket_id = 'job-photos');
create policy "public read job photos" on storage.objects
  for select to public using (bucket_id = 'job-photos');
