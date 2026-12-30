import { dayItems, naalKaati, tamilDate } from '@/lib/panchang';
import { addDays, dateOf, isoOf } from '@/lib/time';

/** Every day of a month: { iso, day, weekday, tamil, almanac, items (what is special), bookings (special days with a pooja to book) } */
export function daysOfMonth(year, month, specialDays, today) {
  const lastSeen = {}, first = isoOf(new Date(year, month, 1)), count = new Date(year, month + 1, 0).getDate(), days = [];
  for (let i = -3; i < count; i++) {
    const iso = addDays(first, i), date = dateOf(iso), almanac = naalKaati(date);
    // a thithi can touch two days: only the first is marked
    const items = dayItems(almanac).filter(({ kind, en }) => {
      const repeated = kind !== 'holiday' && kind !== 'muhurtham' && i - lastSeen[en] < 3;
      if (!repeated) lastSeen[en] = i;
      return !repeated;
    });
    if (i >= 0) days.push({ iso, day: i + 1, weekday: date.getDay(), tamil: tamilDate(date), almanac, items, bookings: iso > today ? specialDays.filter(s => s.date === iso) : [] });
  }
  return days;
}
