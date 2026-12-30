import { useState } from 'react';
import { Button, FormError, Input } from '@/components/ui';
import { isValidMobile } from '@/lib/format';
import { findRequest } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';
import { progressOf } from './progress';
import { RequestDetails } from './RequestDetails';
import { useRequestText } from './useRequestText';

/** Looks up one request on the backend. It needs the request ID and the mobile number it was made with. */
export function FindRequest({ id = '', title }) {
  const { tx } = useLanguage(), textOf = useRequestText();
  const [form, setForm] = useState({ id, mobile: '' }), [busy, setBusy] = useState(false), [error, setError] = useState(''), [found, setFound] = useState(null);
  const set = key => e => { setForm({ ...form, [key]: e.target.value }); setError(''); };

  async function submit(e) {
    e.preventDefault();
    if (!form.id.trim()) return setError(tx('Enter the request ID.', 'கோரிக்கை எண்ணை எழுதவும்.'));
    if (!isValidMobile(form.mobile)) return setError(tx('Enter the 10-digit mobile number you booked with.', 'பதிவு செய்தபோது கொடுத்த 10 இலக்க மொபைல் எண்ணை எழுதவும்.'));
    setBusy(true);
    const res = await findRequest(form.id, form.mobile);
    setBusy(false);
    if (res?.ok) return setFound(res);
    setError(res?.error === 'wait' ? tx('Too many tries. Please try again in an hour, or ask us on WhatsApp.', 'பலமுறை முயன்றுவிட்டீர்கள். ஒரு மணி நேரம் கழித்து முயலுங்கள், அல்லது WhatsApp-இல் கேளுங்கள்.')
      : res?.error === 'none' ? tx('No request with this ID and mobile number. Please check both.', 'இந்த எண், மொபைல் எண்ணில் கோரிக்கை இல்லை. இரண்டையும் சரிபார்க்கவும்.')
      : tx('We could not look it up just now. Please try again, or ask us on WhatsApp.', 'இப்போது பார்க்க முடியவில்லை. மீண்டும் முயலுங்கள், அல்லது WhatsApp-இல் கேளுங்கள்.'));
  }
  if (found) {
    const { kind, item } = found, text = textOf(kind, item), { status } = progressOf(kind, item);
    return (
      <div className="card p-5 md:p-7" role="status">
        <h2 className="text-xl font-bold leading-snug text-temple-900">{text.title}</h2>
        <p className="text-stone-700">{text.when}</p>
        <p className="mt-2 mb-3 text-lg font-bold text-temple-700">{tx(...status)}</p>
        <RequestDetails kind={kind} record={item} />
        <Button variant="outline" className="mt-5 w-full" onClick={() => { setFound(null); setForm({ ...form, id: '' }); }}>{tx('Look up another request', 'வேறு கோரிக்கையைப் பார்க்க')}</Button>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="card p-5 md:p-7 grid gap-4">
      <h2 className="text-2xl font-bold leading-snug text-temple-900">{title}</h2>
      <Input label={tx('Request ID', 'கோரிக்கை எண்')} placeholder="RK2612301234" autoCapitalize="characters" autoComplete="off" value={form.id} onChange={set('id')} />
      <Input label={tx('Mobile number you booked with', 'பதிவு செய்த மொபைல் எண்')} inputMode="tel" autoComplete="tel" value={form.mobile} onChange={set('mobile')} />
      <FormError>{error}</FormError>
      <Button type="submit" disabled={busy} className="w-full text-lg">{busy ? tx('Looking…', 'தேடுகிறது…') : tx('Show the status', 'நிலையைக் காட்டு')}</Button>
    </form>
  );
}
