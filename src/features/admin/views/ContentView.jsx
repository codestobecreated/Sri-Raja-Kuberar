'use client';
import { AppLink, Icon } from '@/components/ui';
import { formatDate } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';

const Card = ({ icon, title, children }) => <div className="card p-5 min-w-0"><h2 className="font-bold text-temple-900"><Icon name={icon} /> {title}</h2>{children}</div>;

/** What the website shows; texts are changed in the Django admin (Website content) */
export function ContentView() {
  const { articles, mantras, specialDays } = useCatalog();
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card icon="lucide:calendar" title="Special days"><p className="mt-1 text-sm text-gray-600">Worked out from the panchangam. Poojas move to these dates by themselves.</p><ul className="text-sm mt-3 space-y-1 max-h-72 overflow-auto">{specialDays.map((d, i) => <li key={i}>{formatDate(d.date)}, {d.type}</li>)}</ul></Card>
      <Card icon="lucide:file-pen" title="Articles"><ul className="text-sm mt-3 space-y-2">{articles.map(a => <li key={a.id} className="flex justify-between gap-2"><span>{a.title}</span><AppLink href={a.path} target="_blank" className="text-temple-700 underline">View</AppLink></li>)}</ul></Card>
      <Card icon="lucide:music" title="Mantras"><ul className="text-sm mt-3 space-y-2">{mantras.map(m => <li key={m.name} className="flex justify-between items-center gap-2"><span>{m.name}</span><span className="text-xs text-gray-600">{m.audio ? 'Own recording' : 'Read by device voice'}</span></li>)}</ul></Card>
    </div>
  );
}
