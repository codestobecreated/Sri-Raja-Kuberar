// Items with a page of their own. Its address is made from the title: /poojas/kubera-lakshmi-pooja
const LIST_PAGES = { ARTICLES: '/articles', POOJAS: '/poojas', PRODUCTS: '/shop', TEMPLES: '/temples' };

/** 'Why We Worship Shiva?' → 'why-we-worship-shiva'. Tamil letters stay, so a title in Tamil gives an address too. */
const slugOf = title => String(title || '').normalize('NFC').toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');

/** Every item with its slug and path. A title used twice gets the id at the end of the later one. */
function withPaths(items, listPage) {
  const used = new Set();
  return items.map(item => {
    const own = slugOf(item.title || item.name) || item.id, slug = used.has(own) ? `${own}-${item.id}` : own;
    used.add(slug);
    return { ...item, slug, path: `${listPage}/${encodeURIComponent(slug)}` };
  });
}

export const contentWithPaths = content => ({ ...content, ...Object.fromEntries(Object.entries(LIST_PAGES).map(([name, page]) => [name, withPaths(content[name], page)])) });

/** By its present slug, else by its id or a title it had before (`old_titles` is kept by the backend, CatalogItem.save) */
export const findBySlug = (items, slug) => items.find(x => x.slug === slug)
  || items.find(x => x.id === slug || x.old_titles?.some(title => slugOf(title) === slug));
