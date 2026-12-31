import { permanentRedirect } from 'next/navigation';
import { POLICIES } from '@/features/policy/policies';
import { textParam } from '@/lib/params';

/** Earlier address of the policies (/policy?p=refund): each has its own page now. FAQ answers saved in the backend still use it. */
export default async function Page({ searchParams }) {
  const id = textParam((await searchParams).p);
  permanentRedirect(POLICIES[Object.hasOwn(POLICIES, id) ? id : 'terms'].path);
}
