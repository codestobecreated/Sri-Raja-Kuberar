// What the tracking page says about a saved request. Texts are [English, Tamil].
import { DELIVERED, DISPATCHED, VIDEO_SENT, isWaiting } from '@/lib/stages';

/** The kinds of request with a page here, and how their request ID begins */
export const KINDS = { bookings: 'RK', orders: 'OD', darshan: 'DS', eventRegs: 'EV' };

const BOOKING_STEPS = [
  [['Booked', 'பதிவானது']],
  [['Names received for the sankalpam', 'சங்கல்பத்திற்கான பெயர்கள் கிடைத்தன']],
  [['Pooja in progress', 'பூஜை நடக்கிறது'], ['Pooja performed', 'பூஜை முடிந்தது']],
  [['Video sent on WhatsApp', 'வீடியோ WhatsApp-இல் அனுப்பப்பட்டது']],
  [['Prasadam sent', 'பிரசாதம் அனுப்பப்பட்டது']],
  [['Prasadam delivered', 'பிரசாதம் சேர்ந்தது']],
];
const ORDER_STEPS = [[['Order received', 'ஆர்டர் கிடைத்தது']], [['Packed', 'பேக் செய்யப்பட்டது']], [['Sent by courier', 'கூரியரில் அனுப்பப்பட்டது']], [['Delivered', 'வந்து சேர்ந்தது']]];
const ORDER_STATUS = ['Processing', 'Packed', 'Shipped', 'Delivered'];
const NOT_CONFIRMED = ['Not confirmed yet', 'இன்னும் உறுதியாகவில்லை'], CANCELLED = ['Cancelled', 'ரத்து செய்யப்பட்டது'];

const stepsOf = (list, at) => list.map(([now, later], i) => ({ text: i < at && later ? later : now, done: i <= at, current: i === at }));

/** → { waiting, status, steps }: steps is empty when there is nothing to follow (cancelled, or a ticket) */
export function progressOf(kind, r) {
  const waiting = !r.cancelled && !r.paid && (kind === 'bookings' ? isWaiting(r) : kind !== 'orders' || r.status === 'Requested');
  if (r.cancelled) return { waiting: false, status: CANCELLED, steps: [] };
  if (kind === 'bookings') {
    const list = r.prasadam || r.dakshinai ? BOOKING_STEPS : BOOKING_STEPS.slice(0, DISPATCHED); // no parcel was asked for
    const at = waiting ? -1 : Math.min(r.status || 0, list.length - 1);
    return { waiting, status: waiting ? NOT_CONFIRMED : list[at][0], steps: stepsOf(list, at) };
  }
  if (kind === 'orders') {
    if (r.status === 'Returned') return { waiting: false, status: ['Returned', 'திரும்ப வந்தது'], steps: [] };
    const at = waiting ? -1 : Math.max(0, ORDER_STATUS.indexOf(r.status));
    return { waiting, status: waiting ? NOT_CONFIRMED : ORDER_STEPS[at][0], steps: stepsOf(ORDER_STEPS, at) };
  }
  return { waiting, status: waiting ? NOT_CONFIRMED : ['Confirmed', 'உறுதியானது'], steps: [] };
}

export const videoSent = (kind, r) => kind === 'bookings' && !r.cancelled && r.status >= VIDEO_SENT;
export const onTheWay = (kind, r) => !r.cancelled && (kind === 'bookings' ? r.status >= DISPATCHED && r.status < DELIVERED : r.status !== 'Delivered');
/** { name, no } of the parcel, or null */
export const parcelOf = r => (r.courier?.no ? r.courier : r.tracking ? { name: r.courierName || '', no: r.tracking } : null);
