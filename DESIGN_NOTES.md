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
