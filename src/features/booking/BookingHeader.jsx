'use client';
import { PageHero } from '@/components/shared';
import { AppLink } from '@/components/ui';
import { byId } from '@/lib/catalog';
import { formatDate } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const DAY = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
const SANKALPAM_TA = {
  'Name': 'பெயர்', 'Name & Nakshatra': 'பெயர், நட்சத்திரம்', 'Name, Nakshatra & Rasi': 'பெயர், நட்சத்திரம், ராசி',
  'Name, Nakshatra & Gothram': 'பெயர், நட்சத்திரம், கோத்திரம்', 'Vedic Archana': 'வேத அர்ச்சனை',
};
const Info = ({ label, children }) => (
  <div className="md:px-6 md:first:pl-0 md:border-l md:first:border-l-0 border-gold-300/25"><dt className="text-sm text-stone-400">{label}</dt><dd className="mt-0.5 text-lg font-semibold leading-snug text-gold-100">{children}</dd></div>
);

export function BookingHeader({ booking: { pooja, date, time, dates } }) {
  const { temples } = useCatalog(), { t, tx, name } = useLanguage(), temple = byId(temples, pooja.temple);
  return (
    <PageHero title={name(pooja)} subtitle={pooja.tagline} crumbs={[[t('poojas'), '/poojas'], [name(pooja)]]}>
      <p className="mt-3"><AppLink href={temple.path} className="font-semibold text-gold-300 underline decoration-gold-300/40 underline-offset-4 hover:decoration-gold-300">{name(temple)}, {name(temple, 'city', 'city_ta')}</AppLink></p>
      <dl className="mt-7 pt-6 border-t border-gold-300/25 grid grid-cols-2 md:flex gap-x-4 gap-y-5 md:gap-x-0">
        <Info label={tx('Pooja date', 'பூஜை தேதி')}>{date ? formatDate(date, DAY) : tx('To be announced', 'விரைவில் அறிவிக்கப்படும்')}</Info>
        <Info label={tx('Time', 'நேரம்')}>{time || dates.times.join(' / ')}</Info>
        {date && <Info label={tx('Book before', 'பதிவு கடைசி நாள்')}>{formatDate(dates.cutoffOf(date), DAY)}</Info>}
        <Info label={tx('Sankalpam with', 'சங்கல்பம்')}>{tx(pooja.sankalpam, SANKALPAM_TA[pooja.sankalpam] || pooja.sankalpam)}</Info>
      </dl>
    </PageHero>
  );
}
