// The temple's clock. Every date on the site (today, booking cutoffs, panchangam) is Chennai time, whatever the
// time zone of the server or of the devotee's phone. This also keeps the server's HTML and the browser's identical.
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/** A moment as a Date whose local fields (getDate, getHours …) are the Chennai date and time. */
export function templeTime(ms = Date.now()) {
  const s = new Date(ms + IST_OFFSET_MS);
  return new Date(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate(), s.getUTCHours(), s.getUTCMinutes(), s.getUTCSeconds());
}

const two = n => String(n).padStart(2, '0');

/** Date → '2026-12-30' */
export const isoOf = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
/** '2026-12-30' → Date (midnight) */
export const dateOf = iso => new Date(iso + 'T00:00:00');
export const todayIso = () => isoOf(templeTime());

export function addDays(iso, days) {
  const d = dateOf(iso);
  d.setDate(d.getDate() + days);
  return isoOf(d);
}

/** '7:00 AM' → minutes after midnight, or null when the text is not a time ('Daily slots') */
export function minutesOf(time) {
  const m = String(time).match(/(\d+):(\d+)\s*(AM|PM)/i);
  return m ? (+m[1] % 12 + (m[3].toUpperCase() === 'PM' ? 12 : 0)) * 60 + +m[2] : null;
}

/** true when `iso` is today and that time has already passed */
export function timePassed(iso, time) {
  const now = templeTime(), minutes = minutesOf(time);
  return minutes !== null && iso === isoOf(now) && minutes <= now.getHours() * 60 + now.getMinutes();
}
