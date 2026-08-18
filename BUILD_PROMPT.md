# PB HUGHES SERVICES — WEBSITE BUILD BRIEF

You are building a production website for **PB Hughes Services — Complete Building Maintenance**, a 50-year-old family building firm. This is a paid client build for Forge. It must not look AI-generated, templated, or like a £200 Wix site. It must look like a firm that has been trusted for half a century and runs like a modern operation.

Before writing any code: read and apply the **frontend-design** skill and the **test-driven-development** skill where logic exists (forms, server actions, cutoff/validation logic).

---

## 0. FILL THESE IN BEFORE BUILDING (ask Cieran if blank)

```
REPO_URL:            [GitHub repo — Cieran will paste]
DOMAIN:              [e.g. pbhughesservices.co.uk]
PHONE:               [main contact number — critical, primary CTA]
EMAIL:               [enquiries email]
SERVICE_AREA:        [assume West Midlands / Solihull area unless told otherwise]
GAS_SAFE_REG_NO:     [they are gas engineers — this badge is a major trust signal]
FOUNDING_YEAR:       [~1976 if "50 years" is literal — confirm]
GOOGLE_REVIEWS_LINK: [if they have a Google Business profile]
SUPABASE_URL/KEYS:   [new FREE TIER project — separate from Forge pro org]
```

If any of these are missing at build time, use clearly-marked placeholders (`{{PHONE}}`) — never invent real-looking data.

---

## 1. THE COMPANY (source of truth)

- **Founder:** Phil Hughes, started the business ~50 years ago. At its peak ran 10+ vans of tradesmen. He is the heritage and the name.
- **Today:** Run by his son **Matthew Hughes**, working alongside Matthew's son **Will Hughes**. Three generations. Smaller, tighter operation than the 10-van days — position this as *"three generations, same standards"*, not as decline.
- **Trade:** Gas engineers by qualification, but full-scope building maintenance: plumbing, heating, electrics coordination, carpentry, plastering, roofing repairs, kitchens/bathrooms, extensions, full refurbs.
- **Landlord specialism (key revenue line):** When a landlord buys a property, PB Hughes takes it from purchase to rent-ready or sale-ready — full refurb, extensions if needed, then ongoing reactive and planned maintenance across their portfolio.

**HARD RULE — do not mention anywhere on the site:** that work is subcontracted to other tradesmen. No "our network of trusted trades", no "we partner with". The site speaks as one firm. Copy like "our team" is fine; naming or implying external subcontractors is not.

**No invented claims.** No fake review quotes, no fabricated project counts, no "500+ happy customers", no invented accreditations. Placeholders where real proof is pending.

---

## 2. STACK & INFRA

- **Next.js (App Router) + TypeScript (strict) + Tailwind.**
- **Supabase** (free tier, its own project) for: enquiries table, landlord enquiries table. RLS on from migration one; anon role can INSERT enquiries only, never SELECT. Migrations live in-repo (`supabase/migrations/`).
- **Email:** Resend for enquiry notifications (same pattern as Kelly's Deli). Env-gated so the site builds without keys.
- **Deploy target:** Docker → Coolify on Hetzner. Include a working `Dockerfile` (standalone Next output) and health route. No Vercel-only APIs.
- **Images:** `next/image`, all photography as local assets in `/public` with a documented naming convention so Cieran can drop real photos in without code changes (`/public/team/phil.jpg`, `/public/projects/{slug}/01.jpg` etc.). Ship with tasteful placeholders (solid-tone blocks with labels — NOT stock photos, NOT AI-generated people).
- SEO: metadata API, OpenGraph, sitemap, robots, LocalBusiness + HomeAndConstructionBusiness JSON-LD (with Gas Safe reg once supplied), semantic HTML.
- Analytics: none for now (keep it clean; Cieran adds later).

---

## 3. SITE MAP

1. **/** — Home
2. **/services** — index + individual service sections (single page with anchors is fine; don't build 12 thin pages)
3. **/landlords** — dedicated landlord & investor page (this is the money page — treat it as a second homepage)
4. **/about** — Our Story: 50-year heritage + the three generations
5. **/projects** — gallery (filterable, before/after)
6. **/contact** — enquiry form + phone-first layout
7. **/api/enquiry** — server action/route handling both forms

---

## 4. PAGE-BY-PAGE REQUIREMENTS

### Home
- **Hero = the heritage thesis.** Lead with the 50 years, not a generic "Quality building services" line. Direction: something like *"Building and maintaining homes since {{FOUNDING_YEAR}}."* with the Gas Safe badge and phone number immediately visible. One strong hero, no carousel.
- Trust strip: Gas Safe registered · {{X}} years trading · Family run, three generations · Fully insured (confirm insurance wording with client).
- Services overview (6–8 cards max, real services only).
- **Landlord callout block** — a full-width section that routes landlords to /landlords. Landlords are the highest-LTV visitor; make sure they self-select within one scroll.
- Featured projects (3, pulled from the projects data file).
- Testimonials section built and styled, but rendered from a data file that ships EMPTY with a placeholder state — populate only with real reviews.
- Footer: NAP (name/address/phone) consistent everywhere for local SEO, Gas Safe number, company reg if provided.

### /landlords (the money page)
Audience: portfolio landlords and investors buying property in the service area.
- Positioning: **"One firm from completion day to tenant move-in — and every callout after."**
- Structure the offer as the landlord journey: **Buy → Refurb (incl. extensions) → Rent-ready compliance (gas safety certificates — they're gas engineers, lead with CP12s) → Ongoing maintenance.**
- Section on planned/reactive maintenance for portfolios.
- Dedicated landlord enquiry form: name, phone, email, number of properties, postcode area, what they need (refurb / maintenance / gas certs / other), message. Writes to `landlord_enquiries` with `source` field.
- CTA language for this page is commercial ("Book a portfolio walkthrough" / "Get a refurb quote"), not domestic.

### /about
- **Signature element of the whole site: a 50-year timeline.** Scroll-driven, restrained: ~5–6 real milestones (founding, the 10-van era, Matthew joining, Will joining, today). Get real dates from Cieran; placeholder labels until then.
- Individual profile cards: **Phil (Founder)**, **Matthew (Director/runs the business)**, **Will**. Photo, one-paragraph bio each, written in plain first-person-adjacent voice — not corporate bio-speak. Placeholder bios clearly marked for client sign-off.
- Group photo slot of all three.
- Values written as things a builder would actually say, not "integrity, excellence, innovation".

### /projects
- Data-driven from a typed `projects.ts` file (title, location, type, images[], beforeAfter pairs optional, description). Ships with 3 placeholder entries.
- Filter chips by type (Refurb / Extension / Heating / Maintenance).
- **Before/after slider component** for refurbs — this is the "cool feature other firms use" that actually converts for landlord refurb work. Build it accessible (keyboard + touch).

### /contact
- Phone number is the primary CTA (trades customers ring, they don't fill forms). `tel:` link, large.
- General enquiry form: name, phone, email, job type (select), message. Honeypot + server-side validation + rate limiting on the route. Double-submit protection.
- Service area statement + map embed placeholder (no API key dependencies for v1).

### Global
- **Sticky mobile call bar** (phone + "Get a quote") on scroll — highest-converting pattern on trade sites; keep it subtle, not a spam banner.
- Nav: Services, Landlords, Projects, About, Contact + phone number in the header on desktop.

---

## 5. DESIGN DIRECTION (anti-slop rules)

Follow the frontend-design skill process: token plan first, self-critique against "would any AI produce this for any builder?", then build.

- **Palette from the logo:** deep navy (sample the actual logo blue) as the anchor, off-white/warm paper ground, one metallic-adjacent accent (steel/brushed grey nod to the logo background) used sparingly. NO terracotta-on-cream default, no dark-mode-with-acid-green.
- **Typography:** characterful display face with genuine weight for headlines (heritage + solidity — think signage/lettering energy, not a startup geometric sans), quiet body face. Type is where the 50-year personality lives.
- The design should feel like **established British trade firm, modernised** — closer to a well-designed regional contractor than a SaaS landing page. Generous whitespace, real hierarchy, restrained motion (one orchestrated hero/timeline moment; no scroll-jank everywhere).
- Copy: short, declarative, first-person plural, plain-spoken Midlands builder voice. No "elevate", "bespoke solutions", "unparalleled excellence". Every sentence should be sayable by Matthew on the phone.
- Quality floor: responsive to 360px, visible focus states, reduced-motion respected, WCAG AA contrast, Lighthouse 90+ across the board.

---

## 6. DATABASE

```sql
-- enquiries
id uuid pk default, created_at, name text, phone text, email text,
job_type text, message text, source text default 'contact',
status text default 'new'

-- landlord_enquiries
id uuid pk default, created_at, name text, phone text, email text,
property_count text, postcode_area text, need text, message text,
status text default 'new'
```
RLS: anon INSERT only on both enquiry tables. Enquiries also surface in the staff portal inbox (section 9d); Resend email is the notification layer, the portal is the workflow layer.

---

## 7. ENGINEERING STANDARDS (Forge Definition of Done)

- Feature branches, conventional commits, PR-sized chunks.
- Strict TypeScript, no `any`, no lint errors.
- Tests on the enquiry route (validation, honeypot, rate limit, happy path) — TDD skill applies here.
- All secrets via env; `.env.example` complete; site must build with zero env vars set (forms degrade gracefully with a "call us" fallback).
- README with: local setup, Supabase migration steps, Coolify deploy steps, photo drop-in guide for Cieran, and a **CLIENT_TODO.md** listing everything needed from the Hughes family (photos, bios sign-off, Gas Safe number, milestone dates, real reviews).

---

## 8. VETERAN EDGE (what separates this from every other builder site)

### 8a. Heritage archive treatment
Cieran is sourcing scanned real artifacts from the family: old photos (Phil + the vans, 70s–90s), original CORGI registration certificate (gas registration pre-2009 was CORGI, not Gas Safe — "CORGI registered {{YEAR}} → Gas Safe today" is the authenticity line), old letterhead/invoice/clippings. Build the About timeline and site texture to feature these as scanned images with archival styling (subtle paper treatment, captioned, dated). Design the slots now with labelled placeholders (`/public/archive/`); do NOT generate or simulate vintage imagery.

### 8b. CP12 certificate renewal engine (landlord retention hook)
- Landlord page promise: "We track your gas safety certificate dates — you'll never chase a renewal again."
- Table: `certificates (id, property_address, postcode, landlord_name, landlord_email, landlord_phone, cert_date, expiry_date, status)`. RLS locked, service-role only.
- Cron route (Coolify scheduled job hitting `/api/cron/cert-reminders`, secret-protected) that emails Matthew a list of certs expiring within 6 weeks via Resend. v1 notifies the business, not the landlord — Matthew makes the call personally (better retention than an automated email to the customer).
- Data entry for v1: simple protected route or direct Supabase — note in README that the landlord-facing portal is phase 2.

### 8c. Call tracking slot
All phone numbers render from a single `NEXT_PUBLIC_PHONE` env var so a tracked number can be swapped in without touching code. Note in README: swap to tracking number post-launch to prove lead volume.

### 8d. Screenshot self-critique loop (mandatory)
After each page is built: screenshot desktop (1440) and mobile (390) via Playwright, review against the frontend-design skill's anti-default checklist, and ask: "could a generic AI have produced this for any builder?" If yes for any section, revise before moving on. Log what changed in a `DESIGN_NOTES.md`.

---

## 9. STAFF PORTAL (`/staff` — hidden back office)

**Users:** Matthew and Will only. Both highly non-technical, using phones from vans. Every screen must pass this test: *usable one-handed, in work gloves mentally, in under 30 seconds, with zero training.* Plain English labels ("Who owes us", "On the go"), huge tap targets, one primary action per screen, no dashboards, no charts, no jargon. Mobile-first; desktop is the afterthought.

**Auth:** Supabase Auth, email/password, two pre-provisioned accounts, self-signup disabled. `/staff/*` protected by middleware. No link to it anywhere on the public site. RLS: all portal tables readable/writable by authenticated users only; public site's anon role keeps INSERT-only on enquiry tables and zero access to everything else.

### Exactly four screens — build nothing beyond these in v1

**9a. Jobs (home screen)**
- Board grouped by status: `enquiry → booked → in_progress → done → invoiced → paid`. Displayed as stacked lists with counts, not kanban columns (kanban confuses non-technical users on mobile).
- Job card: customer name, address (tap → opens Maps), phone (tap → calls), job type, one-line description.
- Job detail: notes (append-only log with timestamps), photo upload (camera roll, compressed client-side), status advanced by one big button showing the *next* step ("Mark as Booked"), not a dropdown of all states.
- Photos: `job_photos` bucket. Each photo has a "Show on website" toggle (default OFF). Toggled photos + a completed job can be promoted to the public projects gallery via a "Add to website projects" action — this keeps the marketing site fresh from real work with zero extra effort.

**9b. Who owes us (money screen)**
- Invoice *tracking*, not generation: invoice number (free text — they keep their current numbering), job link, amount, date sent, paid/unpaid toggle, date paid.
- Screen = unpaid list, oldest first, overdue (>30 days) highlighted, total outstanding at top.
- NO PDF generation, NO VAT logic in v1 — note in README as phase 2, priced separately. Money-adjacent logic that does exist (totals, overdue calc, paid toggle) gets tests per the TDD skill.

**9c. Landlords**
- Landlord record: name, phone (tap-to-call), email, notes.
- Nested properties per landlord: address, postcode.
- Nested certs per property: cert type (CP12 default), cert date, expiry auto-calculated (+12 months, editable). **This is the data-entry UI for the CP12 renewal engine in 8b** — replaces the earlier "manage via Supabase directly" note. The cron reads from what Matthew enters here.
- Property detail shows cert status pill: green (>6 wks), amber (<6 wks), red (expired).

**9d. Enquiries**
- Website enquiries (both tables) in one inbox, newest first, unread state.
- Tap → full detail + tap-to-call → one button: "Make this a job" (creates job in `enquiry` status, links source enquiry, marks handled).

### Schema additions
```sql
jobs (id, created_at, customer_name, phone, email, address, postcode,
  job_type, description, status text default 'enquiry',
  landlord_id uuid null references landlords, source_enquiry_id uuid null)
job_notes (id, job_id, created_at, author, body)
job_photos (id, job_id, storage_path, show_on_website bool default false, created_at)
invoices (id, job_id, invoice_number text, amount numeric, date_sent date,
  paid bool default false, date_paid date null)
landlords (id, name, phone, email, notes)
properties (id, landlord_id, address, postcode)
-- certificates table from 8b gains: property_id uuid references properties
```

### Explicitly OUT of v1 (do not build, note as phase 2/3 in README)
Quoting, scheduling/calendar, PDF invoices, VAT, payroll, reporting, landlord-facing portal, anything referencing subcontractors.

---

## 10. HANDOFF & OPERATIONS

- **Seed data:** `supabase/seed.sql` with realistic demo content — ~12 jobs across all statuses, 5 invoices (3 unpaid, 1 overdue), 2 landlords with 3 properties and certs (one amber, one green), 3 enquiries. Clearly fake names/addresses. This is what sells the portal in the client demo — never demo empty screens. Include a documented one-command reset.
- **Backups:** README section — free tier has no point-in-time recovery. Document a nightly `pg_dump` via Coolify scheduled job to a local volume as interim, and flag that paid-tier migration + proper backups are mandatory before real invoice/cert data goes in.
- **Sessions:** long-lived auth sessions with refresh — Matthew and Will must not be asked to log in again for months. Logout exists but is buried in a settings corner, not prominent.
- **Privacy page:** `/privacy` — plain-English UK GDPR privacy policy covering enquiry form data (what's collected, why, retention, contact for removal). No cookies beyond essential; state that plainly. Link in footer.
- **404 page** styled to match the site, favicon set, and a proper OG share image (navy, logo, tagline) — small tells that separate a real build from a template.

---

## 11. BUILD ORDER

1. Scaffold + tokens + layout shell + nav/footer → deployable day one
2. Home
3. Landlords
4. About (timeline + team)
5. Projects (data layer + before/after slider)
6. Contact + Supabase + Resend + tests
7. CP12 certificate engine (table, cron route, landlord-page promise)
8. Staff portal: auth + Jobs → Enquiries → Who owes us → Landlords/certs (in that order — Jobs is the adoption hook)
9. Website↔portal loop: enquiry→job conversion, job photos→projects gallery promotion
10. Seed data, backups doc, privacy page, 404/favicon/OG (section 10)
11. SEO/JSON-LD/sitemap, Lighthouse pass, Dockerfile, README + CLIENT_TODO
12. Full screenshot critique pass (8d) across every public page AND all four portal screens on mobile viewport before declaring done

Commit working state at each step. At the end, output: what's placeholder vs. real, the CLIENT_TODO list, and DESIGN_NOTES.md.
