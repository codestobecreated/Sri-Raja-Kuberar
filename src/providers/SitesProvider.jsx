'use client';
import { createContext, useContext } from 'react';

const SitesContext = createContext({ main: '', hospital: '' });

/** Where the temple's and the hospital's pages are (lib/sites.js); AppLink uses it */
export const SitesProvider = ({ sites, children }) => <SitesContext.Provider value={sites}>{children}</SitesContext.Provider>;
export const useSites = () => useContext(SitesContext);
