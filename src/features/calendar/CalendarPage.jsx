'use client';
import { useRef, useState } from 'react';
import { PageHero } from '@/components/shared';
import { AppLink, Button } from '@/components/ui';
import { Changes } from '@/features/panchangam/parts';
import { byId } from '@/lib/catalog';
import { changesOfDay } from '@/lib/panchang';
import { dateOf } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { daysOfMonth } from './monthDays';

const LINK = 'font-semibold text-temple-700 underline underline-offset-4';
const WEEKDAYS = [['Sun', 'ஞாயிறு', 'ஞா'], ['Mon', 'திங்கள்', 'தி'], ['Tue', 'செவ்வாய்', 'செ'], ['Wed', 'புதன்', 'பு'], ['Thu', 'வியாழன்', 'வி'], ['Fri', 'வெள்ளி', 'வெ'], ['Sat', 'சனி', 'ச']];
const KINDS = {
  fasting: { dot: 'bg-gold-500', text: 'text-gold-700', label: ['Fasting day', 'விரத நாள்'] },
  panchami: { dot: 'bg-temple-900', text: 'text-temple-900', label: ['Panchami', 'பஞ்சமி'] },
  muhurtham: { dot: 'bg-emerald-600', text: 'text-emerald-700', label: ['Muhurtham', 'முகூர்த்தம்'] },
  holiday: { dot: 'bg-red-600', text: 'text-red-700', label: ['Holiday', 'விடுமுறை'] },
};
const ARROW = 'w-11 h-11 shrink-0 rounded-full border border-temple-200 bg-white text-2xl leading-none text-temple-700 hover:bg-gold-50';

function DayCell({ d, isToday, selected, onSelect }) {
  const { tx, name, dayText } = useLanguage(), red = d.weekday === 0 || d.items.some(i => i.kind === 'holiday');
  const label = [dayText(d.iso, { day: 'numeric', month: 'long', weekday: 'long' }), ...d.items.map(i => name(i, 'en', 'ta'))].join(', ');
  return (
    <button type="button" onClick={() => onSelect(d.iso)} aria-pressed={selected} aria-current={isToday ? 'date' : undefined} aria-label={label}
      className={`relative min-w-0 min-h-16 md:min-h-[6.75rem] p-1.5 md:p-2.5 text-left flex flex-col border-b border-r border-sandal transition hover:bg-gold-50 focus-visible:z-10 ${selected ? 'bg-gold-100 ring-2 ring-inset ring-gold-400 hover:bg-gold-100' : ''}`}>
      <span className="flex w-full items-start justify-between gap-1">
        <b className={`text-xl md:text-2xl leading-none grid place-items-center ${isToday ? '-m-0.5 w-8 h-8 md:w-9 md:h-9 rounded-full bg-temple-700 text-white !text-lg' : red ? 'text-red-600' : 'text-temple-900'}`}>{d.day}</b>
        <span className="text-xs text-stone-500 text-right leading-tight">{d.tamil.day === 1 && <span className="hidden md:inline font-bold text-temple-700">{tx(d.tamil.en, d.tamil.ta)} </span>}{d.tamil.day}</span>
      </span>
      <span className="md:hidden mt-auto flex gap-1">{d.items.map(i => <i key={i.en} className={`w-2 h-2 rounded-full ${KINDS[i.kind].dot}`} />)}</span>
      <span className="hidden md:block mt-2 space-y-0.5 w-full">{d.items.map(i => <span key={i.en} className={`block text-[13px] leading-tight font-semibold break-words ${KINDS[i.kind].text}`}>{name(i, 'en', 'ta').replace(' விரதம்', '')}</span>)}</span>
    </button>
  );
}

/** The chosen day */
function DayPanel({ d, ref }) {
  const { poojas } = useCatalog(), { tx, name, dayText } = useLanguage(), changes = changesOfDay(dateOf(d.iso)), { p } = d.almanac;
  const facts = [[tx('Thithi', 'திதி'), <Changes key="t" list={changes.thithi} />], [tx('Nakshatra', 'நட்சத்திரம்'), <Changes key="n" list={changes.nakshatra} />], [tx('Nalla neram', 'நல்ல நேரம்'), p.nalla], [tx('Rahu kalam', 'ராகு காலம்'), p.rahu]];
  return (
    <aside ref={ref} aria-live="polite" className="card overflow-hidden scroll-mt-24 lg:sticky lg:top-24">
      <div className="bg-temple-700 text-gold-100 px-5 py-4"><h2 className="text-xl font-bold leading-snug">{dayText(d.iso, { weekday: 'long', day: 'numeric', month: 'long' })}</h2><p>{tx(d.tamil.en, d.tamil.ta)} {d.tamil.day}</p></div>
      {d.items.length > 0 && <ul className="px-5 py-4 space-y-3 border-b border-sandal bg-gold-50">{d.items.map(i => <li key={i.en}><b className="block text-lg leading-snug text-temple-900">{name(i, 'en', 'ta')}</b><span className="text-[15px] text-stone-700">{name(i, 'note', 'note_ta')}</span></li>)}</ul>}
      <dl className="px-5 divide-y divide-sandal">{facts.map(([label, value]) => <div key={label} className="py-2.5 grid grid-cols-[6.5rem_1fr] gap-3 items-baseline"><dt className="text-stone-600 text-[15px]">{label}</dt><dd className="font-semibold text-temple-900 leading-snug">{value}</dd></div>)}</dl>
      <div className="px-5 pb-5 pt-2 space-y-3">
        {d.bookings.map(s => <Button key={s.type} href={`${byId(poojas, s.pooja).path}?date=${d.iso}`} className="w-full !px-4 leading-tight">{tx(`Book ${name(byId(poojas, s.pooja))}`, `${name(byId(poojas, s.pooja))} பதிவு`)}</Button>)}
        <p className="text-center"><AppLink href={`/panchangam?date=${d.iso}`} className={LINK}>{tx('Full panchangam of this day', 'இந்த நாளின் முழு பஞ்சாங்கம்')}</AppLink></p>
      </div>
    </aside>
  );
}

function MonthList({ days }) {
  const { tx, name, dayText } = useLanguage(), marked = days.filter(d => d.items.length);
  return (
    <section className="mt-12 md:mt-16">
      <h2 className={`font-bold text-temple-900 ${tx('text-[2rem] leading-[1.1]', 'text-2xl leading-snug')}`}>{tx('Special days this month', 'இந்த மாத விசேஷ நாட்கள்')}</h2>
      <ul className="mt-5 grid md:grid-cols-2 gap-x-10 border-b border-sandal">
        {marked.map(d => (
          <li key={d.iso} className="border-t border-sandal py-3.5 flex items-center gap-4">
            <span className="w-20 shrink-0 font-semibold text-gold-700">{dayText(d.iso, { day: 'numeric', month: 'short' })}<span className="block text-sm font-normal text-stone-600">{dayText(d.iso, { weekday: 'long' })}</span></span>
            <span className="flex-1 min-w-0">{d.items.map(i => <span key={i.en} className="block leading-snug"><b className="text-lg text-temple-900">{name(i, 'en', 'ta')}</b> <span className="text-[15px] text-stone-600">{name(i, 'note', 'note_ta')}</span></span>)}</span>
            {d.bookings.length > 0 && <AppLink href={`${byId(poojas, d.bookings[0].pooja).path}?date=${d.iso}`} className={`${LINK} whitespace-nowrap`}>{tx('Book pooja', 'பூஜை பதிவு')}</AppLink>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CalendarPage() {
  const { today, specialDays } = useCatalog(), { t, tx, dayText } = useLanguage();
  const [selected, setSelected] = useState(today), shown = dateOf(selected), year = shown.getFullYear(), month = shown.getMonth();
  const days = daysOfMonth(year, month, specialDays, today), thisMonth = selected.slice(0, 7) === today.slice(0, 7);
  const panel = useRef(null);
  // on phones the details are below the calendar
  function choose(iso) {
    setSelected(iso);
    if (!matchMedia('(min-width: 1024px)').matches) panel.current.scrollIntoView({ block: 'start' });
  }
  // the first day of another month is chosen, or today when it is in that month
  function move(step) {
    const d = new Date(year, month + step, 1), iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
    setSelected(iso.slice(0, 7) === today.slice(0, 7) ? today : iso);
  }
  return (
    <>
      <PageHero title={tx('Monthly calendar', 'மாத நாள்காட்டி')} subtitle={tx('Fasting days, Pournami, Amavasai, muhurtham and holidays. Touch a day to see more or book its pooja.', 'விரத நாட்கள், பௌர்ணமி, அமாவாசை, முகூர்த்தம், விடுமுறை. ஒரு நாளைத் தொட்டு விவரம் பார்க்கலாம், பூஜை பதிவு செய்யலாம்.')} crumbs={[[t('panchangam'), '/panchangam'], [tx('Calendar', 'நாள்காட்டி')]]} />
      <section className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid lg:grid-cols-[1fr_21rem] gap-6 items-start">
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-4">
              <button type="button" className={ARROW} aria-label={tx('Previous month', 'முந்தைய மாதம்')} onClick={() => move(-1)}>‹</button>
              <h2 aria-live="polite" className={`flex-1 text-center sm:text-left sm:flex-none sm:min-w-[15rem] sm:text-center font-bold text-temple-900 leading-tight ${tx('text-2xl md:text-3xl', 'text-xl md:text-2xl')}`}>{dayText(selected, { month: 'long', year: 'numeric' })}</h2>
              <button type="button" className={ARROW} aria-label={tx('Next month', 'அடுத்த மாதம்')} onClick={() => move(1)}>›</button>
              {!thisMonth && <button type="button" onClick={() => setSelected(today)} className={`${LINK} sm:ml-auto`}>{tx('Today', 'இன்று')}</button>}
            </div>
            <div className="card overflow-hidden">
              <div className="grid grid-cols-7 bg-temple-700 text-gold-100 text-center font-semibold text-sm py-2.5">{WEEKDAYS.map(([en, ta, short]) => <span key={en}>{tx(en, <><span className="hidden md:inline">{ta}</span><span className="md:hidden">{short}</span></>)}</span>)}</div>
              <div className="grid grid-cols-7 -mb-px -mr-px">
                {Array.from({ length: days[0].weekday }, (_, i) => <div key={i} className="border-b border-r border-sandal bg-cream" />)}
                {days.map(d => <DayCell key={d.iso} d={d} isToday={d.iso === today} selected={d.iso === selected} onSelect={choose} />)}
                {Array.from({ length: (7 - (days[0].weekday + days.length) % 7) % 7 }, (_, i) => <div key={`end${i}`} className="border-b border-r border-sandal bg-cream" />)}
              </div>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-sm text-stone-700">{Object.entries(KINDS).map(([kind, { dot, label }]) => <li key={kind} className="flex items-center gap-1.5"><i className={`w-2.5 h-2.5 rounded-full ${dot}`} />{tx(...label)}</li>)}<li>{tx('Small number: Tamil date', 'சிறிய எண்: தமிழ் தேதி')}</li></ul>
          </div>
          <DayPanel ref={panel} d={days.find(d => d.iso === selected)} />
        </div>
        <MonthList days={days} />
      </section>
    </>
  );
}
