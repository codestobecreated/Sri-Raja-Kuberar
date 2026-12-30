'use client';
import { Carousel, SectionHeading } from '@/components/shared';
import { AppLink, Icon } from '@/components/ui';
import { byId } from '@/lib/catalog';
import { dayAndMonth, formatDate } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

/** The whole card opens the booking page for that day */
function DayCard({ day, pooja }) {
  const { day: number, month } = dayAndMonth(day.date);
  return (
    <AppLink href={`${pooja.path}?date=${day.date}`} className="group w-full flex items-center gap-4 rounded-card bg-white border border-sandal p-3.5 hover:shadow-soft hover:border-gold-300 transition">
      <span className="w-14 h-16 shrink-0 rounded-xl bg-temple-700 text-center pt-3"><b className="block text-2xl leading-none text-gold-200 tabular-nums">{number}</b><span className="text-xs font-bold text-gold-300">{month}</span></span>
      <span className="flex-1 min-w-0"><span className="flex items-baseline gap-2"><b className="font-display text-xl text-temple-900 leading-tight">{day.type}</b><span className="font-tamil text-xs text-gold-700">{day.ta}</span></span><span className="block text-xs text-stone-600 mt-0.5">{formatDate(day.date, { weekday: 'long' })}</span><span className="block text-xs text-stone-600 truncate">{pooja.name}</span></span>
      <Icon name="chevron" className="w-4 h-4 text-temple-700 transition group-hover:translate-x-0.5" />
    </AppLink>
  );
}

export function SpecialDays() {
  const { today, specialDays, poojas } = useCatalog(), { t } = useLanguage();
  return (
    <section className="band py-11 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title={['Upcoming special days', 'வரவிருக்கும் விசேஷ நாட்கள்']} link={['/calendar', 'Full calendar', 'முழு காலண்டர்']} />
        <div className="mt-5"><Carousel label={t('specialDays')}>
          {specialDays.filter(d => d.date >= today).slice(0, 8).map(d => <DayCard key={d.type + d.date} day={d} pooja={byId(poojas, d.pooja)} />)}
        </Carousel></div>
      </div>
    </section>
  );
}
