'use client';
import { AppLink, Table, TempleImage } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';

/** What the website shows; changed in the Django admin (Website content) */
export function TemplesView() {
  const { temples, priests } = useCatalog();
  return (
    <>
      <div className="grid md:grid-cols-3 gap-5">{temples.map(t => <div key={t.id} className="card overflow-hidden"><TempleImage src={t.img} alt={t.name} className="w-full aspect-video object-cover" /><div className="p-4"><b>{t.name}</b><p className="text-sm text-gray-600">{t.city}</p><AppLink href={t.path} target="_blank" className="mt-2 inline-block text-sm text-temple-700 underline">See its page</AppLink></div></div>)}</div>
      <h2 className="font-bold text-temple-900 mt-8 mb-3">Priests and trustees</h2>
      <Table columns={['Photo', 'Name', 'Experience', 'Speciality']} rows={priests.map(p => [<TempleImage key="i" src={p.img} alt="" className="w-12 h-12 rounded-lg object-cover" />, p.name, p.exp ? `${p.exp} yrs` : '—', p.spec])} />
    </>
  );
}
