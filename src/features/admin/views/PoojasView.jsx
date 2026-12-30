'use client';
import { useState } from 'react';
import { Button, Input, Modal, Table, formValues } from '@/components/ui';
import { formatDate, rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { logAction, useSetting } from '../adminStore';
import { LinkButton, Toolbar } from '../parts';

const NewPoojaModal = ({ onSave, onClose }) => (
  <Modal onClose={onClose} label="New pooja / yagna"><form className="p-7 space-y-3" onSubmit={e => onSave(formValues(e))}><h3 className="font-display text-2xl">New pooja / yagna</h3><Input label="Pooja name" name="name" required /><Input label="Short description" name="tagline" />
    <div className="grid grid-cols-2 gap-3"><Input label="Pooja date" name="date" type="date" required /><Input label="Booking cutoff" name="cutoff" type="date" required /></div>
    <div className="grid grid-cols-3 gap-2"><Input label="Family ₹" name="f" type="number" required /><Input label="Pair ₹" name="p" type="number" required /><Input label="Single ₹" name="price" type="number" required /></div>
    <Input label="Image URL" name="img" /><Input label="Sample video embed URL" name="video" /><Button type="submit" className="w-full">Create</Button></form></Modal>
);

export function PoojasView() {
  const catalog = useCatalog(), [saved, save] = useSetting('poojas'), [adding, setAdding] = useState(false);
  const poojas = saved || catalog.poojas.map(p => ({ id: p.id, name: p.name, date: p.date, cutoff: p.cutoff, open: true, price: p.pkgs.at(-1).price }));
  function toggle(p) {
    save(poojas.map(x => (x.id === p.id ? { ...x, open: !p.open } : x)));
    logAction(`Pooja ${p.name} ${p.open ? 'closed' : 'reopened'}`);
  }
  function create(p) {
    save([...poojas, { ...p, id: `p${Date.now()}`, open: true, price: +p.price }]);
    logAction(`Pooja created ${p.name}`);
    setAdding(false);
  }
  return (
    <>
      <Toolbar><Button className="text-sm !py-2" onClick={() => setAdding(true)}>+ New pooja / yagna</Button></Toolbar>
      <Table columns={['Pooja', 'Date', 'Cutoff', 'From', 'Packages', 'Status', '']} rows={poojas.map(p => [<b key="n">{p.name}</b>, formatDate(p.date), formatDate(p.cutoff), rupee(p.price), 'Family / Pair / Single', <span key="s" className={`chip ${p.open ? 'bg-green-100 text-green-700' : 'bg-gray-200'}`}>{p.open ? 'Open' : 'Closed'}</span>, <LinkButton key="t" onClick={() => toggle(p)}>{p.open ? 'Close' : 'Reopen'}</LinkButton>])} />
      {adding && <NewPoojaModal onSave={create} onClose={() => setAdding(false)} />}
    </>
  );
}
