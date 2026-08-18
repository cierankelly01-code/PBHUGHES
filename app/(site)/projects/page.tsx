import type { Metadata } from "next";
import { site } from "@/lib/site";
import ProjectsGrid from "@/components/site/ProjectsGrid";
import { getAllProjects } from "@/lib/websiteProjects";

export const metadata: Metadata = {
  title: "Projects",
  description: `Refurbs, extensions, heating systems and maintenance work by PB Hughes across ${site.serviceArea} — with before-and-after photos of real jobs.`,
};

// refresh every 5 minutes so jobs promoted from the portal show up
export const revalidate = 300;

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-[length:var(--space-section)] sm:px-8 sm:pt-24">
        <p data-reveal className="text-xs font-semibold uppercase tracking-[0.22em] text-steel">
          Recent work
        </p>
        <h1
          data-reveal
          style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
          className="mt-5 max-w-[14ch] text-[length:var(--text-display)] font-bold leading-[1.02] tracking-[-0.025em] text-navy-900"
        >
          The work speaks. Here it is.
        </h1>
        <p
          data-reveal
          style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
          className="mt-6 mb-12 max-w-[54ch] text-[length:var(--text-lead)] text-ink-soft"
        >
          Drag the slider on any refurb to see what it looked like when we got
          the keys. Every photo here is a real job — no stock, no staging.
        </p>
        <div data-reveal style={{ "--reveal-delay": "220ms" } as React.CSSProperties}>
          <ProjectsGrid projects={projects} />
        </div>
      </div>
    </section>
  );
}
