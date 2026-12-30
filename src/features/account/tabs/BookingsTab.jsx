import { Button } from '@/components/ui';
import { RequestList, newestFirst } from '@/features/track/RequestList';
import { useRecords } from '@/hooks/useStore';
import { useLanguage } from '@/providers/LanguageProvider';
import { Nothing, TabHeading } from '../parts';

export function BookingsTab() {
  const { tx } = useLanguage(), lists = { bookings: useRecords('bookings'), darshan: useRecords('darshan'), eventRegs: useRecords('eventRegs') };
  const list = Object.entries(lists).flatMap(([kind, records]) => records.map(record => ({ kind, record }))).sort(newestFirst);
  return (
    <>
      <TabHeading text={tx('Poojas, darshan tickets and event seats. Open one to see where it stands.', 'பூஜைகள், தரிசன டிக்கெட்டுகள், நிகழ்ச்சி இடங்கள். ஒன்றைத் திறந்தால் அதன் நிலை தெரியும்.')}>{tx('Your bookings', 'உங்கள் பதிவுகள்')}</TabHeading>
      {list.length ? <RequestList list={list} /> : <Nothing text={tx('You have not booked anything yet.', 'நீங்கள் இன்னும் எதுவும் பதிவு செய்யவில்லை.')}><Button href="/poojas">{tx('Book a pooja', 'பூஜை பதிவு செய்ய')}</Button><Button variant="outline" href="/darshan">{tx('Special Darshan', 'சிறப்பு தரிசனம்')}</Button></Nothing>}
    </>
  );
}
