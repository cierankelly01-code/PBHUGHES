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
