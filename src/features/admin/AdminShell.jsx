'use client';
import { useState } from 'react';
import { AppLink, Icon, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { useHash } from '@/hooks/useBrowser';
import { byId } from '@/lib/catalog';
import { saveData } from '@/lib/store/sync';
import { logAction } from './adminStore';
import { MENU, MENU_ITEMS } from './menu';

const SideMenu = ({ current, open, onClose }) => (
  <aside className={`no-print fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 bg-temple-900 text-temple-50 overflow-y-auto lg:translate-x-0 transition ${open ? '' : '-translate-x-full'}`}>
    <div className="p-4 flex items-center gap-2 border-b border-white/10"><TempleImage src={IMG.logo} className="w-10 h-10 rounded-full" /><div><b className="font-display text-gold-200">Raja Murugan</b><p className="text-[10px] tracking-widest text-temple-200">ADMIN</p></div></div>
    <nav aria-label="Admin" className="p-2 text-sm">
      {MENU.map(({ group, items }) => <div key={group}><p className="px-3 pt-4 pb-1 text-[10px] uppercase tracking-widest text-temple-300">{group}</p>
        {items.map(({ id, icon, label }) => <AppLink key={id} href={`#${id}`} onClick={onClose} aria-current={id === current ? 'page' : undefined} className={`block px-3 py-2 rounded-lg ${id === current ? 'bg-gold-400 text-temple-900 font-bold' : 'hover:bg-white/10'}`}><Icon name={icon} /> {label}</AppLink>)}</div>)}
    </nav>
  </aside>
);

export function AdminShell({ session }) {
  const { id, label, View } = byId(MENU_ITEMS, useHash()) || MENU_ITEMS[0], [menuOpen, setMenuOpen] = useState(false);
  function logOut() {
    logAction('Admin logout');
    saveData('adm_session', null);
  }
  return (
    <div className="min-h-screen lg:flex bg-[#f4f6f5] print:bg-white">
      <SideMenu current={id} open={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen && <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="lg:hidden fixed inset-0 z-[35] bg-black/40" />}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b px-4 h-14 flex items-center gap-3"><button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen} className="lg:hidden w-9 h-9 shrink-0 border rounded-lg"><Icon name="lucide:menu" /></button><h1 className="font-bold text-temple-900 truncate">{label}</h1>
          <div className="ml-auto flex items-center gap-3 text-sm shrink-0"><AppLink href="/" target="_blank" className="text-temple-700 font-semibold hidden sm:inline">View site <Icon name="lucide:external-link" /></AppLink><span className="chip bg-temple-50 text-temple-700"><Icon name="lucide:user" /> {session.mobile}</span><button type="button" onClick={logOut} className="text-red-600">Logout</button></div></header>
        <main key={id} className="p-4 md:p-6 fade-up"><View /></main>
      </div>
    </div>
  );
}
