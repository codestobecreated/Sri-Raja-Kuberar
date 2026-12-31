// What a donation needs for its receipt and for the yearly statement to the Income Tax Department (Form 113, before 2026 Form 10BD).
import { templeTime } from './time';

export const isPan = v => /^[A-Z]{5}\d{4}[A-Z]$/i.test(String(v).replace(/\s/g, ''));

/** First year of the financial year (April to March) of a moment */
const financialYear = iso => { const d = templeTime(Date.parse(iso)); return d.getFullYear() - (d.getMonth() < 3 ? 1 : 0); };
/** '2026-27' */
export const financialYearText = iso => { const y = financialYear(iso); return `${y}-${String(y + 1).slice(2)}`; };
/** The day by which the trust gives the certificate (Form 114): 31 May after that financial year */
export const certificateDay = iso => `${financialYear(iso) + 1}-05-31`;

/** trust: the setting from Admin → Settings → Trust details. Tax relief is mentioned only when the approval has been entered. */
export const taxApproved = trust => !!(trust?.approval && trust?.pan);
