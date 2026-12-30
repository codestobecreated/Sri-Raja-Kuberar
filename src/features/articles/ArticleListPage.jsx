'use client';
import { PageHero } from '@/components/shared';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { ArticleCard } from './ArticleCard';

export function ArticleListPage() {
  const { articles: [first, ...others] } = useCatalog(), { tx } = useLanguage();
  return (
    <>
      <PageHero title={tx('Articles', 'கட்டுரைகள்')} subtitle={tx('The stories and meanings behind our worship.', 'நம் வழிபாட்டின் பின்னால் உள்ள கதைகளும் அர்த்தங்களும்.')} crumbs={[[tx('Articles', 'கட்டுரைகள்')]]} />
      <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">
        {first && <ArticleCard article={first} lead />}
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{others.map(a => <ArticleCard key={a.id} article={a} />)}</div>
      </section>
    </>
  );
}
