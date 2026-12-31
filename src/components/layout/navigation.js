// Links of the header, the mobile menu and the footer. `key` is a text in data/i18n.js.
// Each menu entry is a page that exists: { label, ta, text (one line about it), picture (gold icon in public/images/icons), href }
export const ABOUT_LINKS = [
  { label: 'About the Temple', ta: 'கோயில் பற்றி', text: 'The peedam, its practices and mission', picture: 'about', href: '/about' },
  { label: 'Our Temples', ta: 'கோயில்கள்', text: 'History, timings, poojas and photos', picture: 'temples', href: '/temples' },
  { label: 'Donate', ta: 'நன்கொடை', text: 'Annadhanam, goshala and temple works', picture: 'donate', href: '/donate' },
  { label: 'Membership', ta: 'உறுப்பினர்', text: 'Join the peedam family', picture: 'membership', href: '/membership' },
  { label: 'Devotee Reviews', ta: 'பக்தர்களின் கருத்துகள்', text: 'From devotees who booked with us', picture: 'reviews', href: '/reviews' },
  { label: 'FAQ', ta: 'கேள்வி பதில்', text: 'Booking, prasadam and refunds', picture: 'faq', href: '/faq' },
  { label: 'Contact & Directions', ta: 'தொடர்பு', text: 'Call, WhatsApp or visit us', picture: 'track', href: '/contact' },
];

/** Services menu: pages grouped by what the devotee wants to do. icon and art: left and right of the heading; promo: shop strip below the links */
export const SERVICES = [
  {
    title: 'Book & Offer', tamil: 'பூஜை & சேவை', icon: 'lotus', art: 'gopuram',
    links: [
      { label: 'Poojas & Homams', ta: 'பூஜை & ஹோமம்', text: 'In your name, with video proof', picture: 'lamp', href: '/poojas' },
      { label: 'Special Darshan', ta: 'சிறப்பு தரிசனம்', text: 'Reserve a time slot', picture: 'darshan', href: '/darshan' },
      { label: 'Pooja Subscriptions', ta: 'மாத பூஜை', text: 'Archana on every special day', picture: 'subscription', href: '/subscriptions' },
      { label: 'Order Prasadam', ta: 'பிரசாதம்', text: 'Sent to your home', picture: 'prasadam', href: '/prasadam' },
      { label: 'Festivals & Events', ta: 'திருவிழாக்கள்', text: 'Register for a seat', picture: 'events', href: '/events' },
    ],
  },
  {
    title: 'Daily Guidance', tamil: 'பஞ்சாங்கம் & வழிபாடு', icon: 'calendar', art: 'book',
    links: [
      { label: "Today's Panchangam", ta: 'இன்றைய பஞ்சாங்கம்', text: 'Nalla neram, horai and gowri', picture: 'panchangam', href: '/panchangam' },
      { label: 'Special Days Calendar', ta: 'விசேஷ நாட்கள்', text: 'Sashti, Pradosham, Pournami…', picture: 'vel', href: '/calendar' },
      { label: 'Nakshatra Remedies', ta: 'நட்சத்திர பரிகாரம்', text: 'Poojas for your birth star', picture: 'remedies', href: '/remedies' },
      { label: 'Mantras & Slokas', ta: 'மந்திரங்கள்', text: 'Listen and chant along', picture: 'mantras', href: '/mantras' },
      { label: 'Dhyana Maalai', ta: 'தியான மாலை', text: 'Meditation timer and japa count', picture: 'dhyana', href: '/dhyana' },
      { label: 'Articles', ta: 'கட்டுரைகள்', text: 'Temple history and meanings', picture: 'articles', href: '/articles' },
    ],
  },
  {
    title: 'Health & Shop', tamil: 'மருத்துவம் & படைப்புகள்', icon: 'pulse', art: 'cart', promo: true,
    links: [
      { label: 'Viralli Herbal Hospital', ta: 'மூலிகை மருத்துவமனை', text: 'Siddha care and physiotherapy', picture: 'hospital', href: '/hospital' },
      { label: 'Doctor Appointment', ta: 'மருத்துவர் சந்திப்பு', text: 'Pick a date and time', picture: 'doctor', href: '/hospital#appointment' },
      { label: 'Creations (Shop)', ta: 'படைப்புகள்', text: 'Herbal products and temple items', picture: 'shop', href: '/shop' },
      { label: 'Track Pooja', ta: 'பூஜை நிலை', text: 'See where your booking stands', picture: 'track', href: '/track' },
    ],
  },
];

export const MAIN_NAV = [
  { key: 'home', href: '/' },
  { key: 'poojas', href: '/poojas' },
  { key: 'services', services: SERVICES },
  { key: 'live', href: '/live' },
  { key: 'about', links: ABOUT_LINKS },
];

/** Links to show now: the reviews page is left out until the first review is approved; before that devotees reach it from their finished booking */
export const visibleLinks = (links, reviews) => links.filter(l => l.href !== '/reviews' || reviews.length > 0);

export const FOOTER_COLUMNS = [
  {
    title: 'Online Services',
    links: [
      { label: 'Viralli Herbal Hospital', href: '/hospital' },
      { label: 'All E-Poojas', href: '/poojas' },
      { label: 'Special Darshan', href: '/darshan' },
      { label: 'Pooja Subscriptions', href: '/subscriptions' },
      { label: 'Prasadam Order', href: '/prasadam' },
      { label: 'Live Darshan', href: '/live' },
      { label: 'Festivals & Events', href: '/events' },
      { label: 'Track Pooja', href: '/track' },
    ],
  },
  {
    title: 'Spiritual',
    links: [
      { label: "Today's Panchangam", href: '/panchangam' },
      { label: 'Horai & Gowri', href: '/panchangam#horai' },
      { label: 'Monthly Calendar', href: '/calendar' },
      { label: 'Dhyana Maalai', href: '/dhyana' },
      { label: 'Nakshatra Remedies', href: '/remedies' },
      { label: 'Mantras & Slokas', href: '/mantras' },
      { label: 'Articles', href: '/articles' },
      { label: 'Creations (Shop)', href: '/shop' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Refund & Cancellation', href: '/refund-policy' },
      { label: 'Shipping Policy', href: '/shipping-policy' },
    ],
  },
];
