'use client';
import { useState } from 'react';
import { Button, Input, Modal, Table, formValues, toast } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { logAction, useSetting } from '../adminStore';
import { LinkButton, Toolbar } from '../parts';

const LOW_STOCK = 5;
const AddProductModal = ({ onSave, onClose }) => (
  <Modal onClose={onClose} label="Add product"><form className="p-7 space-y-3" onSubmit={e => onSave(formValues(e))}><h3 className="font-display text-2xl">Add product</h3><Input label="Name" name="name" required /><Input label="Category" name="cat" required /><div className="grid grid-cols-2 gap-3"><Input label="Price" name="price" type="number" min="0" required /><Input label="Stock" name="stock" type="number" min="0" required /></div><Input label="Image URL" name="img" /><Button type="submit" className="w-full">Add</Button></form></Modal>
);

export function ProductsView() {
  const catalog = useCatalog(), [saved, save] = useSetting('products'), [edits, setEdits] = useState({}), [adding, setAdding] = useState(false);
  const products = saved || catalog.products.map(({ id, name, price, stock, cat }) => ({ id, name, price, stock, cat }));
  const edit = (p, key) => ({ type: 'number', min: 0, 'aria-label': `${key} of ${p.name}`, value: edits[p.id]?.[key] ?? p[key], onChange: e => setEdits({ ...edits, [p.id]: { ...edits[p.id], [key]: e.target.value } }) });
  function update(p) {
    const { price = p.price, stock = p.stock } = edits[p.id] || {};
    save(products.map(x => (x.id === p.id ? { ...x, price: +price, stock: +stock } : x)));
    logAction(`Product updated: ${p.name}`);
    toast('Saved');
  }
  function add(p) {
    save([...products, { ...p, id: `p${Date.now()}`, price: +p.price, stock: +p.stock }]);
    logAction(`Product added: ${p.name}`);
    setAdding(false);
  }
  return (
    <>
      <Toolbar><Button className="text-sm !py-2" onClick={() => setAdding(true)}>+ Add product</Button></Toolbar>
      <Table columns={['Product', 'Category', 'Price', 'Stock', '']} rows={products.map(p => [p.name, p.cat, <input key="p" className="field !py-1 !w-24" {...edit(p, 'price')} />, <><input className={`field !py-1 !w-20 ${p.stock < LOW_STOCK ? '!border-red-400' : ''}`} {...edit(p, 'stock')} />{p.stock < LOW_STOCK && <span className="text-xs text-red-600"> Low</span>}</>, <LinkButton key="s" onClick={() => update(p)}>Save</LinkButton>])} />
      {adding && <AddProductModal onSave={add} onClose={() => setAdding(false)} />}
    </>
  );
}
