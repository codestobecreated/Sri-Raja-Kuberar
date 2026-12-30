'use client';
import { useEffect, useState } from 'react';

/** Phones and tablets: bar at the bottom with the price and the main button; it slides away once the part with id `until` is on the screen */
export function ActionBar({ until, label, price, children }) {
  const [reached, setReached] = useState(false);
  useEffect(() => {
    // the margin counts everything above the screen as seen, so a jump back to the top also brings the bar back
    const seen = new IntersectionObserver(entries => setReached(entries.at(-1).isIntersecting), { rootMargin: '100000px 0px 0px 0px' });
    seen.observe(document.getElementById(until));
    return () => seen.disconnect();
  }, [until]);
  return (
    <div inert={reached} className={`action-bar no-print lg:hidden fixed z-30 inset-x-0 bottom-0 h-16 px-4 flex items-center justify-between gap-4 bg-ivory border-t border-sandal shadow-[0_-8px_24px_-12px_rgba(94,23,18,.35)] transition duration-300 ${reached ? 'translate-y-full opacity-0' : ''}`}>
      <p className="leading-tight"><span className="block text-xs text-stone-600">{label}</span><b className="text-xl text-temple-800">{price}</b></p>
      {children}
    </div>
  );
}
