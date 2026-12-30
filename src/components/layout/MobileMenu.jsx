'use client';
import { useEffect } from 'react';
import { AppLink, Button, Icon, PictureIcon } from '@/components/ui';
import { LoginLink } from '@/features/login/LoginLink';
import { useAccount } from '@/hooks/useStore';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { MAIN_NAV, visibleLinks } from './navigation';

const ROW = 'border-b border-sandal font-semibold';

function SubLinks({ links }) {
  const { lang } = useLanguage();
  return links.map(l => <AppLink key={l.href} href={l.href} className="flex items-center gap-3 py-2 text-[15px] text-stone-800"><PictureIcon name={l.picture} className="w-10 h-10" />{lang === 'ta' ? l.ta : l.label}</AppLink>);
}


/** Menu that slides over the page on phones and tablets. Any link closes it. */
export function MobileMenu({ onClose }) {
  const { t } = useLanguage(), user = useAccount(), { reviews } = useCatalog();
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-night-950/60" onClick={onClose} />
      <aside className="absolute right-0 top-0 h-full w-80 max-w-[86%] bg-ivory overflow-y-auto p-6" onClick={e => { if (e.target.closest('a')) onClose(); }}>
        <div className="flex items-center justify-between mb-6">
          <span className="font-display text-2xl text-temple-800">Menu</span>
          <button type="button" autoFocus onClick={onClose} className="w-9 h-9 rounded-full bg-sandal grid place-items-center" aria-label="Close"><Icon name="x" className="w-4 h-4" /></button>
        </div>
        {MAIN_NAV.map(({ key, href, services, links }) => {
          if (href) return <AppLink key={key} href={href} className={`block py-3 ${ROW}`}>{t(key)}</AppLink>;
          return (
            <details key={key} className="border-b border-sandal py-2" open={!!services}>
              <summary className="font-semibold py-1.5 cursor-pointer">{t(key)}</summary>
              {links && <SubLinks links={visibleLinks(links, reviews)} />}
              {services?.map(s => (
                <div key={s.title} className="mt-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-700">{s.title}</p>
                  <SubLinks links={s.links} />
                </div>
              ))}
            </details>
          );
        })}
        <AppLink href="/track" className={`flex items-center gap-2 py-3 ${ROW}`}><Icon name="pin" className="w-4 h-4" /> {t('track')}</AppLink>
        {user ? <AppLink href="/account" className={`flex items-center gap-2 py-3 ${ROW}`}><Icon name="user" className="w-4 h-4" /> {t('account')}</AppLink>
          : <LoginLink onClick={onClose} className={`flex w-full items-center gap-2 py-3 ${ROW}`}><Icon name="user" className="w-4 h-4" /> {t('login')}</LoginLink>}
        <Button href="/poojas" className="w-full mt-6">{t('book')}</Button>
      </aside>
    </div>
  );
}
