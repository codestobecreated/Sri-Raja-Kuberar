'use client';
import { useState } from 'react';
import { ActionBar, ContactFields, NakshatraSelect, PageHero, PaymentNote, contactError } from '@/components/shared';
import { Button, FormError, Icon, PictureIcon } from '@/components/ui';
import { useRequest } from '@/hooks/useRequest';
import { useRecords, useStored, useUser } from '@/hooks/useStore';
import { newId, rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { HowItWorks } from './HowItWorks';
import { daysOfPlan, savingOf } from './planDays';
import { SubscriptionCard } from './SubscriptionCard';

const NONE = [], DAYS_SHOWN = 6;
// plan id → gold icon; a plan added in the backend shows the icon chosen there
const PICTURES = { pradosham: 'pradosham', pournami: 'pournami', sashti: 'vel', amavasai: 'amavasai', all: 'subscription' };

function PlanOption({ plan, checked, onChoose }) {
  const { subPlans, specialDays, today } = useCatalog(), { tx, name, dayText } = useLanguage();
  const next = daysOfPlan(plan, specialDays, today)[0], saving = savingOf(plan, subPlans);
  return (
    <label className={`block cursor-pointer rounded-card border bg-white p-4 sm:p-5 transition hover:shadow-soft has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold-300 ${checked ? 'border-transparent outline outline-[3px] outline-gold-400 !bg-gold-50' : 'border-sandal'}`}>
      <span className="flex items-center gap-3 sm:gap-5">
        <input type="radio" name="plan" value={plan.id} checked={checked} onChange={() => onChoose(plan.id)} className="w-5 h-5 shrink-0 accent-temple-700" />
        {PICTURES[plan.id] ? <PictureIcon name={PICTURES[plan.id]} className="w-12 h-12 sm:w-16 sm:h-16" /> : <span className="text-4xl text-gold-700"><Icon name={plan.icon} /></span>}
        <span className="flex-1 min-w-0">
          <b className={`block text-temple-900 leading-snug ${tx('text-lg sm:text-xl', 'text-base sm:text-lg')}`}>{name(plan, 'name', 'ta')}</b>
          <span className="block text-[15px] leading-snug text-stone-600">{name(plan, 'per', 'per_ta')}{next && <span className="block sm:inline"><span className="hidden sm:inline">, </span>{tx(`next on ${dayText(next.date, { day: 'numeric', month: 'long' })}`, `அடுத்தது ${dayText(next.date, { day: 'numeric', month: 'long' })}`)}</span>}</span>
          {saving > 0 && <span className="block mt-0.5 text-[15px] font-semibold text-emerald-700">{tx(`${rupee(saving)} less than the four separately`, `தனித்தனியாக எடுப்பதை விட ${rupee(saving)} குறைவு`)}</span>}
        </span>
        <span className="shrink-0 text-right leading-tight"><b className="block text-xl sm:text-2xl text-temple-800">{rupee(plan.price)}</b><span className="text-sm text-stone-600">{tx('a month', 'மாதம்')}</span></span>
      </span>
    </label>
  );
}

/** For a devotee who has subscribed in this browser or account: the next month is paid here, without logging in */
function YourSubscriptions() {
  const { tx } = useLanguage(), subs = useRecords('subs').filter(s => !s.cancelled);
  if (!subs.length) return null;
  return (
    <section id="yours" className="max-w-7xl mx-auto px-4 pt-10 md:pt-14 scroll-mt-24">
      <h2 className="text-2xl font-bold text-temple-900 mb-4">{tx('Your subscriptions', 'உங்கள் மாத பூஜைகள்')}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">{subs.map(s => <SubscriptionCard key={s.id} sub={s} />)}</div>
    </section>
  );
}

export function SubscriptionsPage() {
  const { subPlans, specialDays, today } = useCatalog(), { t, tx, name, dayText } = useLanguage(), user = useUser(), [first] = useStored('family', NONE);
  const [form, setForm] = useState({ plan: subPlans[0]?.id }), [error, setError] = useState(''), { send, sending, dialog } = useRequest();
  // filled in for a logged-in devotee
  const f = { ...form, name: form.name ?? (first?.name || user?.name || ''), nak: form.nak ?? (first?.nak || ''), mobile: form.mobile ?? (user?.mobile || '') };
  const change = (key, value) => { setForm({ ...form, [key]: value }); setError(''); }, set = key => e => change(key, e.target.value);
  const plan = subPlans.find(p => p.id === f.plan), days = plan ? daysOfPlan(plan, specialDays, today) : NONE;

  async function submit(e) {
    e.preventDefault();
    const problem = contactError(f, tx) || (f.nak ? '' : tx('Choose the nakshatra for the archana.', 'அர்ச்சனைக்கு நட்சத்திரத்தைத் தேர்ந்தெடுக்கவும்.'));
    setError(problem);
    if (problem) return;
    await send('subs', { id: newId('SB'), plan: plan.name, price: plan.price, name: f.name.trim(), nak: f.nak, mobile: f.mobile, next: days[0]?.date || '', active: false }, s => ({
      title: tx('Subscription request ready', 'மாத பூஜை கோரிக்கை தயார்'), summary: `${name(plan, 'name', 'ta')} · ${tx(`${rupee(s.price)} a month`, `மாதம் ${rupee(s.price)}`)}`,
      // in English for the temple office
      lines: ['Vanakkam, I would like to subscribe.', `Request ID: ${s.id}`, `Plan: ${s.plan} – ${rupee(s.price)}/month`, `Name: ${s.name}, ${s.nak}`, `Mobile: ${s.mobile}`],
    }));
  }
  return (
    <>
      <PageHero title={tx('Pooja Subscriptions', 'மாத பூஜை')} subtitle={tx("Archana in your family's name on every Pradosham, Pournami, Sashti and Amavasai, without booking each time.", 'ஒவ்வொரு பிரதோஷம், பௌர்ணமி, சஷ்டி, அமாவாசையிலும் உங்கள் குடும்பப் பெயரில் அர்ச்சனை. ஒவ்வொரு முறையும் பதிவு செய்ய வேண்டாம்.')} crumbs={[[t('services')], [tx('Subscriptions', 'மாத பூஜை')]]} />
      <YourSubscriptions />
      {plan && (
        <form onSubmit={submit} noValidate className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <fieldset className="lg:col-span-7 min-w-0">
            <legend className="text-2xl font-bold text-temple-900 mb-4">{tx('Which days?', 'எந்த நாட்கள்?')}</legend>
            <div className="grid gap-3 sm:gap-4">{subPlans.map(p => <PlanOption key={p.id} plan={p} checked={p.id === plan.id} onChoose={id => change('plan', id)} />)}</div>
          </fieldset>
          <div id="details" className="lg:col-span-5 min-w-0 card overflow-hidden lg:sticky lg:top-24 scroll-mt-24">
            <div className="bg-temple-700 text-gold-100 px-5 md:px-7 py-4 flex flex-wrap items-baseline justify-between gap-x-4" aria-live="polite"><h2 className="text-xl font-bold leading-snug">{name(plan, 'name', 'ta')}</h2><p>{tx(`${rupee(plan.price)} a month`, `மாதம் ${rupee(plan.price)}`)}</p></div>
            <div className="p-5 md:p-7 grid gap-4">
              {days.length > 0 && (
                <div><h3 className="font-semibold text-temple-900">{tx('Coming days', 'வரும் நாட்கள்')}</h3>
                  <ul className="mt-1 grid grid-cols-2 gap-x-5">{days.slice(0, DAYS_SHOWN).map(d => <li key={d.type + d.date} className="border-b border-sandal py-1.5 leading-snug"><b className="text-gold-700">{dayText(d.date, { day: 'numeric', month: 'short', weekday: 'short' })}</b>{plan.id === 'all' && <span className="block text-[15px] text-stone-700">{tx(d.type, d.ta)}</span>}</li>)}</ul></div>
              )}
              <ContactFields f={f} set={set} />
              <NakshatraSelect label={tx('Nakshatra *', 'நட்சத்திரம் *')} value={f.nak} onChange={set('nak')} />
              <div><FormError>{error}</FormError>
                <Button type="submit" disabled={sending} className="w-full mt-2 text-lg">{tx('Request subscription', 'மாத பூஜை பதிவு செய்')}</Button>
                <PaymentNote className="mt-3 text-sm text-stone-600 text-center" online={tx('You pay for the first month in the next step. Nothing is taken automatically after that.', 'அடுத்து முதல் மாதக் கட்டணத்தைச் செலுத்தலாம். அதன் பிறகு தானாகப் பணம் எடுக்கப்படாது.')}>{tx('You do not pay here. It starts after the temple office confirms on WhatsApp.', 'இங்கு பணம் செலுத்த வேண்டாம். கோவில் அலுவலகம் WhatsApp-இல் உறுதி செய்த பிறகு தொடங்கும்.')}</PaymentNote></div>
            </div>
          </div>
        </form>
      )}
      <HowItWorks />
      {plan && <ActionBar until="details" label={name(plan, 'name', 'ta')} price={rupee(plan.price)}><Button href="#details" className="!px-6 whitespace-nowrap">{tx('Continue', 'தொடர்க')}</Button></ActionBar>}
      {dialog}
    </>
  );
}
