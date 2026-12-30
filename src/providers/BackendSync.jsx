'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { refreshState } from '@/lib/store/sync';

/** Refreshes the visitor's session, records and free places on every page, and registers the offline worker. */
export function BackendSync() {
  const pathname = usePathname();
  useEffect(() => { refreshState(); }, [pathname]);
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);
  return null;
}
