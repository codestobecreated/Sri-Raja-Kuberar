'use client';
import { useState } from 'react';
import { ActionBar, ContactFields, PageHero, PaymentNote, contactError } from '@/components/shared';
import { Button, FormError } from '@/components/ui';
import { DARSHAN_TICKETS, DARSHAN_TIMES } from '@/data/darshan';
import { useRequest } from '@/hooks/useRequest';
import { useUser } from '@/hooks/useStore';
import { formatDate, newId, rupee } from '@/lib/format';
import { addDays, dateOf } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { BeforeYouCome } from './BeforeYouCome';
import { useDarshanPlaces } from './useDarshanPlaces';

const DAYS_AHEAD = 14, MAX_PERSONS = 10, FEW = 10;
const LONG_DATE = { weekday: 'long', day: 'numeric', month: 'long' };
const CHOICE = 'rounded-xl border-2 transition', FREE = 'border-sandal bg-white text-temple-900 hover:border-gold-400', TAKEN = 'border-temple-700 bg-temple-700 text-white', OFF = 'border-transparent bg-stone-100 text-stone-500 cursor-not-allowed';
const shortTime = slot => slot.replace(/^0/, '');

const Step = ({ title, note, children }) => <section><h2 className="text-xl font-bold text-temple-900">{title}</h2>{note && <p className="text-stone-600">{note}</p>}<div className="mt-3">{children}</div></section>;

function TicketOption({ ticket, checked, onChoose }) {
  const { name } = useLanguage();
  return (
    <label className={`${CHOICE} cursor-pointer p-4 flex gap-3 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold-300 ${checked ? 'border-gold-400 bg-gold-50' : 'border-sandal bg-white hover:border-gold-400'}`}>
      <input type="radio" name="ticket" value={ticket.id} checked={checked} onChange={() => onChoose(ticket.id)} className="mt-1 w-5 h-5 shrink-0 accent-temple-700" />
      <span className="flex-1 min-w-0"><span className="flex flex-wrap justify-between gap-x-3"><b className="text-lg leading-snug text-temple-900">{name(ticket, 'name', 'ta')}</b><b className="text-lg leading-snug text-gold-700">{rupee(ticket.price)}</b></span><span className="block mt-0.5 text-[15px] leading-snug text-stone-600">{name(ticket, 'text', 'text_ta')}</span></span>
    </label>
  );
}

function DayButton({ iso, selected, open, onSelect }) {
  const { dayText } = useLanguage();
  return (
    <button type="button" disabled={!open} aria-pressed={selected} aria-label={dayText(iso, LONG_DATE)} onClick={() => onSelect(iso)} className={`${CHOICE} min-w-0 py-2 text-center leading-tight ${selected ? TAKEN : open ? FREE : OFF}`}>
      <span className="block text-xs sm:text-sm">{dayText(iso, { weekday: 'short' })}</span><b className={`block text-xl ${open ? '' : 'line-through'}`}>{dateOf(iso).getDate()}</b><span className="block text-xs sm:text-sm truncate">{dayText(iso, { month: 'short' })}</span>
    </button>
  );
}

/** Times of one part of the day. times: [{ slot, left }] */
function Times({ label, times, persons, selected, onSelect }) {
  const { tx } = useLanguage();
  return (
    <div role="group" aria-label={label}><p className="font-semibold text-stone-700 mb-2">{label}</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-6 gap-2">
        {times.map(({ slot, left }) => {
          const on = slot === selected, enough = left >= persons;
          return (
            <button key={slot} type="button" disabled={!enough} aria-pressed={on} onClick={() => onSelect(slot)} className={`${CHOICE} py-2 text-center leading-tight ${on ? TAKEN : enough ? FREE : OFF}`}>
              <b className="block whitespace-nowrap">{shortTime(slot)}</b><span className={`block text-sm ${on || !enough ? '' : left <= FEW ? 'font-semibold text-red-700' : 'text-stone-600'}`}>{left ? tx(`${left} left`, `${left} இடம்`) : tx('Full', 'நிறைவு')}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Persons({ value, onChange }) {
  const { tx } = useLanguage(), button = 'w-11 h-11 rounded-full border border-temple-200 bg-white text-2xl leading-none text-temple-700 hover:bg-gold-50 disabled:opacity-40';
  return (
    <div role="group" aria-label={tx('Persons', 'நபர்கள்')} className="flex items-center gap-3">
      <button type="button" className={button} disabled={value <= 1} aria-label={tx('One person less', 'ஒருவரைக் குறை')} onClick={() => onChange(value - 1)}>−</button>
      <b aria-live="polite" className="w-8 text-center text-2xl text-temple-900">{value}</b>
      <button type="button" className={button} disabled={value >= MAX_PERSONS} aria-label={tx('One person more', 'ஒருவரைச் சேர்')} onClick={() => onChange(value + 1)}>+</button>
      <span className="text-stone-600">{tx(`At most ${MAX_PERSONS}`, `அதிகபட்சம் ${MAX_PERSONS} பேர்`)}</span>
    </div>
  );
}

export function DarshanPage() {
  const { today, specialDays } = useCatalog(), { t, tx, name, dayText } = useLanguage(), user = useUser(), places = useDarshanPlaces(), { send, sending, dialog } = useRequest();
  const [form, setForm] = useState({ type: DARSHAN_TICKETS[0].id, date: null, slot: null, persons: 2 }), [error, setError] = useState('');
  const change = patch => { setForm({ ...form, ...patch }); setError(''); }, set = key => e => change({ [key]: e.target.value });
  const f = { ...form, name: form.name ?? user?.name ?? '', mobile: form.mobile ?? user?.mobile ?? '' }; // filled in for a logged-in devotee
  const { persons } = f, ticket = DARSHAN_TICKETS.find(k => k.id === f.type), amount = ticket.price * persons;

  const dates = Array.from({ length: DAYS_AHEAD }, (_, i) => addDays(today, i));
  const date = dates.includes(f.date) && places.isOpen(f.date) ? f.date : dates.find(places.isOpen); // undefined when every day is closed or full
  const slot = f.slot && date && places.leftIn(date, f.slot) >= persons ? f.slot : null;
  const special = specialDays.find(d => d.date === date);
  // times that have passed are not shown
  const parts = date ? DARSHAN_TIMES.map(p => ({ ...p, times: p.slots.filter(s => !places.hasPassed(date, s)).map(s => ({ slot: s, left: places.leftIn(date, s) })) })).filter(p => p.times.length) : [];

  async function submit(e) {
    e.preventDefault();
    const problem = !slot ? tx('Choose a time for your darshan.', 'தரிசன நேரத்தைத் தேர்ந்தெடுக்கவும்.') : contactError(f, tx);
    setError(problem);
    if (problem) return;
    const saved = await send('darshan', { id: newId('DS'), date, slot, type: ticket.id, persons, name: f.name.trim(), mobile: f.mobile, amount }, s => ({
      title: tx('Darshan request ready', 'தரிசன கோரிக்கை தயார்'), summary: `${dayText(s.date, LONG_DATE)}, ${shortTime(s.slot)} · ${tx(s.persons === 1 ? '1 person' : `${s.persons} persons`, `${s.persons} பேர்`)} · ${rupee(s.amount)}`,
      // in English for the temple office
      lines: ['Vanakkam, I would like to book Special Darshan.', `Request ID: ${s.id}`, `When: ${formatDate(s.date, { weekday: 'short', day: 'numeric', month: 'short' })}, ${s.slot}`, `Ticket: ${ticket.name} × ${s.persons} – ${rupee(s.amount)}`, `Name: ${s.name}`, `Mobile: ${s.mobile}`],
    }));
    if (saved) change({ slot: null });
  }
  return (
    <>
      <PageHero title={tx('Special Darshan', 'சிறப்பு தரிசனம்')} subtitle={tx('Choose your day and time, and have darshan of Lord Murugan without a long wait.', 'நாளையும் நேரத்தையும் தேர்ந்தெடுங்கள்; நீண்ட நேரம் காத்திருக்காமல் முருகப்பெருமானைத் தரிசியுங்கள்.')} crumbs={[[t('services')], [tx('Special Darshan', 'சிறப்பு தரிசனம்')]]} />
      <form onSubmit={submit} noValidate className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8 min-w-0 card p-4 sm:p-6 md:p-7 space-y-8">
          <Step title={tx('Ticket', 'டிக்கெட்')}><div className="grid sm:grid-cols-2 gap-3">{DARSHAN_TICKETS.map(k => <TicketOption key={k.id} ticket={k} checked={k.id === f.type} onChoose={type => change({ type })} />)}</div></Step>
          <Step title={tx('How many persons?', 'எத்தனை பேர்?')}><Persons value={persons} onChange={n => change({ persons: n })} /></Step>
          <Step title={tx('Day', 'நாள்')}>
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">{dates.map(d => <DayButton key={d} iso={d} selected={d === date} open={places.isOpen(d)} onSelect={iso => change({ date: iso, slot: null })} />)}</div>
          </Step>
          <Step title={tx('Time', 'நேரம்')} note={date && <>{dayText(date, LONG_DATE)}{special && <b className="text-gold-700"> · {tx(special.type, special.ta)}</b>}</>}>
            {date ? <div className="space-y-5">{parts.map(p => <Times key={p.en} label={name(p, 'en', 'ta')} times={p.times} persons={persons} selected={slot} onSelect={s => change({ slot: s })} />)}</div>
              : <p className="text-lg text-stone-700">{tx('There are no free times in the next two weeks. Please ask us on WhatsApp.', 'அடுத்த இரண்டு வாரங்களில் இடம் இல்லை. WhatsApp-இல் கேளுங்கள்.')}</p>}
          </Step>
        </div>
        <div id="details" className="lg:col-span-4 min-w-0 card overflow-hidden lg:sticky lg:top-24 scroll-mt-24">
          <div className="bg-temple-700 text-gold-100 px-5 py-4" aria-live="polite">
            <h2 className="text-xl font-bold leading-snug">{date ? dayText(date, LONG_DATE) : tx('Your darshan', 'உங்கள் தரிசனம்')}</h2>
            <p>{slot ? shortTime(slot) : tx('Choose a time', 'நேரத்தைத் தேர்ந்தெடுக்கவும்')}</p>
          </div>
          <div className="p-5 grid gap-4">
            <ContactFields f={f} set={set} className="sm:grid-cols-2 lg:grid-cols-1" />
            <p className="border-t border-sandal pt-4 flex justify-between items-baseline gap-3"><span className="text-stone-700">{name(ticket, 'name', 'ta')} × {persons}</span><b className="text-2xl text-temple-900">{rupee(amount)}</b></p>
            <div><FormError>{error}</FormError>
              <Button type="submit" disabled={sending || !date} className="w-full mt-2 text-lg">{tx('Request darshan', 'தரிசனம் பதிவு செய்')}</Button>
              <PaymentNote className="mt-3 text-sm text-stone-600 text-center">{tx('You do not pay here. The temple office confirms your time and sends the ticket on WhatsApp.', 'இங்கு பணம் செலுத்த வேண்டாம். கோவில் அலுவலகம் நேரத்தை உறுதி செய்து டிக்கெட்டை WhatsApp-இல் அனுப்பும்.')}</PaymentNote></div>
          </div>
        </div>
      </form>
      <BeforeYouCome />
      <ActionBar until="details" label={slot ? `${dayText(date, { day: 'numeric', month: 'short' })}, ${shortTime(slot)}` : tx('Choose a time', 'நேரத்தைத் தேர்ந்தெடுக்கவும்')} price={rupee(amount)}><Button href="#details" className="!px-6 whitespace-nowrap">{tx('Continue', 'தொடர்க')}</Button></ActionBar>
      {dialog}
    </>
  );
}
