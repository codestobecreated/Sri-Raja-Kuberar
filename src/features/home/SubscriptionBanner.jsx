'use client';
import { SectionHeading } from '@/components/shared';
import { Button } from '@/components/ui';
import { rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

export function SubscriptionBanner() {
  const { subPlans } = useCatalog(), { tx } = useLanguage(), from = rupee(Math.min(...subPlans.map(p => p.price)));
  return (
  <section className="band py-11 md:py-16"><div className="max-w-7xl mx-auto px-4">
    <div className="rounded-card bg-temple-800 text-white p-6 md:p-10 grid lg:grid-cols-[1fr_auto] gap-6 items-center">
      <div><SectionHeading light title={['Never miss Pradosham, Pournami, Sashti or Amavasai', 'பிரதோஷம், பௌர்ணமி, சஷ்டி, அமாவாசை தவறாமல்']}
        text={["Subscribe once. Archana is performed on every special day in your family's name, with a reminder the day before.", 'ஒருமுறை பதிவு செய்தால் ஒவ்வொரு விசேஷ நாளிலும் உங்கள் குடும்பப் பெயரில் அர்ச்சனை; முந்தைய நாள் நினைவூட்டல் வரும்.']} /></div>
      <div className="flex flex-wrap gap-3 lg:flex-col"><Button href="/subscriptions" className="!px-7 !py-3.5">{tx(`See plans from ${from} a month`, `மாதம் ${from} முதல்`)}</Button><Button variant="ghost" href="/membership" className="!py-3">{tx('Become a member', 'உறுப்பினராகுங்கள்')}</Button></div>
    </div>
  </div></section>
  );
}
