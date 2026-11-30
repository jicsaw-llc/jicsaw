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

**Where it's served (2026-11-30):** the preview
https://jicsaw-company.jicsaw.workers.dev. jicsaw.com still serves the store
(Talleaves, repo jicsawcompany/talleaves) until it moves to talleaves.com;
then jicsaw.com's routes move here. Until then `wrangler.jsonc` routes only
`jicsaw.com/moltambo*`, `jicsaw.com/langli*` and `jicsaw.com/products/*`
(the apps' App Store support and privacy URLs, and their icons) here; CSS is
inlined (`experimental.inlineCss`) so those pages render without the rest of
the site.

Product facts live in `src/lib/products.ts`, the apps' support and privacy
text in `src/lib/apps.ts`: keep both true to what each product does. App
icons: `brand/` (re-render with `rsvg-convert -w 1024 -h 1024 brand/<app>/<app>-icon.svg -o brand/<app>/<app>-icon-1024.png`).

Commit as the repo owner only: no co-author or tool trailers.
