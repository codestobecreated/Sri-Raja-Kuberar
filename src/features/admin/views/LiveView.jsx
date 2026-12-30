'use client';
import { useState } from 'react';
import { AppLink, Button, Input, Select, Table, toast } from '@/components/ui';
import { DEFAULT_HOURS, stageOf, webLink, youtubeId } from '@/lib/streams';
import { useInterval } from '@/hooks/useBrowser';
import { logAction, useSetting } from '../adminStore';
import { LinkButton, Small } from '../parts';

const EMPTY = { title: '', title_ta: '', start: '', hours: DEFAULT_HOURS, url: '' };
const STAGES = { ahead: ['Coming', 'bg-gold-100 text-gold-700'], live: ['Live now', 'bg-red-600 text-white'], over: ['Over', 'bg-gray-200 text-gray-700'] };
const whenText = start => new Date(start).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

/** What is entered here is shown on the Live Darshan page and, while a stream runs or is announced, on the home page. */
export function LiveView() {
  const [saved, save] = useSetting('live'), streams = saved || [], [f, setF] = useState(EMPTY), [error, setError] = useState('');
  const set = key => e => { setF({ ...f, [key]: e.target.value }); setError(''); };
  useInterval(null, 30e3);

  function submit(e) {
    e.preventDefault();
    const url = f.url.trim();
    if (!f.title.trim() || !f.start) return setError('Give a title, date and time.');
    if (url && !webLink(url)) return setError('The link must begin with https://');
    if (/youtu/.test(url) && !youtubeId(url)) return setError('This YouTube link does not lead to one video. Open the stream on YouTube, touch Share and copy that link.');
    const item = { ...f, title: f.title.trim(), title_ta: f.title_ta.trim(), url, hours: +f.hours, id: f.id || `LV${Date.now()}`, ended: !!f.ended && streams.some(s => s.id === f.id && s.start === f.start) };
    save(f.id ? streams.map(s => (s.id === f.id ? item : s)) : [...streams, item]);
    logAction(`Live stream ${f.id ? 'changed' : 'added'}: ${item.title}`);
    toast('Saved. It is on the Live Darshan page now.');
    setF(EMPTY);
  }
  const end = s => { save(streams.map(x => (x === s ? { ...x, ended: true } : x))); logAction(`Live stream ended: ${s.title}`); };
  const remove = s => { if (!window.confirm(`Delete "${s.title}"? Its recording goes from the website too.`)) return; save(streams.filter(x => x !== s)); logAction(`Live stream deleted: ${s.title}`); if (f.id === s.id) setF(EMPTY); };
  const row = s => {
    const stage = s.start && stageOf(s), [text, color] = STAGES[stage] || ['Enter again', 'bg-red-50 text-red-700']; // saved before streams had a real date
    return [
      <><b>{s.title}</b>{s.title_ta && <Small>{s.title_ta}</Small>}</>, s.start ? whenText(s.start) : s.when, <span key="s" className={`chip ${color}`}>{text}</span>,
      s.url ? <AppLink key="u" href={s.url} className="text-temple-700 underline">Open</AppLink> : <span key="u" className={stage === 'live' ? 'font-bold text-red-700' : ''}>No link yet</span>,
      <div key="a" className="flex gap-4">{s.id && <LinkButton onClick={() => { setF({ ...EMPTY, ...s }); window.scrollTo(0, 0); }}>Edit</LinkButton>}{stage === 'live' && <LinkButton onClick={() => end(s)}>End now</LinkButton>}<LinkButton className="text-red-600" onClick={() => remove(s)}>Delete</LinkButton></div>,
    ];
  };
  return (
    <>
      <form onSubmit={submit} noValidate className="card p-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <Input label="Title in English" wrapClassName="lg:col-span-2" value={f.title} onChange={set('title')} /><Input label="Title in Tamil" wrapClassName="lg:col-span-2" value={f.title_ta} onChange={set('title_ta')} />
        <Input label="Date and time (Chennai)" type="datetime-local" value={f.start} onChange={set('start')} />
        <Select label="How long" value={f.hours} onChange={set('hours')}>{[1, 2, 3, 4, 6, 8, 12].map(h => <option key={h} value={h}>{h} hour{h > 1 && 's'}</option>)}</Select>
        <Input label="YouTube link of the stream" wrapClassName="lg:col-span-2" type="url" placeholder="https://youtube.com/live/…" value={f.url} onChange={set('url')} />
        <p className="sm:col-span-2 lg:col-span-3 text-sm text-gray-600">You can announce a stream first and add its link later with Edit. When it is over, the recording stays on the page under “Watch again”.</p>
        <div className="flex gap-3 lg:justify-end">{f.id && <Button variant="outline" onClick={() => setF(EMPTY)}>Cancel</Button>}<Button type="submit">{f.id ? 'Save' : 'Add stream'}</Button></div>
        {error && <p role="alert" className="sm:col-span-2 lg:col-span-4 text-sm text-red-600">{error}</p>}
      </form>
      <div className="mt-6"><Table columns={['Stream', 'When', '', 'Link', '']} rows={[...streams].sort((a, b) => String(b.start).localeCompare(String(a.start))).map(row)} empty="No streams yet" /></div>
    </>
  );
}
