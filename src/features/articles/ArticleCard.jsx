'use client';
import { AppLink, TempleImage } from '@/components/ui';
import { useLanguage } from '@/providers/LanguageProvider';
import { useArticle } from './useArticle';

/** lead: the first article, wide with its photo at the left */
export function ArticleCard({ article: a, lead = false }) {
  const { tx } = useLanguage(), { title, excerpt, info } = useArticle()(a), H = lead ? 'h2' : 'h3';
  return (
    <article className={`group relative card overflow-hidden hover:shadow-soft transition ${lead ? 'grid lg:grid-cols-12' : 'flex flex-col'}`}>
      <div className={`aspect-video overflow-hidden bg-sandal ${lead ? 'lg:col-span-7' : ''}`}><TempleImage src={a.img} alt="" className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-700" /></div>
      <div className={lead ? 'lg:col-span-5 p-5 md:p-8 lg:p-10 self-center' : 'p-5 flex flex-col flex-1'}>
        <p className="text-[15px] font-semibold text-gold-700">{info}</p>
        <H className={`mt-1 font-bold text-temple-900 text-balance ${lead ? tx('text-3xl md:text-4xl leading-tight', 'text-2xl md:text-3xl leading-snug') : tx('text-2xl leading-tight', 'text-xl leading-snug')}`}><AppLink href={a.path} className="after:absolute after:inset-0">{title}</AppLink></H>
        <p className={`mt-2 mb-4 leading-relaxed text-stone-700 ${lead ? 'text-lg' : ''}`}>{excerpt}</p>
        <span aria-hidden="true" className="mt-auto font-semibold text-temple-700 underline underline-offset-4">{tx('Read', 'படியுங்கள்')}</span>
      </div>
    </article>
  );
}
