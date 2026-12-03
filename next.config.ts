import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Verification builds use NEXT_DIST_DIR so they never clobber a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async redirects() {
    // The waitlist used to live at /waitlist; it is now the home page.
    return [{ source: "/waitlist", destination: "/", permanent: true }];
  },
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
