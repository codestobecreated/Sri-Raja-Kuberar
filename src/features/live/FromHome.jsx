import { SectionHeading } from '@/components/shared';
import { AppLink, Button } from '@/components/ui';
import { TEMPLE_HOURS } from '@/data/temples';
import { byId } from '@/lib/catalog';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const DAYS = 4, LINK = 'font-semibold text-temple-700 underline underline-offset-4';

/** The other two ways to see a pooja: its video on WhatsApp, or a visit */
export function FromHome() {
  const { specialDays, poojas, today } = useCatalog(), { tx, name, dayText } = useLanguage();
  const days = specialDays.filter(d => d.date > today).slice(0, DAYS); // booking closes the day before
  return (
    <section className="bg-[#f8ecd6]">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
        <div className="min-w-0 lg:col-span-7">
          <SectionHeading title={['See your own pooja on video', 'உங்கள் பூஜையை வீடியோவில் பாருங்கள்']} text={['Book a pooja, and its video with your sankalpam comes to you on WhatsApp.', 'பூஜை பதிவு செய்தால், உங்கள் சங்கல்பத்துடன் அதன் வீடியோ WhatsApp-இல் வரும்.']} />
          <ul className="mt-6 border-b border-[#e6d3b0]">{days.map(d => { const pooja = byId(poojas, d.pooja); return (
            <li key={d.date + d.type} className="border-t border-[#e6d3b0] py-4 grid gap-x-6 gap-y-1 sm:grid-cols-[12rem_1fr_auto] sm:items-baseline">
              <span className="text-stone-700">{dayText(d.date, { weekday: 'short', day: 'numeric', month: 'long' })}</span>
              <span className="min-w-0 text-lg leading-snug text-temple-900"><b>{tx(d.type, d.ta)}</b><span className="block text-base text-stone-700">{name(pooja)}</span></span>
              <AppLink href={`${pooja.path}?date=${d.date}`} aria-label={`${tx('Book', 'பதிவு செய்ய')}: ${name(pooja)}`} className={LINK}>{tx('Book', 'பதிவு செய்ய')}</AppLink>
            </li>); })}</ul>
          <Button href="/poojas" variant="outline" className="mt-6">{tx('See all poojas', 'அனைத்து பூஜைகள்')}</Button>
        </div>
        <div className="min-w-0 lg:col-span-5">
          <SectionHeading title={['Darshan at the temple', 'கோயிலில் நேரில் தரிசனம்']} />
          <dl className="mt-5 border-b border-[#e6d3b0]">{TEMPLE_HOURS.map(h => <div key={h.en} className="border-t border-[#e6d3b0] py-3 flex justify-between gap-5 text-lg"><dt className="text-stone-700">{tx(h.en, h.ta)}</dt><dd className="font-bold text-temple-900">{tx(h.time, h.time_ta)}</dd></div>)}</dl>
          <p className="mt-5 flex flex-wrap gap-x-7 gap-y-3"><AppLink href="/darshan" className={LINK}>{tx('Special Darshan ticket', 'சிறப்பு தரிசன டிக்கெட்')}</AppLink><AppLink href="/contact" className={LINK}>{tx('How to reach us', 'எப்படி வருவது')}</AppLink></p>
        </div>
      </div>
    </section>
  );
}
