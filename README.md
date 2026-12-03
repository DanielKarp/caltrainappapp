<img src="public/favicon.svg" width="64" height="64" alt="CaltrainAppApp train icon">

# CaltrainAppApp

A deliberately overcooked, red, gradient-soaked Caltrain app directory inspired by [FerryAppApp](https://www.ferryappapp.com/) and [Impeccable’s slop catalog](https://impeccable.style/slop). Built in Astro.

Spawned by [this comment](https://discord.com/channels/1037174936046944297/1242291833745444874/1578113943069524029) in the [Bay Area Transit Discord](https://discord.gg/bayareatranst).

**Live:** https://caltrainappapp.quacksire.workers.dev

## Run locally

Requires Node.js 22.18+.

```sh
npm ci
npm run dev
```

## Check and build

```sh
npm run check
npm run build
npm run preview
```

## Deploy to Cloudflare

Uses Workers Static Assets, with `cloudflare.config.ts` and the official `cf` CLI. No server-side app, database, API keys, or Wrangler configuration are needed.

```sh
cf auth login
npm run deploy
```

To inspect the deployment without uploading: `npm run build && npx cf deploy dist --dry-run`.

## What actually works

- Nine real Caltrain app links, with platform filters and text search.
- Personal favorites saved in localStorage, with a favorites filter.
- Random app discovery, mobile navigation, FAQ accordions, and extra slop mode.
- App submissions open the questionnaire in `.github/ISSUE_TEMPLATE/submit-app.yml`.
- Local app-concept generator and an explicitly canned parody assistant.
- Keyboard focus, reduced-motion support, mobile layouts, and safe rendering of chat text.

The marketing metrics, testimonial, and pricing are satire. No live transit predictions, billing, tracking cookies, or actual AI API are used. This project is independent of Caltrain and the listed apps. App descriptions and platform listings were checked against the linked official websites/App Store listings on December 3, 2026.

The `ws` override keeps the Cloudflare development tooling’s transitive WebSocket dependency on the patched 8.23+ release.

## Analytics

Cloudflare Web Analytics is enabled in production using its public beacon. Development builds omit it. It does not use tracking cookies.

- Host: `caltrainappapp.quacksire.workers.dev`
- Site tag: `af73fcf93c764331a254218cd98c0789`
- View traffic and performance in the account’s Cloudflare Web Analytics dashboard.
- Inspect configuration with `cf rum site-info get af73fcf93c764331a254218cd98c0789`.

The beacon token in the HTML is a public site identifier, not an API credential. If a custom domain is added later, update the analytics site’s hostname to match.
