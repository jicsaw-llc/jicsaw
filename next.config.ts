import type { NextConfig } from "next";

// The Jicsaw LLC company site: fully static (no server), served from Workers
// static assets (wrangler.jsonc). `next build` writes ./out.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
