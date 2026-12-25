# Lumenix Global Sourcing website

React + TypeScript + Vite, statically generated with `vite-react-ssg` for crawlable HTML on every route. Deployed to the existing `lumenix` Vercel project.

## Commands

- `npm run dev` — local development server; forwards Vite host/port arguments.
- `npm run build` — fetch/optimise public brand images, type-check, generate all static routes, and create `404.html`.
- `npm run preview` — serve the production build locally.
- `npm run test:browser` — Playwright checks against a running build on port 7100.
- `npm run verify:build` — static HTML, metadata, link, image, and excluded-content checks.

## Deployment

`vercel.json` sets the Vite build, `dist` output, trailing-slash behaviour, the www-to-apex redirect, asset caching, security headers, and the static 404 fallback. The Vercel build downloads only the existing public Lumenix brand and industrial images; no client-project files are included.
