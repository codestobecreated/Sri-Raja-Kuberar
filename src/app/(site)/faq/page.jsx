import { JsonLd } from '@/components/ui';
import { FaqPage } from '@/features/help/FaqPage';
import { faqItem } from '@/lib/catalog';
import { getContent } from '@/lib/content';

export const metadata = { title: 'FAQ', description: 'Answers about pooja booking, payment and refund, prasadam delivery, darshan, subscriptions and membership.' };

export default async function Page() {
  const { FAQS } = await getContent();
  return (
    <>
      <JsonLd data={{ '@type': 'FAQPage', mainEntity: FAQS.map(faqItem).map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
      <FaqPage />
    </>
  );
}
