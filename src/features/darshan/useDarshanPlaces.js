import { DARSHAN_CAPACITY, DARSHAN_TIMES } from '@/data/darshan';
import { usePlaces, useStored } from '@/hooks/useStore';
import { timePassed } from '@/lib/time';

const NONE = [];

/** Free places, counted by the backend for all devotees (it checks again when the request is saved) */
export function useDarshanPlaces() {
  const { placesTaken } = usePlaces(), closedDates = useStored('adm_darshanClosed', NONE), capacity = +useStored('adm_slotcap', DARSHAN_CAPACITY) || DARSHAN_CAPACITY;
  const isClosed = date => closedDates.includes(date);
  const leftIn = (date, slot) => (isClosed(date) || timePassed(date, slot) ? 0 : Math.max(0, capacity - (placesTaken('darshan', `${date}|${slot}`) || 0)));
  const isOpen = date => DARSHAN_TIMES.some(part => part.slots.some(slot => leftIn(date, slot)));
  return { leftIn, isOpen, hasPassed: timePassed };
}
