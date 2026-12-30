import iconSet from './icons.json';
import { TEMPLE_ART } from './templeArt';
import { TEMPLE_ICONS, WHATSAPP_PATH } from './templeIcons';

/**
 * <Icon name="lucide:calendar" /> – from icons.json, as tall as the text around it (add new ones in scripts/build-icons.mjs)
 * <Icon name="diya" className="w-5 h-5" /> – the site's own icons from templeIcons.js, and the temple's drawings from templeArt.js
 */
export function Icon({ name = '', className = '' }) {
  // content saved in the backend may still hold the old tag: <iconify-icon icon=lucide:flame></iconify-icon>
  const icon = iconSet[name.match(/icon=["']?([\w-]+:[\w-]+)/)?.[1] || name];
  if (icon) {
    return <svg className={`icon ${className}`} viewBox={`0 0 ${icon.size} ${icon.size}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon.body }} />;
  }
  const art = TEMPLE_ART[name];
  return (
    <svg className={`${className || 'w-5 h-5'} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={art ? 1.4 : 1.7}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art || TEMPLE_ICONS[name] || '' }} />
  );
}

export const WhatsAppIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current`} fillRule="evenodd" aria-hidden="true" dangerouslySetInnerHTML={{ __html: WHATSAPP_PATH }} />
);
