'use client';
import { PageHero, ReviewCard } from '@/components/shared';
import { AppLink, Icon } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

export function ReviewsPage() {
  const { reviews } = useCatalog(), { t } = useLanguage();
  return (
    <>
      <PageHero title={t('reviews')} subtitle="Real experiences from devotees who booked with us." crumbs={[['Reviews']]} />
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{reviews.length ? reviews.map(r => <ReviewCard key={r.name + r.text} review={r} />) : <p className="md:col-span-2 lg:col-span-3 text-center text-gray-700 py-8">Reviews from devotees will appear here.</p>}</div>
        <p className="text-center text-sm text-gray-600 mt-8"><Icon name="lucide:check" /> Booked a pooja with us? Send us your review on WhatsApp. <AppLink href="/poojas" className="text-temple-700 font-semibold">Book a pooja</AppLink></p>
      </section>
    </>
  );
}
