'use client';
import { PoojaCard, SectionHeading } from '@/components/shared';
import { byId } from '@/lib/catalog';
import { useCatalog } from '@/providers/CatalogProvider';
import { BookingBar } from './BookingBar';
import { BookingHeader } from './BookingHeader';
import { BookingWidget } from './BookingWidget';
import { PoojaDetails } from './PoojaDetails';
import { useBooking } from './useBooking';

/** One pooja with its booking form. date and gift come from the address: /poojas/…?date=…&gift=1 */
export function BookingPage({ id, date, gift }) {
  const { poojas, openPoojas } = useCatalog(), pooja = byId(poojas, id) || poojas[0];
  const booking = useBooking(pooja, { date, gift }), others = openPoojas.filter(p => p.id !== pooja.id).slice(0, 3);
  return (
    <>
      <BookingHeader booking={booking} />
      <section className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-[minmax(0,1fr)_27rem] gap-10 xl:gap-14 items-start">
        <PoojaDetails pooja={pooja} />
        <BookingWidget booking={booking} />
      </section>
      {others.length > 0 && (
        <section className="bg-[#f8ecd6] py-14 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeading title={['Other poojas you can book', 'பதிவு செய்யக்கூடிய மற்ற பூஜைகள்']} link={['/poojas', 'See all poojas', 'அனைத்து பூஜைகள்']} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">{others.map(p => <PoojaCard key={p.id} pooja={p} />)}</div>
          </div>
        </section>
      )}
      <BookingBar pooja={pooja} />
    </>
  );
}
