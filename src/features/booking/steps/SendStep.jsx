'use client';
import { PayNow, REQUEST_NOTE, WhatsAppButton } from '@/components/shared';
import { Button } from '@/components/ui';
import { formatDate, rupee } from '@/lib/format';
import { useLanguage } from '@/providers/LanguageProvider';

/** The WhatsApp message the temple office receives */
function messageOf(b) {
  const a = b.address;
  return [
    'Vanakkam, I would like to book a pooja.', `Request ID: ${b.id}`, b.name, `Date: ${formatDate(b.date)}, ${b.time}`,
    `Package: ${b.pkg} – ${rupee(b.amount)}${b.coupon ? ` (code ${b.coupon})` : ''}${b.member ? ` (${b.member.plan} member, ${b.member.off}% off)` : ''}`,
    'Sankalpam:', ...b.members.map((m, i) => `${i + 1}. ${m.name} – ${m.nak}, ${m.rasi}, ${m.goth}`),
    a ? `Prasadam to: ${a.line}, ${[a.city, a.state, a.pin, a.country].filter(Boolean).join(', ')}` : 'Prasadam: not needed',
    ...(b.gift ? [`Gift for: ${b.gift.name}, ${b.gift.phone}`] : []), `Contact: ${b.contact}, ${b.mobile}`,
  ].join('\n');
}

export function SendStep({ booking: { booking: b, pooja, pkg } }) {
  const { tx, name } = useLanguage();
  return (
    <>
      <h3 className="font-bold text-xl text-temple-900">{tx('Last step: send your request', 'கடைசி படி: கோரிக்கையை அனுப்பவும்')}</h3>
      <div className="mt-4 rounded-card bg-gold-50 border border-gold-200 p-5 text-[15px] text-stone-700"><p>{tx('Request ID', 'கோரிக்கை எண்')}</p><b className="block text-2xl text-temple-800">{b.id}</b><p className="mt-2">{name(pooja)}</p><p>{formatDate(b.date)}, {b.time}</p><p>{tx(`${b.pkg} package`, `${name(pkg)} பேக்கேஜ்`)}, <b>{rupee(b.amount)}</b></p></div>
      <PayNow kind="bookings" record={b}><p className="text-[15px] text-stone-700 mt-4">{tx(REQUEST_NOTE, 'இன்னும் உறுதியாகவில்லை. இதை WhatsApp-இல் அனுப்புங்கள்; கோவில் அலுவலகம் உறுதிசெய்து கட்டண விவரங்களை அனுப்பும். அதற்கு முன் யாருக்கும் பணம் செலுத்த வேண்டாம்.')}</p></PayNow>
      <div className="mt-5"><WhatsAppButton text={messageOf(b)}>{tx('Send request on WhatsApp', 'WhatsApp-இல் அனுப்பவும்')}</WhatsAppButton></div>
      <Button variant="outline" href={`/track?id=${b.id}`} className="w-full mt-3">{tx('See my request', 'என் கோரிக்கையைப் பார்க்க')}</Button>
    </>
  );
}
