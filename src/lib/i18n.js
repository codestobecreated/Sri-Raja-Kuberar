import { LANG } from '@/data/i18n';

export const LANG_COOKIE = 'rk_lang';
export const isLang = l => l === 'en' || l === 'ta';

/** Text lookup for a language: t('book') */
export const translator = lang => key => LANG[lang]?.[key] || LANG.en[key] || key;

/** Name of a content item in the chosen language */
export const localName = (lang, item, en = 'name', ta = 'name_ta') => (lang === 'ta' && item?.[ta]) || item?.[en];
