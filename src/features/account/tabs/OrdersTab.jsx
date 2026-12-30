import { Button } from '@/components/ui';
import { RequestList, newestFirst } from '@/features/track/RequestList';
import { useRecords } from '@/hooks/useStore';
import { useLanguage } from '@/providers/LanguageProvider';
import { Nothing, TabHeading } from '../parts';

export function OrdersTab() {
  const { tx } = useLanguage(), list = useRecords('orders').map(record => ({ kind: 'orders', record })).sort(newestFirst);
  return (
    <>
      <TabHeading text={tx('From the shop and prasadam. Open one to see where the parcel is.', 'கடை, பிரசாத ஆர்டர்கள். ஒன்றைத் திறந்தால் பார்சல் எங்கே என்று தெரியும்.')}>{tx('Your orders', 'உங்கள் ஆர்டர்கள்')}</TabHeading>
      {list.length ? <RequestList list={list} /> : <Nothing text={tx('You have not ordered anything yet.', 'நீங்கள் இன்னும் எதுவும் ஆர்டர் செய்யவில்லை.')}><Button href="/shop">{tx('See our Creations', 'பொருட்களைப் பார்க்க')}</Button><Button variant="outline" href="/prasadam">{tx('Order prasadam', 'பிரசாதம் ஆர்டர் செய்ய')}</Button></Nothing>}
    </>
  );
}
