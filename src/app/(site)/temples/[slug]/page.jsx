import { TempleDetailPage } from '@/features/temples/TempleDetailPage';
import { itemOfPage } from '@/lib/itemPage';

export async function generateMetadata(props) {
  const { name, history } = await itemOfPage('TEMPLES', props);
  return { title: name, description: history };
}

export default async function Page(props) {
  const { id } = await itemOfPage('TEMPLES', props);
  return <TempleDetailPage key={id} id={id} />;
}
