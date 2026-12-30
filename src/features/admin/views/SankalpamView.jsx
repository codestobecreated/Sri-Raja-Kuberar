'use client';
import { useState } from 'react';
import { Button, Icon } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { formatDate } from '@/lib/format';
import { exportCsv } from '../exportCsv';
import { ToolButton, Toolbar } from '../parts';

/** Names the priests read out, for one pooja date */
export function SankalpamView() {
  const bookings = useRecords('bookings').filter(b => !b.cancelled), dates = [...new Set(bookings.map(b => b.date))].sort();
  const [chosen, setChosen] = useState(null), date = dates.includes(chosen) ? chosen : dates[0];
  if (!date) return <div className="card p-10 text-center text-gray-500">No bookings yet.</div>;
  const list = bookings.filter(b => b.date === date), firstNumber = list.map((_, i) => list.slice(0, i).reduce((n, b) => n + b.members.length, 1));
  const download = () => exportCsv(`sankalpam-${date}`, ['Booking', 'Name', 'Nakshatra', 'Rasi', 'Gothram'], list.flatMap(b => b.members.map(m => [b.id, m.name, m.nak, m.rasi, m.goth])));
  return (
    <>
      <Toolbar><select className="field max-w-xs !py-2" aria-label="Pooja date" value={date} onChange={e => setChosen(e.target.value)}>{dates.map(d => <option key={d}>{d}</option>)}</select><Button className="text-sm !py-2" onClick={() => window.print()}><Icon name="lucide:printer" /> Print / PDF for priests</Button><ToolButton icon="lucide:download" onClick={download}>Export CSV</ToolButton></Toolbar>
      <div className="card p-6"><h2 className="font-display text-2xl text-center text-temple-900">Sankalpam List · {formatDate(date)}</h2>
        {list.map((b, n) => <div key={b.id} className="overflow-x-auto"><h3 className="font-bold mt-5 border-b pb-1">{b.name} – {b.id}{!b.paid && ' (not paid)'}</h3><table className="w-full text-sm mt-2"><tbody>{b.members.map((m, i) => <tr key={i} className="border-b"><td className="py-1.5 w-8">{firstNumber[n] + i}</td><td className="font-semibold">{m.name}</td><td>{m.nak}</td><td>{m.rasi}</td><td>{m.goth}</td></tr>)}</tbody></table></div>)}</div>
    </>
  );
}
