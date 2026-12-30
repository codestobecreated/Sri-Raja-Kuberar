'use client';
import { useHydrated, useInterval } from '@/hooks/useBrowser';
import { dateOf, minutesOf, templeTime } from '@/lib/time';
import { useLanguage } from '@/providers/LanguageProvider';

const two = n => String(n).padStart(2, '0');

/** Days, hours, minutes and seconds until a pooja */
export function Countdown({ date, time }) {
  const ready = useHydrated(), ta = useLanguage().lang === 'ta';
  useInterval(null, 1000);
  const target = dateOf(date).getTime() + (minutesOf(time) ?? 360) * 60000; // no exact time: 6:00 AM
  const s = ready ? Math.max(0, Math.floor((target - templeTime()) / 1000)) : 0;
  const parts = [[Math.floor(s / 86400), ta ? 'நாள்' : 'Days'], [Math.floor(s % 86400 / 3600), ta ? 'மணி' : 'Hours'], [Math.floor(s % 3600 / 60), ta ? 'நிமி' : 'Min'], [s % 60, ta ? 'நொடி' : 'Sec']];
  return (
    <div className="grid grid-cols-4 gap-2 mt-1.5 text-center">
      {parts.map(([n, label]) => <div key={label} className="rounded-xl border border-gold-400/35 bg-gold-400/10 px-1 py-2 xl:w-[3.75rem]"><b className="block text-xl text-gold-100 leading-none tabular-nums">{ready ? two(n) : '--'}</b><span className="block text-xs text-stone-300 mt-1">{label}</span></div>)}
    </div>
  );
}
