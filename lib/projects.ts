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

/**
 * The three entries below are WORKED EXAMPLES describing what a typical job
 * of each type involves — deliberately generic, no invented outcomes, no
 * fake locations. Replace with real jobs (real titles, locations,
 * descriptions, photos) and set `placeholder: false`.
 */
export const projects: Project[] = [
  {
    slug: "placeholder-terrace-refurb",
    title: "[PLACEHOLDER] What a full terrace refurb involves",
    location: "Worked example",
    type: "Refurb",
    description:
      "[PLACEHOLDER — replace with a real job] A typical rent-ready refurb: heating system, rewire coordination, bathrooms, kitchen, decorated through — one firm running the whole job from keys to tenant.",
    images: ["/projects/placeholder-terrace-refurb/01.jpg"],
    beforeAfter: [
      {
        before: "/projects/placeholder-terrace-refurb/before-01.jpg",
        after: "/projects/placeholder-terrace-refurb/after-01.jpg",
        caption: "Before/after pairs from real refurbs will sit here",
      },
    ],
    featured: true,
    placeholder: true,
  },
  {
    slug: "placeholder-rear-extension",
    title: "[PLACEHOLDER] What a rear extension involves",
    location: "Worked example",
    type: "Extension",
    description:
      "[PLACEHOLDER — replace with a real job] A typical single-storey extension: footings to final coat, kitchen-diner layouts, heating extended off the existing system, finished plaster to paint.",
    images: ["/projects/placeholder-rear-extension/01.jpg"],
    featured: true,
    placeholder: true,
  },
  {
    slug: "placeholder-boiler-system",
    title: "[PLACEHOLDER] What a heating replacement involves",
    location: "Worked example",
    type: "Heating",
    description:
      "[PLACEHOLDER — replace with a real job] A typical full swap: old boiler out, new one in, radiators changed where needed, system flushed, certified and handed over with the paperwork.",
    images: ["/projects/placeholder-boiler-system/01.jpg"],
    featured: true,
    placeholder: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
