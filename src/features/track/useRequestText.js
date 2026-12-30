import { byId } from '@/lib/catalog';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const DAY = { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' };

/** (kind, record) → { title, when }: what was asked for, in the chosen language */
export function useRequestText() {
  const { poojas, products, prasadam, events } = useCatalog(), { tx, name, dayText } = useLanguage();
  const named = (list, test, r) => { const item = list.find(test); return item ? name(item, 'name', item.name_ta ? 'name_ta' : 'ta') : r.name; };
  return (kind, r) => {
    if (kind === 'bookings') return { title: name(byId(poojas, r.pooja) || r), when: `${dayText(r.date, DAY)}, ${r.time}` };
    if (kind === 'orders') return { title: (r.items || []).map(i => `${named([...products, ...prasadam], p => p.id === i.id, i)} × ${i.qty}`).join(', '), when: tx(`Ordered on ${dayText(new Date(r.created), DAY)}`, `ஆர்டர் செய்த நாள் ${dayText(new Date(r.created), DAY)}`) };
    if (kind === 'darshan') return { title: tx(`Special Darshan for ${r.persons}`, `சிறப்பு தரிசனம், ${r.persons} பேர்`), when: `${dayText(r.date, DAY)}, ${r.slot}` };
    const event = events.find(e => e.name === r.event);
    return { title: event ? name(event, 'name', 'ta') : r.event, when: event?.date ? dayText(event.date, DAY) : '' };
  };
}
