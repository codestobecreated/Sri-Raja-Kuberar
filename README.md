# Sri Navapasana Raja Murugan Temple – Website (Next.js)

Frontend of the temple's online pooja booking site · version **3.0.2** (see `CHANGELOG.md`).
Backend (Django API): https://github.com/codestobecreated/backend-Sri-Raja-Kuberar

Next.js (App Router), React and Tailwind CSS. The content and all bookings are in the Django backend.

## Run

Start the Django backend first (see the backend repo's README), then:

```bash
npm install
npm run dev      # http://localhost:3000  (development)
npm run build    # production build
npm run start    # http://localhost:3000  (production)
```

In development the OTP is **1234** (needs the backend; never works on the live site). Admin: http://localhost:3000/admin

## Structure

```
src/
  app/            Routes only: page title + the feature it shows. (site)/ has the header and footer; admin/ and receipt/ don't
  features/       One folder per area: home, poojas, booking, shop, account, admin … – its page, sections and logic
  components/
    ui/           Basic parts without content: Button, Input, Select, Modal, Table, Icon, toast …
    shared/       Parts used by several features: PoojaCard, BookingCalendar, PageHero, WhatsAppButton …
    layout/       Header, menus, footer; the links are in navigation.js
  hooks/          useUser, useRecords, useCart, useWishlist, useRequest …
  providers/      Website content, language and backend sync for all components
  lib/            Plain functions: dates (Chennai time), panchangam, prices, API calls; store/ = saved data
  data/           Default content (poojas, products, temples …), used when the backend can't be reached
  styles/         globals.css: Tailwind and the site's own classes (theme colours: tailwind.config.mjs)
scripts/build-icons.mjs   Collects the icons in use into components/ui/icons.json (npm run icons)
public/                   Logo, PWA manifest, service worker
```

Import with `@/` (= `src/`): `import { Button } from '@/components/ui'`.

- **New page**: a component in `features/<area>/`, and `app/(site)/<address>/page.jsx` that shows it with its title.
- **Header or footer link**: `components/layout/navigation.js`. **English/Tamil texts**: `data/i18n.js`.
- **Poojas, products, articles**: edit them in the backend's Django admin, not in `data/`.

## URLs

Pages now use clean URLs: `poojas.html` → `/poojas`, `index.html` → `/`. Old `.html` links (bookmarks, shared links,
QR codes) permanently redirect to the new URL, query string included (see `next.config.mjs`).

## Backend connection

`/api/*` is proxied to the Django backend (`BACKEND_URL`, default `http://127.0.0.1:8000`, see `next.config.mjs`).

- Website content comes from the backend (`/api/catalog`, read on the server and refreshed every 30 seconds); `src/data` holds the defaults used if the backend is down.
- Bookings, orders, donations, subscriptions, appointments, darshan tickets and event registrations are saved to the
  backend as soon as a page saves them (`src/lib/store/sync.js`).
- Devotees log in with mobile number or email and a password in a window over the page (`src/features/login`, opened with `showLogin()`); staff log in with an OTP on `/admin`. Both are checked by the backend; profile, family profiles and addresses are stored there.
- The `/admin` panel works on all devotees' records when a staff mobile signs in (development: `9876543210`, OTP `1234`).

If the backend is not running, the site still works with browser-only storage, as before.
Online payment (Razorpay) and courier booking (Shiprocket) are switched on by their keys in the backend's `.env`, see the backend README.

## Hospital site: hospital.<domain>

The hospital is part of this app but has its own address. A request whose host starts with `hospital.` gets the hospital page at `/`
(`src/proxy.js`, `src/lib/sites.js`); any other page there leads to the temple's address. In development open
http://hospital.localhost:3000 (or http://localhost:3000/hospital).

To put it online:

1. DNS: an `A` record `hospital` with the server's IP address.
2. nginx: add `hospital.<domain>` to the `server_name` of the site, which must pass the address on:
   `proxy_set_header Host $host; proxy_set_header X-Forwarded-Proto $scheme;`
3. HTTPS: include the new name in the certificate, for example `certbot --nginx -d <domain> -d www.<domain> -d hospital.<domain>`.
4. When https://hospital.<domain> opens the hospital page, set the repository variable `HOSPITAL_SUBDOMAIN` to `1` and deploy: all links and
   `/hospital` then lead there. Without it the hospital stays at `<domain>/hospital`.

If the backend's `.env` lists `DJANGO_ALLOWED_HOSTS`, add `hospital.<domain>` there (the deploy's default is `*`).

## Deploy

`.github/workflows/deploy.yml` builds the site and deploys it over SSH whenever a version tag is pushed
(or by hand: **Actions → Deploy → Run workflow**). It uses the repository secrets `SSH_HOST`, `SSH_USER`,
`SSH_PRIVATE_KEY` and `DEPLOY_PATH`, and optional repository variables `SSH_PORT` (22), `APP_PORT` (3000)
`BACKEND_URL` (http://127.0.0.1:8000) and `HOSPITAL_SUBDOMAIN` (see above).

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
