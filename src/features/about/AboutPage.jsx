'use client';
import { PageHero, SectionHeading } from '@/components/shared';
import { AppLink, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { byId } from '@/lib/catalog';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { TemplePhotos } from './TemplePhotos';
import { VisitTemple } from './VisitTemple';
import { WorshipDays } from './WorshipDays';

export function AboutPage() {
  const { temples, articles } = useCatalog(), { tx, name } = useLanguage(), temple = temples[0], article = byId(articles, 'sthala-puranam');
  return (
    <>
      <PageHero title={tx('About the Temple', 'கோயில் பற்றி')} subtitle={tx('A Siddhar peedam of Lord Murugan in North Poonamallee, Chennai.', 'சென்னை வடக்கு பூந்தமல்லியில் முருகப்பெருமானின் சித்தர் பீடம்.')} crumbs={[[tx('About the Temple', 'கோயில் பற்றி')]]} />
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        <div className="lg:col-span-5 aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none overflow-hidden rounded-card bg-sandal"><TempleImage src={IMG.about[0]} alt={tx('Lord Murugan in alangaram', 'அலங்காரத்தில் முருகப்பெருமான்')} loading="eager" className="w-full h-full object-cover object-top scale-[1.2] origin-[38%_18%]" /></div>
        <div className="lg:col-span-7">
          <SectionHeading title={[temple.name, name(temple)]} />
          <p className="mt-5 text-lg md:text-xl leading-relaxed text-stone-800">{name(temple, 'history', 'history_ta')}</p>
          {article && <p className="mt-4"><AppLink href={article.path} className="text-lg font-semibold text-temple-700 underline underline-offset-4">{tx('What is Navapashanam?', 'நவபாஷாணம் என்றால் என்ன?')}</AppLink></p>}
          <div className="mt-8 pt-7 border-t border-sandal">
            <h2 className={`font-bold text-temple-900 ${tx('text-2xl md:text-3xl leading-tight', 'text-xl md:text-2xl leading-snug')}`}>{tx('For devotees near and far', 'அருகிலும் தொலைவிலும் உள்ள பக்தர்களுக்காக')}</h2>
            <p className="mt-3 text-lg leading-relaxed text-stone-800">{tx('Not everyone can come to the temple. So the poojas can also be booked from home: the sankalpam is made in your name, and a video of the pooja is sent to you on WhatsApp.', 'எல்லோராலும் கோயிலுக்கு வர முடிவதில்லை. அதனால் வீட்டிலிருந்தே பூஜை பதிவு செய்யலாம்: உங்கள் பெயரில் சங்கல்பம் செய்து, பூஜையின் வீடியோ WhatsApp-இல் அனுப்பப்படும்.')}</p>
          </div>
        </div>
      </section>
      <WorshipDays />
      <TemplePhotos />
      <VisitTemple />
    </>
  );
}
