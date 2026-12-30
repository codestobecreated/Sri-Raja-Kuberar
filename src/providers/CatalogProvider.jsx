'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { buildCatalog } from '@/lib/catalog';
import { todayIso } from '@/lib/time';

const CatalogContext = createContext(null);

/** Website content (poojas, temples, products …) as it stands today. */
export function CatalogProvider({ content, initialToday, children }) {
  const [today, setToday] = useState(initialToday);
  useEffect(() => { // a page left open overnight moves to the new day
    const timer = setInterval(() => setToday(todayIso()), 60000);
    return () => clearInterval(timer);
  }, []);
  const catalog = useMemo(() => buildCatalog(content, today), [content, today]);
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}

export const useCatalog = () => useContext(CatalogContext);
