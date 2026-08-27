# Speedy Crews Junk Removal — speedycrewsjunkremoval.com

React 18 + Vite + CSS Modules marketing site for Speedy Crews Junk Removal (Santa Ana, CA).

## Local setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Connect the `servicepros714/speedycrewsjunkremoval.com` GitHub repo
- Connect custom domain `speedycrewsjunkremoval.com` via Cloudflare DNS after the first deploy

## Structure

- `src/data/business.js` — all business info (name, phone, services, pricing, reviews, FAQ). Edit this file to update site content.
- `src/components/` — shared sections (Hero, Services, Pricing, etc.) and the canonical `/get-estimate` wizard.
- `src/pages/` — route-level pages (Home, Estimate, Contact).
