// Keeps this browser's data in step with the Django backend:
//  • records (bookings, orders …) are sent whenever they change, and merged with the backend's when a page opens,
//  • profile, family and addresses are stored on the devotee's account after login,
//  • admin settings (adm_*) are stored on the backend; staff work on all devotees' records in /admin.
// If the backend can't be reached, everything keeps working with this browser's storage only.
import { apiGet, apiPost } from '../api';
import { getLocal, removeLocal, setLocal, notify } from './local';

export const RECORD_KEYS = ['bookings', 'orders', 'donations', 'subs', 'members', 'appointments', 'darshan', 'eventRegs'];
const PROFILE_KEYS = ['user', 'family', 'addresses'];
const ADMIN_PREFIX = 'adm_';
const LOCAL_ONLY_SETTINGS = ['session'];
const EMPTY = [];
// what belongs to an account in this browser; the cart and the wishlist stay with the browser
const ACCOUNT_KEYS = [...RECORD_KEYS, ...PROFILE_KEYS, 'refCode', 'syncSkip'];

let server = null;      // last state from the backend; null → not reachable
let checked = false;    // has the backend been asked at least once?
let adminRecords = null; // all devotees' records while staff use /admin
let adminOpen = false;  // is /admin on screen? (it can be left before the backend has answered)
let otpMobile = '';
let changes = 0;        // counts local writes, to spot a state answer that is already out of date
const confirmed = {};   // what the backend has saved: record key → { id: JSON }
const running = new Set();

const post = (path, data) => {
  if (!server) return Promise.resolve(null);
  const sending = apiPost(path, data).then(r => r.data).finally(() => running.delete(sending));
  running.add(sending);
  return sending;
};

const byIdAsJson = list => Object.fromEntries((Array.isArray(list) ? list : []).filter(x => x?.id).map(x => [x.id, JSON.stringify(x)]));

// Records the backend refused (they belong to someone else) are not offered again from this browser.
const refused = () => getLocal('syncSkip', EMPTY);

/** Sends what changed since the backend last confirmed this list. A failed request goes out with the next save. */
async function sendChanges(key, list) {
  const before = confirmed[key] || (confirmed[key] = {}), now = byIdAsJson(list), skip = refused();
  const upsert = list.filter(x => x?.id && !skip.includes(x.id) && before[x.id] !== now[x.id]);
  const removed = Object.keys(before).filter(id => !(id in now));
  if (!upsert.length && !removed.length) return;
  const res = await post(`records/${key}`, { upsert, delete: removed });
  if (!res?.ok) return;
  const saved = confirmed[key] || (confirmed[key] = {});
  (res.saved || []).forEach(id => { saved[id] = now[id]; });
  removed.forEach(id => { delete saved[id]; });
  if (res.rejected?.length) setLocal('syncSkip', [...new Set([...refused(), ...res.rejected])].slice(-500));
}

function applySettings(settings) {
  Object.entries(settings || {}).forEach(([k, v]) => setLocal(ADMIN_PREFIX + k, v));
}

/** Nothing of a devotee's account stays on a shared phone or computer after they are signed out. */
function clearAccount() {
  ACCOUNT_KEYS.forEach(removeLocal);
  RECORD_KEYS.forEach(key => { confirmed[key] = {}; });
}

function applyState(state) {
  server = state;
  const known = getLocal('user', null);
  if (known?.guest === false && (!state.auth?.devotee || (known.login && known.login !== state.auth.mobile))) clearAccount(); // the login has ended, or somebody else is signed in now
  applySettings(state.settings);
  if (Object.keys(state.events || {}).length) setLocal('events', { ...getLocal('events', {}), ...state.events });
  const profile = state.profile || {};
  if (state.auth?.devotee) {
    if (profile.user) setLocal('user', { ...(getLocal('user', null) || {}), ...profile.user });
    for (const key of ['family', 'addresses']) {
      const remote = profile[key] || [], local = getLocal(key, EMPTY);
      if (remote.length || !local.length) setLocal(key, remote); else post('profile', { key, value: local });
    }
  }
  for (const key of RECORD_KEYS) {
    const remote = state.records?.[key] || [], ids = new Set(remote.map(x => x.id));
    const merged = [...getLocal(key, EMPTY).filter(x => x?.id && !ids.has(x.id)), ...remote];
    confirmed[key] = byIdAsJson(remote);
    setLocal(key, merged);
    sendChanges(key, merged); // records saved here before the backend knew them
  }
}

/** Asks the backend for this visitor's session, records and the places taken. Runs when a page opens. */
export async function refreshState() {
  if (adminRecords) return;
  await Promise.allSettled([...running]);
  const startedAt = changes;
  const { data } = await apiGet('state');
  if (adminRecords) return;
  if (startedAt !== changes) return refreshState(); // something was saved meanwhile: this answer is out of date
  if (data?.auth) applyState(data); else server = null;
  checked = true;
  notify();
}

// ---------- reading and saving ----------
export const readData = (key, fallback) => (adminRecords && RECORD_KEYS.includes(key) ? adminRecords[key] || fallback : getLocal(key, fallback));

export function saveData(key, value) {
  changes++;
  if (adminRecords && RECORD_KEYS.includes(key)) {
    adminRecords = { ...adminRecords, [key]: value };
    sendChanges(key, value);
    return notify();
  }
  setLocal(key, value);
  if (!server) return;
  if (RECORD_KEYS.includes(key)) sendChanges(key, value);
  else if (PROFILE_KEYS.includes(key)) server.auth.devotee && post('profile', { key, value });
  else if (key.startsWith(ADMIN_PREFIX) && !LOCAL_ONLY_SETTINGS.includes(key.slice(ADMIN_PREFIX.length))) post('settings', { key: key.slice(ADMIN_PREFIX.length), value });
}

const COULD_NOT_SAVE = 'This request could not be saved. Please try again.';

/** Saves a new unpaid request (booking, order …). → { item } with the backend's own amount, or { error } to show */
export async function submitRequest(key, item) {
  changes++;
  const res = await post(`records/${key}`, { upsert: [item], delete: [] });
  if (res?.ok && res.rejected?.includes(item.id)) return { error: res.errors?.[item.id] || COULD_NOT_SAVE };
  let saved = { ...item, paid: false }; // backend not reachable: kept here, the devotee still sends it on WhatsApp
  if (res?.ok) {
    saved = res.items?.[item.id] || item;
    (confirmed[key] || (confirmed[key] = {}))[item.id] = JSON.stringify(saved);
    markTaken(key, saved);
  }
  saveData(key, [saved, ...readData(key, EMPTY).filter(x => x.id !== saved.id)]);
  return { item: saved };
}

/** Takes over a record the backend changed itself (paid online, sent by courier). */
export function putServerRecord(key, item) {
  changes++;
  (confirmed[key] || (confirmed[key] = {}))[item.id] = JSON.stringify(item);
  const list = readData(key, EMPTY).map(x => (x.id === item.id ? item : x));
  if (adminRecords) { adminRecords = { ...adminRecords, [key]: list }; notify(); } else setLocal(key, list);
}

const OFF = { pay: false, ship: false };
/** Which online services the backend has keys for: { pay, ship } */
export const online = () => server?.online || OFF;

/** { plan, off } while this visitor's membership runs: percent off every pooja; else null */
export const memberOffer = () => server?.member || null;

// ---------- reviews ----------
const NO_REVIEWS = { open: [], mine: [] };
/** open: this visitor's finished bookings without a review; mine: what they have written, with its state */
export const ownReviews = () => server?.reviews || NO_REVIEWS;
/** A booking made elsewhere, by its ID and mobile number → { ok, item } or { error }; null when the backend can't be reached */
export const findReviewable = (id, mobile) => apiPost('reviews/find', { id: id.trim(), mobile }).then(r => r.data);

/** item: from ownReviews().open or findReviewable (then with its mobile number) */
export async function writeReview(item, { name, city, rating, text }) {
  const { data } = await apiPost('reviews/write', { id: item.id, mobile: item.mobile, name, city, rating, text });
  if (data?.ok && server) {
    const { open, mine } = ownReviews();
    const { mobile, ...about } = item;
    server = { ...server, reviews: { open: open.filter(x => x.id !== item.id), mine: [{ ...about, state: 'waiting', rating, text, reply: '' }, ...mine] } };
    notify();
  }
  return data;
}

/** Staff → all reviews, or null */
export const allReviews = () => apiGet('admin/reviews').then(r => (r.data?.ok ? r.data.reviews : null));
/** Staff: patch is { state } or { reply } → the saved review, or null */
export const changeReview = (id, patch) => apiPost('admin/reviews/change', { id, ...patch }).then(r => (r.data?.ok ? r.data.review : null));

// ---------- admin panel: website content and enquiries ----------
const staffGet = path => apiGet(path).then(r => (r.data?.ok ? r.data : null));
/** Staff → { POOJAS, PRODUCTS } with the hidden ones, or null */
export const staffCatalog = () => staffGet('admin/catalog');
/** → { ok, item } or { ok: false, error } */
export const changeStaffCatalog = (collection, id, patch) => apiPost('admin/catalog/change', { collection, id, patch }).then(r => r.data);
/** Staff → { enquiries, newsletter }, or null */
export const staffEnquiries = () => staffGet('admin/enquiries');
/** → the saved enquiry, or null */
export const changeEnquiry = (id, answered) => apiPost('admin/enquiries/change', { id, answered }).then(r => (r.data?.ok ? r.data.enquiry : null));

// ---------- places taken, counted by the backend for all devotees ----------
/** `what`: 'pooja|2026-12-30', 'day|slot' … → number (bookings, darshan), true/false (appointments), null when unknown */
export function placesTaken(key, what) {
  const taken = server?.seats?.[key];
  if (!taken) return null;
  return Array.isArray(taken) ? taken.includes(what) : taken[what] || 0;
}
export const appointmentsOn = day => server?.seats?.appointments?.filter(x => x.startsWith(`${day}|`)).length || 0;

function markTaken(key, item) {
  const seats = server?.seats;
  if (!seats?.[key]) return;
  const add = (what, n) => { seats[key] = { ...seats[key], [what]: (seats[key][what] || 0) + n }; };
  if (key === 'bookings') add(`${item.pooja}|${item.date}`, 1);
  if (key === 'darshan') add(`${item.date}|${item.slot}`, +item.persons || 1);
  if (key === 'appointments') seats[key] = [...seats[key], `${item.date}|${item.time}`];
}

// ---------- account: password login ----------
/** what: 'signup' | 'login' | 'forgot' | 'reset' | 'credentials' → '' or an error code (texts: features/login/messages.js) */
export async function account(what, data) {
  changes++;
  const res = await apiPost(`auth/${what}`, data);
  if (!res.data?.ok) return (typeof res.data?.error === 'string' && res.data.error) || 'offline';
  if (res.data.state) {
    changes++; // an answer to refreshState that was asked before this is out of date
    applyState(res.data.state);
    checked = true;
    notify();
  }
  return '';
}

/** → false when the backend can't be reached: the devotee is still signed in then */
export async function signOut() {
  await Promise.allSettled([...running]);
  const { data } = await apiPost('auth/logout', {});
  if (!data?.ok) return false;
  changes++;
  clearAccount();
  notify();
  await refreshState();
  return true;
}

// ---------- OTP login (staff) ----------
export const NO_LOGIN = 'Login is not available right now. You can book without logging in, or contact us on WhatsApp.';

/** → { ok, demoCode } or { error } */
export async function sendOtp(mobile) {
  if (!/^\+?\d{10,13}$/.test(String(mobile).replace(/\s/g, ''))) return { error: 'Enter a valid mobile number' };
  const { data } = await apiPost('auth/otp', { mobile });
  if (!data?.ok) return { error: data?.error || NO_LOGIN };
  otpMobile = mobile;
  return { ok: true, demoCode: data.demo_code };
}

export async function verifyOtp(code) {
  if (!otpMobile) return false;
  const { data } = await apiPost('auth/verify', { mobile: otpMobile, code: String(code).trim() });
  if (!data?.ok) return false;
  applyState(data.state);
  notify();
  return true;
}

// ---------- admin panel ----------
/** Staff: work on all devotees' records. → false when this mobile is not a staff number on the backend */
export async function startAdmin() {
  adminOpen = true;
  if (!server) await refreshState();
  const { data } = await apiGet('admin/state');
  if (!data?.ok || !adminOpen) return false;
  adminRecords = data.records;
  applySettings(data.settings);
  RECORD_KEYS.forEach(key => { confirmed[key] = byIdAsJson(adminRecords[key]); });
  notify();
  return true;
}
export async function stopAdmin() {
  adminOpen = false;
  if (!adminRecords) return;
  await Promise.allSettled([...running]);
  adminRecords = null;
  RECORD_KEYS.forEach(key => { confirmed[key] = {}; });
  await refreshState();
}

// ---------- tracking ----------
/** One request, by its ID and mobile number → { ok, kind, item } or { error: 'none' | 'wait' }; null when the backend can't be reached */
export const findRequest = (id, mobile) => apiPost('track', { id: id.trim(), mobile }).then(r => r.data);

// ---------- enquiries ----------
export const sendContact = data => post('contact', data);
export const subscribeNewsletter = email => post('newsletter', { email });

/** 'checking' | 'online' | 'offline' */
export const connection = () => (!checked ? 'checking' : server ? 'online' : 'offline');
