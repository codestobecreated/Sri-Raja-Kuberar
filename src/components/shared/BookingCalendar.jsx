'use client';
import { useState } from 'react';
import { dateOf, isoOf } from '@/lib/time';
import { useLanguage } from '@/providers/LanguageProvider';

const WEEKDAYS = [['Sun', 'ஞா'], ['Mon', 'தி'], ['Tue', 'செ'], ['Wed', 'பு'], ['Thu', 'வி'], ['Fri', 'வெ'], ['Sat', 'ச']];
const DAY_CLASS = {
  selected: 'bg-temple-700 text-white border-temple-700 shadow-soft',
  open: 'bg-white border-emerald-200 hover:border-gold-400 hover:bg-gold-50 text-temple-900',
  full: 'bg-red-50 border-red-200 text-red-400 cursor-not-allowed',
  closed: 'bg-transparent border-transparent text-gray-300 cursor-not-allowed',
};

function Day({ iso, info, selected, onSelect }) {
  const { tx } = useLanguage(), { status, left, total } = info, open = status === 'open', low = open && left <= Math.max(1, Math.ceil(total * 0.4));
  return (
    <button type="button" disabled={!open} onClick={() => onSelect(iso)} aria-pressed={selected} aria-label={`${iso} ${open ? `${left} slots left` : status}`}
      className={`rounded-lg border py-1.5 text-center transition ${DAY_CLASS[selected ? 'selected' : status]}`}>
      <b className="block text-base leading-tight">{dateOf(iso).getDate()}</b>
      <span className={`block text-[11px] leading-tight whitespace-nowrap ${open ? (selected ? 'text-gold-200' : low ? 'text-amber-700 font-bold' : 'text-emerald-700') : 'font-bold'}`}>{open ? tx(`${left} left`, `${left} இடம்`) : status === 'full' ? tx('Full', 'நிறைவு') : '\u00a0'}</span>
    </button>
  );
}

/** Month calendar. dayInfo(iso) → { status: 'open' | 'full' | 'closed', left, total }. Open days can be chosen. */
export function BookingCalendar({ selected, min, max, dayInfo, onSelect }) {
  const { tx } = useLanguage(), [month, setMonth] = useState(() => { const d = dateOf(selected || min); return { y: d.getFullYear(), m: d.getMonth() }; });
  const { y, m } = month, days = new Date(y, m + 1, 0).getDate();
  const move = step => { const d = new Date(y, m + step, 1); setMonth({ y: d.getFullYear(), m: d.getMonth() }); };
  const arrow = 'w-10 h-10 rounded-full text-xl hover:bg-white disabled:opacity-30';
  return (
    <div className="rounded-card border border-sandal bg-cream/60 p-3">
      <div className="flex items-center justify-between mb-2">
        <button type="button" className={arrow} disabled={isoOf(new Date(y, m, 0)) < min} onClick={() => move(-1)} aria-label="Previous month">‹</button>
        <b className="text-lg text-temple-900">{new Date(y, m, 1).toLocaleDateString(tx('en-IN', 'ta-IN'), { month: 'long', year: 'numeric' })}</b>
        <button type="button" className={arrow} disabled={isoOf(new Date(y, m + 1, 1)) > max} onClick={() => move(1)} aria-label="Next month">›</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-stone-600 mb-1">{WEEKDAYS.map(([en, ta]) => <span key={en}>{tx(en, ta)}</span>)}</div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: new Date(y, m, 1).getDay() }, (_, i) => <div key={i} />)}
        {Array.from({ length: days }, (_, i) => {
          const iso = isoOf(new Date(y, m, i + 1));
          return <Day key={iso} iso={iso} selected={iso === selected} onSelect={onSelect} info={iso >= min && iso <= max ? dayInfo(iso) : { status: 'closed' }} />;
        })}
      </div>
      <div className="flex flex-wrap gap-3 mt-3 text-xs text-stone-600">
        {[['bg-white border border-emerald-300', tx('Available', 'பதிவு செய்யலாம்')], ['bg-red-50 border border-red-200', tx('Full', 'நிறைவு')], ['bg-temple-700', tx('Selected', 'தேர்வு')]].map(([cls, label]) => <span key={label} className="flex items-center gap-1"><i className={`w-3 h-3 rounded ${cls}`} /> {label}</span>)}
      </div>
    </div>
  );
}

/** Time buttons. slots: [{ time, taken }] */
export function TimeSlots({ slots, selected, onSelect, note }) {
  const { tx } = useLanguage();
  if (!slots.length) return <p className="text-sm text-stone-600">{tx('Pick a date to see the available times.', 'நேரங்களைப் பார்க்க தேதியைத் தேர்ந்தெடுக்கவும்.')}</p>;
  return (
    <>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {slots.map(({ time, taken }) => (
          <button key={time} type="button" disabled={taken} aria-pressed={time === selected} onClick={() => onSelect(time)}
            className={`rounded-lg border-2 py-2.5 text-sm font-semibold transition ${time === selected ? 'border-temple-700 bg-temple-700 text-white' : taken ? 'border-gray-100 bg-gray-50 text-gray-300 line-through cursor-not-allowed' : 'border-sandal bg-white hover:border-gold-400 text-temple-900'}`}>{time}</button>
        ))}
      </div>
      {note && <p className="text-sm text-stone-600 mt-2">{note}</p>}
    </>
  );
}
