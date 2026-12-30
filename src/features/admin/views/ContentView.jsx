'use client';
import { AppLink, Button, Icon, formValues, toast } from '@/components/ui';
import { formatDate } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { logAction, useSetting } from '../adminStore';

const DAY_TYPES = ['Pradosham', 'Sashti', 'Ekadasi', 'Kiruthigai', 'Pournami', 'Amavasai'];
const Card = ({ icon, title, children }) => <div className="card p-5 min-w-0"><b className="text-temple-900"><Icon name={icon} /> {title}</b>{children}</div>;

function SpecialDaysCard() {
  const { specialDays } = useCatalog(), [added, save] = useSetting('days');
  function add(e) {
    const day = formValues(e);
    save([...(added || []), day]);
    logAction(`Special day added ${day.date}`);
  }
  return (
    <Card icon="lucide:calendar" title="Special days calendar"><form onSubmit={add} className="flex gap-2 mt-3"><input type="date" name="date" aria-label="Date" className="field !py-2" required /><select name="type" aria-label="Type" className="field !py-2">{DAY_TYPES.map(d => <option key={d}>{d}</option>)}</select><Button type="submit" className="!py-2 text-sm">Add</Button></form>
      <ul className="text-sm mt-3 space-y-1 max-h-48 overflow-auto">{[...specialDays, ...(added || [])].map((d, i) => <li key={i}>{formatDate(d.date)} – {d.type}</li>)}</ul></Card>
  );
}

export function ContentView() {
  const { articles, mantras } = useCatalog();
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <SpecialDaysCard />
      <Card icon="mdi:om" title="Panchangam override"><p className="text-xs text-gray-500">Auto-calculated daily; override for festivals.</p><div className="grid grid-cols-2 gap-2 mt-3"><input type="date" aria-label="Date" className="field !py-2" />{['Thithi', 'Nakshatra', 'Nalla neram'].map(p => <input key={p} className="field !py-2" placeholder={p} aria-label={p} />)}</div><Button className="text-sm !py-2 mt-3" onClick={() => { logAction('Panchangam override saved'); toast('Saved'); }}>Save</Button></Card>
      <Card icon="lucide:file-pen" title="Articles"><ul className="text-sm mt-3 space-y-2">{articles.map(a => <li key={a.id} className="flex justify-between gap-2"><span>{a.title}</span><AppLink href={a.path} target="_blank" className="text-temple-700">View</AppLink></li>)}</ul><Button variant="outline" className="text-sm !py-2 mt-3" onClick={() => toast('Connect a CMS / editor here')}>+ New article</Button></Card>
      <Card icon="lucide:music" title="Mantras & audio"><ul className="text-sm mt-3 space-y-2">{mantras.map(m => <li key={m.name} className="flex justify-between items-center gap-2"><span>{m.name}</span><span className="text-xs text-gray-500">{m.audio ? 'Own recording' : 'Read by device voice'}</span></li>)}</ul><p className="text-xs text-gray-500 mt-3">For a recording, put the mp3 in public/audio and its address in the field “audio” of the mantra in the Django admin.</p></Card>
    </div>
  );
}
