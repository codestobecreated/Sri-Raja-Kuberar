import { JsonLd } from '@/components/ui';
import { ArticlePage } from '@/features/articles/ArticlePage';
import { itemOfPage } from '@/lib/itemPage';

export async function generateMetadata(props) {
  const { title, excerpt } = await itemOfPage('ARTICLES', props);
  return { title, description: excerpt };
}

export default async function Page(props) {
  const { id, title, date, img } = await itemOfPage('ARTICLES', props);
  return (
    <>
      <JsonLd data={{ '@type': 'Article', headline: title, datePublished: date, image: img }} />
      <ArticlePage key={id} id={id} />
    </>
  );
}
