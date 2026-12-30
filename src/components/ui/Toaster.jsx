'use client';
import { useEffect, useState } from 'react';
import { Icon } from './Icon';

let show = () => {};
let lastId = 0;

/** Short message at the top right: toast('Saved'), toast('Sent', { icon: 'lucide:check', ms: 5000 }) */
export const toast = (message, { icon, ms = 2800 } = {}) => show({ id: ++lastId, message, icon, ms });

/** Shown once, in Providers. */
export function Toaster() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    show = item => {
      setItems(list => [...list, item]);
      setTimeout(() => setItems(list => list.filter(x => x.id !== item.id)), item.ms);
    };
    return () => { show = () => {}; };
  }, []);
  return (
    <div className="fixed top-20 right-4 z-[90] space-y-2" role="status" aria-live="polite">
      {items.map(({ id, message, icon }) => (
        <div key={id} className="fade-up bg-temple-800 text-white text-sm px-4 py-3 rounded-xl shadow-soft max-w-xs whitespace-pre-line">
          {icon && <Icon name={icon} className="mr-1.5" />}{message}
        </div>
      ))}
    </div>
  );
}
