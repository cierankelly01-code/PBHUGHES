import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/landlords", "/about", "/projects", "/contact", "/privacy"];
  return pages.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "/projects" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/landlords" ? 0.9 : 0.7,
  }));
}
