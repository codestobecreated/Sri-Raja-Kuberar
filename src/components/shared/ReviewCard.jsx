'use client';
import { AppLink, Icon } from '@/components/ui';
import { byId } from '@/lib/catalog';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

export const Stars = ({ rating, className = '' }) => {
  const { tx } = useLanguage();
  return (
    <span className={`inline-flex gap-0.5 align-middle ${className}`} role="img" aria-label={tx(`${rating} of 5 stars`, `5-இல் ${rating} நட்சத்திரம்`)}>
      {[1, 2, 3, 4, 5].map(n => <Icon key={n} name="mdi:star" className={n <= Math.round(rating) ? 'text-gold-600' : 'text-stone-300'} />)}
    </span>
  );
};

/** (review, or a request that can be reviewed) → { title, path } of what it is about, in the chosen language */
export function useReviewSubject() {
  const { poojas } = useCatalog(), { tx, name } = useLanguage();
  return r => {
    if (r.kind === 'orders') return { title: tx('Order', 'ஆர்டர்') };
    if (r.kind === 'darshan') return { title: tx('Special Darshan', 'சிறப்பு தரிசனம்'), path: '/darshan' };
    const pooja = byId(poojas, r.pooja);
    return pooja ? { title: name(pooja), path: pooja.path } : { title: r.title };
  };
}

/** The devotee's words, who wrote them, and the temple's answer. short: long texts are cut, for cards; onPooja: on the pooja's own page */
export function ReviewText({ review: r, short, onPooja }) {
  const { tx, dayText } = useLanguage(), { title, path } = useReviewSubject()(r), when = dayText(r.date, { month: 'long', year: 'numeric' });
  return (
    <>
      <Stars rating={r.rating} className="text-xl" />
      <p className={`mt-2 text-lg leading-relaxed text-stone-800 whitespace-pre-line break-words ${short ? 'line-clamp-6' : ''}`}>{r.text}</p>
      <p className="mt-3 text-stone-700"><b className="text-temple-900">{r.name}</b>{r.city && `, ${r.city}`}</p>
      <p className="text-[15px] text-stone-600">{!onPooja && <>{path ? <AppLink href={path} className="font-semibold text-temple-700 hover:underline underline-offset-4">{title}</AppLink> : title}, </>}{when}</p>
      {r.reply && !short && <div className="mt-4 rounded-card bg-gold-50 border border-gold-200 px-5 py-4"><p className="font-bold text-temple-900">{tx('The temple replied', 'கோயிலின் பதில்')}</p><p className="mt-1 leading-relaxed text-stone-800 whitespace-pre-line break-words">{r.reply}</p></div>}
    </>
  );
}

export const ReviewCard = ({ review }) => <article className="card h-full p-6"><ReviewText review={review} short /></article>;
