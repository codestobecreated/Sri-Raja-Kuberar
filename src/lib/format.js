import { dateOf, isoOf, templeTime } from './time';

export const rupee = n => '₹' + Number(n).toLocaleString('en-IN');

const DAY_MONTH_YEAR = { day: 'numeric', month: 'short', year: 'numeric' };

/** '2026-12-30' (or a Date) → '30 Dec 2026' */
export function formatDate(value, options = DAY_MONTH_YEAR) {
  const d = value instanceof Date ? value : String(value).length === 10 ? dateOf(value) : new Date(value);
  return d.toLocaleDateString('en-IN', options);
}

/** A saved moment ('2026-12-30T04:12:00.000Z') → Chennai date */
export const formatMoment = (iso, options = DAY_MONTH_YEAR) => templeTime(Date.parse(iso)).toLocaleDateString('en-IN', options);
export const formatMomentWithTime = iso => templeTime(Date.parse(iso)).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
/** Chennai day ('2026-12-30') on which a record was created */
export const dayOfMoment = iso => isoOf(templeTime(Date.parse(iso)));

/** '30' and 'Dec', for the date badges */
export const dayAndMonth = iso => {
  const d = dateOf(iso);
  return { day: d.getDate(), month: d.toLocaleDateString('en', { month: 'short' }) };
};

export const percentOff = (price, mrp) => Math.round((1 - price / mrp) * 100);
export const sumOf = (list, key) => list.reduce((total, x) => total + (+x[key] || 0), 0);

export const digitsOf = v => String(v ?? '').replace(/\D/g, '');
export const isValidMobile = m => /^\+?\d{10,13}$/.test(String(m).replace(/[\s-]/g, ''));

export const isPin = v => /^\d{6}$/.test(String(v).trim());

/** New request number: RK2612301234 */
export const newId = (prefix = 'RK') => prefix + new Date().toISOString().slice(2, 10).replace(/-/g, '') + Math.floor(1000 + Math.random() * 9000);
