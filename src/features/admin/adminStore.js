'use client';
import { useStored } from '@/hooks/useStore';
import { readData, saveData } from '@/lib/store/sync';
import { templeTime } from '@/lib/time';

const LOG_LENGTH = 200;
const NONE = [];

/** An admin setting (saved as adm_<key>): [value or null, save] */
export const useSetting = key => [useStored(`adm_${key}`), value => saveData(`adm_${key}`, value)];

/** Adds a line to the activity log in Settings. */
export function logAction(msg) {
  const by = readData('adm_session', null)?.mobile || '-';
  saveData('adm_log', [{ at: templeTime().toLocaleString('en-IN'), by, msg }, ...readData('adm_log', NONE)].slice(0, LOG_LENGTH));
}

/** Changes one booking, order … of any devotee. */
export const updateRecord = (key, id, patch) => saveData(key, readData(key, NONE).map(x => (x.id === id ? { ...x, ...patch } : x)));

/** Paid and not cancelled, for lists and totals: what was refunded is taken off the amount */
export const paidOnly = list => list.filter(x => x.paid && !x.cancelled).map(x => (x.refunded ? { ...x, amount: x.amount - x.refunded } : x));
