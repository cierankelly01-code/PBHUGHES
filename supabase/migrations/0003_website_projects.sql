-- 0003: jobs promoted to the public projects gallery (BUILD_PROMPT.md §9a)
-- The public site (anon) may read published rows only; staff manage them.

create table public.website_projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  job_id uuid not null unique references public.jobs (id) on delete cascade,
  title text not null,
  location text not null default '',
  type text not null default 'Maintenance',
  description text not null default '',
  image_paths text[] not null default '{}',
  published boolean not null default true
);

alter table public.website_projects enable row level security;

create policy "public read published projects"
  on public.website_projects for select to anon
  using (published = true);

create policy "staff full access" on public.website_projects
  for all to authenticated using (true) with check (true);
