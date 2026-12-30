import { redirectOldAddress } from '@/lib/itemPage';

/** Earlier address: /product?id=… */
export default async function Page({ searchParams }) {
  await redirectOldAddress('PRODUCTS', '/shop', searchParams);
}
