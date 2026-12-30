'use client';
import { useLanguage } from '@/providers/LanguageProvider';

const STEP = 'w-11 h-full grid place-items-center text-xl font-bold rounded-full text-temple-800 hover:bg-gold-50 transition disabled:opacity-30';

/** − number + of one product. min 0 lets the last one be taken out */
export function Quantity({ of, value, min = 1, max, onChange }) {
  const { tx } = useLanguage();
  return (
    <div role="group" aria-label={tx(`Quantity of ${of}`, `${of} எண்ணிக்கை`)} className="shrink-0 h-12 w-[8.5rem] flex items-center justify-between rounded-full border border-gold-300 bg-white">
      <button type="button" className={STEP} disabled={value <= min} aria-label={tx('One less', 'ஒன்று குறைக்க')} onClick={() => onChange(value - 1)}>−</button>
      <b aria-live="polite" className="text-lg text-temple-900">{value}</b>
      <button type="button" className={STEP} disabled={value >= max} aria-label={tx('One more', 'ஒன்று கூட்ட')} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
