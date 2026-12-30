'use client';
import { PageHero, WhatsAppButton } from '@/components/shared';
import { AppLink, Button } from '@/components/ui';
import { VisitTemple } from '@/features/about/VisitTemple';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { EnquiryForm } from './EnquiryForm';

export function ContactPage() {
  const { site } = useCatalog(), { tx } = useLanguage();
  const details = [
    [tx('Mobile number', 'மொபைல் எண்'), <AppLink key="phone" href={`tel:${site.phoneRaw}`} className="block text-[2rem] md:text-[2.5rem] font-bold leading-tight tabular-nums whitespace-nowrap text-temple-700 hover:text-temple-600">{site.phone}</AppLink>],
    site.email && [tx('Email', 'மின்னஞ்சல்'), <AppLink key="email" href={`mailto:${site.email}`} className="font-semibold text-temple-700 underline underline-offset-4 break-words">{site.email}</AppLink>],
    [tx('Address', 'முகவரி'), site.address],
  ].filter(Boolean);
  return (
    <>
      <PageHero title={tx('Contact us', 'தொடர்பு கொள்ள')} subtitle={tx('Call, send a WhatsApp message, write to us or come to the temple.', 'அழையுங்கள், WhatsApp அனுப்புங்கள், எழுதுங்கள் அல்லது கோயிலுக்கு நேரில் வாருங்கள்.')} crumbs={[[tx('Contact', 'தொடர்பு')]]} />
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5 min-w-0">
          <h2 className={`font-bold text-temple-900 ${tx('text-2xl md:text-3xl leading-tight', 'text-xl md:text-2xl leading-snug')}`}>{tx('Speak to the temple office', 'கோயில் அலுவலகத்திடம் பேசுங்கள்')}</h2>
          <dl className="mt-5 border-b border-sandal">{details.map(([label, value]) => <div key={label} className="border-t border-sandal py-4"><dt className="text-stone-700">{label}</dt><dd className="mt-1 text-lg leading-relaxed text-temple-900">{value}</dd></div>)}</dl>
          <div className="mt-6 grid grid-cols-2 gap-3"><WhatsAppButton text="Vanakkam, I have a question" className="w-full !px-3">WhatsApp</WhatsAppButton><Button variant="outline" href={`tel:${site.phoneRaw}`} className="w-full !px-3">{tx('Call now', 'அழைக்க')}</Button></div>
        </div>
        <div className="lg:col-span-7 min-w-0"><EnquiryForm /></div>
      </div>
      <VisitTemple>{site.mapEmbed && <iframe src={site.mapEmbed} title={tx('Map of the temple', 'கோயில் வரைபடம்')} loading="lazy" className="block w-full aspect-[4/3] border-0 rounded-card bg-sandal" />}</VisitTemple>
    </>
  );
}
