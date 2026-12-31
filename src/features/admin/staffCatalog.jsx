'use client';
import { useEffect, useState } from 'react';
import { changeStaffCatalog, staffCatalog } from '@/lib/store/sync';

/** Poojas or products with the hidden ones. change(id, patch) → error text, or undefined when it is saved */
export function useStaffCatalog(collection) {
  const [list, setList] = useState(undefined);
  useEffect(() => { staffCatalog().then(all => setList(all?.[collection] || null)); }, [collection]);
  async function change(id, patch) {
    const res = await changeStaffCatalog(collection, id, patch);
    if (!res?.ok) return res?.error || 'Not saved. Please try again.';
    setList(all => all.map(x => (x.id === id ? res.item : x)));
  }
  return { list, change };
}

/** Shows its children once `list` has come from the server */
export function StaffList({ list, children }) {
  if (list === undefined) return <p role="status">Loading…</p>;
  if (!list) return <div className="card p-10 text-center text-gray-600">This list could not be loaded. Log in with a staff number, then open this page again.</div>;
  return children;
}
