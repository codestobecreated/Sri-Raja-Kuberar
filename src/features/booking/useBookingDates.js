'use client';
import { POOJA_DEFAULT_CAPACITY } from '@/data/poojas';
import { usePlaces, useRecords } from '@/hooks/useStore';
import { addDays, timePassed } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';

const DAILY_DAYS_AHEAD = 60;

/** Which dates of a pooja can be booked: seats left on each date, and the day its booking closes. */
export function useBookingDates(pooja) {
  const { today, specialDays } = useCatalog(), { placesTaken } = usePlaces();
  const own = useRecords('bookings').filter(b => b.pooja === pooja.id);
  const capacity = pooja.capacity || POOJA_DEFAULT_CAPACITY, times = pooja.times || [pooja.time];
  const dates = [...new Set([pooja.date, ...specialDays.filter(d => d.pooja === pooja.id).map(d => d.date)])].sort();

  const cutoffOf = day => (pooja.daily ? day : day === pooja.date ? pooja.cutoff : addDays(day, -1));
  // counted by the backend for all devotees; this browser's own bookings only when it can't be reached
  const seatsTaken = day => placesTaken('bookings', `${pooja.id}|${day}`) ?? own.filter(b => b.date === day).length;
  function dayInfo(day) {
    const offered = pooja.stopped ? false : pooja.daily ? day >= today && day <= pooja.cutoff : dates.includes(day);
    if (!offered || today > cutoffOf(day) || times.every(t => timePassed(day, t))) return { status: 'closed' };
    const left = capacity - seatsTaken(day);
    return left > 0 ? { status: 'open', left, total: capacity } : { status: 'full', left: 0, total: capacity };
  }
  const isOpen = day => dayInfo(day).status === 'open';
  const candidates = pooja.daily ? Array.from({ length: DAILY_DAYS_AHEAD }, (_, i) => addDays(today, i)) : dates;
  return { today, lastDay: pooja.daily ? pooja.cutoff : dates[dates.length - 1] || today, capacity, times, cutoffOf, dayInfo, isOpen, firstOpen: candidates.find(isOpen) || null };
}
