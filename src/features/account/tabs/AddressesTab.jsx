import { useState } from 'react';
import { Button, FormError, Input, Select, Textarea } from '@/components/ui';
import { STATES } from '@/data/states';
import { useRecords } from '@/hooks/useStore';
import { isPin } from '@/lib/format';
import { saveData } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';
import { SavedList } from '../parts';

const LABELS = [['Home', 'வீடு'], ['Office', 'அலுவலகம்'], ['Parents', 'பெற்றோர் வீடு'], ['Other', 'வேறு']];

function AddressForm({ value, onSave, onCancel }) {
  const { tx } = useLanguage(), [f, setF] = useState({ label: 'Home', line: '', city: '', state: 'Tamil Nadu', pin: '', ...value }), [error, setError] = useState('');
  const set = key => e => { setF({ ...f, [key]: e.target.value }); setError(''); };
  function submit(e) {
    e.preventDefault();
    if (!f.line.trim() || !f.city.trim()) return setError(tx('Enter the address and the city.', 'முகவரியையும் ஊரையும் எழுதவும்.'));
    if (!isPin(f.pin)) return setError(tx('Enter a PIN code with 6 digits.', '6 இலக்க பின்கோடை எழுதவும்.'));
    onSave({ ...f, line: f.line.trim(), city: f.city.trim(), pin: f.pin.trim() });
  }
  return (
    <form onSubmit={submit} noValidate className="card !border-gold-400 p-5 md:p-7">
      <h3 className="text-xl font-bold text-temple-900">{value ? tx('Change the address', 'முகவரியை மாற்ற') : tx('Add an address', 'முகவரி சேர்க்க')}</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Select label={tx('Whose address?', 'எந்த முகவரி?')} value={f.label} onChange={set('label')}>{LABELS.map(([en, ta]) => <option key={en} value={en}>{tx(en, ta)}</option>)}</Select>
        <Input label={tx('PIN code *', 'பின்கோடு *')} inputMode="numeric" autoComplete="postal-code" maxLength={6} value={f.pin} onChange={set('pin')} />
        <Textarea label={tx('Address *', 'முகவரி *')} rows="2" wrapClassName="sm:col-span-2" autoComplete="street-address" value={f.line} onChange={set('line')} />
        <Input label={tx('City *', 'ஊர் *')} autoComplete="address-level2" value={f.city} onChange={set('city')} />
        <Select label={tx('State', 'மாநிலம்')} autoComplete="address-level1" value={f.state} onChange={set('state')}>{STATES.map(s => <option key={s}>{s}</option>)}</Select>
      </div>
      <FormError>{error}</FormError>
      <div className="mt-5 flex flex-wrap gap-3"><Button type="submit">{tx('Save', 'சேமி')}</Button><Button variant="outline" onClick={onCancel}>{tx('Cancel', 'வேண்டாம்')}</Button></div>
    </form>
  );
}

export function AddressesTab() {
  const { tx } = useLanguage(), addresses = useRecords('addresses');
  const label = a => { const found = LABELS.find(([en]) => en === a.label); return found ? tx(...found) : a.label; };
  return (
    <SavedList list={addresses} onChange={list => saveData('addresses', list)} form={AddressForm} nameOf={label}
      title={tx('Your addresses', 'உங்கள் முகவரிகள்')} text={tx('You can choose one of them when you order from the shop.', 'கடையில் ஆர்டர் செய்யும்போது இதிலிருந்து தேர்ந்தெடுக்கலாம்.')}
      add={tx('Add an address', 'முகவரி சேர்க்க')} empty={tx('No address is saved yet.', 'இன்னும் முகவரி எதுவும் சேமிக்கப்படவில்லை.')}
      card={a => <><h3 className="text-lg font-bold leading-snug text-temple-900">{label(a)}</h3><p className="text-stone-700 whitespace-pre-line break-words">{a.line}</p><p className="text-stone-700">{[a.city, a.state].filter(Boolean).join(', ')} {a.pin}</p></>} />
  );
}
