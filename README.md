# Bluluma Site Template

Starting point for every new client website built by Bluluma Design / Sonykun Design / SwiftLift / SwiftSite / Shinya.

Stack (fixed — don't swap): TanStack Start (SSR) + React 19 + Tailwind 4 → Cloudflare Workers. bun.lock committed.

## New site in 5 steps
1. Copy this repo into a new repo named `<slug>` (slug = repo = Worker name).
2. Edit `src/lib/site.ts` (SITE_URL = `https://<slug>.designpreview.dev`, name, BUILT_BY, home description, `PREVIEW_EXPIRES` = today + 14 days) and `wrangler.jsonc` `name`.
3. Build pages from the approved Claude Design file. Photos go in `/images-src/` (full-res); the build writes `/public/images/*.webp` (low-res while `PREVIEW_MODE = true`).
4. `bun install && bun run build`.
5. Cloudflare → Workers → Import repo → deploy command `npx wrangler deploy` → custom domain `<slug>.designpreview.dev`.

See `CLAUDE.md` for the rules.

## Go live
Set `PREVIEW_MODE = false` and SITE_URL to the client domain, then rebuild — full-res photos, no preview footer line, indexable.
