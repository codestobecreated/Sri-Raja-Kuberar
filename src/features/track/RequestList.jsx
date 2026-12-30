import { useState } from 'react';
import { Icon } from '@/components/ui';
import { useLanguage } from '@/providers/LanguageProvider';
import { progressOf } from './progress';
import { RequestDetails } from './RequestDetails';
import { useRequestText } from './useRequestText';

function Request({ kind, record, open, onToggle }) {
  const { tx } = useLanguage(), { title, when } = useRequestText()(kind, record), { waiting, status } = progressOf(kind, record), panel = `r-${record.id}`;
  return (
    <li className={`card overflow-hidden ${open ? '!border-gold-400' : ''}`}>
      <h3><button type="button" aria-expanded={open} aria-controls={panel} onClick={onToggle} className="w-full text-left p-5 md:px-7 flex items-start justify-between gap-4 hover:bg-gold-50 transition">
        <span className="min-w-0"><span className="block text-xl font-bold leading-snug text-temple-900">{title}</span><span className="block text-base font-normal text-stone-700">{when}</span>
          <span className={`block mt-1 text-base font-bold ${record.cancelled ? 'text-stone-600' : waiting ? 'text-red-700' : 'text-emerald-700'}`}>{tx(...status)}</span></span>
        <Icon name="chevron" className={`w-5 h-5 mt-1 text-temple-700 transition-transform ${open ? '-rotate-90' : 'rotate-90'}`} />
      </button></h3>
      {open && <div id={panel} className="px-5 md:px-7 pb-6 pt-4 border-t border-sandal"><RequestDetails kind={kind} record={record} own /></div>}
    </li>
  );
}

/** A devotee's own requests, one of them open. list: [{ kind, record }]; first: the ID that is open to begin with */
export function RequestList({ list, first = list[0]?.record.id }) {
  const [chosen, setChosen] = useState(null), open = chosen ?? first; // '' = all closed
  return <ul className="grid gap-4">{list.map(({ kind, record }) => <Request key={record.id} kind={kind} record={record} open={open === record.id} onToggle={() => setChosen(open === record.id ? '' : record.id)} />)}</ul>;
}

export const newestFirst = (a, b) => String(b.record.created).localeCompare(String(a.record.created));
