import 'server-only';
import { cache } from 'react';
import { DEFAULT_CONTENT } from '@/data';
import { contentWithPaths } from './slugs';

const BACKEND_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000';
const REFRESH_SECONDS = 30;

/**
 * Website content from the Django backend. A collection the backend does not send keeps its default from data/,
 * and everything does when the backend can't be reached.
 */
export const getContent = cache(async () => {
  return contentWithPaths(await loadContent());
});

async function loadContent() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/catalog`, { next: { revalidate: REFRESH_SECONDS }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { lists = {}, objects = {} } = await res.json();
    const content = { ...DEFAULT_CONTENT, ...lists };
    for (const [name, value] of Object.entries(objects)) content[name] = { ...DEFAULT_CONTENT[name], ...value };
    return content;
  } catch (e) {
    console.error('Website content: backend not reachable, using the defaults in src/data –', e.message);
    return DEFAULT_CONTENT;
  }
}
