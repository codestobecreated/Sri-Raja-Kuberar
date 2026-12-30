// Website content used when the Django backend can't be reached. The same collections, edited in the
// backend's admin, replace these (see lib/content.js). Names match temple.CatalogItem in the backend.
import { SITE } from './site';
import { TEMPLES, PRIESTS } from './temples';
import { POOJAS } from './poojas';
import { SUB_PLANS } from './subscriptions';
import { PRODUCT_GROUPS, PRODUCTS, PRASADAM } from './shop';
import { DONATIONS, MEMBERSHIP } from './giving';
import { EVENTS, LIVE } from './events';
import { MANTRAS, ARTICLES } from './articles';
import { REVIEWS, FAQS } from './help';
import { HOSPITAL, DAKSHINAI } from './hospital';

export const DEFAULT_CONTENT = {
  POOJAS, TEMPLES, PRIESTS, SUB_PLANS, PRODUCT_GROUPS, PRODUCTS, PRASADAM, DONATIONS, MEMBERSHIP,
  EVENTS, LIVE, MANTRAS, ARTICLES, REVIEWS, FAQS, SITE, HOSPITAL, DAKSHINAI,
};
