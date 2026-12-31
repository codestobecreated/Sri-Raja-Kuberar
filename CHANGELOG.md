# Changelog

Versions are git tags (`v1.0.0`, `v2.0.0`, …). See them on GitHub under **Tags / Releases**.
To release a new version: update this file, commit, then
`git tag -a vX.Y.Z -m "vX.Y.Z"` and `git push --follow-tags`.

## v4.5.0 – Footer
- Facebook, Instagram, YouTube and WhatsApp icons in place of the install button. An icon without an address (`social` in the site details) can't be clicked.
- "Developed by EC4You" at the bottom right.

## v4.4.0 – Admin panel that does what it shows
- Poojas: staff change prices, the date and the last day to book, and stop or open booking. Products: price, MRP, stock, hide or show. Both are on the website
  within a minute (needs backend 2.4.0).
- New: Enquiries (messages from the Contact page, newsletter addresses) and Event registrations.
- Payments & Reports: every payment received between two dates with its Razorpay ID, refunds taken off, as a CSV.
- Coupons made in the admin panel now work in the booking form, and ended ones no longer do.
- Taken out because they changed nothing: notification templates, roles, gateway settings, panchangam override, file uploads for temples.

## v4.3.0 – Donation receipts, complete policies
- Donations and annadhanam sponsorship: PAN and address are required, and the receipt opens right after paying. It carries the trust's PAN and 80G
  approval once they are entered under Admin → Settings → Trust details; before that it does not mention 80G.
- Admin, Donations: the register can be downloaded with what the yearly statement (Form 113) needs, by financial year.
- Policies: numbered sections, cancellation times for every service, who pays the courier for a return, grievance officer, consent and storage of details.

## v4.2.0 – Devotee reviews (needs backend 2.2.0)
- Reviews page: new design in Tamil and English. Devotees can write a review for a paid pooja, darshan or order that is over, from the page itself,
  the tracking page or My Account; without login by request ID and mobile number.
- Admin panel, Reviews: "Show on website", "Hide" and "Reply" now change what visitors see. Before, they changed nothing on the website.
- A pooja's page shows the reviews of that pooja only.
- Policies: four pages of their own in Tamil and English, `/terms`, `/privacy-policy`, `/refund-policy` and `/shipping-policy`. `/policy?p=…` leads to them.

## v4.1.0 – Refunds (needs backend 2.1.0)
- Refunds show in the admin panel, on the tracking page, in My Account and on the receipt; totals in the admin panel leave them out.

## v4.0.0 – New design in Tamil and English (needs backend 2.0.0)
- Deploy: files the site still needs are no longer removed.
- Login, sign-up and forgotten password open in a window over the page; afterwards the devotee is still on the same page. `/login` and `/signup` keep working.
- Admin, Shiprocket: "Print label", pickup day and the parcel's last status for shop orders and prasadam; a courier cancelled in Shiprocket can be booked again.
- Paying again shows an earlier payment as received if the website had missed it, instead of opening the payment once more.
- Live Darshan: new design in Tamil and English. Streams entered in the admin panel (Live) are now shown: announced, running and as recordings; before,
  they were saved but never appeared. The home page always has a Live Darshan section, which shows the same stream: it plays while that section is on screen, with sound after the visitor's first tap. YouTube is loaded only after a click.
- Accounts with a password: `/login` and `/signup` in the new design (temple photo beside the form), forgotten password with a code by email,
  "Remember me". Photo ID proof is optional and only its last 4 characters are asked for. Needs migration `0027` of the backend.
- My Account: new design in Tamil and English. Bookings show darshan tickets and event seats too, with payment and stages; family and addresses can be
  changed; profile, email and password have their own part. Figures and promises that nothing stood behind (friends joined, reminders) are gone.
- Logging out, or a login that has ended, removes the account's data from the browser. The wishlist opens without logging in.
- Tracking page: new design in Tamil and English. It shows this device's poojas, orders, darshan tickets and event seats at once; a request made
  elsewhere is found by its ID and mobile number.
- A member's discount is taken from the price of every pooja, shown while booking. It needs migration `0025` of the backend.
- Membership page: new design in Tamil and English. Plan and form are on the page, without a dialog before payment; nakshatra and birthday can be given for the archana.
- FAQ page: new design in Tamil and English, 19 questions by topic, search in both languages. Questions are objects now (`src/data/help.js`);
  the earlier `[question, answer]` pairs still work.
- Contact form: a thank-you email goes to devotees who give an email address (backend setting `GMAIL_APP_PASSWORD`).
- Contact page: new design in Tamil and English. A message that can't be sent is offered on WhatsApp with the same words.
  Phone, email and address on the left; the subject is chosen from a drop-down list (`Dropdown`).
- Temples pages: new design in Tamil and English (backend migration `0019`). Address, hours, map and photos of the peedam no longer appear on the page of
  another temple; `address`, `mapUrl` and `hours` can be set for each. Priests are shown once they have real photos. The virtual tour is gone.
  Picture of Goddess Varahi for the Salem temple (`public/images/temple/varahi.webp`, backend migration `0020`).
- About page: new design in Tamil and English, the next Sashti, Kiruthigai and festival, timings and address. The history comes from the backend
  (`history`, `history_ta`, migration `0018`).
- The address of an article, pooja, product or temple is made from its title (`/articles/…`, `/poojas/kubera-lakshmi-pooja`, `/shop/…`, `/temples/…`)
  and follows it when the title is changed in the backend. Addresses from earlier titles and `/pooja?id=…`, `/product?id=…`, `/temple?id=…`, `/article?id=…` lead to the present one.
- Articles: every article has a text of its own in Tamil and English (backend migration `0017`); before, all four showed the same paragraphs.
  New list and reading page, the pooja that belongs to the article, and the reading time (from the real length) once a text takes 2 minutes or more.
- Mantras & Slokas page: every mantra in Tamil letters, with English reading and meaning (backend migration `0016`), repeats 1, 3, 11 or 108 times.
  The made-up lengths are gone; the audio field in the admin panel, which stored nothing, now shows whether there is a recording.
- Dhyana Maalai page: meditation timer and japa counter in one panel with tabs (`#japam`), steps of the daily routine open them, Tamil texts (`data/dhyana.js`).
  The timer goes by the clock, so it stays right when a phone slows the page down, and keeps the screen on.
- Nakshatra Remedies page: one question (choose the star, or find it from the birth date, also without the time) with the answer next to it, rasi and padam, next days of the star, Tamil texts.
  The presiding deities were wrong and are corrected (`data/remedies.js`). The monthly reminder button is gone: nothing sent those reminders.
- Subscriptions and memberships are paid online with Razorpay (backend migration `0014`). A subscription is paid one month at a time; the next month is paid under
  "Your subscriptions" on `/subscriptions` or in My Account from 10 days before the paid month ends. New list "Memberships" and "Paid until" in the admin panel.
  Texts about payment follow whether online payment is on.
- Pooja Subscriptions page: plans with their next dates and the form side by side, Tamil texts (backend migration `0012`). The saved next date is now a day of the chosen plan.
- Events page: large event cards, Tamil texts and photos (backend migrations `0011`, `0013`), errors inside the registration form, list of Murugan festival days (`FESTIVALS` in `data/almanac.js`).
- Special Darshan is booked only on `/darshan`; the pooja of the same name is gone and its old addresses lead there.
- Special Darshan page: ticket, persons, day and time on one page, places left per time, Tamil texts. "Block a date" in the admin panel now really closes the day.
- Donate page: the cause is chosen by its photo in the donation form, annadhanam by date has a complete form of its own, errors next to the button, Tamil texts
  and photos (backend migrations `0009`, `0010`). The "request sent" and payment dialogs of all forms are in Tamil too.
- Monthly calendar: a wall calendar with Tamil dates; the chosen day shows its details, its pooja and a link to its panchangam (`/panchangam?date=`).
- Panchangam: thithi, nakshatra, sunrise and sunset are now calculated precisely (`lib/sky.js`), with the time each ends. Before, the nakshatra was
  wrong every day and the thithi on about 4 days in 10. **Special days, and the pooja dates that follow them, move by a day where they were wrong.**
  Pradosham and Sashti go by the thithi at sunset. Corrected Gowri table. The remedy finder uses the time of birth.
- Panchangam page: the day as a calendar leaf with the Tamil date, tabs and date in a bar that stays below the header, the current horai and
  Gowri part marked, coming special days, Tamil texts.
- Hospital: its own site at `hospital.<domain>` with its own header, footer, title and icon (`HOSPITAL_SUBDOMAIN`, see the README; `/hospital` until then).
  New page design with Tamil texts (backend migration `0007`), one appointment form with clear messages, address and map, and a booking bar on phones.
  The chosen language is shared by both addresses; the offline worker lets the browser follow redirects.
- Creations, product page and cart: product groups and kinds in a bar that stays below the header, one product card on every page, 4:3 photos stored
  in `public/images/products`, a buy bar on phones, form errors next to the button, Tamil labels (backend migration `0005`).
- Order Prasadam: clear contents and delivery notes, quantity on the card, Tamil texts and photos (backend migrations `0006`, `0008`); an item without a photo shows the
  prasadam icon, also in the cart.
- E-Poojas list: the poojas come first, with search and filters in one row (folded on phones) that stays below the header while the poojas scroll. Pooja page: 16:9 photo, plain sections, and a booking
  form that stays in view with its price and button; on phones a bar at the bottom leads to it. A pooja without an open date asks for the next one on
  WhatsApp. Both pages, the calendar and the booking errors are in Tamil too. Priest photos are shown once there are real ones.
- Home hero: temple tower at dusk with the mandala turning behind it the temple's own Murugan (`murugan-cutout.webp`, cut out of the photo) in front of it, and the next pooja's time and countdown in a strip below (`public/images/temple/hero-*.webp`);
  pictures for homam, aarti, Pradosham, Kubera Lakshmi, annadhanam and special darshan in `public/images/pooja` (backend migrations `0003`, `0004`); one font, Anek Tamil,
  for Tamil and English on every page; line drawing of temple towers below the booking steps.
- Own gold temple icons (`public/images/icons`, `PictureIcon`) in the quick links on the home page, both menus, the subscription plans and the About page.
- Home page: one card shape, 16:9 photos everywhere (products keep 4:3), headings and steps in Tamil too, plain backgrounds and icons
  only where they help. The pooja card is the same on every page.
- Shorter home page: quick links with today's times, poojas first, smaller cards and less empty space, wishlist and cart buttons on products; on phones the poojas
  are swiped sideways and a bar at the bottom holds Donate, Panchangam, Book, WhatsApp and Call.
- The peedam's own logo in the header, footer, receipts, admin panel, browser tab and installed app.
- Gold headings no longer cut tall Tamil letters. The turning mandala is a picture (`public/images/temple/mandala.webp`).
- Home hero with a faint photo of the temple tower, a mandala turning in the top right corner and an arch edge; one plain dark top section on all other pages, and a dark green one of its own for the hospital; home sections alternate two background tones; own
  temple icons (`components/ui/templeArt.js`); special days slide in a loop; the Services menu lists pages by purpose, with the next pooja and a link to the shop.
- Pay online with Razorpay and book Shiprocket couriers for shop orders and prasadam from `/admin`, once the backend has the keys. The booking
  form asks for the state, and devotees get a link to follow the parcel.
- Temple photos are stored in `public/images/temple` (the Google links had expired). The site runs on port 3000 in development.
- The whole site is now React components in `src/` (see the README). `legacy/*.html` and the old scripts are gone; same
  design, addresses and saved data. Pages are rendered on the server in the chosen language, links no longer reload the page,
  and Tailwind, icons and Chart.js are bundled instead of loaded from other sites.
- The admin panel no longer claims that a WhatsApp/SMS message was sent when a status changes.
- Booking, shop, donation, darshan, event and subscription forms create a request and send it on WhatsApp. The
  simulated payment is gone; receipts say "Not paid" until staff mark the record paid in `/admin`.
- Past poojas are no longer shown as upcoming; daily poojas take bookings for the next 60 days.
- "Live" is shown only when `SITE.youtube` is set. Sample reviews, numbers, letter and demo booking removed.
- Tamil headline fits small phones; nakshatra and rasi lists are bilingual; missing photos show a drawing.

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
