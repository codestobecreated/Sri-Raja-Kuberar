'use client';
import { Fragment } from 'react';
import { PageHero } from '@/components/shared';
import { AppLink } from '@/components/ui';
import { useOnline } from '@/hooks/useStore';
import { useCatalog } from '@/providers/CatalogProvider';
import { POLICIES } from './policies';

export function PolicyPage({ id }) {
  const { site } = useCatalog(), { title, sections } = POLICIES[id], { pay } = useOnline();
  const contact = [site.email, site.phone].filter(Boolean).join(' · ');
  return (
    <>
      <PageHero title={title} subtitle="Last updated: 1 November 2026" crumbs={[[title]]} />
      <section className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-4 gap-8">
        <nav aria-label="Policies" className="card p-3 h-fit lg:sticky lg:top-24 flex lg:flex-col gap-1 overflow-x-auto min-w-0">
          {Object.entries(POLICIES).map(([key, p]) => <AppLink key={key} href={`/policy?p=${key}`} aria-current={key === id ? 'page' : undefined} className={`shrink-0 px-3 py-2 rounded-xl text-sm font-semibold ${key === id ? 'tab-active' : 'hover:bg-temple-50'}`}>{p.title}</AppLink>)}
        </nav>
        <article className="lg:col-span-3 card p-6 md:p-10 text-gray-700 leading-relaxed space-y-4 min-w-0">
          {sections.map(([heading, text, online]) => <Fragment key={text}>{heading && <h2 className="font-display text-2xl text-temple-900 pt-2">{heading}</h2>}<p>{(pay && online ? online : text).replace('{contact}', contact)}</p></Fragment>)}
        </article>
      </section>
    </>
  );
}
