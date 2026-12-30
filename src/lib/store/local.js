// The devotee's data in this browser (localStorage, keys start with "rk_"), readable by React through hooks.
// Values are never changed in place: write a new array or object with setLocal.
const PREFIX = 'rk_';
const parsed = new Map(); // key → { raw, value }: the same value object until the stored text changes
const listeners = new Set();
let version = 0;

export function getLocal(key, fallback) {
  let raw = null;
  try { raw = window.localStorage.getItem(PREFIX + key); } catch { /* storage blocked */ }
  if (!raw) return fallback;
  const known = parsed.get(key);
  if (known?.raw === raw) return known.value;
  try {
    const value = JSON.parse(raw);
    parsed.set(key, { raw, value });
    return value;
  } catch { return fallback; }
}

export function setLocal(key, value) {
  try { window.localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
  notify();
}

export function removeLocal(key) {
  try { window.localStorage.removeItem(PREFIX + key); } catch { /* storage blocked */ }
}

/** Tells every component that saved data or the backend's answer changed. */
export function notify() {
  version++;
  listeners.forEach(fn => fn());
}
export const getVersion = () => version;

export function subscribe(fn) {
  listeners.add(fn);
  window.addEventListener('storage', fn); // changed in another tab
  return () => { listeners.delete(fn); window.removeEventListener('storage', fn); };
}
