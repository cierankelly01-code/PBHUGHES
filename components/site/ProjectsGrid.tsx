"use client";

import { useState } from "react";
import { PROJECT_TYPES, type Project, type ProjectType } from "@/lib/projects";
import PhotoSlot from "@/components/site/PhotoSlot";
import BeforeAfter from "@/components/site/BeforeAfter";

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectType | "All">("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.type === filter);
  // chips governing three items is worse than no chips — earn them first
  const showFilters = projects.length >= 6;

  return (
    <div>
      {showFilters ? (
        <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-2">
          {(["All", ...PROJECT_TYPES] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={filter === t}
              onClick={() => setFilter(t)}
              className={`rounded-sm border px-4 py-2 text-sm font-semibold transition-colors duration-[var(--dur-micro)] ${
                filter === t
                  ? "border-navy-800 bg-navy-800 text-on-navy"
                  : "border-line bg-card text-ink-soft hover:border-navy-700 hover:text-navy-800"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      ) : null}

      {shown.length === 0 ? (
        <p className="mt-12 max-w-[50ch] text-ink-soft">
          Nothing in this category yet — photos of recent jobs are being
          gathered. Ask us on the phone and we&rsquo;ll show you directly.
        </p>
      ) : (
        <div className="mt-12 space-y-16">
          {shown.map((p) => (
            <article key={p.slug} className="grid gap-8 border-t border-line pt-12 lg:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">
                  {p.type} {`·`} {p.location}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  {p.title.replace("[PLACEHOLDER] ", "")}
                  {p.placeholder ? (
                    <span className="ml-3 align-middle rounded-xs bg-warn-soft px-2 py-1 text-[0.6rem] font-sans font-bold uppercase tracking-[0.15em] text-warn">
                      Worked example — not a real job
                    </span>
                  ) : null}
                </h2>
                <p className="mt-4 max-w-[56ch] text-ink-soft">
                  {p.description.replace("[PLACEHOLDER — replace with a real job] ", "")}
                </p>
              </div>
              <div>
                {p.beforeAfter?.length ? (
                  <BeforeAfter pair={p.beforeAfter[0]} placeholder={p.placeholder} />
                ) : (
                  <PhotoSlot
                    src={p.images[0]}
                    alt={p.title}
                    label={`Photo: ${p.title.replace("[PLACEHOLDER] ", "")}`}
                    placeholder={p.placeholder}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
