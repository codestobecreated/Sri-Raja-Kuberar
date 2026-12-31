import { PolicyPage } from '@/features/policy/PolicyPage';
import { policyMetadata } from '@/features/policy/policies';

export const metadata = policyMetadata('shipping');

export default function Page() {
  return <PolicyPage id="shipping" />;
}
