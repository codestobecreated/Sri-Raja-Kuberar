'use client';
import { AppLink, Button, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { HOSPITAL_MESSAGE } from './HospitalShell';

const Photo = ({ className, ...image }) => <div className={`rounded-card overflow-hidden bg-emerald-900 ${className}`}><TempleImage loading="eager" className="w-full h-full object-cover" {...image} /></div>;

export function HospitalHero() {
  const { site, hospital } = useCatalog(), { lang, tx, name } = useLanguage();
  return (
    <section className="bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <h1 className={`font-display font-bold text-balance ${tx('text-4xl md:text-6xl leading-[1.1]', 'text-3xl md:text-5xl leading-snug')}`}>{name(hospital, 'name', 'ta')}</h1>
          <p lang={tx('ta', 'en')} className="text-xl md:text-2xl text-gold-200 mt-2">{lang === 'ta' ? hospital.name : hospital.ta}</p>
          <p className="mt-5 text-lg text-emerald-50/90 max-w-xl leading-relaxed">{tx('Siddha medicine, physiotherapy and our own herbal medicines in one place, on the temple campus at North Poonamallee.', 'சித்த மருத்துவம், பிசியோதெரபி, எங்கள் சொந்த மூலிகை மருந்துகள் அனைத்தும் ஒரே இடத்தில், வடக்கு பூந்தமல்லி கோவில் வளாகத்தில்.')}</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Button href="#appointment" className="!px-7">{tx('Book an appointment', 'முன்பதிவு செய்ய')}</Button>
            <Button variant="plain" href={whatsAppLink(site, HOSPITAL_MESSAGE)} className="border border-white/40 hover:bg-white/10">{tx('Ask on WhatsApp', 'WhatsApp-இல் கேளுங்கள்')}</Button>
          </div>
          <p className="mt-6 text-emerald-100/90">{name(hospital, 'timings', 'timings_ta')} · <AppLink href={`tel:${site.phoneRaw}`} className="font-semibold whitespace-nowrap underline underline-offset-4">{site.phone}</AppLink></p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          <Photo className="col-span-2 aspect-video" src={IMG.doctor} alt={tx('Doctor checking a patient', 'நோயாளியைப் பரிசோதிக்கும் மருத்துவர்')} />
          <Photo className="aspect-[4/3]" src={IMG.herbs} alt={tx('Herbs pounded by hand', 'கையால் இடிக்கப்படும் மூலிகைகள்')} />
          <Photo className="aspect-[4/3]" src={IMG.physio} alt={tx('Physiotherapy', 'பிசியோதெரபி')} />
        </div>
      </div>
    </section>
  );
}
