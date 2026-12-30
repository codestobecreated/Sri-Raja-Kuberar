'use client';
import { Toaster } from '@/components/ui/Toaster';
import { BackendSync } from './BackendSync';
import { CatalogProvider } from './CatalogProvider';
import { LanguageProvider } from './LanguageProvider';
import { SitesProvider } from './SitesProvider';

export function Providers({ content, today, lang, sites, children }) {
  return (
    <SitesProvider sites={sites}>
      <LanguageProvider initialLang={lang}>
        <CatalogProvider content={content} initialToday={today}>
          {children}
          <BackendSync />
          <Toaster />
        </CatalogProvider>
      </LanguageProvider>
    </SitesProvider>
  );
}
