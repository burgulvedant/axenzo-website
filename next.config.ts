import type { NextConfig } from "next";

// PREVIEW_EXPORT=1 builds a static copy for the private review page
// (see scripts/preview-export.mjs). Normal builds and Vercel ignore it.
const preview = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  // Static export doesn't support Cache Components yet, so the review copy
  // is built without it. Every page here is static either way.
  ...(preview
    ? { output: "export", images: { unoptimized: true, qualities: [75, 90] } }
    : {
        images: { qualities: [75, 90] },
        cacheComponents: true,
        partialPrefetching: true,
        // The design reference moved from /styleguide to /stylesheet.
        redirects: async () => [{ source: "/styleguide", destination: "/stylesheet", permanent: true }],
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
