import { PayNow, RefundNote, WhatsAppButton } from '@/components/shared';
import { AppLink, Button, Icon } from '@/components/ui';
import { useOwnReviews } from '@/hooks/useStore';
import { byId } from '@/lib/catalog';
import { hasCertificate, trackingUrl } from '@/lib/stages';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { onTheWay, parcelOf, progressOf, videoSent } from './progress';

const LINK = 'font-semibold text-temple-700 underline underline-offset-4';

function Steps({ steps }) {
  const { lang } = useLanguage();
  return (
    <ol className="mt-5">
      {steps.map(({ text, done, current }, i) => (
        <li key={i} aria-current={current ? 'step' : undefined} className="relative flex items-start gap-4 pb-5 last:pb-0">
          {i < steps.length - 1 && <span className={`absolute left-[13px] top-7 bottom-0 w-0.5 ${done && !current ? 'bg-gold-500' : 'bg-[#ead9b8]'}`} />}
          <span className={`w-7 h-7 shrink-0 rounded-full grid place-items-center text-sm font-bold ${current ? 'bg-temple-700 text-white ring-4 ring-gold-200' : done ? 'bg-gold-400 text-temple-900' : 'border-2 border-[#ead9b8] bg-white text-stone-500'}`}>{done ? <Icon name="check" className="w-4 h-4" /> : i + 1}</span>
          <span className={`leading-7 ${current ? 'text-lg font-bold text-temple-900' : done ? 'text-stone-800' : 'text-stone-600'}`}>{text[lang === 'ta' ? 1 : 0]}</span>
        </li>
      ))}
    </ol>
  );
}

/** own: the record of this browser or account, with payment and receipt; else the few details the backend gives for an ID and mobile number */
export function RequestDetails({ kind, record: r, own }) {
  const { site, events, poojas } = useCatalog(), { tx } = useLanguage(), { waiting, steps } = progressOf(kind, r), parcel = parcelOf(r), url = trackingUrl(r);
  const toReview = useOwnReviews().open.some(x => x.id === r.id);
  const type = kind === 'orders' ? '&type=order' : '';
  const free = kind === 'eventRegs' && events.some(e => e.name === r.event && !e.price); // nothing to pay: the office confirms the seat
  const ask = <WhatsAppButton text={`Vanakkam, I have a question about my request ${r.id}.`} className="text-[15px] !py-2.5">{tx('Ask about this', 'இதைப் பற்றிக் கேட்க')}</WhatsAppButton>;
  return (
    <div className="text-stone-800">
      <p>{tx('Request ID', 'கோரிக்கை எண்')} <b className="text-temple-900 tabular-nums">{r.id}</b></p>
      {r.cancelled && <p className="mt-3">{r.fullyRefunded ? tx('This request was cancelled.', 'இந்தக் கோரிக்கை ரத்து செய்யப்பட்டது.') : tx('This request was cancelled. If that is not right, please ask us on WhatsApp.', 'இந்தக் கோரிக்கை ரத்து செய்யப்பட்டது. தவறு என்றால் WhatsApp-இல் கேளுங்கள்.')}</p>}
      <RefundNote record={r} />
      {waiting && <p className="mt-3">{free ? tx('The temple office confirms your seat on WhatsApp.', 'கோயில் அலுவலகம் உங்கள் இடத்தை WhatsApp-இல் உறுதி செய்யும்.') : own
        ? tx('It is confirmed after the payment is received.', 'கட்டணம் கிடைத்த பிறகு உறுதியாகும்.')
        : tx('It is confirmed after the payment is received. You can pay on the phone or computer you booked with, or ask us on WhatsApp.', 'கட்டணம் கிடைத்த பிறகு உறுதியாகும். பதிவு செய்த மொபைல் அல்லது கணினியில் செலுத்தலாம், அல்லது WhatsApp-இல் கேளுங்கள்.')}</p>}
      {waiting && own && <div className="max-w-md"><PayNow kind={kind} record={r} /></div>}
      {kind === 'darshan' && r.paid && !r.cancelled && <p className="mt-3">{tx('Show this request ID at the temple.', 'கோயிலில் இந்தக் கோரிக்கை எண்ணைக் காட்டுங்கள்.')}</p>}
      {steps.length > 0 && <Steps steps={steps} />}
      {parcel && !r.cancelled && (
        <div className="mt-5 rounded-card bg-gold-50 border border-gold-200 p-4">
          <p>{tx('Courier number', 'கூரியர் எண்')} <b className="text-temple-900 break-all">{parcel.no}</b>{parcel.name && `, ${parcel.name}`}</p>
          {url ? <AppLink href={url} className={`mt-1 inline-block ${LINK}`}>{tx('See where the parcel is', 'பார்சல் எங்கே என்று பார்க்க')}</AppLink>
            : onTheWay(kind, r) && <p className="text-stone-700">{tx("Enter this number on the courier company's website.", 'கூரியர் நிறுவனத்தின் இணையதளத்தில் இந்த எண்ணைக் கொடுங்கள்.')}</p>}
        </div>
      )}
      {own && r.members?.length > 0 && <div className="mt-5"><h3 className="font-bold text-temple-900">{tx('Names in the sankalpam', 'சங்கல்பத்தில் உள்ள பெயர்கள்')}</h3><p className="mt-0.5">{r.members.map(m => m.name).join(', ')}</p></div>}
      <div className="mt-5 flex flex-wrap gap-3">
        {own && ['bookings', 'orders'].includes(kind) && <Button variant="outline" href={`/receipt?id=${r.id}${type}`} className="text-[15px] !py-2.5">{r.paid ? tx('Receipt', 'ரசீது') : tx('Request details', 'கோரிக்கை விவரம்')}</Button>}
        {own && kind === 'bookings' && hasCertificate(r) && <Button variant="outline" href={`/receipt?id=${r.id}&type=cert`} className="text-[15px] !py-2.5">{tx('Certificate', 'சான்றிதழ்')}</Button>}
        {own && kind === 'bookings' && !waiting && byId(poojas, r.pooja) && <Button variant="outline" href={byId(poojas, r.pooja).path} className="text-[15px] !py-2.5">{tx('Book again', 'மீண்டும் பதிவு செய்ய')}</Button>}
        {own && toReview && <Button variant="outline" href={`/reviews?id=${r.id}#write`} className="text-[15px] !py-2.5">{tx('Write a review', 'கருத்து எழுத')}</Button>}
        {ask}
      </div>
      {videoSent(kind, r) && <p className="mt-4">{tx('Did the video not arrive?', 'வீடியோ வரவில்லையா?')} <AppLink href={`https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(`Vanakkam, please send the video of ${r.id} again.`)}`} className={LINK}>{tx('Ask us to send it again', 'மீண்டும் அனுப்பச் சொல்லுங்கள்')}</AppLink></p>}
    </div>
  );
}
