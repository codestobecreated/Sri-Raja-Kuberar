import { Button, toast } from '@/components/ui';
import { useStored } from '@/hooks/useStore';
import { setLocal } from '@/lib/store/local';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { Practice } from './Practice';
import { ringBell } from './bell';

const MALA = 108;
// the beads of the mala, clockwise from the top: [x, y]
const BEADS = Array.from({ length: MALA }, (_, i) => { const a = ((i + 1) / (MALA + 1)) * 2 * Math.PI; return [(50 + 46.5 * Math.sin(a)).toFixed(2), (50 - 46.5 * Math.cos(a)).toFixed(2)]; });

/** Counts chants and malas; kept in this browser and started afresh every day */
export function JapaCounter() {
  const { today } = useCatalog(), { tx } = useLanguage(), saved = useStored('japa');
  const { n, malas } = saved?.day === today ? saved : { n: 0, malas: 0 };
  const save = (count, done) => setLocal('japa', { day: today, n: count, malas: done });
  function chant() {
    navigator.vibrate?.(15);
    if (n + 1 < MALA) return save(n + 1, malas);
    save(0, malas + 1);
    ringBell();
    toast(tx('One mala of 108 completed', '108 முறை, ஒரு மாலை நிறைவடைந்தது'), { icon: 'mdi:hands-pray' });
  }
  return (
    <Practice
      circle={(
        <button type="button" onClick={chant} aria-label={tx(`Count one chant, ${n} of ${MALA}`, `ஒரு முறை எண்ணு, ${MALA}-இல் ${n}`)} className="relative w-72 h-72 md:w-96 md:h-96 max-w-full mx-auto grid place-items-center rounded-full select-none touch-manipulation active:scale-[.98] transition">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" aria-hidden="true">
            {BEADS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.1" className={i < n ? 'fill-gold-400' : 'fill-white/25'} />)}
            <circle cx="50" cy="3.5" r="2.4" className="fill-gold-300" />
          </svg>
          <span className="w-[78%] h-[78%] rounded-full border border-gold-300/40 bg-gradient-to-b from-gold-300/25 to-temple-600/40 grid place-content-center"><b className="block text-6xl md:text-7xl tabular-nums leading-none text-gold-100">{n}</b><span className="mt-2 text-lg text-stone-200">{tx('Tap to count', 'எண்ணத் தொடுங்கள்')}</span></span>
        </button>
      )}
      title={tx('Om Saravanabhava', 'ஓம் சரவணபவ')}
      text={tx('Tap the circle each time you say the mantra. After 108 the bell rings, and one mala is complete.', 'மந்திரத்தைச் சொல்லும் ஒவ்வொரு முறையும் வட்டத்தைத் தொடுங்கள். 108 ஆனதும் மணி ஒலிக்கும், ஒரு மாலை நிறைவடையும்.')}>
      <p className="mt-6 text-lg text-stone-200">{tx('Malas today', 'இன்று முடித்த மாலைகள்')} <b className="ml-1 text-3xl align-middle text-gold-200">{malas}</b></p>
      <div className="mt-5 flex flex-wrap gap-3"><Button variant="ghost" disabled={!n} className="disabled:opacity-50" onClick={() => save(n - 1, malas)}>{tx('Take one back', 'ஒன்றைக் குறை')}</Button><Button variant="ghost" disabled={!n} className="disabled:opacity-50" onClick={() => save(0, malas)}>{tx('Start again from 0', '0-விலிருந்து தொடங்கு')}</Button></div>
    </Practice>
  );
}
