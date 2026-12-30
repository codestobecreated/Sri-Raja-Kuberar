'use client';
import { Checkbox, Input, Select, Textarea } from '@/components/ui';
import { STATES } from '@/data/states';
import { rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { PRASADAM_FEE } from '../useBooking';
import { StepTitle } from './StepTitle';

const COUNTRIES = ['India', 'Singapore', 'Malaysia', 'UAE', 'USA', 'UK', 'Other'];

function AddressFields({ address, onChange }) {
  const { tx } = useLanguage(), field = key => ({ value: address[key], onChange: e => onChange({ ...address, [key]: e.target.value }) });
  return (
    <div className="grid grid-cols-2 gap-3 mt-4">
      <Textarea label={tx('Address *', 'முகவரி *')} wrapClassName="col-span-2" rows="2" autoComplete="street-address" {...field('line')} />
      <Input label={tx('City *', 'ஊர் *')} autoComplete="address-level2" {...field('city')} /><Input label={tx('PIN / ZIP *', 'பின்கோடு *')} autoComplete="postal-code" {...field('pin')} />
      {address.country === 'India' && <Select label={tx('State', 'மாநிலம்')} wrapClassName="min-w-0" autoComplete="address-level1" {...field('state')}>{STATES.map(s => <option key={s}>{s}</option>)}</Select>}
      <Select label={tx('Country', 'நாடு')} wrapClassName={`min-w-0 ${address.country === 'India' ? '' : 'col-span-2'}`} {...field('country')}>{COUNTRIES.map(c => <option key={c}>{c}</option>)}</Select>
    </div>
  );
}

export function ContactStep({ booking: { pooja, form, update, name, mobile } }) {
  const { dakshinai } = useCatalog(), { tx } = useLanguage();
  return (
    <>
      <StepTitle title={tx('Contact and prasadam', 'தொடர்பு, பிரசாதம்')}>{tx('No account needed. The temple office replies on this WhatsApp number.', 'கணக்கு தேவையில்லை. கோவில் அலுவலகம் இந்த WhatsApp எண்ணில் பதிலளிக்கும்.')}</StepTitle>
      <div className="grid gap-3 mt-5">
        <Input label={tx('Your name *', 'உங்கள் பெயர் *')} autoComplete="name" value={name} onChange={e => update({ name: e.target.value })} />
        <Input label={tx('Mobile / WhatsApp number *', 'மொபைல் / WhatsApp எண் *')} inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" value={mobile} onChange={e => update({ mobile: e.target.value })} />
        <Input label={tx('Email (optional)', 'மின்னஞ்சல் (விரும்பினால்)')} type="email" autoComplete="email" value={form.email} onChange={e => update({ email: e.target.value })} />
      </div>
      {pooja.yagam
        ? <div className="mt-6 rounded-card bg-gold-50 border border-gold-200 p-4 text-[15px]"><b className="text-temple-900">{tx(`${dakshinai.name}, sent free`, `${dakshinai.ta}, இலவசம்`)}</b><p className="text-stone-700 mt-1">{tx(`After the yagam we courier ${dakshinai.items.join(', ')} to this address.`, 'யாகம் முடிந்ததும் கீழே உள்ள முகவரிக்கு கூரியரில் அனுப்பப்படும்.')}</p></div>
        : <Checkbox className="mt-6 !text-base font-semibold text-temple-900" checked={form.prasadam} onChange={e => update({ prasadam: e.target.checked })}>{tx(`Send prasadam to my address (+${rupee(PRASADAM_FEE)})`, `என் முகவரிக்குப் பிரசாதம் அனுப்பவும் (+${rupee(PRASADAM_FEE)})`)}</Checkbox>}
      {form.prasadam && <AddressFields address={form.address} onChange={address => update({ address })} />}
    </>
  );
}
