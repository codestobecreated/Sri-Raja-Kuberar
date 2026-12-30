import { SectionHeading } from '@/components/shared';
import { TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { useLanguage } from '@/providers/LanguageProvider';

// upright photos of the peedam; at: the part to keep when the photo is cut to its frame
const PHOTOS = [
  { src: IMG.temple, at: 'object-[20%_0%] scale-[1.2] origin-[25%_0%]', text: ['The tower with the vel', 'வேலுடன் கூடிய கோபுரம்'] },
  { src: IMG.aarti, at: 'object-[50%_30%]', text: ['Lord Murugan in the light of the deepam', 'தீப ஒளியில் முருகப்பெருமான்'] },
  { src: IMG.bell, at: 'object-[50%_90%]', text: ['The golden vimanam', 'தங்க விமானம்'] },
];

export function TemplePhotos() {
  const { tx } = useLanguage();
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
      <SectionHeading title={['Photos of the temple', 'கோயில் காட்சிகள்']} />
      <div className="mt-7 grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 md:gap-6">
        {PHOTOS.map(({ src, at, text }) => <figure key={src} className="max-md:first:col-span-2"><div className="aspect-[3/4] overflow-hidden rounded-card bg-sandal"><TempleImage src={src} alt="" className={`w-full h-full object-cover ${at}`} /></div><figcaption className="mt-2.5 text-base md:text-lg leading-snug text-stone-800">{tx(...text)}</figcaption></figure>)}
      </div>
    </section>
  );
}
