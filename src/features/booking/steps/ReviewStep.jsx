'use client';
import { useState } from 'react';
import { AppLink, Button, toast } from '@/components/ui';
import { formatDate, rupee } from '@/lib/format';
import { useOnline } from '@/hooks/useStore';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { StepTitle } from './StepTitle';

const Line = ({ label, value, className = '' }) => <div className={`flex justify-between gap-4 ${className}`}><span>{label}</span><b className="whitespace-nowrap">{value}</b></div>;

export function ReviewStep({ booking: { pooja, pkg, date, time, members, member, totals, form, update, applyCoupon } }) {
  const { dakshinai, membership } = useCatalog(), { pay } = useOnline(), { name, tx } = useLanguage(), [code, setCode] = useState(form.coupon), link = 'text-temple-700 underline';
  function apply() {
    const applied = applyCoupon(code);
    if (applied === 'coupon') return toast(tx('Coupon applied', 'கூப்பன் சேர்க்கப்பட்டது'));
    setCode('');
    if (applied) return toast(tx('Your member discount is already the same or more', 'உங்கள் உறுப்பினர் தள்ளுபடி இதற்குச் சமம் அல்லது அதிகம்'));
    toast(tx('This coupon code is not valid', 'இந்தக் கூப்பன் செல்லாது'));
  }
  const planName = member && name(membership.find(p => p.name === member.plan) || { name: member.plan }, 'name', 'ta');
  return (
    <>
      <StepTitle title={tx('Check your request', 'உங்கள் கோரிக்கையைச் சரிபார்க்கவும்')}>{pay
        ? tx('You can pay online in the next step, or send the request on WhatsApp and pay later.', 'அடுத்த படியில் ஆன்லைனில் செலுத்தலாம், அல்லது WhatsApp-இல் அனுப்பிவிட்டு பிறகு செலுத்தலாம்.')
        : tx('You do not pay here. The temple office confirms the date and shares the payment details on WhatsApp.', 'இங்கு பணம் செலுத்த வேண்டியதில்லை. கோவில் அலுவலகம் தேதியை உறுதிசெய்து, கட்டண விவரங்களை WhatsApp-இல் அனுப்பும்.')}</StepTitle>
      <div className="mt-5 text-[15px] text-stone-700">
        <b className="block text-lg leading-snug text-temple-900">{name(pooja)}</b>
        <p>{formatDate(date, { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}, {time}</p>
        <p>{members.map(m => m.name).join(', ')}</p>
        <div className="mt-4 pt-4 border-t border-sandal space-y-2">
          <Line label={tx(`${pkg.name} package`, `${name(pkg)} பேக்கேஜ்`)} value={rupee(totals.base)} />
          {totals.delivery > 0 && <Line label={tx('Prasadam by courier', 'பிரசாதம் கூரியர்')} value={rupee(totals.delivery)} />}
          {pooja.yagam && <Line label={tx(`${dakshinai.name} by courier`, `${dakshinai.ta} கூரியர்`)} value={tx('Free', 'இலவசம்')} className="text-green-700" />}
          {totals.discount > 0 && <Line label={member ? tx(`${planName} member, ${member.off}% off`, `${planName} உறுப்பினர், ${member.off}% தள்ளுபடி`) : tx(`Coupon ${form.coupon}`, `கூப்பன் ${form.coupon}`)} value={`− ${rupee(totals.discount)}`} className="text-green-700" />}
          <Line label={<b>{tx('Total', 'மொத்தம்')}</b>} value={rupee(totals.total)} className="pt-2 border-t border-sandal text-lg text-temple-900" />
        </div>
      </div>
      <form className="flex gap-2 mt-5" onSubmit={e => { e.preventDefault(); apply(); }}><input className="field min-w-0" placeholder={tx('Coupon or referral code', 'கூப்பன் / பரிந்துரை குறியீடு')} aria-label={tx('Coupon or referral code', 'கூப்பன் / பரிந்துரை குறியீடு')} value={code} onChange={e => setCode(e.target.value)} /><Button type="submit" variant="outline" className="shrink-0 text-sm">{tx('Apply', 'சேர்')}</Button></form>
      <p className="text-sm text-stone-600 mt-3">{tx('Paying from outside India? Tell us your country on WhatsApp and we will share the options.', 'வெளிநாட்டிலிருந்து செலுத்துகிறீர்களா? உங்கள் நாட்டை WhatsApp-இல் சொல்லுங்கள், வழிமுறைகளை அனுப்புகிறோம்.')}</p>
      <label className="flex items-start gap-2.5 mt-5 text-[15px] text-stone-700"><input type="checkbox" className="mt-1 w-4 h-4 shrink-0 accent-temple-600" checked={form.agreed} onChange={e => update({ agreed: e.target.checked })} />
        <span>{tx('I agree to the ', 'நான் ')}<AppLink href="/policy?p=terms" target="_blank" className={link}>{tx('Terms', 'விதிமுறைகள்')}</AppLink>{tx(' and ', ', ')}<AppLink href="/policy?p=refund" target="_blank" className={link}>{tx('Refund Policy', 'பணம் திரும்பப்பெறும் கொள்கை')}</AppLink>{tx('.', ' ஆகியவற்றை ஏற்கிறேன்.')}</span></label>
    </>
  );
}
