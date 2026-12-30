'use client';
import { AppLink, WhatsAppIcon } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { whatsAppLink } from '@/lib/whatsapp';

/** Opens WhatsApp with a message to the temple office. */
export function WhatsAppButton({ text, children = 'Send request on WhatsApp', className = 'w-full' }) {
  const { site } = useCatalog();
  return <AppLink href={whatsAppLink(site, text)} className={`btn bg-[#0b6b3a] text-white ${className}`}><WhatsAppIcon /> {children}</AppLink>;
}
