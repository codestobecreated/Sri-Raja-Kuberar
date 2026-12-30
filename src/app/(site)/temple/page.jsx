import { redirectOldAddress } from '@/lib/itemPage';

/** Earlier address: /temple?id=… */
export default async function Page({ searchParams }) {
  await redirectOldAddress('TEMPLES', '/temples', searchParams);
}
