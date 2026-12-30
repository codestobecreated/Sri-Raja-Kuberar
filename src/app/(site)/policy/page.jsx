import { POLICIES, policyId } from '@/features/policy/policies';
import { PolicyPage } from '@/features/policy/PolicyPage';
import { textParam } from '@/lib/params';

const idFrom = async searchParams => policyId(textParam((await searchParams).p));

export async function generateMetadata({ searchParams }) {
  return { title: POLICIES[await idFrom(searchParams)].title };
}

export default async function Page({ searchParams }) {
  return <PolicyPage id={await idFrom(searchParams)} />;
}
