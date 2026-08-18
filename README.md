# PB Hughes Services — website + staff portal

Production site for **PB Hughes Services — Complete Building Maintenance**
(50-year family building firm, West Midlands), built by Forge.

- **Public site:** Next.js App Router, heritage design system (Besley/Archivo,
  navy on warm paper), enquiry + landlord forms, projects gallery with
  before/after sliders.
- **Staff portal** (`/staff`, unlinked): four screens — Jobs, Enquiries,
  Who owes us, Landlords/certs — built phone-first for Matthew and Will.
- **CP12 engine:** certificate dates entered in the portal; a daily cron
  emails Matthew everything expiring within 6 weeks.

## Local setup

```bash
npm install
cp .env.example .env.local   # fill in what you have; empty is fine
npm run dev                  # http://localhost:3000
npm test                     # vitest — enquiry validation, money + cert logic
npm run build                # production build (standalone)
```

The site **runs with zero env vars**: forms degrade to a "call us" card and
`/staff` redirects home until Supabase env is present.

## Supabase setup (one-time)

1. Create a free-tier project (region: London). Copy URL + anon key +
   service-role key into `.env.local` / Coolify.
2. Run the migrations **in order** in the SQL editor (or `supabase db push`):
   `supabase/migrations/0001_enquiries.sql` → `0002_portal.sql` → `0003_website_projects.sql`.
3. Auth → disable **Enable email signups** (self-signup off), then create the
   two accounts (Matthew, Will) manually under Auth → Users.
4. Sessions: Auth → Sessions — leave refresh-token rotation on and set
   time-boxed session limits to **never** so the lads stay signed in
   (BUILD_PROMPT §10).
5. Demo data for the client demo: run `supabase/seed.sql`.
   Reset anytime with `supabase/reset.sql` then re-run the seed.
   **Never run either against a database with real data.**

## Coolify deploy (Hetzner)

1. New service → Dockerfile build from this repo. Port 3000; health check
   `/api/health`.
2. Set env vars from `.env.example`. **`NEXT_PUBLIC_*` vars must be provided
   as build args too** (they bake in at build time) — Coolify's
   "Build Variable" toggle does this.
3. Staging: set `STAGING=1` → robots.txt blocks indexing. Remove at launch.
4. **Cert reminder cron:** Coolify → Scheduled Tasks →
   `curl -fsS -H "Authorization: Bearer $CRON_SECRET" http://<container>:3000/api/cron/cert-reminders`
   daily at 07:00.
5. **Backups (IMPORTANT):** free-tier Supabase has **no point-in-time
   recovery**. Interim: nightly Coolify scheduled task running `pg_dump`
   against the Supabase connection string to a local volume:
   `pg_dump "$SUPABASE_DB_URL" -Fc -f /backups/pbhughes-$(date +%F).dump`
   Before real invoice/cert data goes in, **migrate to the paid tier with
   proper backups — this is a launch blocker for the portal, not a nice-to-have.**

## Photo drop-in guide (Cieran)

No code changes needed — drop files at these exact paths and redeploy:

| What | Path |
|---|---|
| Team headshots | `/public/team/phil.jpg`, `matthew.jpg`, `will.jpg` |
| Group shot | `/public/team/three-generations.jpg` |
| Heritage scans | `/public/archive/phil-early-years.jpg`, `vans.jpg`, `corgi-certificate.jpg` |
| Project photos | `/public/projects/{slug}/01.jpg`, before/after: `before-01.jpg` / `after-01.jpg` |

Then edit `lib/projects.ts` (copy an entry, set `placeholder: false`) and
`lib/testimonials.ts` (real reviews only). The team/archive slots switch off
their placeholder automatically only when you set `placeholder={false}` in
`app/(site)/about/page.tsx` — one flag per slot.

Phone number: set `NEXT_PUBLIC_PHONE`. **Post-launch, swap it for a call
tracking number to prove lead volume** — no code change.

The OG share image regenerates with `node scripts/og-image.mjs` (writes
`public/og.png`).

## Screenshot critique loop

`node scripts/screenshot.mjs <path> [name]` captures 1440px + 390px full-page
shots into `.screenshots/`. Design decisions are logged in `DESIGN_NOTES.md`.

## What's deliberately NOT in v1 (phase 2+, priced separately)

- Quoting, scheduling/calendar
- PDF invoice generation and VAT logic ("Who owes us" is tracking only)
- Payroll, reporting/dashboards
- Landlord-facing portal (landlords currently get the personal phone call)
- Automated cert emails direct to landlords (v1 emails Matthew on purpose —
  the renewal call is a retention moment)

## Outstanding items from the client

See **CLIENT_TODO.md** — everything the Hughes family still needs to supply,
in priority order.
