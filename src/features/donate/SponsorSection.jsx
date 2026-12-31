'use client';
import { useState } from 'react';
import { Choices, ContactFields, PaymentNote, SectionHeading, contactError } from '@/components/shared';
import { Button, FormError, Input, Select, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { useRequest } from '@/hooks/useRequest';
import { useUser } from '@/hooks/useStore';
import { formatDate, newId, rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { sentText } from './sentText';
import { TaxFields, taxDetails, taxError } from './TaxFields';

// Saved in English
const OCCASIONS = [['Birthday', 'பிறந்த நாள்'], ['Wedding anniversary', 'திருமண நாள்'], ['Remembrance (Thithi)', 'நினைவு நாள் (திதி)'], ['Other', 'மற்றவை']];
const MEALS = [[2500, ['50 devotees', '50 பேருக்கு']], [5000, ['100 devotees', '100 பேருக்கு']], [11000, ['Full day', 'முழு நாள்']]];

/** Annadhanam on a day of the devotee's choice */
export function SponsorSection() {
  const { today } = useCatalog(), { lang, tx, dayText } = useLanguage(), user = useUser(), { send, sending, dialog } = useRequest();
  const [form, setForm] = useState({ date: '', occasion: OCCASIONS[0][0], amount: MEALS[0][0], email: '', pan: '', address: '' }), [error, setError] = useState('');
  const f = { ...form, name: form.name ?? user?.name ?? '', mobile: form.mobile ?? user?.mobile ?? '' };
  const change = (key, value) => { setForm({ ...form, [key]: value }); setError(''); }, set = key => e => change(key, e.target.value);
  async function submit(e) {
    e.preventDefault();
    const problem = !f.date || f.date < today ? tx('Choose a date from today on.', 'இன்று அல்லது அதற்குப் பிந்தைய தேதியைத் தேர்ந்தெடுக்கவும்.') : contactError(f, tx) || taxError(f, tx);
    setError(problem);
    if (problem) return;
    await send('donations', { id: newId('DN'), cause: `Annadhanam sponsorship – ${f.occasion} on ${formatDate(f.date)}`, amount: f.amount, name: f.name, contact: f.name, mobile: f.mobile, ...taxDetails(f, lang), sponsorDate: f.date }, sentText(tx, `${tx('Annadhanam', 'அன்னதானம்')}, ${dayText(f.date, { day: 'numeric', month: 'long', year: 'numeric' })}`));
  }
  return (
    <section id="sponsor" className="bg-[#f8ecd6] scroll-mt-[4.5rem]">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <SectionHeading title={['Annadhanam on your special day', 'உங்கள் சிறப்பு நாளில் அன்னதானம்']} text={["On a birthday, anniversary or remembrance day we serve food in your family's name, and send you photos on WhatsApp.", 'பிறந்த நாள், திருமண நாள், நினைவு நாளில் உங்கள் குடும்பத்தின் பெயரில் உணவு வழங்கி, படங்களை WhatsApp-இல் அனுப்புவோம்.']} />
          <TempleImage src={IMG.annadhanam} alt={tx('Annadhanam served on banana leaves', 'வாழை இலையில் அன்னதானம்')} className="mt-6 w-full aspect-video object-cover rounded-card" />
        </div>
        <form onSubmit={submit} noValidate className="card p-5 md:p-7 grid gap-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <Input label={tx('Date *', 'தேதி *')} type="date" min={today} value={f.date} onChange={set('date')} />
            <Select label={tx('Occasion', 'விசேஷம்')} value={f.occasion} onChange={set('occasion')}>{OCCASIONS.map(([en, ta]) => <option key={en} value={en}>{tx(en, ta)}</option>)}</Select>
          </div>
          <Choices label={tx('Food for', 'உணவு')} className="grid-cols-3" value={f.amount} onChange={v => change('amount', v)} options={MEALS.map(([amount, label]) => [amount, rupee(amount), tx(...label)])} />
          <ContactFields f={f} set={set} />
          <TaxFields f={f} set={set} />
          <div><FormError>{error}</FormError>
            <Button type="submit" disabled={sending} className="w-full mt-2 text-lg">{tx(`Sponsor for ${rupee(f.amount)}`, `${rupee(f.amount)} அன்னதானம் அளிக்க`)}</Button>
            <PaymentNote className="mt-3 text-sm text-stone-600 text-center">{tx('You do not pay here. The temple office shares the payment details on WhatsApp.', 'இங்கு பணம் செலுத்த வேண்டாம். கோவில் அலுவலகம் கட்டண விவரத்தை WhatsApp-இல் அனுப்பும்.')}</PaymentNote></div>
        </form>
      </div>
      {dialog}
    </section>
  );
}
