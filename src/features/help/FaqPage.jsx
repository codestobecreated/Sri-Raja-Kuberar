'use client';
import { useRef, useState } from 'react';
import { EmptyState, FilterChips, PageHero, StickyBar, WhatsAppButton, showListTop } from '@/components/shared';
import { AppLink, Button, Icon, Input } from '@/components/ui';
import { FAQ_TOPICS } from '@/data/help';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const matches = (f, words) => words.every(w => [f.q, f.a, f.q_ta, f.a_ta].join(' ').toLowerCase().includes(w));

function Question({ item, open }) {
  const { tx, name } = useLanguage(), { link } = item;
  return (
    <details open={open} className="group border-b border-sandal">
      <summary className="flex items-start justify-between gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg leading-snug font-semibold text-temple-900 hover:text-temple-700">
        {name(item, 'q', 'q_ta')}<Icon name="chevron" className="w-5 h-5 mt-0.5 rotate-90 text-temple-700 transition-transform group-open:-rotate-90" />
      </summary>
      <div className="pb-5 pr-9 text-base leading-relaxed text-stone-800">
        <p>{name(item, 'a', 'a_ta')}</p>
        {link && <AppLink href={link[0]} className="mt-2 inline-block font-semibold text-temple-700 underline underline-offset-4">{tx(link[1], link[2])}</AppLink>}
      </div>
    </details>
  );
}

export function FaqPage() {
  const { site, faqs } = useCatalog(), { tx } = useLanguage(), top = useRef(null);
  const [topic, setTopic] = useState(''), [search, setSearch] = useState('');
  const words = search.toLowerCase().split(/\s+/).filter(Boolean), known = FAQ_TOPICS.map(([id]) => id);
  const topics = [...FAQ_TOPICS, ['', 'Other questions', 'மற்ற கேள்விகள்']].map(([id, en, ta]) => ({
    id, title: tx(en, ta), items: faqs.filter(f => (known.includes(f.topic) ? f.topic : '') === id && matches(f, words)),
  }));
  const shown = topics.filter(g => g.items.length && (!topic || g.id === topic));
  // a search looks through every topic, a topic shows all its questions
  const find = text => { setSearch(text); setTopic(''); showListTop(top); }, choose = id => { setTopic(id); setSearch(''); showListTop(top); };
  return (
    <>
      <PageHero title={tx('Questions and answers', 'கேள்வி பதில்')} subtitle={tx('What devotees ask us most about poojas, payment, prasadam and visiting the temple.', 'பூஜை, கட்டணம், பிரசாதம், கோயில் வருகை பற்றி பக்தர்கள் அதிகம் கேட்பவை.')} crumbs={[[tx('FAQ', 'கேள்வி பதில்')]]} />
      <StickyBar anchor={top}>
        <div className="py-4 grid lg:grid-cols-[17rem_1fr] gap-3.5 lg:gap-6 items-center">
          <Input type="search" aria-label={tx('Search the questions', 'கேள்விகளில் தேடுங்கள்')} placeholder={tx('Search the questions', 'கேள்விகளில் தேடுங்கள்')} value={search} onChange={e => find(e.target.value)} />
          <FilterChips className="min-w-0" options={[['', tx('All', 'அனைத்தும்')], ...FAQ_TOPICS.map(([id, en, ta]) => [id, tx(en, ta)])]} value={topic} onChange={choose} />
        </div>
      </StickyBar>
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-8 min-w-0 space-y-10">
          {shown.map(g => (
            <section key={g.id}>
              <h2 className={`pb-3 border-b border-sandal font-bold text-temple-900 ${tx('text-2xl md:text-3xl leading-tight', 'text-xl md:text-2xl leading-snug')}`}>{g.title}</h2>
              {g.items.map(f => <Question key={`${f.id}${words.length > 0}`} item={f} open={words.length > 0} />)}
            </section>
          ))}
          {!shown.length && (
            <EmptyState className="px-6 py-12" title={tx('No answer found for this', 'இதற்குப் பதில் கிடைக்கவில்லை')} text={tx('Ask the temple office with the same words, or see all questions.', 'இதே வார்த்தைகளில் கோயில் அலுவலகத்தைக் கேளுங்கள், அல்லது அனைத்துக் கேள்விகளையும் பாருங்கள்.')}>
              <WhatsAppButton text={`Vanakkam, I have a question: ${search}`} className="">{tx('Ask on WhatsApp', 'WhatsApp-இல் கேட்க')}</WhatsAppButton><Button variant="outline" onClick={() => find('')}>{tx('Show all questions', 'அனைத்துக் கேள்விகளும்')}</Button>
            </EmptyState>
          )}
        </div>
        <aside className="lg:col-span-4 card p-6 lg:sticky lg:top-44">
          <h2 className={`font-bold text-temple-900 ${tx('text-2xl leading-tight', 'text-xl leading-snug')}`}>{tx('Not answered here?', 'இங்கே பதில் இல்லையா?')}</h2>
          <p className="mt-2 text-base leading-relaxed text-stone-700">{tx('Ask the temple office. If it is about a booking, keep the request ID ready.', 'கோயில் அலுவலகத்தைக் கேளுங்கள். பதிவு பற்றியது என்றால் கோரிக்கை எண்ணைத் தயாராக வைத்திருங்கள்.')}</p>
          <AppLink href={`tel:${site.phoneRaw}`} className="mt-4 block text-2xl font-bold tabular-nums whitespace-nowrap text-temple-700 hover:text-temple-600">{site.phone}</AppLink>
          <div className="mt-4 grid gap-3"><WhatsAppButton text="Vanakkam, I have a question">WhatsApp</WhatsAppButton><Button variant="outline" href="/contact" className="w-full">{tx('Write to us', 'எங்களுக்கு எழுதுங்கள்')}</Button></div>
        </aside>
      </div>
    </>
  );
}
