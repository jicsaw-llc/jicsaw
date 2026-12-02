# Jicsaw

The website of **Jicsaw LLC**, live at **[jicsaw.com](https://jicsaw.com)**.

Jicsaw builds learning software and tools: apps that teach by practice. This
repository holds only the company site. Each product has its own codebase.

## Products

| Product | What it is | Where |
| --- | --- | --- |
| **Moltambo** | Times-table practice that adapts to the facts you miss (iPhone, Apple TV) | [jicsaw.com/moltambo](https://jicsaw.com/moltambo) |
| **Langli** | A new phrase every day on your home screen, with pronunciation practice (iPhone, Apple TV) | [jicsaw.com/langli](https://jicsaw.com/langli) |
| **Twistwise** | A 3D cube solver: paint or scan your cube, then follow the solution one move at a time (iPhone, web) | [twistwise.pages.dev](https://twistwise.pages.dev) |
| **Morgrid** | Energy-market software for grid batteries: live prices, a map of U.S. battery sites, battery plans and backtests (web, iPhone, Apple TV) | [morgrid.com](https://morgrid.com) |
| **Talleaves** | Our store for the outdoors: apparel and goods made to order (web, iPhone) | [Talleaves](https://talleaves.jicsaw.workers.dev) |

## What's in the site

- `/`: the home page.
- `/products`: every product.
- `/moltambo`, `/langli`: each app's support page.
- `/moltambo/privacy`, `/langli/privacy`: each app's privacy policy.
- `/privacy`: the site's own privacy policy.

The app pages are the support and privacy URLs listed on the App Store, so
keep them up.

Product details live in `src/lib/products.ts`. The apps' support and privacy
text lives in `src/lib/apps.ts`. Keep both true to what each product does
today. App icons are in `brand/` as SVG masters with 1024 px PNGs:

```bash
rsvg-convert -w 1024 -h 1024 brand/<app>/<app>-icon.svg -o brand/<app>/<app>-icon-1024.png
```

## Stack

- Next.js 16 (App Router) as a fully static export to `out/`. There is no
  server code; CSS is inlined into each page.
- React 19 and Tailwind CSS v4.
- Served by Cloudflare Workers static assets (`wrangler.jsonc`).

## Develop

```bash
npm ci
npm run dev                                          # http://localhost:3000
npm run typecheck && npm run lint && npm run build   # checks
npm run deploy                                       # build, then wrangler deploy (needs Cloudflare access)
```

## Redirects

jicsaw.com used to be the store that is now Talleaves.
`public/_redirects` sends the old store addresses to Talleaves and keeps
their query strings, so order-email links still work. It also sends
`/energy/*` to morgrid.com. The store's product-image paths
(`/media/*`, `/shop/media/*`) are routed to the store's own Worker, not to
this site. When talleaves.com goes live, point the redirects there.

## Contact

support@jicsaw.com

© Jicsaw LLC. All rights reserved.
