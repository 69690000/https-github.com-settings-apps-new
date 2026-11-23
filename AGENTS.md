# Notes for agents

## What this app is

Single-page React portfolio (Vite dev server). No backend, no database.
Content lives in `src/data/portfolio.js`; components in `src/components/`;
all styles in `src/styles.css`.

## How it runs in the Base44 sandbox

- `docker-compose.base44.yml` runs `node:22` with the repo bind-mounted at `/app`
  and dependencies installed into the `node_modules` Docker volume on startup.
  There is no build step in dev — never bake a production build.
- Host port `3000` maps to Vite's `5173`. The preview always goes through
  `http://localhost:3000/`.
- Vite's `allowedHosts` is extended in `vite.config.js` **only** when
  `BASE44_PREVIEW_MODE === "1"`, using `BASE44_PUBLIC_HOST_SUFFIX` (origin) and
  `.${BASE44_SANDBOX_HOST_DOMAIN}` (Host header). Unset → Vite's default checks.
- Startup install is slow on a cold volume (`start_period: 90s` on the healthcheck).

## Verify

- Boot: `docker compose -f docker-compose.base44.yml up -d --build`, then
  `curl -s http://localhost:3000/` should return the HTML shell with
  `/src/main.jsx`.
- Build sanity: `docker compose -f docker-compose.base44.yml exec -T web npm run build`.
