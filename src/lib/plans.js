// Subscriptions are paid one month at a time, memberships once (for a year or for life).
// The backend decides all of this itself (temple/rules.py); these are the same rules, to show the right button.
import { addDays, dateOf, isoOf } from './time';

const RENEW_DAYS = 10;

/** The same day n months later, or the last day of a shorter month */
export function addMonths(iso, n) {
  const d = dateOf(iso), lastDay = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return isoOf(new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), lastDay)));
}

/** Until when one more payment made today carries this record; '' = for life */
export function paidUntilAfter(kind, record, today) {
  if (kind === 'members') return record.per === 'year' ? addMonths(today, 12) : '';
  return addMonths(record.paidUntil > today ? record.paidUntil : today, 1);
}

/** Can this subscription be paid now? The next month opens a few days before the paid one ends. */
export const subscriptionDue = (s, today) => !s.cancelled && (!s.paid || !s.paidUntil || s.paidUntil <= addDays(today, RENEW_DAYS));

export const membershipRuns = (m, today) => !!m.paid && !m.cancelled && (m.per !== 'year' || m.paidUntil >= today);
