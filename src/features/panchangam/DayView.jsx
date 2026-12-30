'use client';
import { AppLink, Button } from '@/components/ui';
import { byId } from '@/lib/catalog';
import { changesOfDay, dayItems, naalKaati, tamilDate } from '@/lib/panchang';
import { dateOf } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { Changes, Panel } from './parts';

const LINK = 'font-semibold text-temple-700 underline underline-offset-4';

/** The day as a leaf of a tear-off calendar */
function Leaf({ day, paksha }) {
  const { tx, dayText } = useLanguage(), date = dateOf(day), tamil = tamilDate(date);
  return (
    <section className="card overflow-hidden text-center flex flex-col shadow-soft">
      <p className="bg-temple-700 text-gold-100 py-3 text-xl font-bold">{dayText(day, { month: 'long', year: 'numeric' })}</p>
      <div className="flex-1 flex flex-col justify-center px-4 py-6">
        <p className={`font-bold leading-none text-[8rem] md:text-[10rem] ${date.getDay() === 0 ? 'text-red-600' : 'text-temple-700'}`}>{date.getDate()}</p>
        <p className="mt-3 text-2xl font-bold text-temple-900">{dayText(day, { weekday: 'long' })}</p>
      </div>
      <p className="border-t border-sandal bg-gold-50 py-3 px-3 text-lg text-temple-900"><b>{tx(tamil.en, tamil.ta)} {tamil.day}</b> · {paksha === 'Shukla' ? tx('Waxing moon', 'வளர்பிறை') : tx('Waning moon', 'தேய்பிறை')}</p>
    </section>
  );
}

const Row = ({ label, children, color = 'text-temple-900' }) => <div className="px-4 md:px-6 py-3 grid grid-cols-[8rem_1fr] sm:grid-cols-[10rem_1fr] gap-4 items-baseline"><dt className="text-stone-600">{label}</dt><dd className={`text-lg leading-snug font-semibold ${color}`}>{children}</dd></div>;

/** Fasting, Panchami, holiday and muhurtham of the day, only when there is one */
function DaySpecials({ almanac, special, day }) {
  const { poojas, today } = useCatalog(), { tx, name } = useLanguage();
  const items = dayItems(almanac);
  if (!items.length) return null;
  const pooja = special && day > today && byId(poojas, special.pooja);  // booking closes the day before
  return (
    <section className="mt-6 rounded-card bg-gold-100 border border-gold-300 px-4 md:px-6 py-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
      <ul className="flex flex-wrap gap-x-12 gap-y-3">{items.map(item => <li key={item.en}><b className="block text-xl leading-snug text-temple-900">{name(item, 'en', 'ta')}</b><span className="text-stone-700">{name(item, 'note', 'note_ta')}</span></li>)}</ul>
      {pooja && <Button variant="green" href={`${pooja.path}?date=${day}`}>{tx('Book a pooja', 'பூஜை பதிவு')}</Button>}
    </section>
  );
}

function NextDays({ day }) {
  const { specialDays, poojas } = useCatalog(), { tx, name, dayText } = useLanguage(), next = specialDays.filter(s => s.date > day).slice(0, 6);
  if (!next.length) return null;
  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2"><h3 className="text-2xl font-bold text-temple-900">{tx('Coming special days', 'வரும் விசேஷ நாட்கள்')}</h3><AppLink href="/calendar" className={LINK}>{tx('Whole month', 'முழு மாதம்')}</AppLink></div>
      <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-b border-sandal">
        {next.map(s => (
          <li key={s.date + s.type} className="border-t border-sandal">
            <AppLink href={`${byId(poojas, s.pooja).path}?date=${s.date}`} className="group flex gap-4 py-3.5">
              <span className="w-20 shrink-0 font-semibold text-gold-700">{dayText(s.date, { day: 'numeric', month: 'short' })}<span className="block text-sm text-stone-600 font-normal">{dayText(s.date, { weekday: 'long' })}</span></span>
              <span><b className="block text-lg leading-snug text-temple-900 group-hover:text-temple-600">{name(s, 'type', 'ta')}</b><span className="text-[15px] text-stone-600">{name(byId(poojas, s.pooja))}</span></span>
            </AppLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Naal Kaati – everything about one day */
export function DayView({ day }) {
  const { specialDays } = useCatalog(), { tx } = useLanguage(), date = dateOf(day), almanac = naalKaati(date), { p } = almanac, changes = changesOfDay(date);
  const good = 'text-emerald-700', bad = 'text-red-700';
  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-[19rem_1fr_1fr] gap-6">
        <div className="md:col-span-2 lg:col-span-1 grid"><Leaf day={day} paksha={p.paksha} /></div>
        <Panel title={tx('Thithi and nakshatra', 'திதி, நட்சத்திரம்')}>
          <dl className="divide-y divide-sandal">
            <Row label={tx('Thithi', 'திதி')}><Changes list={changes.thithi} /></Row>
            <Row label={tx('Nakshatra', 'நட்சத்திரம்')}><Changes list={changes.nakshatra} /></Row>
            <Row label={tx('Sunrise', 'சூரிய உதயம்')}>{p.sunrise}</Row>
            <Row label={tx('Sunset', 'சூரிய அஸ்தமனம்')}>{p.sunset}</Row>
          </dl>
        </Panel>
        <Panel title={tx('Good and bad times', 'நல்ல நேரம், தவிர்க்க வேண்டிய நேரம்')}>
          <dl className="divide-y divide-sandal">
            <Row label={tx('Nalla neram', 'நல்ல நேரம்')} color={good}>{p.nalla}</Row>
            <Row label={tx('Rahu kalam', 'ராகு காலம்')} color={bad}>{p.rahu}</Row>
            <Row label={tx('Yamagandam', 'எமகண்டம்')} color={bad}>{p.yama}</Row>
            <Row label={tx('Kuligai', 'குளிகை')}>{p.guli}</Row>
          </dl>
          <p className="px-4 md:px-6 py-3 border-t border-sandal text-[15px] text-stone-600">{tx('Do not start anything new in Rahu kalam and Yamagandam.', 'ராகு காலம், எமகண்டத்தில் புதிய காரியங்களைத் தொடங்க வேண்டாம்.')}</p>
        </Panel>
      </div>
      <DaySpecials almanac={almanac} special={specialDays.find(s => s.date === day)} day={day} />
      <NextDays day={day} />
    </>
  );
}
