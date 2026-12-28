# Chinonye Iyidobi — Portfolio (`iyidobi.com`)

A stateless, zero-database personal portfolio designed as an **Editorial Design Annual** — cool archival cotton paper (`#F6F6F3`) in light mode, **Nocturnal Press Room** (`#0E1013`) in dark mode, paired with `Instrument Serif`, `Public Sans`, and `IBM Plex Mono`.

Built for fast first paint on Nigerian 3G networks and deployed on Cloudflare Workers.

## Architecture

- **Framework:** [React Router v7](https://reactrouter.com/) (SSR on Cloudflare Workers)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + semantic design tokens in `app/app.css` (see `DESIGN.md`)
- **Runtime:** [Cloudflare Workers](https://workers.cloudflare.com/) via `@cloudflare/vite-plugin` and `wrangler.jsonc`
- **Content:** Versioned directly in Git under `app/data/` (`projects.ts`, `books.ts`, `trajectory.ts`, `socials.ts`, `amoled-article.ts`) — zero CMS, zero database
- **Live Feeds:** Real-time, uncached (`no-store`) Lichess ratings/latest game (`@justinr9`) and FC Barcelona all-competitions results via `app/lib/live-feeds.server.ts` and `/api/live-feeds`, with automatic client tab-focus/60s refresh and emergency network-outage fallbacks
- **Contact & Spam Protection:** `/contact` protected by Cloudflare Worker rate limiting (`CONTACT_LIMITER`), optional Cloudflare Turnstile verification, and ZeptoMail HTTPS API delivery
- **Brand Assets:** Real WebP plates in `public/work/`, book covers in `public/books/`, and custom Open Graph cards in `public/og/`

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Broadsheet hero, featured plates, and Off-Duty colophon (Culer Corner, Reading Log, Live Chess, Stack) |
| `/work` | Chapter I (4 dedicated product case studies) + Chapter II (expandable Systems, AI & Hardware Lab spec sheets) |
| `/work/:slug` | Case study monographs (`jfm`, `medix`, `solar-sizer`, `native-grill`) |
| `/writing` | Technical essays & 1.6M+ Quora archive |
| `/writing/amoled-dsc-forensics` | *The 36°C Wallpaper Bug* — AMOLED VESA DSC 1.1 kernel forensics postmortem |
| `/contact` | Inquiry form (Turnstile + rate limiter + ZeptoMail) and verified channels |
| `/robots.txt`, `/sitemap.xml` | Generated dynamically |

## Local Development

```bash
npm install
npm run dev
```

For full verification (Wrangler types, React Router typegen, TypeScript, UI/privacy lint check, and production build):

```bash
npm run verify
```

To preview the production Worker locally:

```bash
npx wrangler dev --port 8788 --local
```

## Environment Variables & Secrets

See `.env.example`. For local Worker testing, put secrets in `.dev.vars` (git-ignored). For production, configure via Wrangler:

```bash
wrangler secret put ZEPTO_API_TOKEN
wrangler secret put TURNSTILE_SECRET_KEY
```

Client-side optional build variables:
- `VITE_TURNSTILE_SITE_KEY` — enables the Turnstile widget on `/contact`
- `VITE_PAYSTACK_PUBLIC_KEY` — enables Paystack Inline checkout in the "Buy me a jersey" modal (falls back cleanly to WhatsApp/email pledge when unset)

## Deployment

```bash
npm run deploy
```

`npm run deploy` runs `npm run verify` followed by `wrangler deploy`. Attach `iyidobi.com` (and `www.iyidobi.com`) as custom domains in the Cloudflare dashboard.

## Updating Content

All portfolio data lives in `app/data/`:
- Projects & Lab specs: `app/data/projects.ts`
- Reading log (current & recent books): `app/data/books.ts`
- Academic/engineering timeline: `app/data/trajectory.ts`
- Social links: `app/data/socials.ts`
- Long-form essay data: `app/data/amoled-article.ts`

## License

© 2026 Chinonye Iyidobi. All rights reserved.
