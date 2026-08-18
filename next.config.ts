import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Coolify/Docker deploy target — standalone server output (BUILD_PROMPT.md §2)
  output: "standalone",
  images: {
    // promoted job photos served from Supabase Storage
    remotePatterns: [{ protocol: "https", hostname: "**.supabase.co" }],
  },
};

export default nextConfig;
