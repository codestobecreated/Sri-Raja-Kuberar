'use client';
import { useState } from 'react';
import { EmptyState, PageHero, WhatsAppButton } from '@/components/shared';
import { Button, TempleImage } from '@/components/ui';
import { useStored } from '@/hooks/useStore';
import { useRequest } from '@/hooks/useRequest';
import { formatDate, rupee } from '@/lib/format';
import { saveData } from '@/lib/store/sync';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { FestivalDays } from './FestivalDays';
import { RegisterModal } from './RegisterModal';

const NONE = {};
const FEW_SEATS = 20;

function EventCard({ event, left, onRegister }) {
  const { dakshinai } = useCatalog(), { lang, tx, name, dayText } = useLanguage(), few = left <= FEW_SEATS;
  const facts = [
    [tx('Entry', 'கட்டணம்'), event.price ? tx(`${rupee(event.price)} for each seat`, `ஒருவருக்கு ${rupee(event.price)}`) : tx('Free', 'இலவசம்')],
    [tx('Seats', 'இடங்கள்'), left > 0 ? <span key="s" className={few ? 'text-red-700' : ''}>{few ? tx(`Only ${left} left`, `${left} மட்டுமே உள்ளது`) : tx(`${left} left`, `${left} உள்ளது`)}</span> : tx('Full', 'நிறைவு')],
    event.dakshinai && [tx('Sent to you', 'வீட்டிற்கு'), ((lang === 'ta' && dakshinai.items_ta) || dakshinai.items).join(', ')],
  ].filter(Boolean);
  return (
    <article className="card overflow-hidden grid lg:grid-cols-2">
      <TempleImage src={event.img} alt="" className="w-full aspect-video lg:h-full object-cover" />
      <div className="p-5 sm:p-7 lg:p-9 flex flex-col">
        <p className="text-lg font-semibold text-gold-700">{dayText(event.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
        <h2 className={`mt-1 font-bold text-temple-900 text-balance ${tx('text-[1.75rem] md:text-[2rem] leading-[1.15]', 'text-2xl md:text-[1.75rem] leading-snug')}`}>{name(event, 'name', 'ta')}</h2>
        {event.desc && <p className="mt-2 text-base md:text-lg text-stone-700">{name(event, 'desc', 'desc_ta')}</p>}
        <dl className="mt-5 mb-6 border-b border-sandal">{facts.map(([label, value]) => <div key={label} className="border-t border-sandal py-2.5 grid grid-cols-[7rem_1fr] gap-3 items-baseline"><dt className="text-stone-600">{label}</dt><dd className="font-semibold text-temple-900 leading-snug">{value}</dd></div>)}</dl>
        <Button className="mt-auto w-full sm:w-auto sm:self-start sm:!px-10" disabled={left <= 0} onClick={onRegister}>{left > 0 ? tx('Register', 'பதிவு செய்') : tx('Full', 'நிறைவு')}</Button>
      </div>
    </article>
  );
}

export function EventsPage() {
  const { events, today } = useCatalog(), { t, tx, name, dayText } = useLanguage();
  const registered = useStored('events', NONE); // seats asked for since the backend's `left` was set
  const [chosen, setChosen] = useState(null);
  const { send, sending, dialog } = useRequest();
  const list = events.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)), leftOf = e => Math.max(0, e.left - (registered[e.id] || 0));

  async function register(event, form) {
    const saved = await send('eventRegs', form, s => ({
      title: tx('Registration request ready', 'பதிவு கோரிக்கை தயார்'), summary: `${name(event, 'name', 'ta')}, ${dayText(event.date, { day: 'numeric', month: 'long' })} · ${tx(s.seats === 1 ? '1 seat' : `${s.seats} seats`, `${s.seats} இடம்`)}${s.amount ? ` · ${rupee(s.amount)}` : ''}`,
      // in English for the temple office
      lines: [`Vanakkam, I would like to register for ${s.event}.`, `Request ID: ${s.id}`, `Date: ${formatDate(event.date)}`, `Seats: ${s.seats}${s.amount ? ` – ${rupee(s.amount)}` : ''}`, `Name: ${s.name}`, `Mobile: ${s.mobile}`],
    }));
    if (!saved) return;
    saveData('events', { ...registered, [event.id]: (registered[event.id] || 0) + saved.seats });
    setChosen(null);
  }
  return (
    <>
      <PageHero title={tx('Festivals & Events', 'திருவிழாக்கள்')} subtitle={tx("Register for the temple's festivals and homams, and see the festival days of Lord Murugan.", 'கோவில் விழாக்கள், ஹோமங்களுக்குப் பதிவு செய்யுங்கள்; முருகப்பெருமானின் திருநாட்களைத் தெரிந்துகொள்ளுங்கள்.')} crumbs={[[t('services')], [tx('Events', 'திருவிழாக்கள்')]]} />
      <section className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid gap-6 md:gap-8">
        {list.map(e => <EventCard key={e.id} event={e} left={leftOf(e)} onRegister={() => setChosen(e)} />)}
        {!list.length && <EmptyState className="px-6 py-14" title={tx('The next event is not announced yet', 'அடுத்த விழா இன்னும் அறிவிக்கப்படவில்லை')} text={tx('Ask us on WhatsApp for the next date.', 'அடுத்த தேதியை WhatsApp-இல் கேளுங்கள்.')}><WhatsAppButton text="Vanakkam, when is the next event at the temple?">{tx('Ask on WhatsApp', 'WhatsApp-இல் கேளுங்கள்')}</WhatsAppButton></EmptyState>}
      </section>
      <FestivalDays />
      {chosen && <RegisterModal event={chosen} left={leftOf(chosen)} sending={sending} onClose={() => setChosen(null)} onSubmit={form => register(chosen, form)} />}
      {dialog}
    </>
  );
}
