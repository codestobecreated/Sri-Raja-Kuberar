'use client';
import { PageHero, WhatsAppButton } from '@/components/shared';
import { AppLink } from '@/components/ui';
import { useStored } from '@/hooks/useStore';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { POLICIES, UPDATED } from './policies';

const LINK = 'font-semibold text-temple-700 underline underline-offset-4';
const H2 = 'text-2xl font-bold leading-snug text-temple-900', TEXT = 'mt-3 max-w-[68ch] text-lg leading-relaxed text-stone-800';

/** link: [policy or address, English, Tamil, '#section' of that policy] */
function More({ link: [to, en, ta, at = ''] }) {
  const { tx } = useLanguage();
  return <AppLink href={(POLICIES[to]?.path || to) + at} className={`mt-3 inline-block text-lg ${LINK}`}>{tx(en, ta)}</AppLink>;
}

/** A table on wide screens; on a phone each row is a block with the headings as labels */
function PolicyTable({ table: { head, rows } }) {
  const { tx } = useLanguage(), cols = head.length === 3 ? 'md:grid-cols-[1fr_1.4fr_1.4fr]' : 'md:grid-cols-[1fr_2.4fr]';
  return (
    <div role="table" className="mt-5 text-[17px] leading-relaxed text-stone-800">
      <div role="row" className={`hidden md:grid gap-x-6 pb-3 font-bold text-temple-900 ${cols}`}>{head.map(h => <div role="columnheader" key={h[0]}>{tx(...h)}</div>)}</div>
      {rows.map(row => (
        <div role="row" key={row[0][0]} className={`grid gap-x-6 gap-y-2 border-t border-sandal py-4 ${cols}`}>
          {row.map((cell, i) => i ? <div role="cell" key={i}>{head.length > 2 && <span className="block text-[15px] font-semibold text-stone-600 md:hidden">{tx(...head[i])}</span>}{tx(...cell)}</div> : <div role="rowheader" key={i} className="font-bold text-temple-900">{tx(...cell)}</div>)}
        </div>
      ))}
    </div>
  );
}

/** Who answers complaints, and by when: the Consumer Protection (E-Commerce) Rules, 2020 ask for this */
function Complaints({ no }) {
  const { site } = useCatalog(), { tx, name } = useLanguage(), trust = useStored('adm_trust');
  return (
    <section id="contact" className="scroll-mt-28 border-t border-sandal py-8">
      <h2 className={H2}>{no}. {tx('Questions and complaints', 'கேள்விகள், புகார்கள்')}</h2>
      <p className={TEXT}>{tx('Write to the grievance officer of the temple. We confirm within 48 hours that your complaint has reached us, and settle it within one month.', 'கோயிலின் குறைதீர்க்கும் அலுவலருக்கு எழுதுங்கள். உங்கள் புகார் கிடைத்ததை 48 மணி நேரத்திற்குள் உறுதி செய்து, ஒரு மாதத்திற்குள் தீர்த்து வைப்போம்.')}</p>
      <address className="mt-4 not-italic text-lg leading-relaxed text-stone-800">
        <b className="block text-temple-900">{trust?.officer ? `${trust.officer}, ${trust.position || tx('Grievance Officer', 'குறைதீர்க்கும் அலுவலர்')}` : tx('Grievance Officer, temple office', 'குறைதீர்க்கும் அலுவலர், கோயில் அலுவலகம்')}</b>
        <span className="block">{trust?.name || name(site, 'name', 'name_ta')}</span>
        <span className="block max-w-[52ch]">{site.address}</span>
        <AppLink href={`tel:${site.phoneRaw}`} className={`mt-2 inline-block whitespace-nowrap ${LINK}`}>{site.phone}</AppLink>
        {site.email && <span className="block break-words"><AppLink href={`mailto:${site.email}`} className={LINK}>{site.email}</AppLink></span>}
      </address>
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
        <nav aria-label={tx('On this page', 'இந்தப் பக்கத்தில்')} className="hidden lg:block lg:col-span-4 sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
          <p className="pb-3 text-xl font-bold text-temple-900">{tx('On this page', 'இந்தப் பக்கத்தில்')}</p>
          <ul className="border-b border-sandal">{sections.map((s, i) => <li key={s.id} className="border-t border-sandal"><AppLink href={`#${s.id}`} className="block py-2.5 leading-snug text-stone-800 hover:text-temple-700">{i + 1}. {tx(...s.title)}</AppLink></li>)}<li className="border-t border-sandal"><AppLink href="#contact" className="block py-2.5 leading-snug text-stone-800 hover:text-temple-700">{sections.length + 1}. {tx('Questions and complaints', 'கேள்விகள், புகார்கள்')}</AppLink></li></ul>
        </nav>
        <article className="lg:col-span-8 min-w-0">
          {facts && <dl className="mb-10 grid sm:grid-cols-3 gap-x-6 gap-y-5 rounded-card border border-[#e6d3b0] bg-[#f8ecd6] p-5 md:p-7">{facts.map(([label, value]) => <div key={label[0]}><dt className="text-[15px] leading-snug text-stone-700">{tx(...label)}</dt><dd className="mt-1 text-xl font-bold leading-snug text-temple-900">{tx(...value)}</dd></div>)}</dl>}
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className={`scroll-mt-28 ${i ? 'border-t border-sandal py-8' : 'pb-8'}`}>
              <h2 className={H2}>{i + 1}. {tx(...s.title)}</h2>
              {s.text?.map(text => <p key={text[0]} className={TEXT}>{tx(...text)}</p>)}
              {s.list && <ul className="mt-3 max-w-[68ch] list-disc pl-6 grid gap-1.5 text-lg leading-relaxed text-stone-800 marker:text-gold-600">{s.list.map(text => <li key={text[0]}>{tx(...text)}</li>)}</ul>}
              {s.table && <PolicyTable table={s.table} />}
              {s.link && <More link={s.link} />}
            </section>
          ))}
          <Complaints no={sections.length + 1} />
          <p className="border-t border-sandal pt-5 text-[15px] text-stone-600">{tx('In force since ', 'நடைமுறைக்கு வந்த நாள்: ')}{dayText(UPDATED, { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </article>
      </div>
    </>
  );
}
