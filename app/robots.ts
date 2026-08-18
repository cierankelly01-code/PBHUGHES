import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // STAGING=1 → noindex everything until launch (BUILD_PROMPT.md §10)
  if (process.env.STAGING === "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/staff", "/api", "/thanks"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
