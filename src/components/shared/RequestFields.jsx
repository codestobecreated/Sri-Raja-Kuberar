'use client';
import { Input } from '@/components/ui';
import { isValidMobile, rupee } from '@/lib/format';
import { useLanguage } from '@/providers/LanguageProvider';

/** Row of choices, one is taken. options: [[value, label, small text?], …] */
export function Choices({ label, options, value, onChange, className }) {
  return (
    <div role="group" aria-label={label}><p className="label">{label}</p>
      <div className={`grid gap-2 ${className}`}>{options.map(([v, text, small]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)} className={`rounded-xl border-2 border-sandal bg-white px-1 py-2.5 font-bold leading-tight text-temple-900 hover:border-gold-400 transition ${v === value ? 'pkg-selected' : ''}`}>{text}{small && <span className="block text-sm font-normal text-stone-600">{small}</span>}</button>)}</div>
    </div>
  );
}

/** Name and mobile. f: { name, mobile } */
export function ContactFields({ f, set, className = 'sm:grid-cols-2' }) {
  const { tx } = useLanguage();
  return (
    <div className={`grid gap-3 ${className}`}>
      <Input label={tx('Your name *', 'உங்கள் பெயர் *')} autoComplete="name" value={f.name} onChange={set('name')} />
      <Input label={tx('Mobile / WhatsApp *', 'மொபைல் / WhatsApp *')} inputMode="tel" autoComplete="tel" value={f.mobile} onChange={set('mobile')} />
    </div>
  );
}

/** What is missing in name or mobile, or '' */
export function contactError({ name, mobile }, tx) {
  if (!name.trim()) return tx('Enter your name.', 'உங்கள் பெயரை எழுதவும்.');
  return isValidMobile(mobile) ? '' : tx('Enter a 10-digit mobile number.', '10 இலக்க மொபைல் எண்ணை எழுதவும்.');
}
