'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSites } from '@/providers/SitesProvider';

const isExternal = href => /^(https?:|tel:|mailto:)/.test(href);

/** Internal links change the page without reloading; web links open in a new tab. Temple and hospital can have different addresses. */
export function AppLink({ href, children, ...props }) {
  const pathname = usePathname(), sites = useSites();
  const [path, hash] = href.split('#');
  if (/^(tel|mailto):/.test(href)) return <a href={href} {...props}>{children}</a>;
  if (isExternal(href)) return <a href={href} target="_blank" rel="noopener" {...props}>{children}</a>;
  if (sites.main && path) return <a href={sites.main + href} {...props}>{children}</a>;
  if (sites.hospital && path === '/hospital') return <a href={`${sites.hospital}/${hash ? `#${hash}` : ''}`} {...props}>{children}</a>;
  // a "#part" of the page that is already open: let the browser do it, so useHash() hears about it
  if (hash !== undefined && (!path || path === pathname)) return <a href={`#${hash}`} {...props}>{children}</a>;
  return <Link href={href} {...props}>{children}</Link>;
}
