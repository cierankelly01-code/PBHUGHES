import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import ProjectsGrid from "@/components/site/ProjectsGrid";
import { getAllProjects } from "@/lib/websiteProjects";
import { PhoneCta } from "@/components/site/Pending";
import { supabaseConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Projects",
  description: `Refurbs, extensions, heating systems and maintenance work by PB Hughes across ${site.serviceArea} — with before-and-after photos of real jobs.`,
};

// refresh every 5 minutes so jobs promoted from the portal show up
export const revalidate = 300;

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  const hasRealWork = projects.some((p) => !p.placeholder);

  return (
    <>
      <section>
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-[length:var(--space-section)] sm:px-8 sm:pt-24">
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-faint">
            Recent work
          </p>
          <h1
            data-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="mt-5 max-w-[14ch] text-[length:var(--text-display)] font-bold leading-[1.02] tracking-[-0.025em] text-navy-900"
          >
            {hasRealWork ? "The work speaks. Here it is." : "Fifty years of jobs. Photos incoming."}
          </h1>
          <p
            data-reveal
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            className="mt-6 mb-12 max-w-[54ch] text-[length:var(--text-lead)] text-ink-soft"
          >
            {hasRealWork
              ? "Drag the slider on any refurb to see what it looked like when we got the keys. Every photo here is a real job — no stock, no staging."
              : `We're pulling the photo archive together now — the worked examples below show the shape of it. When the photos land, every one will be from a real job: no stock, no staging${site.phoneIsReal ? ". Want to see finished work today? Ring us and we'll show you directly" : ""}.`}
          </p>
          <div data-reveal style={{ "--reveal-delay": "220ms" } as React.CSSProperties}>
            <ProjectsGrid projects={projects} />
          </div>
        </div>
      </section>

      {/* close — no page dead-ends into the footer */}
      <section className="border-t border-line bg-paper-deep/60">
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <h2 data-reveal className="max-w-[18ch] text-[length:var(--text-h1)] text-navy-900">
            Yours could be the next one here.
          </h2>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-4">
            <PhoneCta />
            {supabaseConfigured ? (
              <Link href="/contact" className="link-under py-3.5 font-semibold text-navy-800">
                Or send the details over
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
