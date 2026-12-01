import type { NextConfig } from "next";

// The Jicsaw LLC company site: fully static (no server), served from Workers
// static assets (wrangler.jsonc). `next build` writes ./out.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // CSS goes inline in each page (it was routed page by page on jicsaw.com
  // before it took over the whole host, 2026-12-01).
  experimental: { inlineCss: true },
};

export default nextConfig;
