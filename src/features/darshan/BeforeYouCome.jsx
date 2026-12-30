import { SectionHeading } from '@/components/shared';
import { AppLink, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const RULES = [
  ['Come 15 minutes before your time.', 'உங்கள் நேரத்திற்கு 15 நிமிடம் முன்பே வாருங்கள்.'],
  ['One ticket covers everyone in the booking. Show it on your phone at the entrance.', 'ஒரே டிக்கெட் பதிவில் உள்ள அனைவருக்கும் செல்லும். நுழைவாயிலில் மொபைலில் காட்டினால் போதும்.'],
  ['Traditional dress is preferred.', 'பாரம்பரிய உடை அணிந்து வருவது நல்லது.'],
  ['Switch off your phone inside the sanctum.', 'கருவறை அருகில் மொபைலை அணைத்து வைக்கவும்.'],
];

export function BeforeYouCome() {
  const { site } = useCatalog(), { tx } = useLanguage();
  return (
    <section className="bg-[#f8ecd6]">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <TempleImage src={IMG.darshan} alt={tx('Devotees in the darshan queue before Lord Murugan', 'முருகப்பெருமான் சன்னதியில் தரிசன வரிசையில் பக்தர்கள்')} className="w-full aspect-video object-cover rounded-card" />
        <div>
          <SectionHeading title={['Before you come', 'வருவதற்கு முன்']} />
          <ul className="mt-5 border-b border-[#e6d3b0]">{RULES.map(([en, ta]) => <li key={en} className="border-t border-[#e6d3b0] py-3 text-lg leading-snug text-stone-800">{tx(en, ta)}</li>)}</ul>
          <p className="mt-5 text-stone-700">{site.address}</p>
          <p className="mt-2"><AppLink href={site.mapUrl} target="_blank" rel="noopener" className="font-semibold text-temple-700 underline underline-offset-4">{tx('Open in Google Maps', 'Google Maps-இல் திற')}</AppLink></p>
        </div>
      </div>
    </section>
  );
}
