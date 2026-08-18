import { getServerClient } from "@/lib/supabase/admin";
import { projects as staticProjects, type Project, type ProjectType } from "@/lib/projects";

/**
 * Public gallery = real jobs promoted from the staff portal (website_projects)
 * followed by the hand-written entries in lib/projects.ts. Promoted jobs use
 * Supabase Storage public URLs directly.
 */
export async function getAllProjects(): Promise<Project[]> {
  const supabase = getServerClient();
  if (!supabase) return staticProjects;

  const { data, error } = await supabase
    .from("website_projects")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error || !data) return staticProjects;

  const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/job-photos/`;
  const promoted: Project[] = data.map((row) => ({
    slug: `job-${row.job_id}`,
    title: row.title,
    location: row.location || "West Midlands",
    type: (["Refurb", "Extension", "Heating", "Maintenance"] as ProjectType[]).includes(row.type)
      ? (row.type as ProjectType)
      : "Maintenance",
    description: row.description,
    images: (row.image_paths as string[]).map((p) => `${base}${p}`),
    placeholder: false,
  }));

  // real promoted work first, static examples after
  return [...promoted, ...staticProjects];
}
