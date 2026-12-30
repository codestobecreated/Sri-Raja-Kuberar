'use client';
import { GothramSelect, NakshatraSelect, RasiSelect } from '@/components/shared';
import { Button, Checkbox, Input, toast } from '@/components/ui';
import { LoginLink } from '@/features/login/LoginLink';
import { useLanguage } from '@/providers/LanguageProvider';
import { StepTitle } from './StepTitle';

function GiftFields({ gift, onChange }) {
  const { tx } = useLanguage(), field = key => ({ value: gift[key], onChange: e => onChange({ ...gift, [key]: e.target.value }) });
  return (
    <div className="mt-5 rounded-card border border-gold-300 bg-gold-50 p-4"><b className="text-temple-900">{tx('Who is the gift for?', 'பரிசு யாருக்கு?')}</b>
      <div className="grid grid-cols-2 gap-3 mt-3"><Input label={tx('Name', 'பெயர்')} {...field('name')} /><Input label={tx('WhatsApp number', 'WhatsApp எண்')} inputMode="tel" {...field('phone')} /></div>
      <Input label={tx('Greeting message', 'வாழ்த்துச் செய்தி')} wrapClassName="mt-3" placeholder={tx('With love and prayers for your health', 'அன்புடனும் பிரார்த்தனையுடனும்')} {...field('msg')} /></div>
  );
}

function Devotee({ index, member, onChange }) {
  const { tx } = useLanguage(), field = key => ({ value: member[key], onChange: e => onChange({ [key]: e.target.value }) });
  return (
    <fieldset className="pt-5 border-t border-sandal first:border-t-0 first:pt-0"><legend className="float-left w-full mb-2 font-bold text-temple-800">{tx(`Devotee ${index + 1}`, `பக்தர் ${index + 1}`)}</legend>
      <div className="clear-both grid grid-cols-2 gap-3">
        <Input label={tx('Full name *', 'முழுப் பெயர் *')} wrapClassName="col-span-2" {...field('name')} />
        <NakshatraSelect label={tx('Nakshatra *', 'நட்சத்திரம் *')} wrapClassName="min-w-0" {...field('nak')} />
        <RasiSelect label={tx('Rasi *', 'ராசி *')} wrapClassName="min-w-0" {...field('rasi')} />
        <div className="col-span-2"><GothramSelect label={tx('Gothram', 'கோத்திரம்')} {...field('goth')} />{index === 0 && <p className="text-sm text-stone-600 mt-1">{tx('Not sure? Keep "Shiva Gothram".', 'தெரியாவிட்டால் "Shiva Gothram" என்றே விடுங்கள்.')}</p>}</div>
      </div></fieldset>
  );
}

export function SankalpamStep({ booking: { form, update, pkg, members, setMember, family, fillFromFamily, user } }) {
  const { tx } = useLanguage();
  return (
    <>
      <StepTitle title={tx('Names for the sankalpam', 'சங்கல்பத்திற்கான பெயர்கள்')}>{tx(pkg.persons > 1 ? `The priest reads these ${pkg.persons} names aloud.` : 'The priest reads this name aloud.', `அர்ச்சகர் ${pkg.persons} பேரின் பெயரைச் சொல்லி சங்கல்பம் செய்வார்.`)}</StepTitle>
      {family.length > 0 && <Button variant="outline" className="w-full mt-4 text-sm" onClick={() => { fillFromFamily(); toast(tx('Family details filled', 'குடும்ப விவரங்கள் நிரப்பப்பட்டன')); }}>{tx(`Fill from my saved family (${family.length})`, `சேமித்த குடும்ப விவரங்களை நிரப்பு (${family.length})`)}</Button>}
      {form.gift && <GiftFields gift={form.giftTo} onChange={giftTo => update({ giftTo })} />}
      <div className="space-y-5 mt-5">{members.map((m, i) => <Devotee key={i} index={i} member={m} onChange={patch => setMember(i, patch)} />)}</div>
      {user
        ? <Checkbox className="mt-5 !text-[15px]" checked={form.saveFamily} onChange={e => update({ saveFamily: e.target.checked })}>{tx('Save these names for my next booking', 'அடுத்த பதிவிற்கு இந்தப் பெயர்களைச் சேமி')}</Checkbox>
        : <p className="text-sm text-stone-600 mt-4"><LoginLink className="text-temple-700 font-semibold underline underline-offset-4">{tx('Log in', 'உள்நுழைந்தால்')}</LoginLink>{tx(' to save these names for your next booking.', ' அடுத்த பதிவிற்குப் பெயர்களைச் சேமிக்கலாம்.')}</p>}
    </>
  );
}
