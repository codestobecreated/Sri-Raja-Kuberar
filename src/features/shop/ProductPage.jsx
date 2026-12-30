'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ActionBar, PageHero, ProductCard, SectionHeading, WishButton } from '@/components/shared';
import { AppLink, Button, TempleImage } from '@/components/ui';
import { BRAND, CATEGORIES_TA } from '@/data/shop';
import { useCart } from '@/hooks/useShop';
import { byId } from '@/lib/catalog';
import { percentOff, rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { Quantity } from './Quantity';

const Fact = ({ label, children }) => <div className="grid grid-cols-[7rem_1fr] gap-4 py-3"><dt className="text-stone-600">{label}</dt><dd className="text-stone-800">{children}</dd></div>;

export function ProductPage({ id }) {
  const { products } = useCatalog(), { t, tx, name } = useLanguage(), cart = useCart(), router = useRouter(), [count, setCount] = useState(1);
  const p = byId(products, id) || products[0], siddha = p.group === 'siddha', title = name(p, 'name', 'ta');
  // the same kind first, then the rest of its group
  const others = products.filter(x => x.id !== p.id && x.group === p.group).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4);
  const buy = () => { cart.add(p.id, count); router.push('/cart'); };
  return (
    <>
      <PageHero title={title} subtitle={tx(p.ta, p.name)} crumbs={[[t('shop'), `/shop#${p.group}`], [title]]} />
      <section className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-[1.15fr_1fr] gap-8 xl:gap-14 items-start">
        <div className="relative rounded-card overflow-hidden border border-sandal bg-white"><TempleImage src={p.img} alt={p.name} loading="eager" className={`w-full aspect-[4/3] ${siddha ? 'object-contain' : 'object-cover'}`} />
          <WishButton id={p.id} className="absolute top-3 right-3 btn bg-ivory text-temple-800 shadow text-sm !py-2 !px-4" labels={[tx('Saved', 'சேமித்தது'), tx('Save', 'சேமிக்க')]} /></div>
        <div>
          <p className="font-bold text-gold-700">{tx(p.cat, CATEGORIES_TA[p.cat] || p.cat)}</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-3"><b className="text-4xl text-temple-800">{rupee(p.price)}</b>{p.mrp > p.price && <><s className="text-lg text-stone-500">{rupee(p.mrp)}</s><span className="font-semibold text-green-700">{tx(`${percentOff(p.price, p.mrp)}% off`, `${percentOff(p.price, p.mrp)}% தள்ளுபடி`)}</span></>}</p>
          <p className={`mt-1 font-semibold ${p.stock ? 'text-green-700' : 'text-red-700'}`}>{!p.stock ? tx('Out of stock', 'இருப்பு இல்லை') : p.stock <= 10 ? tx(`Only ${p.stock} left`, `${p.stock} மட்டுமே உள்ளது`) : tx('In stock', 'இருப்பில் உள்ளது')}</p>
          <p className="mt-5 text-lg leading-relaxed text-stone-700">{p.desc}</p>
          {p.stock > 0 && (
            <div id="buy" className="mt-7 flex flex-wrap gap-3">
              <Quantity of={title} value={count} max={p.stock} onChange={setCount} />
              <Button variant="outline" className="flex-1 h-12 whitespace-nowrap" onClick={() => cart.add(p.id, count)}>{tx('Add to cart', 'கூடையில் சேர்')}</Button>
              <Button className="w-full h-12 text-lg" onClick={buy}>{tx('Buy now', 'இப்போதே வாங்கு')}</Button>
            </div>
          )}
          <dl className="mt-8 border-y border-sandal divide-y divide-sandal">
            {siddha && <Fact label={tx('Made by', 'தயாரிப்பு')}><AppLink className="font-semibold text-temple-700 underline underline-offset-4" href={BRAND.justdial}>{BRAND.name}</AppLink>, Malayambakkam</Fact>}
            {siddha && <Fact label={tx('Before use', 'பயன்படுத்தும் முன்')}>{tx('Ask a Siddha physician. ', 'சித்த மருத்துவரைக் கேளுங்கள். ')}<AppLink className="font-semibold text-temple-700 underline underline-offset-4" href="/hospital">{tx('Book an appointment', 'முன்பதிவு செய்ய')}</AppLink></Fact>}
            <Fact label={tx('Delivery', 'டெலிவரி')}>{tx('Sent in 2–3 days with a tracking number. ₹79, free from ₹999.', '2–3 நாட்களில் அனுப்பப்படும், டிராக்கிங் எண்ணுடன். ₹79; ₹999 முதல் இலவசம்.')}</Fact>
          </dl>
        </div>
      </section>
      {others.length > 0 && (
        <section className="bg-[#f8ecd6] py-14 md:py-16">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeading title={['You may also need', 'இவையும் உங்களுக்குப் பயன்படலாம்']} link={[`/shop#${p.group}`, 'Shop all', 'அனைத்தும்']} />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 mt-8">{others.map(x => <ProductCard key={x.id} product={x} />)}</div>
          </div>
        </section>
      )}
      {p.stock > 0 && <ActionBar until="buy" label={tx('Price', 'விலை')} price={rupee(p.price)}><Button className="!py-2.5 !px-7" onClick={buy}>{tx('Buy now', 'வாங்கு')}</Button></ActionBar>}
    </>
  );
}
