import { PolicyPage } from '@/features/policy/PolicyPage';
import { policyMetadata } from '@/features/policy/policies';

export const metadata = policyMetadata('refund');

export default function Page() {
  return <PolicyPage id="refund" />;
}
