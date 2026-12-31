// Turns the website content (from the backend or data/) into what the pages show today: special days are computed
// from the panchangam, and poojas whose date has passed move to their next special day.
import { addDays, dateOf } from './time';
import { specialTypes } from './panchang';

const SPECIAL_DAY_TYPES = {
  Pradosham: { type: 'Pradosham', ta: 'பிரதோஷம்', pooja: 'pradosham-abhishekam' },
  Sashti: { type: 'Sashti', ta: 'சஷ்டி', pooja: 'sashti-abhishekam' },
  Ekadasi: { type: 'Ekadasi', ta: 'ஏகாதசி', pooja: 'kanakadhara-homam' },
  Pournami: { type: 'Pournami', ta: 'பௌர்ணமி', pooja: 'kubera-lakshmi' },
  Amavasai: { type: 'Amavasai', ta: 'அமாவாசை', pooja: 'annadhanam-archana' },
  Kiruthigai: { type: 'Kiruthigai', ta: 'கிருத்திகை', pooja: 'sashti-abhishekam' },
};
const DAYS_AHEAD = 120;
const DAILY_BOOKING_DAYS = 60;

function specialDaysFrom(today, poojas) {
  const days = [], lastSeen = {};
  for (let i = -3; i < DAYS_AHEAD; i++) {
    const date = addDays(today, i);
    // a thithi can touch two or three days: only the first counts
    const add = day => { if (lastSeen[day.type] === undefined || i - lastSeen[day.type] >= 3) { lastSeen[day.type] = i; days.push({ date, ...day }); } };
    specialTypes(dateOf(date)).forEach(type => add(SPECIAL_DAY_TYPES[type]));
  }
  return days.filter(d => poojas.some(p => p.id === d.pooja));
}

function scheduled(pooja, today, specialDays) {
  if (pooja.stopped) return { ...pooja, closed: true }; // admin panel: "Stop booking"
  if (pooja.daily) return { ...pooja, date: today, cutoff: addDays(today, DAILY_BOOKING_DAYS), closed: false };
  if (pooja.date >= today && pooja.cutoff >= today) return { ...pooja, closed: false };
  const next = specialDays.find(d => d.pooja === pooja.id && d.date > today);
  // closed: booking is over and no next date is known – shown last, never as "upcoming"
  return next ? { ...pooja, date: next.date, cutoff: addDays(next.date, -1), closed: false } : { ...pooja, closed: true };
}

/** Questions were saved as [question, answer] before they had a topic and Tamil */
export const faqItem = f => (Array.isArray(f) ? { id: f[0], q: f[0], a: f[1] } : f);

export function buildCatalog(content, today) {
  const specialDays = specialDaysFrom(today, content.POOJAS);
  const poojas = content.POOJAS.map(p => scheduled(p, today, specialDays));
  const site = { ...content.SITE, email: /@example\./.test(content.SITE.email || '') ? '' : content.SITE.email };
  const hasStream = !!site.youtube;
  return {
    today, site, poojas, specialDays, hasStream,
    openPoojas: poojas.filter(p => !p.closed).sort((a, b) => a.date.localeCompare(b.date)),
    temples: content.TEMPLES, priests: content.PRIESTS, subPlans: content.SUB_PLANS,
    productGroups: content.PRODUCT_GROUPS, products: content.PRODUCTS, prasadam: content.PRASADAM,
    donations: content.DONATIONS, membership: content.MEMBERSHIP, events: content.EVENTS,
    mantras: content.MANTRAS, articles: content.ARTICLES, reviews: content.REVIEWS, faqs: content.FAQS.map(faqItem),
    hospital: content.HOSPITAL, dakshinai: content.DAKSHINAI,
  };
}

export const lowestPrice = pooja => Math.min(...pooja.pkgs.map(k => k.price));
export const byId = (list, id) => list.find(x => x.id === id);
