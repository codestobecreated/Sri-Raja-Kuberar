'use client';
import { AppLink, Select } from '@/components/ui';
import { NAKSHATRAS, NAKSHATRAS_EN } from '@/data/astrology';
import { useStored } from '@/hooks/useStore';
import { tharabalam } from '@/lib/panchang';
import { setLocal } from '@/lib/store/local';
import { addDays, dateOf } from '@/lib/time';
import { useLanguage } from '@/providers/LanguageProvider';
import { Panel, Quality, ViewHeading } from './parts';

export function TharabalamView({ day }) {
  const { tx, name, dayText } = useLanguage(), star = useStored('myNak', '');
  const days = star === '' ? [] : Array.from({ length: 14 }, (_, i) => { const date = addDays(day, i); return { date, ...tharabalam(+star, dateOf(date)) }; });
  return (
    <>
      <ViewHeading title={tx('Tharabalam', 'தாராபலம்')}>{tx('How well each day suits your birth star.', 'ஒவ்வொரு நாளும் உங்கள் ஜன்ம நட்சத்திரத்திற்கு எவ்வளவு ஏற்றது என்பதைப் பாருங்கள்.')}</ViewHeading>
      <div className="grid lg:grid-cols-[22rem_1fr] gap-6 items-start">
        <div className="card p-4 md:p-6">
          <Select label={tx('Your birth nakshatra', 'உங்கள் ஜன்ம நட்சத்திரம்')} value={star} onChange={e => setLocal('myNak', e.target.value === '' ? '' : +e.target.value)}><option value="">{tx('Choose', 'தேர்ந்தெடுக்கவும்')}</option>{NAKSHATRAS.map((n, i) => <option key={n} value={i}>{tx(`${NAKSHATRAS_EN[i]} · ${n}`, n)}</option>)}</Select>
          <p className="mt-4 text-[15px] text-stone-600">{tx("Don't know it? ", 'தெரியவில்லையா? ')}<AppLink href="/remedies" className="font-semibold text-temple-700 underline underline-offset-4">{tx('Find it from your date of birth', 'பிறந்த தேதியிலிருந்து கண்டறியுங்கள்')}</AppLink></p>
        </div>
        {days.length > 0 && (
          <Panel title={tx('14 days from the chosen date', 'தேர்ந்தெடுத்த தேதியிலிருந்து 14 நாட்கள்')}>
            <ul className="divide-y divide-sandal">
              {days.map((d, i) => (
                <li key={d.date} className={`px-4 md:px-6 py-3 grid grid-cols-[1fr_auto] sm:grid-cols-[11rem_1fr_auto] items-center gap-x-4 ${i ? '' : 'bg-gold-100'}`}>
                  <span className="text-stone-700">{dayText(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                  <span className="row-start-2 sm:row-start-auto"><b className="text-lg leading-snug text-temple-900">{name(d, 'name', 'ta')}</b> <span className="text-stone-600">· {tx(NAKSHATRAS_EN, NAKSHATRAS)[d.todayNak]}</span></span>
                  <span className="row-span-2 sm:row-span-1"><Quality of={d.quality} /></span>
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </>
  );
}
