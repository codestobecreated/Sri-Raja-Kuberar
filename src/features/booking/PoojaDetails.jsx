'use client';
import { ReviewText, WishButton } from '@/components/shared';
import { Icon, PictureIcon, TempleImage } from '@/components/ui';
import { isPlaceholder } from '@/data/images';
import { rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { PRASADAM_FEE } from './useBooking';

const Part = ({ title, children }) => <section className="mt-10 pt-10 border-t border-sandal"><h2 className="font-display font-bold text-2xl md:text-[1.75rem] leading-snug text-temple-900">{title}</h2>{children}</section>;

function Priest({ priest }) {
  const { tx } = useLanguage();
  return (
    <Part title={tx('Your priest', 'பூஜை செய்யும் அர்ச்சகர்')}>
      <div className="flex gap-5 items-center mt-5">{!isPlaceholder(priest.img) && <TempleImage src={priest.img} alt="" className="w-24 h-24 rounded-card object-cover bg-sandal" />}
        <div><b className="text-lg text-temple-900">{priest.name}</b><p className="text-stone-700">{priest.spec}</p><p className="text-stone-600">{tx(`${priest.exp} years of experience`, `${priest.exp} ஆண்டு அனுபவம்`)}</p></div></div>
    </Part>
  );
}

function DakshinaiGift({ gift }) {
  const { tx } = useLanguage();
  return (
    <div className="mt-10 rounded-card bg-gold-50 border border-gold-300 p-6 flex items-center gap-5">
      <PictureIcon name="prasadam" className="w-16 h-16 shrink-0" />
      <div><h2 className="font-bold text-xl text-temple-900">{tx(gift.name, gift.ta)}</h2><p className="text-stone-700 mt-1">{tx('Sent free by courier to everyone who books this yagam: ', 'இந்த யாகத்தைப் பதிவு செய்யும் அனைவருக்கும் கூரியரில் இலவசம்: ')}{gift.items.join(', ')}.</p></div></div>
  );
}

export function PoojaDetails({ pooja }) {
  const { priests, reviews: all, hasStream, dakshinai } = useCatalog(), { tx } = useLanguage(), reviews = all.filter(r => r.pooja === pooja.id);
  const streamed = pooja.live && hasStream, priest = priests[pooja.priest];
  const included = [
    tx("Sankalpam in each family member's name", 'குடும்பத்தினர் ஒவ்வொருவர் பெயரிலும் சங்கல்பம்'),
    tx('Video and photos on WhatsApp', 'WhatsApp-இல் வீடியோ, புகைப்படங்கள்'),
    streamed && tx('Live stream link one day before', 'ஒரு நாள் முன் நேரலை இணைப்பு'),
    pooja.yagam ? tx('Prasadam by courier, free', 'கூரியரில் பிரசாதம், இலவசம்') : tx(`Prasadam by courier, if you want it (+${rupee(PRASADAM_FEE)})`, `விரும்பினால் கூரியரில் பிரசாதம் (+${rupee(PRASADAM_FEE)})`),
    tx('Receipt and sankalpam certificate to download', 'ரசீது, சங்கல்ப சான்றிதழ்'),
    tx('Confirmation and updates on WhatsApp', 'WhatsApp-இல் உறுதிப்படுத்தல், தகவல்கள்'),
  ].filter(Boolean);
  return (
    <div className="min-w-0">
      <div className="relative rounded-card overflow-hidden bg-sandal"><TempleImage src={pooja.img} alt={pooja.name} loading="eager" className="w-full aspect-video object-cover object-[center_30%]" />
        {streamed && <span className="absolute top-4 left-4 chip bg-red-600 text-white"><span className="w-2 h-2 rounded-full bg-white pulse-dot" />{tx('Streamed live', 'நேரலை')}</span>}
        <WishButton id={pooja.id} className="absolute top-3 right-3 btn bg-ivory text-temple-800 shadow text-sm !py-2 !px-4" labels={[tx('Saved', 'சேமித்தது'), tx('Save for later', 'சேமிக்க')]} /></div>
      <section className="mt-8"><h2 className="font-display font-bold text-2xl md:text-[1.75rem] leading-snug text-temple-900">{tx('About this pooja', 'இந்த பூஜை பற்றி')}</h2><p className="mt-3 text-lg leading-relaxed text-stone-700 max-w-[65ch]">{pooja.about}</p></section>
      {pooja.yagam && <DakshinaiGift gift={dakshinai} />}
      <Part title={tx('Why devotees offer it', 'பக்தர்கள் வேண்டுவது')}><dl className="grid sm:grid-cols-2 gap-x-10 gap-y-6 mt-5">{pooja.benefits.map(([title, text]) => <div key={title}><dt className="text-lg font-bold text-temple-800">{title}</dt><dd className="text-stone-700 leading-relaxed">{text}</dd></div>)}</dl></Part>
      <Part title={tx('What you receive', 'உங்களுக்குக் கிடைப்பவை')}><ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3 mt-5 text-stone-700">{included.map(text => <li key={text} className="flex gap-2.5"><Icon name="lucide:check" className="mt-1 text-gold-600" /> {text}</li>)}</ul></Part>
      {pooja.video && <Part title={tx('Sample video', 'மாதிரி வீடியோ')}><p className="text-stone-700 mt-1">{tx('This is how your pooja will be performed and recorded.', 'உங்கள் பூஜை இப்படித்தான் செய்யப்பட்டு பதிவு செய்யப்படும்.')}</p>
        <div className="mt-5 aspect-video rounded-card overflow-hidden bg-black"><iframe className="w-full h-full" src={pooja.video} title="Sample pooja video" loading="lazy" allowFullScreen /></div></Part>}
      {priest && <Priest priest={priest} />}
      {reviews.length > 0 && <Part title={tx('Devotee reviews', 'பக்தர்களின் கருத்துகள்')}><div className="mt-5 border-b border-sandal">{reviews.slice(0, 3).map(r => <article key={r.id} className="border-t border-sandal py-6"><ReviewText review={r} onPooja /></article>)}</div></Part>}
    </div>
  );
}
