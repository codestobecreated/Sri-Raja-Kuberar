'use client';
import { useHydrated, useInterval } from '@/hooks/useBrowser';
import { gowri, horai } from '@/lib/panchang';
import { dateOf, isoOf, templeTime } from '@/lib/time';
import { useLanguage } from '@/providers/LanguageProvider';
import { Panel, Quality, ViewHeading } from './parts';

const DAWN = 6 * 60;

/** Minutes since midnight of `day`, up to 6 AM of the next day; null when it is another day */
function useMinutesNow(day) {
  const ready = useHydrated(), now = templeTime(), minutes = now.getHours() * 60 + now.getMinutes();
  useInterval(null, 60000);
  if (minutes < DAWN) now.setDate(now.getDate() - 1); // before 6 AM the night of the day before goes on
  return ready && isoOf(now) === day ? (minutes < DAWN ? minutes + 1440 : minutes) : null;
}

function Slots({ title, slots, now, nameOf }) {
  const { tx } = useLanguage();
  return (
    <Panel title={title}>
      <ul className="divide-y divide-sandal">
        {slots.map(s => {
          const current = now !== null && now >= s.start && now < s.start + s.minutes, { name, use } = nameOf(s);
          return (
            <li key={s.start} aria-current={current ? 'time' : undefined} className={`px-4 md:px-6 py-3 grid grid-cols-[1fr_auto] sm:grid-cols-[10.5rem_1fr_auto] items-center gap-x-4 gap-y-0.5 ${current ? 'bg-gold-100' : ''}`}>
              <span className="text-stone-700 whitespace-nowrap">{s.from} – {s.to}</span>
              <span className="row-start-2 sm:row-start-auto min-w-0"><b className="text-lg leading-snug text-temple-900">{name}</b>{current && <b className="ml-2 text-temple-600">{tx('Now', 'இப்போது')}</b>}{use && <span className="block text-[15px] leading-snug text-stone-600">{use}</span>}</span>
              <span className="row-span-2 sm:row-span-1"><Quality of={s.quality} /></span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

export function HoraiView({ day }) {
  const { tx, name } = useLanguage(), now = useMinutesNow(day), slots = horai(dateOf(day));
  const nameOf = h => ({ name: tx(`${h.lord} horai`, h.ta), use: name(h, 'use', 'use_ta') });
  return (
    <>
      <ViewHeading title={tx('Subha horai', 'சுப ஓரை')}>{tx('A planet rules each hour of the day. Guru, Sukra, Budha and Chandra horai are good for new beginnings.', 'ஒவ்வொரு மணி நேரமும் ஒரு கிரகத்தின் ஆட்சியில் இருக்கும். குரு, சுக்கிர, புதன், சந்திர ஓரைகள் புதிய தொடக்கத்திற்கு நல்லவை.')}</ViewHeading>
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <Slots title={tx('Day', 'பகல்')} slots={slots.slice(0, 12)} now={now} nameOf={nameOf} />
        <Slots title={tx('Night', 'இரவு')} slots={slots.slice(12)} now={now} nameOf={nameOf} />
      </div>
    </>
  );
}

export function GowriView({ day }) {
  const { tx, name } = useLanguage(), now = useMinutesNow(day), slots = gowri(dateOf(day)), nameOf = g => ({ name: name(g, 'name', 'ta') });
  return (
    <>
      <ViewHeading title={tx('Gowri panchangam', 'கௌரி பஞ்சாங்கம்')}>{tx('Day and night have eight parts each. Start something new in a good one.', 'பகலும் இரவும் எட்டு பகுதிகளாகப் பிரிக்கப்படும். நல்ல பகுதியில் புதிய காரியங்களைத் தொடங்கலாம்.')}</ViewHeading>
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <Slots title={tx('Day', 'பகல்')} slots={slots.day} now={now} nameOf={nameOf} />
        <Slots title={tx('Night', 'இரவு')} slots={slots.night} now={now} nameOf={nameOf} />
      </div>
    </>
  );
}
