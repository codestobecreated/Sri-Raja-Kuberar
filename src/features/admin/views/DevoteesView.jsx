'use client';
import { Table } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { formatDate, rupee, sumOf } from '@/lib/format';
import { paidOnly } from '../adminStore';

/** One line per mobile number that has booked a pooja */
export function DevoteesView() {
  const bookings = useRecords('bookings');
  const devotees = [...new Set(bookings.map(b => b.mobile))].map(mobile => ({ mobile, list: bookings.filter(b => b.mobile === mobile) }));
  return <Table columns={['Devotee', 'Mobile', 'Bookings', 'Paid', 'Last pooja']} rows={devotees.map(({ mobile, list }) => [
    list[0].contact || list[0].members[0].name, mobile, list.length, rupee(sumOf(paidOnly(list), 'amount')), formatDate(list.map(b => b.date).sort().at(-1)),
  ])} />;
}
