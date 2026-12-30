'use client';
import { Input, Table, TempleImage } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';

export function TemplesView() {
  const { temples, priests } = useCatalog(), file = { type: 'file', className: '!border-0 !p-0 text-xs', wrapClassName: 'mt-3' };
  return (
    <>
      <div className="grid md:grid-cols-3 gap-5">{temples.map(t => <div key={t.id} className="card overflow-hidden"><TempleImage src={t.img} alt={t.name} className="w-full aspect-video object-cover" /><div className="p-4"><b>{t.name}</b><p className="text-xs text-gray-500">{t.city}</p><Input {...file} label="Authorization letter (PDF/JPG)" accept=".pdf,image/*" /><Input {...file} label="360° tour images" multiple accept="image/*" /></div></div>)}</div>
      <h2 className="font-bold text-temple-900 mt-8 mb-3">Priests</h2>
      <Table columns={['Photo', 'Name', 'Experience', 'Speciality']} rows={priests.map(p => [<TempleImage key="i" src={p.img} alt="" className="w-12 h-12 rounded-lg object-cover" />, p.name, `${p.exp} yrs`, p.spec])} />
    </>
  );
}
