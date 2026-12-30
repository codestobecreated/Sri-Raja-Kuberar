'use client';
import { useState } from 'react';
import { Choices, ContactFields, PaymentNote, contactError } from '@/components/shared';
import { Button, FormError, Input, Modal, Textarea } from '@/components/ui';
import { useUser } from '@/hooks/useStore';
import { isPin, newId, rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const MAX_SEATS = 5;

export function RegisterModal({ event, left, sending, onClose, onSubmit }) {
  const { dakshinai } = useCatalog(), { tx, name, dayText } = useLanguage(), user = useUser();
  const [form, setForm] = useState({ seats: 1, line: '', city: '', pin: '' }), [error, setError] = useState('');
  const f = { ...form, name: form.name ?? user?.name ?? '', mobile: form.mobile ?? user?.mobile ?? '' }; // filled in for a logged-in devotee
  const change = (key, value) => { setForm({ ...form, [key]: value }); setError(''); }, set = key => e => change(key, e.target.value);
  const parcel = !!event.dakshinai, amount = event.price * f.seats;

  function submit(e) {
    e.preventDefault();
    const problem = contactError(f, tx)
      || (parcel && (!f.line.trim() || !f.city.trim()) ? tx('Enter the address for your parcel.', 'பார்சல் அனுப்ப முகவரியை எழுதவும்.') : '')
      || (parcel && !isPin(f.pin) ? tx('Enter the 6-digit PIN code.', '6 இலக்க PIN கோடை எழுதவும்.') : '');
    setError(problem);
    if (problem) return;
    onSubmit({
      id: newId('EV'), event: event.name, name: f.name.trim(), mobile: f.mobile, seats: f.seats, amount,
      dakshinai: parcel, address: parcel ? { line: f.line.trim(), city: f.city.trim(), pin: f.pin.trim() } : null,
    });
  }
  return (
    <Modal onClose={onClose} label={name(event, 'name', 'ta')}>
      <form noValidate className="p-5 sm:p-7 grid gap-4" onSubmit={submit}>
        <div className="pr-10"><h2 className="text-2xl font-bold leading-snug text-temple-900">{name(event, 'name', 'ta')}</h2><p className="text-gold-700 font-semibold">{dayText(event.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
        <Choices label={tx('Seats', 'இடங்கள்')} className="grid-cols-5" value={f.seats} onChange={n => change('seats', n)} options={Array.from({ length: Math.min(MAX_SEATS, left) }, (_, i) => [i + 1, i + 1])} />
        <ContactFields f={f} set={set} />
        {parcel && (
          <fieldset className="grid gap-3 border-t border-sandal pt-4">
            <legend className="sr-only">{tx('Address', 'முகவரி')}</legend>
            <p className="text-stone-700">{tx(`We send the ${dakshinai.name} to this address, free of charge.`, `${name(dakshinai, 'name', 'ta')} இந்த முகவரிக்கு இலவசமாக அனுப்பப்படும்.`)}</p>
            <Textarea label={tx('House number, street *', 'வீட்டு எண், தெரு *')} rows="2" autoComplete="street-address" value={f.line} onChange={set('line')} />
            <div className="grid grid-cols-2 gap-3"><Input label={tx('City *', 'ஊர் *')} wrapClassName="min-w-0" autoComplete="address-level2" value={f.city} onChange={set('city')} /><Input label={tx('PIN code *', 'PIN கோடு *')} wrapClassName="min-w-0" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={f.pin} onChange={set('pin')} /></div>
          </fieldset>
        )}
        <div><FormError>{error}</FormError>
          <Button type="submit" className="w-full mt-2 text-lg" disabled={sending}>{amount ? tx(`Request seats, ${rupee(amount)}`, `${rupee(amount)} இடம் பதிவு செய்`) : tx('Register', 'பதிவு செய்')}</Button>
          {amount > 0 && <PaymentNote className="mt-3 text-sm text-stone-600 text-center">{tx('You do not pay here. The temple office shares the payment details on WhatsApp.', 'இங்கு பணம் செலுத்த வேண்டாம். கோவில் அலுவலகம் கட்டண விவரத்தை WhatsApp-இல் அனுப்பும்.')}</PaymentNote>}</div>
      </form>
    </Modal>
  );
}
