'use client';
import { useEffect } from 'react';

// Pages such as /pooja?id=… set document.title from their script (e.g. the pooja name).
// React resets <title> to the route metadata while hydrating, so put the page's own title back.
export default function RestoreTitle() {
  useEffect(() => {
    const restore = () => { if (window.__rkTitle && document.title !== window.__rkTitle) document.title = window.__rkTitle; };
    restore();
    const t = setTimeout(restore, 300);
    return () => clearTimeout(t);
  }, []);
  return null;
}
