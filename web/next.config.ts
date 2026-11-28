import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LEGACY_HOST, SITE } from "./src/lib/site";

// Use import.meta.url since `__dirname` isn't always reliable in TS+ESM.
const HERE = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // We bundle 1,706 images locally — keep them as-is, no Image Optimization Service
  // (would cost money on Vercel for this many unique URLs).
  images: {
    unoptimized: true,
  },
  // Item DB is large; allow client to fetch the JSON imports without warning.
  experimental: {
    largePageDataBytes: 5 * 1024 * 1024,  },
  // Pin the workspace root to web/ so Turbopack/PostCSS stays inside this
  // package and doesn't go searching the parent dirs (where there's no
  // package.json).
  turbopack: {
    root: HERE,
  },
  // The old *.vercel.app address served a full second copy of the site, so
  // crawlers fetched all ~6,700 pages twice (doubling ISR reads and origin
  // transfer on the Hobby plan). Send it to the canonical domain instead.
  // Only the exact production alias matches — preview URLs are untouched.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: LEGACY_HOST }],
        destination: `${SITE}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
