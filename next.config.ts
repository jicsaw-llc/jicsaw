import type { NextConfig } from "next";

// The Jicsaw LLC company site: fully static (no server), served from Workers
// static assets (wrangler.jsonc). `next build` writes ./out.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // CSS goes inline in each page, so a page renders correctly even where only
  // its own path is routed here (jicsaw.com/moltambo and /langli while the
  // rest of jicsaw.com is still the store; see wrangler.jsonc).
  experimental: { inlineCss: true },
};

export default nextConfig;
