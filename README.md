# VeloSuite website (velosuite.in)

React + Vite + Tailwind CSS v4 + lucide icons, Source Sans 3 font.
Every page is pre-rendered to plain HTML at build time (vite-react-ssg), so Google and WhatsApp previews work without JavaScript.
Hosted on Cloudflare from GitHub `velosuite-in/velosuite-site`.

## Run it on your computer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # writes the finished site to dist/
npm run preview    # serves dist/ on http://localhost:4173
```

## Cloudflare settings

Build command: `npm run build`
Build output directory: `dist` (Pages) — `wrangler.jsonc` already points to `./dist` (Workers Builds, deploy command `npx wrangler deploy`).
Node version: 20 or newer (set `NODE_VERSION=22` as a build variable if the build fails on an old Node).
Keep `public/_redirects`: it forwards `/dawaji/downloads/*` to the GitHub release (installers are too big for Cloudflare).

## Where things are

| What | File |
| --- | --- |
| Phone, e-mail, prices, version, SHA-256 hashes | `src/config.js` |
| List of apps in the suite | `src/data/apps.js` |
| Routes (URLs) | `src/routes.jsx` |
| Colours, fonts | `src/index.css` (`@theme`) |
| Home page | `src/pages/Home.jsx` |
| Dawaji pages | `src/apps/dawaji/` |
| Screenshots, icons, social image | `public/assets/` |

## New Dawaji release

1. Edit `VERSION`, `RELEASE_NOTES` and the two `HASHES` in `src/config.js`.
2. Commit and push. `public/dawaji/version.json` (the file the desktop app checks) is rebuilt from `config.js` on every build, so never edit it by hand.

## Adding a second app to the suite

1. Add an object to `src/data/apps.js` (name, summary, icon, `href`). The home page list and footer pick it up.
2. Create `src/apps/<slug>/` with its pages and add the routes in `src/routes.jsx` (`/<slug>`, `/<slug>/download`, ...).
3. Add its URLs to `public/sitemap.xml`. Add `/<slug>/downloads/*` redirect lines in `public/_redirects` if it also ships installers.
4. The Apps menu in `src/components/Layout.jsx` lists apps from the registry automatically. The grey product bar under the main bar (Overview, Features, Pricing...) is Dawaji-only; add a similar one for the new app.

## Backend later (the "E" and "M" of MERN)

Cloudflare Pages serves static files, so Express and MongoDB cannot run here. When you need them (licence purchase, a contact form, an admin panel), host the API separately (a small VPS, Render, Railway, or Cloudflare Workers) and call it from this site with `fetch`. The site does not need to change shape to allow that.

## Notes

- URLs are unchanged from the old site. Cloudflare serves folders with a trailing slash, so `/dawaji/download` redirects to `/dawaji/download/` (query strings such as `?ref=bill` are kept).
- The colours and the "V" mark are in `src/index.css` and `src/components/Logo.jsx`. The Dawaji icon and screenshots are the originals.

## Screenshots

The screenshots in `public/assets/shots/` are 2400 px wide (taken from the real app at 2x). When you replace one, give it a new name (for example `billing-v3.webp`) and update the name in `FeatureRows.jsx`, `Home.jsx` and `DawajiHome.jsx`. A new name makes sure browsers and WhatsApp previews do not keep showing the old picture. The same goes for the share images `og-velosuite.png` and `og-dawaji.png`.

## Testimonials

The "What shop owners say" section on the home page stays hidden until `src/data/testimonials.js` has entries. Add only real quotes, with the shop owner's permission (name, shop, city).

## Security headers

`public/_headers` sends HSTS, a Content-Security-Policy, X-Frame-Options DENY, nosniff, a referrer policy and a permissions policy on every page. The site is static: no logins, forms or database. If you ever add a third-party script (analytics, chat widget, a form service), add its address to `script-src` / `connect-src` in the Content-Security-Policy line, or the browser will block it.
