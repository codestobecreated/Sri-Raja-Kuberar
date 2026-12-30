'use client';
import { AppLink, Button, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { ANCHOR } from './sections';

/** light: on dark green */
function Heading({ title, text, light }) {
  const { tx } = useLanguage();
  return (
    <div className="max-w-2xl">
      <h2 className={`font-display font-bold text-balance ${tx('text-[2rem] md:text-[2.75rem] leading-[1.1]', 'text-2xl md:text-[2rem] leading-snug')} ${light ? 'text-gold-200' : 'text-emerald-950'}`}>{title}</h2>
      {text && <p className={`mt-3 text-base md:text-lg leading-relaxed ${light ? 'text-emerald-50/90' : 'text-stone-700'}`}>{text}</p>}
    </div>
  );
}

/** items: [[title, text], …] with a line above each */
const TreatmentList = ({ items, className, light }) => (
  <dl className={`grid gap-x-8 ${className}`}>
    {items.map(([title, text]) => (
      <div key={title} className={`border-t py-4 ${light ? 'border-white/20' : 'border-emerald-900/20'}`}>
        <dt className={`text-lg font-bold leading-snug ${light ? 'text-white' : 'text-emerald-950'}`}>{title}</dt>
        <dd className={`mt-1 ${light ? 'text-emerald-50/80' : 'text-stone-700'}`}>{text}</dd>
      </div>
    ))}
  </dl>
);

const Photo = ({ className = '', ...image }) => <div className={`rounded-card overflow-hidden bg-emerald-900/10 ${className}`}><TempleImage className="w-full h-full object-cover" {...image} /></div>;
const BookButton = ({ dept, onBook, children }) => <Button href="#appointment" onClick={() => onBook(dept)} className="mt-6 !px-7">{children}</Button>;
const BOX = 'max-w-7xl mx-auto px-4 py-12 md:py-16';

/** What the hospital says about one of its units (pharma, siddha, physio) */
function useUnit(id) {
  const { hospital } = useCatalog(), { name } = useLanguage(), unit = hospital.units.find(u => u.id === id);
  return unit && name(unit, 'desc', 'desc_ta');
}

export function GeneralSection({ onBook }) {
  const { hospital } = useCatalog(), { tx } = useLanguage();
  return (
    <section id="general" className={ANCHOR}><div className={BOX}>
      <Heading title={tx('General medicine', 'பொது மருத்துவம்')} text={tx('Consultation for everyday health problems and regular check-ups, with Siddha or modern care as advised by the doctor.', 'அன்றாட உடல்நலப் பிரச்சினைகளுக்கும் வழக்கமான பரிசோதனைகளுக்கும் ஆலோசனை; மருத்துவர் கூறும்படி சித்த அல்லது நவீன சிகிச்சை.')} />
      <TreatmentList className="sm:grid-cols-2 lg:grid-cols-3 mt-7" items={hospital.general.map(([en, text, ta, textTa]) => [tx(en, ta || en), tx(text, textTa || text)])} />
      <BookButton dept="General Medicine" onBook={onBook}>{tx('Book a general consultation', 'பொது ஆலோசனைக்கு முன்பதிவு')}</BookButton>
    </div></section>
  );
}

export function SiddhaSection({ onBook }) {
  const { hospital } = useCatalog(), { tx } = useLanguage(), text = useUnit('siddha');
  return (
    <section id="siddha" className={`bg-[#f8ecd6] ${ANCHOR}`}><div className={`${BOX} grid lg:grid-cols-12 gap-8 lg:gap-12 items-start`}>
      <Photo className="lg:col-span-5 lg:order-last aspect-video lg:aspect-[4/3]" src={IMG.oil} alt={tx('Medicated oil for therapy', 'சிகிச்சைக்கான மூலிகை எண்ணெய்')} />
      <div className="lg:col-span-7">
        <Heading title={tx('Siddha medicine', 'சித்த மருத்துவம்')} text={text} />
        <TreatmentList className="sm:grid-cols-2 mt-7" items={hospital.siddha.map(([en, ta, desc, descTa]) => [tx(en, ta), tx(desc, descTa || desc)])} />
        <BookButton dept="Siddha Medicine" onBook={onBook}>{tx('Book a Siddha consultation', 'சித்த ஆலோசனைக்கு முன்பதிவு')}</BookButton>
      </div>
    </div></section>
  );
}

/** Brain Development (Moola Valarchi) */
export function ChildSection({ onBook }) {
  const { moolaValarchi: info } = useCatalog().hospital, { tx, name } = useLanguage();
  return (
    <section id="children" className={ANCHOR}><div className={`${BOX} grid lg:grid-cols-12 gap-8 lg:gap-12 items-center`}>
      <Photo className="lg:col-span-6 aspect-video" src={IMG.child} alt={tx('Child with a therapist', 'சிகிச்சையாளருடன் குழந்தை')} />
      <div className="lg:col-span-6">
        <Heading title={name(info, 'title', 'ta')} text={name(info, 'desc', 'desc_ta')} />
        <ul className="mt-5 pl-5 list-disc marker:text-gold-500 grid sm:grid-cols-2 gap-x-8 gap-y-1.5 text-lg text-emerald-950">{name(info, 'areas', 'areas_ta').map(a => <li key={a}>{a}</li>)}</ul>
        <BookButton dept="Brain Development (children)" onBook={onBook}>{tx('Book a child consultation', 'குழந்தைக்கு முன்பதிவு')}</BookButton>
        <p className="mt-4 text-sm text-stone-600">{tx("Siddha care supports, and does not replace, the child's ongoing medical treatment.", 'சித்த சிகிச்சை துணை சிகிச்சையே; குழந்தைக்கு நடந்துவரும் மருத்துவ சிகிச்சைக்கு மாற்று அல்ல.')}</p>
      </div>
    </div></section>
  );
}

export function PhysioSection({ onBook }) {
  const { hospital } = useCatalog(), { tx } = useLanguage(), text = useUnit('physio');
  return (
    <section id="physio" className={`bg-emerald-950 ${ANCHOR}`}><div className={`${BOX} grid lg:grid-cols-12 gap-8 lg:gap-12 items-start`}>
      <Photo className="lg:col-span-5 aspect-video lg:aspect-[4/3]" src={IMG.physio2} alt={tx('Shoulder physiotherapy', 'தோள்பட்டை பிசியோதெரபி')} />
      <div className="lg:col-span-7">
        <Heading light title={tx('Physiotherapy and rehabilitation', 'பிசியோதெரபி, மறுவாழ்வு சிகிச்சை')} text={text} />
        <TreatmentList light className="sm:grid-cols-2 mt-7" items={hospital.physio.map(([en, desc, ta, descTa]) => [tx(en, ta || en), tx(desc, descTa || desc)])} />
        <BookButton dept="Physiotherapy" onBook={onBook}>{tx('Book physiotherapy', 'பிசியோதெரபிக்கு முன்பதிவு')}</BookButton>
      </div>
    </div></section>
  );
}

/** Medicines are sold in the temple's shop: the cart is kept there, so these cards only lead to it */
export function MedicineSection() {
  const { products } = useCatalog(), { tx, name } = useLanguage(), text = useUnit('pharma');
  return (
    <section id="medicines" className={ANCHOR}><div className={BOX}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <Heading title={tx('Our own herbal medicines', 'எங்கள் மூலிகை மருந்துகள்')} text={text} />
        <Button variant="outline" href="/shop#siddha" className="text-sm !py-2.5 !border-emerald-900 !text-emerald-900 whitespace-nowrap">{tx('All medicines', 'அனைத்து மருந்துகள்')}</Button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mt-7">
        {products.filter(p => p.group === 'siddha').slice(0, 4).map(p => (
          <AppLink key={p.id} href={p.path} className="group rounded-card bg-white border border-sandal overflow-hidden hover:shadow-soft transition">
            <div className="aspect-[4/3] overflow-hidden"><TempleImage src={p.img} alt="" className="w-full h-full object-contain group-hover:scale-105 transition duration-700" /></div>
            <div className="p-3 sm:p-4 border-t border-sandal"><h3 className={`font-bold leading-tight text-emerald-950 ${tx('text-lg sm:text-xl', 'text-[15px] sm:text-lg')}`}>{name(p, 'name', 'ta')}</h3><p className="mt-1.5 text-lg font-bold text-temple-800">{rupee(p.price)}</p></div>
          </AppLink>
        ))}
      </div>
      <p className="mt-5 text-stone-700">{tx('Take Siddha medicines only as directed by a qualified Siddha physician.', 'தகுதி பெற்ற சித்த மருத்துவரின் ஆலோசனைப்படி மட்டுமே சித்த மருந்துகளை எடுத்துக்கொள்ளவும்.')}</p>
    </div></section>
  );
}

export function VisitSection() {
  const { site, hospital } = useCatalog(), { tx, name } = useLanguage();
  const rows = [
    [tx('Address', 'முகவரி'), site.address],
    [tx('Consulting hours', 'மருத்துவர் நேரம்'), name(hospital, 'timings', 'timings_ta')],
    [tx('Phone', 'தொலைபேசி'), <AppLink key="tel" href={`tel:${site.phoneRaw}`} className="font-semibold underline underline-offset-4">{site.phone}</AppLink>],
  ];
  return (
    <section id="visit" className={ANCHOR}><div className={`${BOX} grid lg:grid-cols-12 gap-8 lg:gap-12 items-center`}>
      <div className="lg:col-span-5">
        <Heading title={tx('Visit us', 'எங்களை அடைய')} />
        <TreatmentList className="mt-5" items={rows} />
        <Button variant="outline" href={site.mapUrl} className="!border-emerald-900 !text-emerald-900">{tx('Get directions', 'வழியைக் காண')}</Button>
      </div>
      <iframe className="lg:col-span-7 w-full aspect-[4/3] md:aspect-video rounded-card border border-sandal" loading="lazy" title={tx('Map', 'வரைபடம்')} src={site.mapEmbed} />
    </div></section>
  );
}
