'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LANG_COOKIE, isLang, localName, translator } from '@/lib/i18n';
import { getLocal, setLocal } from '@/lib/store/local';
import { dateOf } from '@/lib/time';

const LanguageContext = createContext(null);
const saveLang = lang => {
  const set = (value, age, domain = '') => { document.cookie = `${LANG_COOKIE}=${value}; path=/; max-age=${age}; samesite=lax${domain}`; };
  const site = window.location.hostname.replace(/^(www|hospital)\./, '');
  if (/\.[a-z-]+$/i.test(site)) { // a domain name: one cookie for the temple's and the hospital's address
    set('', 0); // the cookie of this address alone, from before
    set(lang, 31536000, `; domain=${site}`);
  } else set(lang, 31536000);
  setLocal('lang', lang);
};

/** The language is kept in a cookie, so the server already renders the page in it. */
export function LanguageProvider({ initialLang, children }) {
  const [lang, setLangState] = useState(initialLang);

  // earlier versions of the site kept the choice only in localStorage
  useEffect(() => {
    const saved = getLocal('lang');
    if (isLang(saved) && !document.cookie.includes(`${LANG_COOKIE}=`)) { saveLang(saved); setLangState(saved); }
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const value = useMemo(() => ({
    lang,
    t: translator(lang),
    /** One of two texts: tx('Book', 'பதிவு') */
    tx: (en, ta) => (lang === 'ta' ? ta : en),
    /** Name of a content item in the chosen language */
    name: (item, en, ta) => localName(lang, item, en, ta),
    /** A date in the chosen language: dayText('2026-12-30', { weekday: 'long' }) */
    dayText: (day, options) => (day instanceof Date ? day : dateOf(day)).toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-IN', options),
    setLang(next) { saveLang(next); setLangState(next); },
  }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
