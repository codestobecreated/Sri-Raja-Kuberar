'use client';
import { Button, formValues, toast } from '@/components/ui';
import { logAction, useSetting } from '../adminStore';

const DEFAULTS = {
  booked: 'Vanakkam {name}, your {pooja} on {date} is booked. ID: {id}. Track: {link}',
  video: 'Your {pooja} was performed today. Watch: {video}',
  dispatched: 'Prasadam dispatched via {courier}. Tracking: {awb}',
  reminder: 'Tomorrow: {pooja} at {time}. Watch live: {live}',
};
const withoutIcons = text => text.replace(/<[^>]+>\s*/g, ''); // texts saved by the old admin panel contain icon tags

export function TemplatesView() {
  const [saved, save] = useSetting('tpl'), templates = saved || DEFAULTS;
  return (
    <form key={JSON.stringify(templates)} onSubmit={e => { save(formValues(e)); logAction('Notification templates updated'); toast('Templates saved'); }}>
      <div className="grid md:grid-cols-2 gap-5">{Object.entries(templates).map(([key, text]) => <div key={key} className="card p-5"><div className="flex justify-between"><b className="capitalize">{key}</b><div className="flex gap-1 text-xs"><span className="chip bg-green-100 text-green-700">WhatsApp</span><span className="chip bg-blue-100 text-blue-700">SMS</span><span className="chip bg-gray-100">Email</span></div></div><textarea name={key} aria-label={`${key} message`} className="field mt-3" rows="3" defaultValue={withoutIcons(text)} /></div>)}</div>
      <p className="text-xs text-gray-500 mt-3">Variables: {'{name} {pooja} {date} {time} {id} {link} {video} {courier} {awb} {live}'}</p><Button type="submit" className="mt-4">Save templates</Button>
    </form>
  );
}
