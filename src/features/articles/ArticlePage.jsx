'use client';
import { PageHero, PoojaCard, SectionHeading } from '@/components/shared';
import { Button, TempleImage, WhatsAppIcon } from '@/components/ui';
import { byId } from '@/lib/catalog';
import { whatsAppShare } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { ArticleBody } from './ArticleBody';
import { ArticleCard } from './ArticleCard';
import { useArticle } from './useArticle';

export function ArticlePage({ id }) {
  const { articles, poojas } = useCatalog(), { tx } = useLanguage(), textsOf = useArticle();
  const article = byId(articles, id) || articles[0], { title, excerpt, body, info } = textsOf(article);
  const pooja = byId(poojas, article.pooja), others = articles.filter(a => a.id !== article.id).slice(0, 3);
  const share = () => window.open(whatsAppShare(`${title} ${window.location.href}`), '_blank', 'noopener');
  return (
    <>
      <PageHero title={title} subtitle={info} crumbs={[[tx('Articles', 'கட்டுரைகள்'), '/articles']]} />
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-14 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <article className="lg:col-span-8 min-w-0">
          <TempleImage src={article.img} alt="" className="w-full rounded-card aspect-video object-cover" />
          <p className="mt-7 text-xl md:text-2xl font-semibold leading-relaxed text-temple-800">{excerpt}</p>
          {body && <div className="mt-3"><ArticleBody text={body} /></div>}
          <Button variant="outline" className="mt-8" onClick={share}><WhatsAppIcon /> {tx('Share with family', 'குடும்பத்தோடு பகிருங்கள்')}</Button>
        </article>
        {pooja && <aside className="w-full max-w-md lg:col-span-4 lg:sticky lg:top-24"><h2 className="mb-4 text-2xl font-bold leading-snug text-temple-900">{tx('A pooja for this', 'இதற்கான பூஜை')}</h2><PoojaCard pooja={pooja} /></aside>}
      </div>
      {others.length > 0 && (
        <section className="bg-[#f8ecd6]"><div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <SectionHeading title={['More articles', 'மேலும் கட்டுரைகள்']} link={['/articles', 'See all articles', 'அனைத்து கட்டுரைகள்']} />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:max-lg:[&>:nth-child(3)]:hidden">{others.map(a => <ArticleCard key={a.id} article={a} />)}</div>
        </div></section>
      )}
    </>
  );
}
