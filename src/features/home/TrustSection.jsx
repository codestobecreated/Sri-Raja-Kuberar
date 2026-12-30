'use client';
import { SectionHeading } from '@/components/shared';
import { AppLink, Button, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { REG_NO } from '@/data/site';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';

const PHOTO = 'absolute inset-0 w-full h-full object-cover';
const ARCH = '50% 50% 1rem 1rem / 33.33% 33.33% 1rem 1rem'; // half circle on top of a 2:3 photo, like the arch around the deity
const FRAME = 'relative overflow-hidden rounded-card bg-sandal';

/** Why devotees trust the peedam: photos of the deity, tower and vimanam (upright, so nothing is cut) and the reasons */
export function TrustSection() {
  const { site, hasStream } = useCatalog();
  const reasons = [
    hasStream && ['Live streaming', 'Major yagnas and homams streamed live on YouTube and our site.'],
    ['Video proof', 'A video of your pooja is sent to you on WhatsApp.'],
    ['Known priests', 'Archakar name, photo and years of experience on every pooja.'],
    ['Speak to the temple', `Call or WhatsApp ${site.phone} before you pay.`],
    ['Prasadam worldwide', 'Prasadam can be sent abroad. Ask us for the courier charge.'],
  ].filter(Boolean);
  return (
    <section className="band py-11 md:py-16">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="grid grid-cols-[3fr_2fr] grid-rows-[4fr_3fr] gap-3 md:gap-4 w-full max-w-xl mx-auto lg:max-w-none">
          <div className={`row-span-2 aspect-[2/3] ${FRAME}`} style={{ borderRadius: ARCH }}><TempleImage src={IMG.shiva} alt="Lord Murugan in alangaram" className={`scale-[1.2] origin-[30%_18%] ${PHOTO}`} /></div>
          <div className={FRAME}><TempleImage src={IMG.gopuramNight} alt="Temple tower with the vel" className={`object-[18%_0%] ${PHOTO}`} /></div>
          <div className={FRAME}><TempleImage src={IMG.bell} alt="Golden vimanam of the temple" className={`object-[center_90%] ${PHOTO}`} /></div>
        </div>
        <div className="min-w-0">
          <SectionHeading title={['Every pooja, open to see', 'ஒவ்வொரு பூஜையும் வெளிப்படையாக']} text={['Performed by named priests at the temple, recorded, and shared with you.', 'பெயர் தெரிந்த அர்ச்சகர்கள் கோயிலில் செய்து, பதிவு செய்து உங்களுக்கு அனுப்புவார்கள்.']} />
          <dl className="mt-5 border-t border-gold-300 divide-y divide-gold-300/60">
            {reasons.map(([title, text]) => <div key={title} className="py-3.5 sm:grid sm:grid-cols-[11rem_1fr] gap-4"><dt className="font-bold text-temple-900">{title}</dt><dd className="text-[15px] text-stone-600">{text}</dd></div>)}
          </dl>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-5">
            <Button variant="green" href={whatsAppLink(site, 'Vanakkam, I have a question before booking')} className="!px-6">Ask the temple</Button>
            <AppLink href="/about" className="font-bold text-temple-700 hover:underline underline-offset-4">About the peedam</AppLink>
          </div>
          <p className="flex items-center gap-3 mt-6 text-sm text-stone-600"><TempleImage src={IMG.logo} alt="" className="w-11 h-11" /><span>Registered peedam · பதிவு எண் <b className="text-temple-900">{REG_NO}</b></span></p>
        </div>
      </div>
    </section>
  );
}
