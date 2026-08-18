/**
 * The services the firm actually does (BUILD_PROMPT.md §1) — no padding,
 * no invented specialisms. Anchors are used by /services and home cards.
 */

export interface Service {
  anchor: string;
  title: string;
  blurb: string;
  detail: string;
}

export const services: Service[] = [
  {
    anchor: "heating-gas",
    title: "Heating & gas",
    blurb: "Boilers, full systems, servicing and gas safety certificates — we're gas engineers first.",
    detail:
      "This is the trade the firm was built on. Boiler swaps, full system replacements, radiators, servicing, repairs and landlord gas safety certificates (CP12s). Gas Safe registered.",
  },
  {
    anchor: "plumbing",
    title: "Plumbing",
    blurb: "From a weeping rad valve to a full house re-pipe, done properly first time.",
    detail:
      "Leaks, bathrooms, kitchens, outside taps, re-pipes, unvented cylinders. The unglamorous work that ruins your week when it's done badly — so we don't do it badly.",
  },
  {
    anchor: "bathrooms-kitchens",
    title: "Bathrooms & kitchens",
    blurb: "Rip-out to finished room — plumbing, tiling, electrics and making good, one firm.",
    detail:
      "Full installs managed start to finish. You pick the suite; we handle the rip-out, first fix, tiling, fitting and decoration. One point of contact the whole way through.",
  },
  {
    anchor: "refurbs",
    title: "Full refurbishments",
    blurb: "Whole-house refurbs — the speciality landlords come to us for.",
    detail:
      "Take a tired or just-bought property and hand it back rent-ready or sale-ready: heating, electrics, plastering, bathrooms, kitchens, decoration. We run the whole job so you don't have to.",
  },
  {
    anchor: "extensions",
    title: "Extensions",
    blurb: "Single and double-storey extensions, footings to final coat of paint.",
    detail:
      "When a refurb needs more room, we build it. Extensions run alongside refurb work so the whole property finishes together, not in dribs and drabs.",
  },
  {
    anchor: "roofing",
    title: "Roofing repairs",
    blurb: "Slipped tiles, flashing, flat roof repairs — fixed before they become ceilings.",
    detail:
      "Storm damage, slipped or cracked tiles, leadwork, gutters and fascias, flat roof patching and renewal. Small jobs treated as seriously as big ones.",
  },
  {
    anchor: "carpentry-plastering",
    title: "Carpentry & plastering",
    blurb: "Doors, skirting, stud walls, skimming — the finish people actually notice.",
    detail:
      "Internal doors, skirting and architrave, stud walls, boarding and skimming, made-to-fit storage. The difference between a job that looks done and one that looks right.",
  },
  {
    anchor: "landlord-maintenance",
    title: "Landlord maintenance",
    blurb: "Reactive callouts and planned upkeep across whole portfolios.",
    detail:
      "One number for every property you own. Reactive repairs, planned maintenance, gas certificates tracked and renewed on time. See the landlords page for how we run portfolios.",
  },
];
