'use client';
import { useState } from 'react';
import { ActionBar, ContactFields, NakshatraSelect, PageHero, PaymentNote, contactError } from '@/components/shared';
import { Button, FormError, Select } from '@/components/ui';
import { useRequest } from '@/hooks/useRequest';
import { useStored, useUser } from '@/hooks/useStore';
import { newId, rupee } from '@/lib/format';
import { addMonths } from '@/lib/plans';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { AfterJoining } from './AfterJoining';
import { perText } from './plan';
import { YourMemberships } from './YourMemberships';

const NONE = [], DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1));
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function PlanOption({ plan, checked, onChoose }) {
  const { tx, name } = useLanguage();
  return (
    <label className={`block cursor-pointer rounded-card border bg-white p-5 md:p-6 transition hover:shadow-soft has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold-300 ${checked ? 'border-transparent outline outline-[3px] outline-gold-400 !bg-gold-50' : 'border-sandal'}`}>
      <span className="flex items-start gap-3 sm:gap-4">
        <input type="radio" name="plan" value={plan.id} checked={checked} onChange={() => onChoose(plan.id)} className="w-5 h-5 mt-1 shrink-0 accent-temple-700" />
        <span className="flex-1 min-w-0">
          <span className="flex flex-wrap items-baseline justify-between gap-x-4">
            <b className={`text-temple-900 leading-snug ${tx('text-xl md:text-2xl', 'text-lg md:text-xl')}`}>{name(plan, 'name', 'ta')}</b>
            <span className="leading-tight text-stone-600"><b className="text-xl md:text-2xl text-temple-800">{rupee(plan.price)}</b> {perText(plan.per, tx)}</span>
          </span>
          <span className="block mt-3 border-b border-[#ead9b8]">{name(plan, 'perks', 'perks_ta').map(p => <span key={p} className="block border-t border-[#ead9b8] py-2 leading-snug text-stone-800">{p}</span>)}</span>
        </span>
      </span>
    </label>
  );
}

export function MembershipPage() {
  const { membership, today } = useCatalog(), { t, tx, name, dayText } = useLanguage(), user = useUser(), [first] = useStored('family', NONE);
  const [form, setForm] = useState({ plan: membership[0]?.id, day: '', month: '' }), [error, setError] = useState(''), { send, sending, dialog } = useRequest();
  // filled in for a logged-in devotee
  const f = { ...form, name: form.name ?? (user?.name || ''), nak: form.nak ?? (first?.nak || ''), mobile: form.mobile ?? (user?.mobile || '') };
  const change = (key, value) => { setForm({ ...form, [key]: value }); setError(''); }, set = key => e => change(key, e.target.value);
  const plan = membership.find(p => p.id === f.plan);
  const until = plan?.per === 'year' ? tx(`Runs until ${dayText(addMonths(today, 12), { day: 'numeric', month: 'long', year: 'numeric' })}`, `${dayText(addMonths(today, 12), { day: 'numeric', month: 'long', year: 'numeric' })} வரை`) : tx('No end date', 'முடிவு தேதி இல்லை');

  async function submit(e) {
    e.preventDefault();
    const problem = contactError(f, tx) || (!f.day === !f.month ? '' : tx('Choose both the day and the month of the birthday.', 'பிறந்தநாளின் தேதி, மாதம் இரண்டையும் தேர்ந்தெடுக்கவும்.'));
    setError(problem);
    if (problem) return;
    const birthday = f.day && `${f.day} ${f.month}`;
    await send('members', { id: newId('MB'), plan: plan.name, amount: plan.price, per: plan.per, name: f.name.trim(), mobile: f.mobile, nak: f.nak, birthday }, m => ({
      title: tx('Membership request ready', 'உறுப்பினர் கோரிக்கை தயார்'), summary: `${name(plan, 'name', 'ta')} · ${rupee(plan.price)} ${perText(plan.per, tx)}`,
      // in English for the temple office
      lines: [`Vanakkam, I would like to become a ${m.plan} member.`, `Request ID: ${m.id}`, `Amount: ${rupee(m.amount)} (${m.per})`, `Name: ${m.name}${m.nak ? `, ${m.nak}` : ''}`, ...(m.birthday ? [`Birthday: ${m.birthday}`] : []), `Mobile: ${m.mobile}`],
    }));
  }
  return (
    <>
      <PageHero title={t('membership')} subtitle={tx('Archana in your name through the year, and a lasting bond with the peedam.', 'ஆண்டு முழுவதும் உங்கள் பெயரில் அர்ச்சனை, பீடத்துடன் நிலையான பந்தம்.')} crumbs={[[t('membership')]]} />
      <YourMemberships />
      {plan && (
        <form onSubmit={submit} noValidate className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <fieldset className="lg:col-span-7 min-w-0">
            <legend className="text-2xl font-bold text-temple-900 mb-4">{tx('Which membership?', 'எந்த உறுப்பினர் திட்டம்?')}</legend>
            <div className="grid gap-4">{membership.map(p => <PlanOption key={p.id} plan={p} checked={p.id === plan.id} onChoose={id => change('plan', id)} />)}</div>
          </fieldset>
          <div id="details" className="lg:col-span-5 min-w-0 card overflow-hidden lg:sticky lg:top-24 scroll-mt-24">
            <div className="bg-temple-700 text-gold-100 px-5 md:px-7 py-4" aria-live="polite">
              <h2 className="flex flex-wrap items-baseline justify-between gap-x-4 text-xl font-bold leading-snug"><span>{name(plan, 'name', 'ta')}</span><span>{rupee(plan.price)}</span></h2>
              <p>{until}</p>
            </div>
            <div className="p-5 md:p-7 grid gap-4">
              <ContactFields f={f} set={set} />
              <NakshatraSelect label={tx('Nakshatra (optional)', 'நட்சத்திரம் (விரும்பினால்)')} value={f.nak} onChange={set('nak')} />
              <fieldset className="min-w-0"><legend className="label">{tx('Birthday, for the archana (optional)', 'பிறந்தநாள், அர்ச்சனைக்காக (விரும்பினால்)')}</legend>
                <div className="grid grid-cols-2 gap-3">
                  <Select aria-label={tx('Day', 'தேதி')} value={f.day} onChange={set('day')}><option value="">{tx('Day', 'தேதி')}</option>{DAYS.map(d => <option key={d}>{d}</option>)}</Select>
                  <Select aria-label={tx('Month', 'மாதம்')} value={f.month} onChange={set('month')}><option value="">{tx('Month', 'மாதம்')}</option>{MONTHS.map((m, i) => <option key={m} value={m}>{dayText(new Date(2027, i, 1), { month: 'long' })}</option>)}</Select>
                </div>
              </fieldset>
              <div><FormError>{error}</FormError>
                <Button type="submit" disabled={sending} className="w-full mt-2 text-lg">{tx('Become a member', 'உறுப்பினர் ஆக')}</Button>
                <PaymentNote className="mt-3 text-sm text-stone-600 text-center" online={tx('You pay once, in the next step. Nothing is taken automatically after that.', 'அடுத்த படியில் ஒருமுறை செலுத்தலாம். அதன் பிறகு தானாகப் பணம் எடுக்கப்படாது.')}>{tx('You do not pay here. The temple office confirms your membership and shares the payment details on WhatsApp.', 'இங்கு பணம் செலுத்த வேண்டாம். கோயில் அலுவலகம் உறுதி செய்து கட்டண விவரத்தை WhatsApp-இல் அனுப்பும்.')}</PaymentNote></div>
            </div>
          </div>
        </form>
      )}
      <AfterJoining />
      {plan && <ActionBar until="details" label={name(plan, 'name', 'ta')} price={rupee(plan.price)}><Button href="#details" className="!px-6 whitespace-nowrap">{tx('Continue', 'தொடர்க')}</Button></ActionBar>}
      {dialog}
    </>
  );
}
