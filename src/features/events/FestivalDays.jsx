import { SectionHeading } from '@/components/shared';
import { AppLink } from '@/components/ui';
import { FESTIVALS } from '@/data/almanac';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

/** The coming festivals of Murugan */
export function FestivalDays() {
  const { today } = useCatalog(), { tx, name, dayText } = useLanguage(), days = FESTIVALS.filter(f => f.date >= today);
  if (!days.length) return null;
  return (
    <section className="bg-[#f8ecd6]">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <SectionHeading title={['Festivals of Lord Murugan', 'முருகப்பெருமான் திருவிழாக்கள்']} link={['/calendar', 'Monthly calendar', 'மாத நாள்காட்டி']} />
        <ul className="mt-7 border-b border-[#e6d3b0]">
          {days.map(d => (
            <li key={d.date} className="border-t border-[#e6d3b0]">
              <AppLink href={`/panchangam?date=${d.date}`} className="group py-4 grid sm:grid-cols-[14rem_1fr] gap-x-8 gap-y-0.5 items-baseline">
                <span className="text-lg font-semibold text-gold-700">{dayText(d.date, { day: 'numeric', month: 'long', year: 'numeric' })}<span className="sm:block text-base font-normal text-stone-600"><span className="sm:hidden">, </span>{dayText(d.date, { weekday: 'long' })}</span></span>
                <span><b className={`block text-temple-900 group-hover:text-temple-600 ${tx('text-xl md:text-2xl leading-tight', 'text-lg md:text-xl leading-snug')}`}>{name(d, 'en', 'ta')}</b><span className="text-base text-stone-700">{name(d, 'note', 'note_ta')}</span></span>
              </AppLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
