import { QUALITY_CLASS, QUALITY_LABEL } from '@/lib/panchang';
import { useLanguage } from '@/providers/LanguageProvider';

export const ViewHeading = ({ title, children }) => {
  const { tx } = useLanguage();
  return (
    <div className="max-w-3xl mb-7">
      <h2 className={`font-display font-bold text-temple-900 text-balance ${tx('text-[2rem] md:text-[2.5rem] leading-[1.1]', 'text-2xl md:text-[2rem] leading-snug')}`}>{title}</h2>
      {children && <p className="mt-2 text-base text-stone-700 leading-relaxed">{children}</p>}
    </div>
  );
};

/** Good, neutral or avoid */
export function Quality({ of }) {
  const { tx } = useLanguage();
  return <span className={`chip border !text-sm whitespace-nowrap ${QUALITY_CLASS[of]}`}>{tx(...QUALITY_LABEL[of])}</span>;
}

export const Panel = ({ title, className = '', children }) => (
  <section className={`card overflow-hidden ${className}`}><h3 className="px-4 md:px-6 py-3.5 text-lg font-bold text-temple-900 bg-gold-50 border-b border-sandal">{title}</h3>{children}</section>
);

/** Thithi or nakshatra, with the time it ends */
export function Changes({ list }) {
  const { tx } = useLanguage();
  return list.map(({ en, ta, until, afterMidnight }, i) => (
    <span key={en} className={`block ${i ? 'text-base text-stone-600' : ''}`}>
      <b className={i ? 'font-semibold' : ''}>{i > 0 && tx('then ', 'பிறகு ')}{tx(en, ta)}</b>
      {until && <span className="text-base text-stone-600"> {tx(`until ${until}${afterMidnight ? ' (after midnight)' : ''}`, `${until} வரை${afterMidnight ? ' (நள்ளிரவுக்குப் பின்)' : ''}`)}</span>}
    </span>
  ));
}
