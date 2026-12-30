'use client';
import { AppLink, Icon } from '@/components/ui';
import { formatDate } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { LanguageSwitch } from './LanguageSwitch';

const Dot = () => <span className="opacity-40">✦</span>;

/** Thin bar above the header: moving news, phone number, language */
export function AnnouncementBar() {
  const { site, specialDays, today } = useCatalog(), next = specialDays.find(d => d.date >= today);
  const news = (
    <>
      <span className="text-gold-300 font-tamil">ஓம் சரவணபவ</span><Dot />
      <span>{next && <>Next special day: <b className="text-gold-200">{next.type}</b> · {formatDate(next.date, { weekday: 'short', day: 'numeric', month: 'short' })}</>}</span><Dot />
      <span>Video proof on WhatsApp for every pooja</span><Dot /><span>Prasadam delivered across India & abroad</span><Dot />
    </>
  );
  return (
    <div className="no-print bg-night-950 text-stone-300 text-xs">
      <div className="max-w-7xl mx-auto px-4 h-9 flex items-center gap-4">
        <div className="flex-1 overflow-hidden whitespace-nowrap [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="inline-flex gap-6 animate-marquee">{news}<span className="contents" aria-hidden="true">{news}</span></div>
        </div>
        <AppLink href={`tel:${site.phoneRaw}`} className="hidden sm:flex items-center gap-1.5 hover:text-gold-300"><Icon name="phone" className="w-3.5 h-3.5" /> {site.phone}</AppLink>
        <LanguageSwitch />
      </div>
    </div>
  );
}
