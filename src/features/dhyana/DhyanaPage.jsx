'use client';
import { useRef, useState } from 'react';
import { PageHero, SectionHeading } from '@/components/shared';
import { Button, TempleImage } from '@/components/ui';
import { ROUTINE, PRAYERS } from '@/data/dhyana';
import { templeImg } from '@/data/images';
import { useHash, useHydrated } from '@/hooks/useBrowser';
import { templeTime } from '@/lib/time';
import { useLanguage } from '@/providers/LanguageProvider';
import { JapaCounter } from './JapaCounter';
import { MeditationTimer } from './MeditationTimer';

const TABS = { dhyanam: ['Meditation', 'தியானம்'], japam: ['Japam, 108 times', 'ஜபம், 108 முறை'] };

function Routine({ onGo }) {
  const { tx, name } = useLanguage(), hour = useHydrated() ? templeTime().getHours() : -1;
  return (
    <section className="bg-[#f8ecd6]"><div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
      <SectionHeading title={['Prayers through the day', 'தினசரி வழிபாடு']} text={['Tap an underlined step to do it here.', 'அடிக்கோடிட்ட படியைத் தொட்டால் இங்கேயே செய்யலாம்.']} />
      <div className="mt-8 grid md:grid-cols-3 gap-8 lg:gap-12">{ROUTINE.map(part => (
        <div key={part.en}>
          <h3 className="flex items-center gap-3 text-2xl font-bold leading-snug text-temple-900">{name(part, 'en', 'ta')}{hour >= part.from && hour < part.to && <span className="chip bg-temple-700 text-white">{tx('Now', 'இப்போது')}</span>}</h3>
          <p className="font-semibold text-gold-700">{name(part, 'time', 'time_ta')}</p>
          <ul className="mt-3 border-b border-[#e6d3b0] text-lg leading-snug text-stone-800">{part.steps.map(s => <li key={s.en} className="border-t border-[#e6d3b0] py-2.5">{s.go ? <button type="button" onClick={() => onGo(...s.go)} className="text-left font-semibold text-temple-700 underline underline-offset-4">{name(s, 'en', 'ta')}</button> : name(s, 'en', 'ta')}</li>)}</ul>
        </div>))}</div>
    </div></section>
  );
}

function Prayers() {
  const { tx, name } = useLanguage();
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
      <div className="lg:col-span-5 lg:sticky lg:top-24">
        <SectionHeading title={['Prayers', 'பிரார்த்தனைகள்']} text={['Read them slowly, once or many times.', 'மெதுவாகப் படியுங்கள்; ஒருமுறையோ பலமுறையோ.']} />
        <TempleImage src={templeImg('murugan-deepam')} alt={tx('Deepam for Lord Murugan', 'முருகனுக்குத் தீபம்')} className="mt-6 w-full aspect-video object-cover rounded-card" />
        <Button variant="outline" href="/mantras" className="mt-6">{tx('More mantras and slokas', 'மேலும் மந்திரங்கள், ஸ்லோகங்கள்')}</Button>
      </div>
      <div className="lg:col-span-7 min-w-0 border-b border-sandal">{PRAYERS.map(p => (
        <article key={p.id} id={p.id} className="border-t border-sandal py-7 md:py-8 scroll-mt-24">
          <h3 className="text-xl font-bold leading-snug text-gold-700">{name(p, 'en', 'ta')}</h3>
          <p lang="ta" className="mt-3 text-xl md:text-2xl font-semibold leading-relaxed whitespace-pre-line text-temple-900">{p.text}</p>
          {tx(<p className="mt-3 text-lg leading-relaxed whitespace-pre-line text-stone-700">{p.roman}</p>, null)}
          <p className="mt-3 text-stone-700">{tx('Meaning: ', 'பொருள்: ')}{name(p, 'meaning', 'meaning_ta')}</p>
        </article>))}</div>
    </section>
  );
}

export function DhyanaPage() {
  const { t, tx } = useLanguage(), hash = useHash(), tab = hash === 'japam' ? 'japam' : 'dhyanam', top = useRef(null), [minutes, setMinutes] = useState(11);
  function choose(key) {
    window.history.replaceState(null, '', `#${key}`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
  function go(what, value) {
    if (what === 'prayer') return document.getElementById(value).scrollIntoView({ behavior: 'smooth' });
    choose(what);
    if (value) setMinutes(value);
    top.current.scrollIntoView({ behavior: 'smooth' });
  }
  return (
    <>
      <PageHero title={tx('Dhyana Maalai', 'தியான மாலை')} subtitle={tx('Meditation, japam and prayers to begin and end the day with Lord Murugan.', 'முருகனோடு நாளைத் தொடங்கவும் முடிக்கவும் தியானம், ஜபம், பிரார்த்தனை.')} crumbs={[[t('panchangam'), '/panchangam'], [tx('Dhyana Maalai', 'தியான மாலை')]]} />
      <section ref={top} className="max-w-7xl mx-auto px-4 py-8 md:py-12 scroll-mt-[4.5rem]">
        <div role="group" aria-label={tx('Practice', 'பயிற்சி')} className="mb-5 grid grid-cols-2 sm:flex sm:justify-center gap-2">{Object.entries(TABS).map(([key, label]) => <button key={key} type="button" aria-pressed={key === tab} onClick={() => choose(key)} className={`min-h-[2.75rem] px-4 sm:px-8 py-1.5 rounded-full border font-semibold leading-tight transition ${key === tab ? 'bg-temple-700 text-white border-temple-700' : 'bg-white border-temple-200 text-temple-900 hover:border-gold-400'}`}>{tx(...label)}</button>)}</div>
        {/* both stay on the page, so that the meditation goes on while the other one is shown */}
        <div hidden={tab !== 'dhyanam'}><MeditationTimer minutes={minutes} onMinutes={setMinutes} /></div>
        <div hidden={tab !== 'japam'}><JapaCounter /></div>
      </section>
      <Routine onGo={go} />
      <Prayers />
    </>
  );
}
