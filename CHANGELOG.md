# Changelog

Versions are git tags (`v1.0.0`, `v2.0.0`, …). See them on GitHub under **Tags / Releases**.
To release a new version: update this file, commit, then
`git tag -a vX.Y.Z -m "vX.Y.Z"` and `git push --follow-tags`.

## v3.0.2 – Deploy straight into the site folder
- The site is deployed directly into `DEPLOY_PATH` instead of `releases/<version>` + `current`.
- Only changed files are uploaded (compared by content); files removed from the site are deleted; other files
  in the folder are not touched. PM2 restarts only when something changed.
- The old `releases/` folder and `current` link are removed on the first deploy of this version.

## v3.0.1 – Deploy fix
- Deploy workflow loads Node.js/PM2 from nvm and the login profile on the server (the first deploy failed with
  "command not found"), and reports clearly when Node.js or PM2 is missing or the site does not answer.
- GitHub Actions updated to `actions/checkout@v5` and `actions/setup-node@v5`.

## v3.0.0 – Next.js website connected to the Django backend
- The site is now a **Next.js** (App Router) app. Every page looks and works as before; page markup and scripts
  live in `legacy/`, shared head/scripts in `app/layout.js`, assets in `public/assets/`.
- **Clean URLs**: `/poojas`, `/pooja?id=…`, `/` … Old `.html` links redirect permanently (query string kept).
- **Django backend** (https://github.com/codestobecreated/backend-Sri-Raja-Kuberar), reached through `/api`:
  website content comes from its database; bookings, orders, donations, subscriptions, appointments,
  darshan tickets and event registrations are saved there; OTP login, profile, family profiles and
  addresses; the `/admin` panel works on all devotees' records for staff numbers; contact form and
  newsletter are stored. Without the backend the site still works with browser storage.
- Service worker no longer caches `/api` or Next.js files, and page requests no longer fail inside it.
- Deploy workflow: version tags build the site and deploy it over SSH with PM2.

## v2.1.0 – Hospital, Creations shop, Panchangam additions (client notes 4–6)
- **Viralli Herbal Hospital** page (hospital.html) with Viralli Herbal Pharma, Viralli Siddha and Physio; Siddha treatments, Moola Valarchi children's care, physiotherapy, appointment request. Listed in the Services menu.
- **Creations** shop with two categories: Siddha & Herbal Products (incl. Mooligai Dhoopam) and Spiritual & Temple Items (Rudraksha malas, Navapashana items, Thiruneer).
- **Yagam Prasadam & Dakshinai** (Rudraksha mala, Thiruneer, prasadam) shipped free for Yagam bookings and Kumbabishekam / homam registrations; shown in admin dispatch.
- Panchangam: Naal Kaati with fasting days, holidays and Panchami specials; colour-coded Subha Horai and Gowri Panchangam; Tharabalam; Subha Muhurtham dates.
- Monthly calendar marks fasting days, holidays, Panchami and Muhurtham; special days are now computed from the panchangam.
- **Dhyana Maalai** page (dhyana.html): meditation timer, Om Saravanabhava japa counter, daily prayers.
- Menu: **Services** is now one big menu with four main menus and their sub-lists – Poojas & Seva, Viralli Herbal Hospital, Creations, Panchangam (nested on mobile). Top bar: Home · E-Poojas · Services · Live Darshan · About (Hospital lives inside Services).
- Mobile header fix: the long temple name no longer pushes the page wider than the phone screen.
- Offline helper no longer shows a false 404 when the server is briefly unreachable; it shows the cached page or an "offline" message.
- **Calendar booking with time slots** (assets/calendar.js):
  - Hospital appointments: pick a date and time; at most **5 patients a day** (one per slot, closed Sundays). Full days show "Full" and can't be booked. Admin › Appointments lists bookings, can cancel, and changes the daily limit.
  - Pooja booking: calendar shows only that pooja's dates with seats left (default 50 per date, set per pooja with `capacity`), booking closes at each date's cutoff, full dates can't be picked; time chosen from the pooja's timings (Special Darshan: daily, 30 per day, 4 times). Past times today are disabled.
- Home page hospital section removed (client request); the Hospital page stays in Services.
- Fix: wishlist and cart badges counted old, removed products; stale items are now dropped so badges match the pages.
- No emojis anywhere: all ~280 emojis and symbol characters replaced with Iconify icons (Lucide, Material Design, Game-icons) loaded from the iconify-icon CDN.
- Hospital sub-menu: General Medicine, Siddha Medicine, Physiotherapy, Brain Development (each opens its section; new General Medicine section; appointment departments match).
- Sample content to confirm with the client: General Medicine list, Gowri table, holidays, Muhurtham dates, hospital timings and treatments, spiritual item prices.

## v2.0.0 – Sri Navapasana Raja Murugan Temple
- Rebranded the whole site to **Sri Navapasana Raja Murugan Temple (Siddhar Peedam)**, North Poonamallee, Chennai 600123 – name, address, phone and map from the Google Maps listing.
- Murugan mantra (ஓம் சரவணபவ), hero text, "யாமிருக்க பயமேன்" quote, Sashti Navapashana Murugan Abhishekam pooja, Murugan mantras.
- Real temple photos from the Google Maps listing (deity, gopuram, tower, sanctum, entrance, construction).
- Shop: 13 Siddha products by Viralli Herbals Pharma (prices are placeholders).
- Home: Special Days, Live streams and Donations now follow Upcoming Poojas; redesigned donation section.
- Hero "Next Maha Pooja" card: taller photo with the deity's face and crown centred.
- Fixes: My Account blank page, offline cache serving old pages, panchangam strip layout.

## v1.0.0 – First release
- HTML + Tailwind + JS temple pooja booking site: 31 devotee pages + 22-section admin panel.
- "Kumkum & Gold" devotional theme, 5-step pooja booking, tracking, darshan QR, shop, donations, panchangam, account.
