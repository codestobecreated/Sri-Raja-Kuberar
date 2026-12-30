import 'server-only';
import { notFound, redirect } from 'next/navigation';
import { getContent } from './content';
import { textParam } from './params';
import { findBySlug } from './slugs';

function decoded(text) {
  try { return decodeURIComponent(text).normalize('NFC'); } catch { return ''; }
}

/** path with the rest of the address (?date=…&gift=1), without the id of the old addresses */
function withQuery(path, { id, ...query }) {
  const text = new URLSearchParams(Object.entries(query).map(([key, value]) => [key, textParam(value)])).toString();
  return text ? `${path}?${text}` : path;
}

/**
 * The item a [slug] page shows. An address from an earlier title leads to the present one: not as a permanent
 * redirect, which browsers remember even when the title is changed back.
 */
export async function itemOfPage(collection, { params, searchParams }) {
  const slug = decoded((await params).slug), item = findBySlug((await getContent())[collection], slug);
  if (!item) notFound();
  if (item.slug !== slug) redirect(withQuery(item.path, await searchParams));
  return item;
}

/** Links from before the title was in the address: /pooja?id=…&date=… */
export async function redirectOldAddress(collection, listPage, searchParams) {
  const query = await searchParams, item = findBySlug((await getContent())[collection], textParam(query.id));
  redirect(item ? withQuery(item.path, query) : listPage);
}
