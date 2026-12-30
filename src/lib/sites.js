// The hospital has its own address: hospital.<domain of the temple's site>. Both are this one app; src/proxy.js picks the page.
const HOSPITAL = 'hospital.';

/** Address the visitor typed, also behind nginx */
export const hostOf = headers => (headers.get('x-forwarded-host') || headers.get('host') || '').split(',')[0].trim();

/**
 * Start of the links to the other site ('' → same site).
 * hospital: set only with HOSPITAL_SUBDOMAIN=1, once hospital.<domain> works; until then the hospital is at /hospital.
 */
export function sitesOf(host) {
  if (host.startsWith(HOSPITAL)) return { main: `//${host.slice(HOSPITAL.length)}`, hospital: '' };
  return { main: '', hospital: process.env.HOSPITAL_SUBDOMAIN === '1' ? `//${HOSPITAL}${host.replace(/^www\./, '')}` : '' };
}
