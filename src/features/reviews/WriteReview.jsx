'use client';
import { useEffect, useRef, useState } from 'react';
import { WhatsAppButton, useReviewSubject } from '@/components/shared';
import { Button, FormError, Icon, Input, Textarea } from '@/components/ui';
import { useHydrated } from '@/hooks/useBrowser';
import { useConnection, useOwnReviews, useUser } from '@/hooks/useStore';
import { isValidMobile } from '@/lib/format';
import { findReviewable, writeReview } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';

const RATINGS = [['Not satisfied', 'திருப்தி இல்லை'], ['Could be better', 'இன்னும் நன்றாக இருக்கலாம்'], ['Good', 'நன்று'], ['Very good', 'மிக நன்று'], ['Excellent', 'மிகச் சிறப்பு']];
const TEXT_LENGTH = 1000;
const STATES = { waiting: ['The temple office is reading it', 'கோயில் அலுவலகம் படிக்கிறது'], approved: ['On the website', 'இணையதளத்தில் உள்ளது'], hidden: ['Not shown on the website', 'இணையதளத்தில் காட்டப்படவில்லை'] };
const LINK = 'font-semibold text-temple-700 underline underline-offset-4';
const H2 = 'text-2xl md:text-3xl font-bold leading-snug text-temple-900';

const useErrorText = () => {
  const { tx } = useLanguage();
  return code => ({
    wait: tx('Too many tries. Please try again in an hour, or ask us on WhatsApp.', 'பலமுறை முயன்றுவிட்டீர்கள். ஒரு மணி நேரம் கழித்து முயலுங்கள், அல்லது WhatsApp-இல் கேளுங்கள்.'),
    none: tx('No request with this ID and mobile number. Please check both.', 'இந்த எண், மொபைல் எண்ணில் கோரிக்கை இல்லை. இரண்டையும் சரிபார்க்கவும்.'),
    early: tx('This one is not over yet. Please write when the pooja or darshan is done, or your order has arrived.', 'இது இன்னும் முடியவில்லை. பூஜை அல்லது தரிசனம் முடிந்த பிறகு, அல்லது ஆர்டர் வந்த பிறகு எழுதுங்கள்.'),
    done: tx('There is already a review for this request. Thank you.', 'இந்தக் கோரிக்கைக்கு ஏற்கெனவே கருத்து எழுதப்பட்டுள்ளது. நன்றி.'),
  }[code] || tx('We could not reach the temple office just now. Please try again in a little while.', 'இப்போது கோயில் அலுவலகத்தை அடைய முடியவில்லை. சிறிது நேரம் கழித்து முயலுங்கள்.'));
};

/** What a request is called in the lists: its name, then the day and the number */
function Subject({ item }) {
  const { dayText } = useLanguage(), { title } = useReviewSubject()(item);
  return <><span className="block text-lg font-bold leading-snug text-temple-900">{title}</span><span className="block text-[15px] text-stone-600">{item.date && `${dayText(item.date, { day: 'numeric', month: 'long', year: 'numeric' })}, `}<span className="tabular-nums">{item.id}</span></span></>;
}

function FindForm({ id, onFound, onBack }) {
  const { tx } = useLanguage(), errorText = useErrorText(), [form, setForm] = useState({ id, mobile: '' }), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const set = key => e => { setForm({ ...form, [key]: e.target.value }); setError(''); };
  async function submit(e) {
    e.preventDefault();
    if (!form.id.trim()) return setError(tx('Enter the request ID.', 'கோரிக்கை எண்ணை எழுதவும்.'));
    if (!isValidMobile(form.mobile)) return setError(tx('Enter the 10-digit mobile number you booked with.', 'பதிவு செய்தபோது கொடுத்த 10 இலக்க மொபைல் எண்ணை எழுதவும்.'));
    setBusy(true);
    const res = await findReviewable(form.id, form.mobile);
    setBusy(false);
    if (res?.ok) onFound({ ...res.item, mobile: form.mobile }); else setError(errorText(res?.error));
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div><h2 className={H2}>{tx('Write a review', 'உங்கள் கருத்தை எழுதுங்கள்')}</h2><p className="mt-2 text-lg leading-relaxed text-stone-800">{tx('Which booking is it about?', 'எந்தப் பதிவைப் பற்றியது?')}</p></div>
      <Input label={tx('Request ID', 'கோரிக்கை எண்')} placeholder="RK2612301234" autoCapitalize="characters" autoComplete="off" value={form.id} onChange={set('id')} />
      <Input label={tx('Mobile number you booked with', 'பதிவு செய்த மொபைல் எண்')} inputMode="tel" autoComplete="tel" value={form.mobile} onChange={set('mobile')} />
      <FormError>{error}</FormError>
      <Button type="submit" disabled={busy} className="w-full text-lg">{busy ? tx('Looking…', 'தேடுகிறது…') : tx('Continue', 'தொடரவும்')}</Button>
      {onBack ? <button type="button" onClick={onBack} className={`justify-self-start ${LINK}`}>{tx('Back to my bookings', 'என் பதிவுகளுக்குத் திரும்ப')}</button>
        : <p className="text-[15px] leading-relaxed text-stone-600">{tx('The ID is in the WhatsApp message you sent us after booking.', 'பதிவு செய்த பிறகு நீங்கள் எங்களுக்கு அனுப்பிய WhatsApp செய்தியில் இந்த எண் இருக்கும்.')}</p>}
    </form>
  );
}

const PickOne = ({ open, onPick, onOther }) => {
  const { tx } = useLanguage();
  return (
    <div>
      <h2 className={H2}>{tx('Write a review', 'உங்கள் கருத்தை எழுதுங்கள்')}</h2><p className="mt-2 text-lg leading-relaxed text-stone-800">{tx('Which booking is it about?', 'எந்தப் பதிவைப் பற்றியது?')}</p>
      <ul className="mt-5 border-b border-sandal">{open.map(item => <li key={item.id} className="border-t border-sandal"><button type="button" onClick={() => onPick(item)} className="group w-full py-4 flex items-center justify-between gap-4 text-left"><span className="min-w-0"><Subject item={item} /></span><span className={`shrink-0 ${LINK}`}>{tx('Write', 'எழுத')}</span></button></li>)}</ul>
      <button type="button" onClick={onOther} className={`mt-5 ${LINK}`}>{tx('Another booking', 'வேறு பதிவு')}</button>
    </div>
  );
};

function StarChoice({ value, onChange }) {
  const { tx } = useLanguage(), [over, setOver] = useState(0), lit = over || value;
  return (
    <fieldset>
      <legend className="label">{tx('How was it? *', 'எப்படி இருந்தது? *')}</legend>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <div className="flex -ml-1.5" onMouseLeave={() => setOver(0)}>{RATINGS.map((text, i) => (
          <label key={i} onMouseEnter={() => setOver(i + 1)} className="relative w-11 h-11 grid place-items-center cursor-pointer rounded-full focus-within:ring-2 focus-within:ring-temple-600">
            <input type="radio" name="rating" value={i + 1} checked={value === i + 1} onChange={() => onChange(i + 1)} aria-label={tx(`${i + 1} of 5, ${text[0]}`, `5-இல் ${i + 1}, ${text[1]}`)} className="absolute inset-0 opacity-0 cursor-pointer" />
            <Icon name="mdi:star" className={`text-[2.1rem] ${i < lit ? 'text-gold-600' : 'text-stone-300'}`} />
          </label>
        ))}</div>
        <span aria-hidden="true" className="min-h-[1.75rem] text-lg font-semibold text-temple-900">{lit > 0 && tx(...RATINGS[lit - 1])}</span>
      </div>
    </fieldset>
  );
}

function ReviewForm({ item, onSent, onOther }) {
  const { tx } = useLanguage(), errorText = useErrorText(), user = useUser(), [form, setForm] = useState({ rating: 0, text: '', city: '' }), [busy, setBusy] = useState(false), [error, setError] = useState(''), [failed, setFailed] = useState(false);
  const f = { ...form, name: form.name ?? user?.name ?? '' };
  const change = (key, value) => { setForm({ ...form, [key]: value }); setError(''); setFailed(false); }, set = key => e => change(key, e.target.value);
  async function submit(e) {
    e.preventDefault();
    if (!f.rating) return setError(tx('Choose the stars.', 'நட்சத்திரங்களைத் தேர்வு செய்யவும்.'));
    if (!f.text.trim()) return setError(tx('Write a few words.', 'சில வார்த்தைகள் எழுதவும்.'));
    if (!f.name.trim()) return setError(tx('Enter your name.', 'உங்கள் பெயரை எழுதவும்.'));
    setBusy(true);
    const res = await writeReview(item, f);
    setBusy(false);
    if (res?.ok) return onSent();
    setError(errorText(res?.error));
    setFailed(!res?.error);
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div>
        <h2 className={H2}>{tx('Write a review', 'உங்கள் கருத்தை எழுதுங்கள்')}</h2>
        <div className="mt-4 flex items-start justify-between gap-4 border-y border-sandal py-3.5"><p className="min-w-0"><Subject item={item} /></p><button type="button" onClick={onOther} className={`shrink-0 ${LINK}`}>{tx('Change', 'மாற்ற')}</button></div>
      </div>
      <StarChoice value={f.rating} onChange={v => change('rating', v)} />
      <Textarea label={tx('Your review *', 'உங்கள் கருத்து *')} rows="5" maxLength={TEXT_LENGTH} value={f.text} onChange={set('text')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label={tx('Your name *', 'உங்கள் பெயர் *')} autoComplete="name" maxLength="60" value={f.name} onChange={set('name')} />
        <Input label={tx('Town (optional)', 'ஊர் (விரும்பினால்)')} autoComplete="address-level2" maxLength="60" value={f.city} onChange={set('city')} />
      </div>
      <p className="text-[15px] leading-relaxed text-stone-600">{tx('Your name, town, review and the name of the pooja will be shown on this website.', 'உங்கள் பெயர், ஊர், கருத்து, பூஜையின் பெயர் இந்த இணையதளத்தில் காட்டப்படும்.')}</p>
      <FormError>{error}</FormError>
      {failed && <WhatsAppButton text={`Review for ${item.id}: ${f.rating}/5\n${f.text}\n${f.name}${f.city && `, ${f.city}`}`}>{tx('Send it on WhatsApp', 'WhatsApp-இல் அனுப்பு')}</WhatsAppButton>}
      <Button type="submit" disabled={busy} className="w-full text-lg">{busy ? tx('Sending…', 'அனுப்புகிறது…') : tx('Send review', 'கருத்தை அனுப்பு')}</Button>
    </form>
  );
}

function Sent({ more, onAgain }) {
  const { tx } = useLanguage(), box = useRef(null);
  // it is much shorter than the form it replaces: without this the visitor would be looking at what follows it
  useEffect(() => { box.current.scrollIntoView({ block: 'center' }); }, []);
  return (
    <div ref={box} role="status">
      <h2 className={H2}>{tx('Thank you for writing', 'எழுதியதற்கு நன்றி')}</h2>
      <p className="mt-3 text-lg leading-relaxed text-stone-800">{tx('The temple office will read your review. After that it appears on this page.', 'கோயில் அலுவலகம் உங்கள் கருத்தைப் படிக்கும். அதன் பிறகு இந்தப் பக்கத்தில் வரும்.')}</p>
      {more && <Button variant="outline" className="mt-6" onClick={onAgain}>{tx('Write about another booking', 'வேறு பதிவைப் பற்றி எழுத')}</Button>}
    </div>
  );
}

function Mine({ list }) {
  const { tx } = useLanguage(), subject = useReviewSubject();
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold leading-snug text-temple-900">{tx('Your reviews', 'நீங்கள் எழுதியவை')}</h2>
      <ul className="mt-3 border-b border-sandal">{list.map(r => <li key={r.id} className="border-t border-sandal py-3.5"><p className="font-bold text-temple-900">{subject(r).title}</p><p className="mt-0.5 text-stone-800 line-clamp-2 break-words">{r.text}</p><p className="mt-0.5 text-[15px] text-stone-600">{tx(...STATES[r.state])}</p></li>)}</ul>
    </section>
  );
}

/** Choosing the booking, writing and the thanks take each other's place in one card */
export function WriteReview({ id }) {
  const { tx } = useLanguage(), ready = useHydrated(), checking = useConnection() === 'checking', { open, mine } = useOwnReviews();
  const [picked, setPicked] = useState(null), [other, setOther] = useState(false), [sent, setSent] = useState(false);
  const asked = id.trim().toUpperCase(), linked = open.find(x => x.id === asked);
  // the booking of the link, or the only one there is, needs no choosing
  const item = picked || (other ? null : linked || (!asked && open.length === 1 ? open[0] : null));
  const written = mine.some(r => r.id === asked);
  const reset = () => { setPicked(null); setSent(false); };
  const choose = () => { reset(); setOther(open.length < 2 || !!linked && open.length === 1); };
  return (
    <>
      <div className="card p-5 md:p-7">
        {!ready || checking ? <p role="status" className="min-h-[18rem] text-lg text-stone-700">{tx('Looking for your bookings…', 'உங்கள் பதிவுகளைத் தேடுகிறது…')}</p>
          : sent ? <Sent more={open.length > 0} onAgain={() => { reset(); setOther(false); }} />
          : item ? <ReviewForm key={item.id} item={item} onSent={() => { setPicked(null); setSent(true); }} onOther={choose} />
          : open.length > 0 && !other ? <PickOne open={open} onPick={setPicked} onOther={() => setOther(true)} />
          : <FindForm id={written ? '' : asked} onFound={setPicked} onBack={open.length > 0 ? () => setOther(false) : null} />}
      </div>
      {ready && mine.length > 0 && <Mine list={mine} />}
    </>
  );
}
