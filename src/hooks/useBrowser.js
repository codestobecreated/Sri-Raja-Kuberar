'use client';
import { useEffect, useState, useSyncExternalStore } from 'react';

const never = () => () => {};

/** false while the server's HTML is shown, true once the page runs in the browser */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false);

function onHashChange(fn) {
  window.addEventListener('hashchange', fn);
  window.addEventListener('popstate', fn);
  return () => { window.removeEventListener('hashchange', fn); window.removeEventListener('popstate', fn); };
}
/** The part of the address after "#" ('horai' for /panchangam#horai) */
export const useHash = () => useSyncExternalStore(onHashChange, () => window.location.hash.slice(1), () => '');

/** Runs `fn` every `ms` while the component is shown */
export function useInterval(fn, ms) {
  const [, tick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => { fn?.(); tick(n => n + 1); }, ms);
    return () => clearInterval(timer);
  }, [ms]); // eslint-disable-line react-hooks/exhaustive-deps
}
