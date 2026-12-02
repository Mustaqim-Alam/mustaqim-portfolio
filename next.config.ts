import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds a fully static site into /out, so it can be hosted for free
  // on Vercel, Netlify or GitHub Pages.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    // This project folder is the root (there is a stray package-lock.json
    // higher up, in the home folder, that Next.js would otherwise ask about).
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
