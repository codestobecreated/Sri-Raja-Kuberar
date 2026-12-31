'use client';
import { useState } from 'react';
import { PageHero, ReviewText, Stars } from '@/components/shared';
import { Button, TempleImage } from '@/components/ui';
import { templeImg } from '@/data/images';
import { sumOf } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { WriteReview } from './WriteReview';

const FIRST = 10; // reviews shown at once
const ENOUGH = 5; // an average of fewer reviews says little

function ReviewList({ reviews }) {
  const { tx } = useLanguage(), [shown, setShown] = useState(FIRST), average = (sumOf(reviews, 'rating') / reviews.length).toFixed(1);
  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-bold leading-snug text-temple-900">{tx('What devotees wrote', 'பக்தர்கள் எழுதியவை')}</h2>
      {reviews.length >= ENOUGH && <p className="mt-2 flex flex-wrap items-center gap-x-3 text-lg text-stone-800"><Stars rating={+average} />{tx(`${average} of 5, from ${reviews.length} devotees`, `5-இல் ${average}, ${reviews.length} பேர் எழுதியது`)}</p>}
      <div className="mt-6 border-b border-sandal">{reviews.slice(0, shown).map(r => <article key={r.id} className="border-t border-sandal py-7"><ReviewText review={r} /></article>)}</div>
      {shown < reviews.length && <Button variant="outline" className="mt-6" onClick={() => setShown(shown + FIRST)}>{tx('Show more reviews', 'மேலும் காட்டு')}</Button>}
    </section>
  );
}

const RULES = [
  ['You can write once your pooja or darshan is over, or your order has arrived.', 'உங்கள் பூஜை அல்லது தரிசனம் முடிந்த பிறகு, அல்லது ஆர்டர் வந்து சேர்ந்த பிறகு எழுதலாம்.'],
  ['The temple office reads each review before it appears here.', 'ஒவ்வொரு கருத்தையும் கோயில் அலுவலகம் படித்த பிறகே இங்கே வரும்.'],
  ['Your name, town, review and the name of the pooja are shown. Your mobile number is not.', 'உங்கள் பெயர், ஊர், கருத்து, பூஜையின் பெயர் காட்டப்படும். மொபைல் எண் காட்டப்படாது.'],
];

const HowItWorks = ({ picture }) => {
  const { tx } = useLanguage();
  return (
    <div>
      {picture && <TempleImage src={templeImg('murugan-deepam')} alt={tx('Deepam offered to Lord Murugan', 'முருகனுக்குத் தீபாராதனை')} className="mb-7 w-full aspect-video rounded-card object-cover" />}
      <h2 className="text-2xl font-bold leading-snug text-temple-900">{tx('Before you write', 'எழுதும் முன்')}</h2>
      <ul className="mt-4 border-b border-sandal">{RULES.map(([en, ta]) => <li key={en} className="border-t border-sandal py-3.5 text-lg leading-relaxed text-stone-800">{tx(en, ta)}</li>)}</ul>
    </div>
  );
};

/** id: the request to write about, from the link on the tracking page and in My Account */
export function ReviewsPage({ id = '' }) {
  const { reviews } = useCatalog(), { t, tx } = useLanguage(), some = reviews.length > 0;
  return (
    <>
      <PageHero title={tx('Devotee reviews', 'பக்தர்களின் கருத்துகள்')} subtitle={tx('Written by devotees who booked a pooja, a darshan or an order with us.', 'எங்களிடம் பூஜை, தரிசனம், ஆர்டர் பதிவு செய்த பக்தர்கள் எழுதியவை.')} crumbs={[[t('reviews')]]}>
        {some && <Button href="#write" className="mt-6 lg:hidden">{tx('Write a review', 'கருத்து எழுத')}</Button>}
      </PageHero>
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className={`min-w-0 ${some ? 'lg:col-span-7' : 'lg:col-span-6 order-last'}`}>{some ? <ReviewList reviews={reviews} /> : <HowItWorks picture />}</div>
        <div id="write" className={`min-w-0 scroll-mt-24 ${some ? 'lg:col-span-5 grid gap-10' : 'lg:col-span-6'}`}><WriteReview id={id} />{some && <HowItWorks />}</div>
      </div>
    </>
  );
}
