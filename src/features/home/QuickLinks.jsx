'use client';
import { AppLink, PictureIcon, Reveal } from '@/components/ui';
import { formatDate } from '@/lib/format';
import { panchang } from '@/lib/panchang';
import { dateOf } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const LINKS = [
  { label: 'Panchangam', ta: 'பஞ்சாங்கம்', icon: 'panchangam', href: '/panchangam' },
  { label: 'Special Days', ta: 'விசேஷ நாட்கள்', icon: 'vel', href: '/calendar' },
  { label: 'Find a Pooja', ta: 'பூஜைகள்', icon: 'lamp', href: '/poojas' },
  { label: 'Track Pooja', ta: 'பூஜை நிலை', icon: 'track', href: '/track' },
  { label: 'Doctor', ta: 'மருத்துவர்', icon: 'doctor', href: '/hospital#appointment' },
];

/** Card over the edge of the hero: the five most used pages, and today's good and bad times */
export function QuickLinks() {
  const { today } = useCatalog(), { lang, name } = useLanguage(), p = panchang(dateOf(today)), ta = lang === 'ta';
  const times = [
    [ta ? 'நல்ல நேரம்' : 'Nalla Neram', p.nalla, 'text-emerald-700'], [ta ? 'ராகு காலம்' : 'Rahu Kalam', p.rahu, 'text-temple-600'],
    [ta ? 'எமகண்டம்' : 'Yamagandam', p.yama, 'text-temple-600'], [ta ? 'திதி' : 'Thithi', name(p, 'thithi', 'thithi_ta')], [ta ? 'நட்சத்திரம்' : 'Nakshatra', name(p, 'nakshatra', 'nakshatra_ta')],
  ];
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 -mt-14 md:-mt-16">
      <Reveal className="rounded-card bg-ivory border border-sandal shadow-soft overflow-hidden">
        <nav aria-label="Quick links" className="grid grid-cols-5 p-2 md:p-4">
          {LINKS.map(l => (
            <AppLink key={l.href} href={l.href} className="group flex flex-col md:flex-row items-center md:justify-center gap-1.5 md:gap-3 rounded-xl px-1 py-2.5 text-center md:text-left hover:bg-gold-50 transition">
              <PictureIcon name={l.icon} className="w-12 h-12 md:w-14 md:h-14 transition duration-300 group-hover:scale-110" />
              <b className={`${ta ? 'text-[10px]' : 'text-[11px]'} md:text-[15px] leading-tight text-temple-900`}>{ta ? l.ta : l.label}</b>
            </AppLink>
          ))}
        </nav>
        <AppLink href="/panchangam" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 bg-gold-50 border-t border-sandal px-4 py-3 text-[13px] hover:bg-gold-100 transition">
          <b className="w-full lg:w-auto text-center text-temple-900">{formatDate(today, { weekday: 'long', day: 'numeric', month: 'long' })} <span className="font-tamil font-medium text-gold-700">· {p.day_ta}</span></b>
          {times.map(([label, value, color = 'text-temple-900']) => <span key={label} className="whitespace-nowrap"><span className="text-stone-600">{label}</span> <b className={color}>{value}</b></span>)}
        </AppLink>
      </Reveal>
    </section>
  );
}
