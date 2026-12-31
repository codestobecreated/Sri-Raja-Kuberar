'use client';
import { PageHero, WhatsAppButton } from '@/components/shared';
import { AppLink } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { POLICIES, UPDATED } from './policies';

const LINK = 'font-semibold text-temple-700 underline underline-offset-4';

/** link: [policy or address, English, Tamil, '#section' of that policy] */
function More({ link: [to, en, ta, at = ''] }) {
  const { tx } = useLanguage();
  return <AppLink href={(POLICIES[to]?.path || to) + at} className={`mt-3 inline-block text-lg ${LINK}`}>{tx(en, ta)}</AppLink>;
}

function Contact() {
  const { site } = useCatalog(), { tx } = useLanguage();
  return (
    <section id="contact" className="scroll-mt-28 border-t border-sandal py-8">
      <h2 className="text-2xl font-bold leading-snug text-temple-900">{tx('Questions about this', 'இதைப் பற்றிக் கேட்க')}</h2>
      <p className="mt-3 text-lg leading-relaxed text-stone-800">{tx('The temple office will help you.', 'கோயில் அலுவலகம் உங்களுக்கு உதவும்.')}</p>
      <p className="mt-2 text-lg"><AppLink href={`tel:${site.phoneRaw}`} className={`whitespace-nowrap ${LINK}`}>{site.phone}</AppLink></p>
      {site.email && <p className="mt-1 text-lg break-words"><AppLink href={`mailto:${site.email}`} className={LINK}>{site.email}</AppLink></p>}
      <WhatsAppButton text="Vanakkam, I have a question" className="mt-5">{tx('Ask on WhatsApp', 'WhatsApp-இல் கேட்க')}</WhatsAppButton>
    </section>
  );
}

export function PolicyPage({ id }) {
  const { tx, dayText } = useLanguage(), { title, intro, facts, sections } = POLICIES[id];
  return (
    <>
      <PageHero title={tx(...title)} subtitle={tx(...intro)} crumbs={[[tx(...title)]]} />
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <nav aria-label={tx('On this page', 'இந்தப் பக்கத்தில்')} className="hidden lg:block lg:col-span-4 sticky top-28">
          <p className="pb-3 text-xl font-bold text-temple-900">{tx('On this page', 'இந்தப் பக்கத்தில்')}</p>
          <ul className="border-b border-sandal">{sections.map(s => <li key={s.id} className="border-t border-sandal"><AppLink href={`#${s.id}`} className="block py-2.5 leading-snug text-stone-800 hover:text-temple-700">{tx(...s.title)}</AppLink></li>)}</ul>
        </nav>
        <article className="lg:col-span-8 min-w-0">
          {facts && <dl className="mb-10 grid sm:grid-cols-3 gap-x-6 gap-y-5 rounded-card border border-[#e6d3b0] bg-[#f8ecd6] p-5 md:p-7">{facts.map(([label, value]) => <div key={label[0]}><dt className="text-[15px] leading-snug text-stone-700">{tx(...label)}</dt><dd className="mt-1 text-xl font-bold leading-snug text-temple-900">{tx(...value)}</dd></div>)}</dl>}
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className={`scroll-mt-28 ${i ? 'border-t border-sandal py-8' : 'pb-8'}`}>
              <h2 className="text-2xl font-bold leading-snug text-temple-900">{tx(...s.title)}</h2>
              {s.text.map(text => <p key={text[0]} className="mt-3 max-w-[68ch] text-lg leading-relaxed text-stone-800">{tx(...text)}</p>)}
              {s.link && <More link={s.link} />}
            </section>
          ))}
          <Contact />
          <p className="border-t border-sandal pt-5 text-[15px] text-stone-600">{tx('Last changed on ', 'கடைசியாக மாற்றியது: ')}{dayText(UPDATED, { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </article>
      </div>
    </>
  );
}
