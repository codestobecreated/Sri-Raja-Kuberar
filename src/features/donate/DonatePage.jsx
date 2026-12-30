'use client';
import { useState } from 'react';
import { ActionBar, Choices, ContactFields, PageHero, PaymentNote, contactError } from '@/components/shared';
import { Button, Checkbox, FormError, Input, TempleImage } from '@/components/ui';
import { useRequest } from '@/hooks/useRequest';
import { useUser } from '@/hooks/useStore';
import { newId, rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { SponsorSection } from './SponsorSection';
import { sentText } from './sentText';

const AMOUNTS = [501, 1001, 2501, 5001];
const GENERAL = { id: 'general', name: 'General temple fund', ta: 'கோவில் பொது நிதி', desc: 'Used where the temple needs it most.', desc_ta: 'கோவிலுக்கு மிகவும் தேவையான பணிக்குப் பயன்படும்.' };

/** A cause to choose: photo card, or a plain row when it has no photo */
function CauseOption({ cause, checked, onChoose }) {
  const { tx, name } = useLanguage();
  return (
    <label className={`group cursor-pointer rounded-card bg-white overflow-hidden border border-sandal hover:shadow-soft transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold-300 ${cause.img ? 'flex flex-col' : 'col-span-2'} ${checked ? 'outline outline-[3px] outline-gold-400' : ''}`}>
      <input type="radio" name="cause" value={cause.id} checked={checked} onChange={() => onChoose(cause.id)} className="sr-only" />
      {cause.img && <span className="block aspect-video overflow-hidden"><TempleImage src={cause.img} alt="" className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-700" /></span>}
      <span className={`flex-1 flex gap-3 p-3 sm:p-5 ${checked ? 'bg-gold-50' : ''}`}>
        <span aria-hidden="true" className={`mt-0.5 sm:mt-1 w-5 h-5 shrink-0 rounded-full border-2 grid place-items-center ${checked ? 'border-temple-700' : 'border-stone-400'}`}>{checked && <i className="w-2.5 h-2.5 rounded-full bg-temple-700" />}</span>
        <span className="min-w-0"><b className={`block leading-snug text-temple-900 ${tx('text-base sm:text-xl', 'text-[15px] sm:text-lg')}`}>{name(cause, 'name', 'ta')}</b><span className={`text-[15px] leading-snug text-stone-600 mt-1 ${cause.img ? 'hidden sm:block' : 'block'}`}>{name(cause, 'desc', 'desc_ta')}</span></span>
      </span>
    </label>
  );
}

export function DonatePage({ cause = '', amount = '' }) {
  const { donations } = useCatalog(), { t, tx, name } = useLanguage(), user = useUser(), { send, sending, dialog } = useRequest();
  const causes = [...donations, GENERAL];
  const [form, setForm] = useState({ cause: causes.some(c => c.id === cause) ? cause : causes[0].id, amount: +amount > 0 ? String(+amount) : '', email: '', pan: '', monthly: false, anonymous: false }), [error, setError] = useState('');
  const f = { ...form, name: form.name ?? user?.name ?? '', mobile: form.mobile ?? user?.mobile ?? '' }; // filled in for a logged-in devotee
  const change = (key, value) => { setForm({ ...form, [key]: value }); setError(''); }, set = key => e => change(key, e.target.type === 'checkbox' ? e.target.checked : e.target.value);
  const chosen = causes.find(c => c.id === f.cause), total = Math.floor(+f.amount) || 0;

  function problem() {
    if (total < 11) return tx('Choose an amount, or enter ₹11 or more.', 'தொகையைத் தேர்ந்தெடுக்கவும், அல்லது ₹11-க்கு மேல் எழுதவும்.');
    if (f.pan && !/^[A-Z]{5}\d{4}[A-Z]$/i.test(f.pan.trim())) return tx('Check the PAN: 10 characters, like ABCDE1234F.', 'PAN எண்ணைச் சரிபார்க்கவும்: ABCDE1234F போல 10 எழுத்துகள்.');
    return contactError(f, tx);
  }
  async function submit(e) {
    e.preventDefault();
    const found = problem();
    setError(found);
    if (found) return;
    await send('donations', { id: newId('DN'), cause: chosen.name, amount: total, name: f.name, contact: f.anonymous ? 'Anonymous' : f.name, mobile: f.mobile, email: f.email, pan: f.pan.trim().toUpperCase(), monthly: f.monthly }, sentText(tx, name(chosen, 'name', 'ta')));
  }
  return (
    <>
      <PageHero title={t('donate')} subtitle={tx('Support annadhanam, the goshala, education and the temple works.', 'அன்னதானம், கோசாலை, கல்வி, கோவில் திருப்பணிக்கு உதவுங்கள்.')} crumbs={[[t('donate')]]} />
      <form onSubmit={submit} noValidate className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <fieldset className="lg:col-span-7 min-w-0">
          <legend className="text-2xl font-bold text-temple-900 mb-4">{tx('What would you like to support?', 'எதற்கு உதவ விரும்புகிறீர்கள்?')}</legend>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">{causes.map(c => <CauseOption key={c.id} cause={c} checked={c.id === f.cause} onChoose={id => change('cause', id)} />)}</div>
        </fieldset>
        <div id="give" className="lg:col-span-5 min-w-0 card p-5 md:p-7 grid gap-4 lg:sticky lg:top-24 scroll-mt-24">
          <div><h2 className="text-2xl font-bold text-temple-900">{tx('Your donation', 'உங்கள் நன்கொடை')}</h2><p aria-live="polite" className="text-lg text-gold-700 font-semibold">{name(chosen, 'name', 'ta')}</p></div>
          <Choices label={tx('Amount', 'தொகை')} className="grid-cols-4" value={total} onChange={v => change('amount', String(v))} options={AMOUNTS.map(a => [a, rupee(a)])} />
          <Input label={tx('Other amount (₹)', 'வேறு தொகை (₹)')} type="number" inputMode="numeric" min="11" value={f.amount} onChange={set('amount')} />
          <ContactFields f={f} set={set} />
          <div className="grid sm:grid-cols-2 gap-3">
            <Input label={tx('Email (optional)', 'மின்னஞ்சல் (விரும்பினால்)')} type="email" autoComplete="email" value={f.email} onChange={set('email')} />
            <Input label={tx('PAN for receipt (optional)', 'ரசீதுக்கு PAN (விரும்பினால்)')} maxLength={10} className="uppercase" value={f.pan} onChange={set('pan')} />
          </div>
          <div className="grid gap-2.5">
            <Checkbox className="!text-base" checked={f.monthly} onChange={set('monthly')}>{tx('I would like to give this every month', 'ஒவ்வொரு மாதமும் அளிக்க விரும்புகிறேன்')}</Checkbox>
            <Checkbox className="!text-base" checked={f.anonymous} onChange={set('anonymous')}>{tx('Do not show my name to others', 'என் பெயரை மற்றவர்களுக்குக் காட்ட வேண்டாம்')}</Checkbox>
          </div>
          <div><FormError>{error}</FormError>
            <Button type="submit" disabled={sending} className="w-full mt-2 text-lg">{total >= 11 ? tx(`Donate ${rupee(total)}`, `${rupee(total)} நன்கொடை அளிக்க`) : tx('Donate', 'நன்கொடை அளிக்க')}</Button>
            <PaymentNote className="mt-3 text-sm text-stone-600 text-center">{tx('You do not pay here. The temple office shares the payment details on WhatsApp, and a receipt once your donation is received.', 'இங்கு பணம் செலுத்த வேண்டாம். கோவில் அலுவலகம் கட்டண விவரத்தை WhatsApp-இல் அனுப்பும்; நன்கொடை கிடைத்ததும் ரசீது தரும்.')}</PaymentNote></div>
        </div>
      </form>
      <SponsorSection />
      <ActionBar until="give" label={tx('You support', 'உங்கள் உதவி')} price={<span className="text-base leading-tight">{name(chosen, 'name', 'ta')}</span>}><Button href="#give" className="!px-6 whitespace-nowrap">{tx('Continue', 'தொடர்க')}</Button></ActionBar>
      {dialog}
    </>
  );
}
