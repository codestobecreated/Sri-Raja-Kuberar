import { ProductPage } from '@/features/shop/ProductPage';
import { itemOfPage } from '@/lib/itemPage';

export async function generateMetadata(props) {
  return { title: { absolute: `${(await itemOfPage('PRODUCTS', props)).name} – Creations` } };
}

export default async function Page(props) {
  const { id } = await itemOfPage('PRODUCTS', props);
  return <ProductPage key={id} id={id} />;
}
