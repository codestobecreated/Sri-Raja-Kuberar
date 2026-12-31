import { AppLink, Icon } from '@/components/ui';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';

const ICONS = [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['whatsapp', 'WhatsApp']];
const CIRCLE = 'grid h-11 w-11 place-items-center rounded-full border border-gold-400/40 text-xl text-gold-200';

/** An icon without an address in the site details (`social`) is shown, but can't be clicked. */
export function SocialIcons() {
  const { site } = useCatalog(), links = { whatsapp: whatsAppLink(site), ...site.social };
  return (
    <ul className="mt-6 flex gap-3">
      {ICONS.map(([id, label]) => (
        <li key={id}>{links[id]
          ? <AppLink href={links[id]} aria-label={label} className={`${CIRCLE} transition hover:bg-gold-400 hover:text-temple-900`}><Icon name={`mdi:${id}`} /></AppLink>
          : <span role="img" aria-label={label} className={`${CIRCLE} cursor-default`}><Icon name={`mdi:${id}`} /></span>}</li>
      ))}
    </ul>
  );
}
