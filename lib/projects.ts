/**
 * Projects data layer. Cieran: to add a project, copy an entry, give it a
 * unique slug, and drop photos in /public/projects/{slug}/01.jpg, 02.jpg…
 * Before/after pairs are optional — when present the project page renders
 * the comparison slider. The three entries below are clearly-marked
 * placeholders; replace with real jobs before launch.
 */

export type ProjectType = "Refurb" | "Extension" | "Heating" | "Maintenance";

export interface BeforeAfterPair {
  before: string;
  after: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  type: ProjectType;
  description: string;
  /** paths under /public — e.g. "/projects/example-refurb/01.jpg" */
  images: string[];
  beforeAfter?: BeforeAfterPair[];
  featured?: boolean;
  placeholder?: boolean;
}

export const PROJECT_TYPES: ProjectType[] = ["Refurb", "Extension", "Heating", "Maintenance"];

export const projects: Project[] = [
  {
    slug: "placeholder-terrace-refurb",
    title: "[PLACEHOLDER] Full terrace refurbishment",
    location: "Solihull",
    type: "Refurb",
    description:
      "[PLACEHOLDER — replace with a real job] Bought at auction, handed to us the same week. New heating, rewire coordination, two bathrooms, decorated throughout. Tenant moved in eight weeks later.",
    images: ["/projects/placeholder-terrace-refurb/01.jpg"],
    beforeAfter: [
      {
        before: "/projects/placeholder-terrace-refurb/before-01.jpg",
        after: "/projects/placeholder-terrace-refurb/after-01.jpg",
        caption: "Kitchen, before and after",
      },
    ],
    featured: true,
    placeholder: true,
  },
  {
    slug: "placeholder-rear-extension",
    title: "[PLACEHOLDER] Single-storey rear extension",
    location: "Shirley",
    type: "Extension",
    description:
      "[PLACEHOLDER — replace with a real job] Kitchen-diner extension with bifolds, underfloor heating run off the existing boiler, finished plaster to paint.",
    images: ["/projects/placeholder-rear-extension/01.jpg"],
    featured: true,
    placeholder: true,
  },
  {
    slug: "placeholder-boiler-system",
    title: "[PLACEHOLDER] Full heating system replacement",
    location: "Knowle",
    type: "Heating",
    description:
      "[PLACEHOLDER — replace with a real job] Old back boiler out, new combi in, seven rads swapped, system flushed and certified. Done in three days.",
    images: ["/projects/placeholder-boiler-system/01.jpg"],
    featured: true,
    placeholder: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
