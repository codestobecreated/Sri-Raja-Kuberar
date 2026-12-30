'use client';
import { useState } from 'react';
import { PoojaCard, SectionHeading } from '@/components/shared';
import { useCatalog } from '@/providers/CatalogProvider';

const CATEGORIES = [['', 'All'], ['pooja', 'Pooja & Homam'], ['aarti', 'Aarti'], ['virtual', 'Virtual Seva']];

export function FeaturedPoojas() {
  const { openPoojas } = useCatalog();
  const [category, setCategory] = useState('');
  const list = openPoojas.filter(p => !category || p.category === category).slice(0, 6);
  return (
    <section className="band py-11 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title={['Upcoming poojas', 'வரவிருக்கும் பூஜைகள்']} link={['/poojas', 'All poojas', 'அனைத்து பூஜைகள்']}
          text={['Performed in your name and gothram by the archakars of the peedam.', 'பீடத்தின் அர்ச்சகர்கள் உங்கள் பெயர், கோத்திரத்தில் செய்யும் பூஜைகள்.']} />
        <div className="flex flex-wrap gap-2 mt-6">
          {CATEGORIES.map(([id, label]) => <button key={id} type="button" aria-pressed={id === category} onClick={() => setCategory(id)} className={`px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-sm font-semibold border transition ${id === category ? 'bg-temple-700 text-white border-temple-700' : 'bg-white border-sandal text-stone-700 hover:border-gold-400'}`}>{label}</button>)}
        </div>
        {/* phones: a row to swipe, with the next card showing at the edge */}
        <div key={category} className="flex snap-x snap-mandatory scroll-px-4 overflow-x-auto no-scrollbar -mx-4 px-4 pb-2 gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0 mt-6">
          {list.length ? list.map(p => <div key={p.id} className="flex w-[80%] shrink-0 snap-start sm:w-auto"><PoojaCard pooja={p} /></div>) : <p className="col-span-full w-full text-center text-stone-500">Coming soon.</p>}
        </div>
      </div>
    </section>
  );
}
