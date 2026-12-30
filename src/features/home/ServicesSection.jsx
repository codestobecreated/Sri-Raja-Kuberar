'use client';
import { SectionHeading } from '@/components/shared';
import { AppLink, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { useLanguage } from '@/providers/LanguageProvider';

const SERVICES = [
  { title: 'Special Darshan', tamil: 'சிறப்பு தரிசனம்', text: 'Choose your day and time', href: '/darshan', img: IMG.gopuramNight },
  { title: 'Aarti', tamil: 'ஆர்த்தி', text: 'Maha Deepa Aarti in your name', href: '/poojas?cat=aarti', img: IMG.deepam },
  { title: 'Pooja & Homam', tamil: 'பூஜை & ஹோமம்', text: 'With video proof on WhatsApp', href: '/poojas?cat=pooja', img: IMG.homam },
  { title: 'Virtual Seva', tamil: 'மெய்நிகர் சேவை', text: 'Annadhanam & seva from home', href: '/poojas?cat=virtual', img: IMG.annadhanam },
];

/** The four main services, each with a 16:9 photo */
export function ServicesSection() {
  const ta = useLanguage().lang === 'ta';
  return (
    <section className="band py-11 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title={['Ways to offer your prayers', 'உங்கள் வழிபாட்டைத் தேர்ந்தெடுங்கள்']} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-6">
          {SERVICES.map(s => (
            <AppLink key={s.title} href={s.href} className="group flex flex-col rounded-card bg-white border border-sandal overflow-hidden hover:shadow-soft transition">
              <span className="block aspect-video overflow-hidden bg-sandal"><TempleImage src={s.img} alt="" className="w-full h-full object-cover object-[center_25%] group-hover:scale-[1.03] transition duration-700" /></span>
              <span className="p-4 md:p-5"><b className={`block font-display font-bold text-temple-900 group-hover:text-temple-600 ${ta ? 'text-base md:text-lg leading-snug' : 'text-xl md:text-2xl leading-tight'}`}>{ta ? s.tamil : s.title}</b><span className="block text-sm md:text-[15px] text-stone-600 mt-1">{s.text}</span></span>
            </AppLink>
          ))}
        </div>
      </div>
    </section>
  );
}
