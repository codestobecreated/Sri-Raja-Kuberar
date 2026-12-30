'use client';
import { ReviewCard, SectionHeading } from '@/components/shared';
import { Reveal } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';

export function ReviewsSection() {
  const { reviews } = useCatalog();
  if (!reviews.length) return null;
  return (
    <section className="band py-11 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title={['What devotees say', 'பக்தர்களின் கருத்துகள்']} link={['/reviews', 'All reviews', 'அனைத்தும்']} />
        <div className="grid md:grid-cols-3 gap-7 mt-8">{reviews.slice(0, 3).map(r => <Reveal key={r.name + r.text}><ReviewCard review={r} /></Reveal>)}</div>
      </div>
    </section>
  );
}
