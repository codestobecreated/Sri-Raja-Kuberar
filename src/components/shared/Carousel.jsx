'use client';
import { Children, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui';

const MOVE_EVERY = 4000;
const ROUND = 'w-10 h-10 rounded-full border border-temple-700/30 bg-white text-temple-700 grid place-items-center hover:bg-temple-700 hover:text-white transition';

/** A row of cards that always shows whole cards (1, 2, 3 or 4), moves on by itself and starts again after the last one. */
export function Carousel({ label, children }) {
  const track = useRef(null), [held, setHeld] = useState(false), [stopped, setStopped] = useState(false);

  function move(direction) {
    const el = track.current, [first, second] = el.children;
    if (!second) return;
    const step = second.offsetLeft - first.offsetLeft, end = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + direction * step;
    if (direction > 0 && el.scrollLeft >= end - 4) left = 0;
    if (direction < 0 && el.scrollLeft <= 4) left = end;
    el.scrollTo({ left, behavior: 'smooth' });
  }
  useEffect(() => {
    if (held || stopped || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => { if (!document.hidden) move(1); }, MOVE_EVERY);
    return () => clearInterval(timer);
  }, [held, stopped]);

  return (
    <div role="region" aria-label={label} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
      onTouchStart={() => setStopped(true)}>
      {/* the padding leaves room for the cards' shadow; it is smaller than the gap, so no neighbour shows */}
      <div ref={track} className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-3 px-3 scroll-px-3 pt-2 pb-5">
        {Children.map(children, child => <div className="snap-start shrink-0 flex w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]">{child}</div>)}
      </div>
      <div className="flex justify-center gap-3">
        <button type="button" className={ROUND} aria-label="Previous" onClick={() => move(-1)}><Icon name="lucide:chevron-left" className="text-xl" /></button>
        <button type="button" className={ROUND} aria-label={stopped ? 'Start sliding' : 'Stop sliding'} onClick={() => setStopped(!stopped)}><Icon name={stopped ? 'lucide:play' : 'lucide:pause'} /></button>
        <button type="button" className={ROUND} aria-label="Next" onClick={() => move(1)}><Icon name="lucide:chevron-right" className="text-xl" /></button>
      </div>
    </div>
  );
}
