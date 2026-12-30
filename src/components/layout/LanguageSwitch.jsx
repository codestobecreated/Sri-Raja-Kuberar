'use client';
import { useLanguage } from '@/providers/LanguageProvider';

export function LanguageSwitch() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex rounded-full border border-white/15 p-0.5" role="group" aria-label="Language">
      {[['en', 'EN'], ['ta', 'தமிழ்']].map(([code, label]) => (
        <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)} className={`px-2.5 py-0.5 rounded-full ${lang === code ? 'bg-gold-400 text-night-950 font-bold' : ''}`}>{label}</button>
      ))}
    </div>
  );
}
