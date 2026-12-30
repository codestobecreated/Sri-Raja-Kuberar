import { useEffect, useRef, useState } from 'react';
import { ContactFields, WhatsAppButton, contactError } from '@/components/shared';
import { Button, Dropdown, FormError, Input, Textarea } from '@/components/ui';
import { useUser } from '@/hooks/useStore';
import { sendContact } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';

// the English text is what the temple office reads
const TOPICS = [
  ['Pooja booking', 'பூஜை பதிவு'], ['Prasadam and orders', 'பிரசாதம், ஆர்டர்'], ['Donation', 'நன்கொடை'],
  ['Payment and refund', 'கட்டணம், பணம் திரும்ப'], ['Membership', 'உறுப்பினர்'], ['Something else', 'வேறு'],
];

function Sent({ mobile, email, onAgain }) {
  const { tx } = useLanguage(), box = useRef(null);
  // it is much shorter than the form it replaces: without this the visitor would be looking at what follows it
  useEffect(() => { box.current.scrollIntoView({ block: 'center' }); }, []);
  return (
    <div ref={box} role="status" className="card p-6 md:p-10">
      <h2 className="text-2xl md:text-3xl font-bold leading-snug text-temple-900">{tx('Your message has reached us', 'உங்கள் செய்தி கிடைத்தது')}</h2>
      <p className="mt-3 text-lg leading-relaxed text-stone-800">{tx(`The temple office will reply to you on ${mobile}.`, `கோயில் அலுவலகம் ${mobile} என்ற எண்ணில் உங்களுக்குப் பதிலளிக்கும்.`)}</p>
      {email && <p className="mt-2 text-lg leading-relaxed text-stone-800 break-words">{tx(`A thank-you email is on its way to ${email}.`, `${email} முகவரிக்கு ஒரு நன்றி மின்னஞ்சல் வரும்.`)}</p>}
      <Button variant="outline" className="mt-6" onClick={onAgain}>{tx('Write another message', 'இன்னொரு செய்தி எழுத')}</Button>
    </div>
  );
}

export function EnquiryForm() {
  const { lang, tx } = useLanguage(), user = useUser(), [thanks, setThanks] = useState(false);
  const [form, setForm] = useState({ subject: TOPICS[0][0], email: '', message: '' }), [state, setState] = useState(''), [error, setError] = useState('');
  const f = { ...form, name: form.name ?? user?.name ?? '', mobile: form.mobile ?? user?.mobile ?? '' }; // filled in for a logged-in devotee
  const change = (key, value) => { setForm({ ...form, [key]: value }); setError(''); if (state === 'failed') setState(''); }, set = key => e => change(key, e.target.value);

  async function submit(e) {
    e.preventDefault();
    const found = contactError(f, tx) || (f.email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim()) ? tx('Check the email address, or leave it empty.', 'மின்னஞ்சல் முகவரியைச் சரிபார்க்கவும், அல்லது காலியாக விடவும்.') : '') || (f.message.trim() ? '' : tx('Write your message.', 'உங்கள் செய்தியை எழுதவும்.'));
    setError(found);
    if (found) return;
    setState('sending');
    const res = await sendContact({ ...f, lang }).catch(() => null);
    setThanks(!!res?.thanks);
    setState(res?.ok ? 'sent' : 'failed');
  }
  if (state === 'sent') return <Sent mobile={f.mobile} email={thanks && f.email.trim()} onAgain={() => { change('message', ''); setState(''); }} />;
  return (
    <form onSubmit={submit} noValidate className="card p-5 md:p-7 grid gap-4">
      <h2 className="text-2xl md:text-3xl font-bold leading-snug text-temple-900">{tx('Write to us', 'எங்களுக்கு எழுதுங்கள்')}</h2>
      <ContactFields f={f} set={set} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Input label={tx('Email (optional)', 'மின்னஞ்சல் (விரும்பினால்)')} type="email" autoComplete="email" value={f.email} onChange={set('email')} />
        <Dropdown label={tx('What is it about?', 'எதைப் பற்றி?')} value={f.subject} onChange={v => change('subject', v)} options={TOPICS.map(([en, ta]) => [en, tx(en, ta)])} />
      </div>
      <Textarea label={tx('Your message *', 'உங்கள் செய்தி *')} rows="5" value={f.message} onChange={set('message')} />
      <p className="-mt-2 text-[15px] text-stone-600">{tx('If it is about a booking or an order, please write its number.', 'பதிவு அல்லது ஆர்டர் பற்றியது என்றால் அதன் எண்ணையும் எழுதுங்கள்.')}</p>
      <FormError>{error}</FormError>
      {state === 'failed' && <div role="alert" className="rounded-card border border-gold-300 bg-gold-50 p-4"><p className="mb-3 text-stone-800">{tx('Your message could not be sent just now. You can send the same words on WhatsApp.', 'இப்போது உங்கள் செய்தியை அனுப்ப முடியவில்லை. இதையே WhatsApp-இல் அனுப்பலாம்.')}</p><WhatsAppButton text={`${f.subject}\n${f.message}\n${f.name}, ${f.mobile}`}>{tx('Send on WhatsApp', 'WhatsApp-இல் அனுப்பு')}</WhatsAppButton></div>}
      <Button type="submit" disabled={state === 'sending'} className="w-full text-lg">{state === 'sending' ? tx('Sending…', 'அனுப்புகிறது…') : tx('Send message', 'செய்தியை அனுப்பு')}</Button>
    </form>
  );
}
