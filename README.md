# Sri Navapasana Raja Murugan Temple – Website (Next.js)

Frontend of the temple's online pooja booking site · version **3.0.2** (see `CHANGELOG.md`).
Backend (Django API): https://github.com/codestobecreated/backend-Sri-Raja-Kuberar

Next.js (App Router) version of the static HTML + Tailwind + JS site. The UI, data and behaviour are unchanged:
every page renders the same markup and runs the same scripts as the original HTML site.

## Run

Start the Django backend first (see the backend repo's README), then:

```bash
npm install
npm run dev      # http://localhost:5173  (development)
npm run build    # production build (all pages prerendered as static)
npm run start    # http://localhost:5173  (production)
```

Demo OTP is **1234** everywhere. Demo booking ID for tracking: **RKDEMO**. Admin: http://localhost:5173/admin

## Structure

| Path | What it is |
|---|---|
| `app/layout.js` | Shared `<head>`: fonts, Tailwind CDN + theme (`tw.js`), Iconify, `style.css`, `data.js`, `app.js` |
| `app/<page>/page.js` | One route per original page (`/poojas`, `/pooja?id=…`, `/temple?id=…` …), with its title/description |
| `app/not-found.js` | The 404 page |
| `legacy/<page>.html` | The original `<body>` markup + page script of each page – edit page content here |
| `components/LegacyPage.js` | Renders a `legacy/*.html` body at build time |
| `public/assets/` | `data.js` (all poojas, temples, products, images), `app.js` (header, footer, helpers), `tw.js` (theme colours), `style.css`, `astro.js`, `calendar.js`, `logo.svg` |
| `public/assets/api.js` | Connects the site to the Django backend (see below) |
| `public/manifest.json`, `public/sw.js` | PWA manifest and service worker |

## URLs

Pages now use clean URLs: `poojas.html` → `/poojas`, `index.html` → `/`. Old `.html` links (bookmarks, shared links,
QR codes) permanently redirect to the new URL, query string included (see `next.config.mjs`).

## Backend connection

`/api/*` is proxied to the Django backend (`BACKEND_URL`, default `http://127.0.0.1:8000`, see `next.config.mjs`).

- Website content comes from the backend (`/api/catalog.js`); `public/assets/data.js` holds the defaults used if the backend is down.
- Bookings, orders, donations, subscriptions, appointments, darshan tickets and event registrations are saved to the
  backend as soon as a page saves them (`public/assets/api.js` hooks the existing `store` helper, so page code is unchanged).
- OTP login is checked by the backend; profile, family profiles and addresses are stored there.
- The `/admin` panel works on all devotees' records when a staff mobile signs in (default `9876543210`, OTP `1234`).

If the backend is not running, the site still works with browser-only storage, as before.
Connect Razorpay/Stripe and a WhatsApp/SMS gateway before going live.

## Deploy

`.github/workflows/deploy.yml` builds the site and deploys it over SSH whenever a version tag is pushed
(or by hand: **Actions → Deploy → Run workflow**). It uses the repository secrets `SSH_HOST`, `SSH_USER`,
`SSH_PRIVATE_KEY` and `DEPLOY_PATH`, and optional repository variables `SSH_PORT` (22), `APP_PORT` (3000)
and `BACKEND_URL` (http://127.0.0.1:8000).

The site goes **straight into `DEPLOY_PATH`** (no release folders). Only files whose content changed are
written, files the site no longer has are removed (tracked in `DEPLOY_PATH/.deploy-manifest`), and anything
else in that folder is left alone. PM2 runs it as `sri-raja-kuberar` on `APP_PORT` and is restarted only when
something changed. The server needs Node.js 20+ and rsync. Point nginx (or your domain) at
`http://127.0.0.1:APP_PORT`.

To release: update `CHANGELOG.md`, commit, then

```bash
git tag -a vX.Y.Z -m "vX.Y.Z"
git push --follow-tags
```
