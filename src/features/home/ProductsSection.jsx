'use client';
import { ProductCard, SectionHeading } from '@/components/shared';
import { useCatalog } from '@/providers/CatalogProvider';

export function ProductsSection() {
  const { products } = useCatalog();
  return (
    <section className="band py-11 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title={['Siddha herbal products', 'சித்த மூலிகை தயாரிப்புகள்']} text={['Made by Viralli Herbals Pharma.', 'விரல்லி ஹெர்பல்ஸ் பார்மா தயாரிப்பு.']} link={['/shop', 'Shop all', 'அனைத்தும்']} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mt-6">
          {products.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}
