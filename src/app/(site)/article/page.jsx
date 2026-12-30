import { redirectOldAddress } from '@/lib/itemPage';

/** Earlier address: /article?id=… */
export default async function Page({ searchParams }) {
  await redirectOldAddress('ARTICLES', '/articles', searchParams);
}
