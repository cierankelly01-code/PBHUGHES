-- 0001: public enquiry tables (BUILD_PROMPT.md §6)
-- RLS from day one: anon can INSERT only — never read, never update.

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text not null,
  job_type text not null,
  message text not null,
  source text not null default 'contact',
  status text not null default 'new'
);

create table public.landlord_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text not null,
  property_count text not null,
  postcode_area text not null,
  need text not null,
  message text not null,
  status text not null default 'new'
);

alter table public.enquiries enable row level security;
alter table public.landlord_enquiries enable row level security;

-- public site: write-only postbox
create policy "anon can insert enquiries"
  on public.enquiries for insert to anon with check (true);
create policy "anon can insert landlord enquiries"
  on public.landlord_enquiries for insert to anon with check (true);

-- staff portal (Matthew & Will): full read/write
create policy "authenticated read enquiries"
  on public.enquiries for select to authenticated using (true);
create policy "authenticated update enquiries"
  on public.enquiries for update to authenticated using (true);
create policy "authenticated read landlord enquiries"
  on public.landlord_enquiries for select to authenticated using (true);
create policy "authenticated update landlord enquiries"
  on public.landlord_enquiries for update to authenticated using (true);
