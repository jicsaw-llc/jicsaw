# jicsaw.com

Jicsaw LLC's company site: what the company makes (Morgrid, Talleaves,
Twistwise, Moltambo, Langli), and the support and privacy pages for the
Moltambo and Langli iPhone apps (`/moltambo`, `/moltambo/privacy`, `/langli`,
`/langli/privacy`: the URLs given to App Store Connect).

Next.js 16 static export (`out/`), served from Cloudflare Workers static
assets (`wrangler.jsonc`, Worker `jicsaw-company`).

```bash
npm ci
npm run dev
npm run typecheck && npm run lint && npm run build
npm run deploy        # build + wrangler deploy
```

**Where it's served (2026-12-01):** all of jicsaw.com (route `jicsaw.com/*`;
preview https://jicsaw-company.jicsaw.workers.dev). jicsaw.com used to be the
store, now Talleaves (repo jicsawcompany/talleaves):

- `public/_redirects` sends the old store pages (`/product/*`, `/men`,
  `/order/*`, the order emails' cancel links...) to the Talleaves site, query
  strings kept, and `/energy/*` to morgrid.com. They point at the Talleaves
  preview, talleaves.jicsaw.workers.dev; switch them to https://talleaves.com
  once that domain is set up.
- `jicsaw.com/media/*` and `jicsaw.com/shop/media/*` stay routed to the old
  store Worker `jicsaw-shop` (the product-image proxy that Stripe pages and
  order emails load), and `www.jicsaw.com/*` too, which 308s to the apex.
  Retire them once the backend's `POD_MEDIA_BASE` is talleaves.com.

Product facts live in `src/lib/products.ts`, the apps' support and privacy
text in `src/lib/apps.ts`: keep both true to what each product does. App
icons: `brand/` (re-render with `rsvg-convert -w 1024 -h 1024 brand/<app>/<app>-icon.svg -o brand/<app>/<app>-icon-1024.png`).

Commit as the repo owner only: no co-author or tool trailers.
