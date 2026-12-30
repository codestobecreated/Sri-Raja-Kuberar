'use client';
import { Button, Icon, Table, toast } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { DISPATCHED, VIDEO_SENT } from '@/lib/stages';
import { saveData } from '@/lib/store/sync';
import { logAction, paidOnly, updateRecord } from '../adminStore';
import { StageChip } from '../parts';

export function VideosView() {
  const bookings = useRecords('bookings'), pending = paidOnly(bookings).filter(b => (b.status || 0) < DISPATCHED);
  function markFiles(e) {
    const files = [...e.target.files], ids = files.map(f => f.name.split('.')[0].toUpperCase());
    const matched = bookings.filter(b => ids.includes(b.id) && (b.status || 0) < VIDEO_SENT);
    saveData('bookings', bookings.map(b => (matched.includes(b) ? { ...b, status: VIDEO_SENT } : b)));
    logAction(`Bulk video upload: ${files.length} files, ${matched.length} matched`);
    toast(`${matched.length} of ${files.length} files matched and marked as sent`);
    e.target.value = '';
  }
  function markSent(b) {
    updateRecord('bookings', b.id, { status: VIDEO_SENT });
    logAction(`Video sent for ${b.id}`);
    toast(`Marked as sent for ${b.mobile}`, { icon: 'lucide:video' });
  }
  return (
    <>
      <div className="card p-6 border-2 border-dashed border-temple-200 text-center"><div className="text-4xl"><Icon name="lucide:video" /></div><b className="block mt-2">Mark videos as sent</b><p className="text-sm text-gray-500">Files are not uploaded or sent from here: send each video on WhatsApp yourself, then pick the same files to update the bookings. Name files with the booking ID (e.g. RK2611251234.mp4) to auto-match.</p><input type="file" multiple accept="video/*,image/*" aria-label="Video files" className="mt-4 text-sm max-w-full" onChange={markFiles} /></div>
      <div className="mt-6"><Table columns={['Booking', 'Pooja', 'WhatsApp', 'Status', '']} empty={<>All videos sent <Icon name="lucide:party-popper" /></>} rows={pending.map(b => [b.id, b.name, b.mobile, <StageChip key="s" stage={b.status} />, (b.status || 0) < VIDEO_SENT && <Button key="m" variant="green" className="text-xs !py-1.5" onClick={() => markSent(b)}>Mark video as sent</Button>])} /></div>
    </>
  );
}
