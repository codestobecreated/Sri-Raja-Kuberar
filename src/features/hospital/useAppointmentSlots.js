'use client';
import { usePlaces, useRecords, useStored } from '@/hooks/useStore';
import { dateOf, timePassed } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';

/** Free places at the hospital: one patient per time slot, and at most `limit` patients a day. */
export function useAppointmentSlots() {
  const { hospital, today } = useCatalog();
  const limit = useStored('adm_apptLimit', hospital.maxPerDay), { placesTaken, appointmentsOn } = usePlaces();
  const own = useRecords('appointments').filter(a => a.status !== 'cancelled');

  // counted by the backend for all patients; this browser's own appointments only when it can't be reached
  const bookedOn = day => Math.max(own.filter(a => a.date === day).length, appointmentsOn(day));
  const isTaken = (day, time) => !!placesTaken('appointments', `${day}|${time}`) || own.some(a => a.date === day && a.time === time);
  const isFull = day => bookedOn(day) >= limit;

  function dayInfo(day) {
    if (hospital.closedDays.includes(dateOf(day).getDay())) return { status: 'closed' };
    if (day === today && hospital.slots.every(t => timePassed(day, t))) return { status: 'closed' };
    const free = hospital.slots.filter(t => !isTaken(day, t) && !timePassed(day, t)).length, left = Math.min(limit - bookedOn(day), free);
    return left > 0 ? { status: 'open', left, total: limit } : { status: 'full', left: 0, total: limit };
  }
  const slotsOn = day => hospital.slots.map(time => ({ time, taken: isFull(day) || isTaken(day, time) || timePassed(day, time) }));
  return { limit, bookedOn, isFull, isTaken, dayInfo, slotsOn };
}
