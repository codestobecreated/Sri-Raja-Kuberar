'use client';

const FALLBACK = '/assets/temple-fallback.svg';
const showFallback = e => { if (!e.currentTarget.src.endsWith(FALLBACK)) e.currentTarget.src = FALLBACK; };
// a photo that failed before React took over the page
const checkLoaded = img => { if (img?.complete && img.naturalWidth === 0 && img.getAttribute('src') && !img.src.endsWith('.svg')) img.src = FALLBACK; };

/** Photo that shows a temple drawing when it can't be loaded. */
export function TempleImage({ src, alt = '', className = '', ...props }) {
  // eslint-disable-next-line @next/next/no-img-element -- photos come from other sites, chosen in the backend's admin
  return <img key={src} ref={checkLoaded} src={src} alt={alt} loading="lazy" className={className} onError={showFallback} {...props} />;
}
