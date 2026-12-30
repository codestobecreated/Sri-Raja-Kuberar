import { SectionHeading } from '@/components/shared';
import { AppLink, Button, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { REG_NO } from '@/data/site';
import { TEMPLE_HOURS } from '@/data/temples';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

/** children: the map of the contact page, shown in place of the photo; address and phone are already at the top of that page */
export function VisitTemple({ children }) {
  const { site } = useCatalog(), { tx, name } = useLanguage();
  const facts = [
    !children && [tx('Address', 'முகவரி'), site.address],
    ...TEMPLE_HOURS.map(h => [name(h, 'en', 'ta'), name(h, 'time', 'time_ta')]),
    !children && [tx('Phone', 'தொலைபேசி'), <AppLink key="phone" href={`tel:${site.phoneRaw}`} className="font-semibold text-temple-700 underline underline-offset-4">{site.phone}</AppLink>],
    [tx('Registration no.', 'பதிவு எண்'), REG_NO],
  ].filter(Boolean);
  return (
    <section className="bg-[#f8ecd6]">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        {children || <TempleImage src={IMG.about[1]} alt={tx('Devotees in the street leading to the temple', 'கோயிலுக்குச் செல்லும் தெருவில் பக்தர்கள்')} className="w-full aspect-[4/3] object-cover object-[50%_72%] rounded-card" />}
        <div className="min-w-0">
          <SectionHeading title={['Come to the temple', 'கோயிலுக்கு வாருங்கள்']} />
          <dl className="mt-5 border-b border-[#e6d3b0]">{facts.map(([label, value]) => <div key={label} className="border-t border-[#e6d3b0] py-3 grid grid-cols-[7rem_1fr] sm:grid-cols-[9rem_1fr] gap-4 items-baseline"><dt className="text-stone-700">{label}</dt><dd className="text-lg leading-snug text-temple-900">{value}</dd></div>)}</dl>
          <div className="mt-6 flex flex-wrap gap-3"><Button href={site.mapUrl}>{tx('Open in Google Maps', 'Google Maps-இல் திற')}</Button><Button variant="outline" href="/darshan">{tx('Book Special Darshan', 'சிறப்பு தரிசனப் பதிவு')}</Button></div>
        </div>
      </div>
    </section>
  );
}
