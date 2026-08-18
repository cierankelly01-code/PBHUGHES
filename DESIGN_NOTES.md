# DESIGN_NOTES — PB Hughes Services

Running log of the screenshot self-critique loop (BUILD_PROMPT.md §8d).

## Direction (locked at step 1)
Established British trade firm, modernised. **Besley** (Clarendon revival —
the classic British signage letterform, London 1845, which matches the
50-year/CORGI heritage line) for display; **Archivo** for body/UI. Deep navy
`#0b1f33` anchor on warm paper `#f6f2ea`, steel `#6e7d8a` as the only accent,
hairline rules, low warm shadows, subtle paper grain overlay. Motion: one
reveal system (550ms settle, `cubic-bezier(0.16,1,0.3,1)`, 80ms staggers),
reduced-motion respected.

Steelman considered: heavy Clarendon risks "Wild-West poster". Countered with
tight tracking (-0.025em), medium/bold weights only, navy-on-paper restraint.

## Step 2 — Home (1440 + 390 reviewed)
- Passes the "any builder?" test: no centered-hero-3-cards template; offset
  hero with trust plate, numbered hairline service grid, navy landlord band.
- Honest states everywhere: `{{PHONE}}` placeholders visible by design,
  photo slots carry their drop-in path, testimonials empty state is real copy.
- **Noted for polish pass:** mobile services column is long (8 stacked cards);
  consider compacting below 640px. Landlord journey chips wrap with orphan
  "Maintain" at 390px — acceptable, revisit in gauntlet.

## Steps 3–11 — full-site critique pass (all pages, 1440 + 390)
- **Bug found & fixed:** /landlords journey grid — steps 01/03 squeezed body
  copy into the 5rem number column (grid col-start override conflict).
  Replaced clever grid-column alternation with a plain `lg:pl-24` indent on
  even steps. Lesson: offset with padding, not grid repositioning.
- Services three-column article grid verified working; projects
  before/after slider renders with handle + honest "Example entry" badges.

## Veteran's Gauntlet (automated slice, scripts/gauntlet.mjs)
- **JS-off failure found & fixed:** `[data-reveal]` opacity:0 CSS applied
  without JS running → content invisible. Gated reveal CSS on an `.js` html
  class set by a blocking inline script; `suppressHydrationWarning` on
  `<html>` (script mutates it pre-hydration).
- 320px + 844×390 landscape: zero horizontal overflow on all 7 public pages.
- Console: clean after fixes.

## Fresh-eyes review, round 1 — 71/100 (gate: ≥85, no category <7)
Failing categories: proof placement 5, layout rhythm 6. All findings fixed:
token guards everywhere (`PendingChip`/`EmailLink`/`PhoneCta`), Gas Safe badge
beside every CTA, "References, not reviews." retitle, projects placeholder
copy variant + filter suppression + close band, mobile call-bar footer
clearance, ink-faint darkened to #5c6b79, hero card weighted, grain
desktop-only.

## Fresh-eyes review, round 2 — 76/100
Fixed: privacy-page raw `{{PHONE}}`/`{{EMAIL}}` leak (now chip components,
copy made state-agnostic); visitor-facing file paths removed from PhotoSlot /
BeforeAfter (moved to `data-drop-path` attrs — README documents them);
slider placeholder panels stripped to bare tones (no more clipped text);
CTA honesty — "Get a quote" only renders when the form is actually live,
otherwise "How to reach us"; references band rebuilt with three real,
checkable actions (official Gas Safe register lookup, references, projects).
**Rebutted:** og:image "hardcoded localhost" — it derives from
`NEXT_PUBLIC_SITE_URL` via metadataBase; localhost is the correct dev
default and the Coolify deploy sets the real domain (documented in
.env.example + README). Screenshot-tooling artifacts (fixed bar frozen
mid-page in full-page captures) fixed in scripts, not site.

## Fresh-eyes review, round 4 — 75/100 · gate assessment
Fixed from round 4: copy-honesty sweep (headlines/cards no longer invite a
call the site can't receive — landlords hero CTA, landlords/contact fallback
cards, projects intro all pending-aware); worked-example projects rewritten
with NO invented outcomes ("tenant moved in eight weeks later" removed) and
an unmissable "Worked example — not a real job" label; proof lines (Gas Safe
· insured · references-on-request) added inside both enquiry cards at the
decision point; About timeline archive frames collapsed to compact chips
behind an `ARCHIVE_READY` flag; before/after slider handle gets a visible
focus ring via `:has(input:focus-visible)`; privacy copy made
state-agnostic.

**Gate verdict after 4 independent rounds (71 → 76 → 77 → 75):** scores have
plateaued. All four reviewers converge on the same ceiling: with no phone,
no email, no live form, no photos and no Gas Safe number, distinctiveness,
proof placement and conversion are capped by absent client assets, not by
the build. Round 3's reviewer stated it outright: "this is an 85+ site the
moment photos land." Per protocol this is reported as a FAILED gate, not
rounded up — the loop resumes (round 5) when the client supplies phone/
email/Gas Safe number, Supabase credentials (turns every "How to reach us"
into a live "Get a quote" form), and photos.

## Fresh-eyes review, round 3 — 77/100 (all categories ≥7; total still <85)
Reviewer: "fix items 1–3 and this is an 85+ site the moment photos land."
Fixed: sitewide AA contrast sweep — every text-bearing `text-steel` swapped
to `text-ink-faint` (steel kept only for the decorative ghost number and
underline decoration; navy-ground accents moved to `on-navy-soft`); contact
hero now pending-aware ("Tell us what needs doing. We'll ring you back."
until the phone exists); Gas Safe register card gated on the reg number so
the site's own verification advice is always completable; landlords journey
zig-zag indent removed (read as misalignment at 4 items); mobile call bar
suppressed on /contact when it can't place a call; header menu animation
made real (opacity+staggered settle, `inert` when closed) replacing dead
transitionDelay code; menu offset measured from the header instead of
hard-coded 73px; 404 gained a full site nav so it no longer strands
visitors.
