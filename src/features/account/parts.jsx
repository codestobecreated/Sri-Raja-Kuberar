import { useState } from 'react';
import { useLanguage } from '@/providers/LanguageProvider';

export const LINK = 'font-semibold text-temple-700 underline underline-offset-4';

/** Heading of a tab. text: one line below it; action: a button beside it */
export const TabHeading = ({ children, text, action }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
    <div className="min-w-0"><h2 className="text-2xl font-bold leading-snug text-temple-900">{children}</h2>{text && <p className="mt-1 text-lg leading-relaxed text-stone-700">{text}</p>}</div>
    {action}
  </div>
);

/** What a tab says while there is nothing in it. children: the next step */
export const Nothing = ({ text, children }) => (
  <div className="card p-6 md:p-8"><p className="text-lg leading-relaxed text-stone-800">{text}</p>{children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}</div>
);

/** "Change" and "Remove" of a saved family member or address; removing asks once more in the same place */
export function EditOrRemove({ of, onEdit, onRemove }) {
  const { tx } = useLanguage(), [asking, setAsking] = useState(false);
  if (asking) return (
    <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-stone-800" role="alert">{tx('Remove this?', 'இதை நீக்கலாமா?')}
      <button type="button" onClick={onRemove} className="py-1 font-bold text-red-700 underline underline-offset-4">{tx('Yes, remove', 'ஆம், நீக்கு')}</button>
      <button type="button" onClick={() => setAsking(false)} className={`py-1 ${LINK}`}>{tx('No, keep', 'வேண்டாம்')}</button></p>
  );
  return (
    <p className="mt-3 flex gap-5">
      <button type="button" onClick={onEdit} aria-label={tx(`Change ${of}`, `${of} மாற்று`)} className={`py-1 ${LINK}`}>{tx('Change', 'மாற்று')}</button>
      <button type="button" onClick={() => setAsking(true)} aria-label={tx(`Remove ${of}`, `${of} நீக்கு`)} className={`py-1 ${LINK}`}>{tx('Remove', 'நீக்கு')}</button></p>
  );
}

/** A list of saved things (family, addresses): the form opens in the place of the card, or below the heading for a new one.
    form: ({ value, onSave, onCancel }); card: (value, buttons) */
export function SavedList({ list, onChange, title, text, add, empty, nameOf, card, form: Form }) {
  const [editing, setEditing] = useState(null); // index, 'new' or null
  const close = () => setEditing(null);
  const save = value => { onChange(editing === 'new' ? [value, ...list] : list.map((x, i) => (i === editing ? value : x))); close(); };
  return (
    <>
      <TabHeading text={text} action={editing !== 'new' && <button type="button" onClick={() => setEditing('new')} className="btn btn-gold">{add}</button>}>{title}</TabHeading>
      <div className="grid gap-4 md:grid-cols-2 items-start">
        {editing === 'new' && <div className="md:col-span-2"><Form onSave={save} onCancel={close} /></div>}
        {!list.length && editing !== 'new' && <div className="md:col-span-2"><Nothing text={empty} /></div>}
        {list.map((x, i) => (i === editing
          ? <div key={i} className="md:col-span-2"><Form value={x} onSave={save} onCancel={close} /></div>
          : <div key={i} className="card p-5">{card(x)}<EditOrRemove of={nameOf(x)} onEdit={() => setEditing(i)} onRemove={() => { onChange(list.filter((_, n) => n !== i)); close(); }} /></div>))}
      </div>
    </>
  );
}
