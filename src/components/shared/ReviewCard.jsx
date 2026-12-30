import { Icon } from '@/components/ui';

export const Stars = ({ rating }) => (
  <span className="inline-flex gap-0.5 align-middle" role="img" aria-label={`${rating} of 5 stars`}>
    {[1, 2, 3, 4, 5].map(n => <Icon key={n} name="mdi:star" className={n <= Math.round(rating) ? '' : 'opacity-30'} />)}
  </span>
);

export const ReviewCard = ({ review }) => (
  <figure className="relative rounded-card bg-white border border-sandal p-6 h-full flex flex-col">
    <span className="absolute -top-4 left-6 font-display text-7xl leading-none text-gold-300">“</span>
    <div className="text-gold-500 tracking-wider"><Stars rating={review.rating} /></div>
    <blockquote className="text-stone-700 mt-3 leading-relaxed flex-1">{review.text}</blockquote>
    <figcaption className="mt-5 flex items-center gap-3">
      <span className="w-11 h-11 rounded-full bg-temple-700 text-gold-200 grid place-items-center font-display text-xl">{review.name[0]}</span>
      <div className="flex-1"><b className="text-temple-900">{review.name}</b><div className="text-xs text-stone-500">{review.city} · {review.pooja}</div></div>
      <span className="chip bg-temple-50 text-temple-700"><Icon name="shield" className="w-3.5 h-3.5" /> Verified</span>
    </figcaption>
  </figure>
);
