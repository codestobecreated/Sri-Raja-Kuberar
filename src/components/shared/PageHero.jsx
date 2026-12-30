'use client';
import { Fragment } from 'react';
import { AppLink } from '@/components/ui';
import { useLanguage } from '@/providers/LanguageProvider';
import { PageBackdrop } from './HeroBackdrop';

/** Top section of inner pages, the same on every page except home. crumbs: [[label, href?], …]; children: anything below the title */
export function PageHero({ title, subtitle, crumbs = [], children }) {
  const { t, tx } = useLanguage();
  return (
    <section className="relative overflow-hidden night-bg text-white">
      <PageBackdrop />
      <div className="relative max-w-7xl mx-auto px-4 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-gold-200/80 mb-3">
          <AppLink href="/" className="hover:text-gold-300">{t('home')}</AppLink>
          {crumbs.map(([label, href]) => (
            <Fragment key={label}>{' '}<span className="mx-1 opacity-50">/</span>{' '}{href ? <AppLink href={href} className="hover:text-gold-300">{label}</AppLink> : label}</Fragment>
          ))}
        </nav>
        <h1 className={`font-display font-bold gold-text text-balance leading-[1.3] max-w-4xl ${tx('text-4xl md:text-[3.25rem]', 'text-[1.75rem] md:text-[2.75rem]')}`}>{title}</h1>
        {subtitle && <p className="mt-2 text-stone-300 max-w-2xl text-base md:text-lg">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
