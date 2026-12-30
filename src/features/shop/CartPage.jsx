'use client';
import { useState } from 'react';
import { EmptyState, PageHero, PaymentNote } from '@/components/shared';
import { Button, FormError, Input, Select, Textarea } from '@/components/ui';
import { useHydrated } from '@/hooks/useBrowser';
import { useRequest } from '@/hooks/useRequest';
import { useCart } from '@/hooks/useShop';
import { useStored, useUser } from '@/hooks/useStore';
import { STATES } from '@/data/states';
import { isPin, isValidMobile, newId, rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { ItemPicture } from './ItemPicture';
import { Quantity } from './Quantity';

const NONE = [];
const FREE_SHIPPING_FROM = 999, SHIPPING = 79; // the backend checks the same amounts (temple/rules.py)

const LINE = 'text-xl md:text-2xl font-bold text-temple-900';

function CartRow({ item, onQuantity }) {
  const { name, tx } = useLanguage(), title = name(item, 'name', 'ta');
  return (
    <li className="py-5 grid grid-cols-[6rem_1fr] sm:grid-cols-[7.5rem_1fr_auto_5.5rem] gap-x-4 gap-y-3 items-center">
      <ItemPicture item={item} className="aspect-[4/3] rounded-lg border border-sandal" />
      <div className="min-w-0"><b className="block text-lg leading-snug text-temple-900">{title}</b><p className="text-stone-600">{rupee(item.price)}</p>
        <button type="button" onClick={() => onQuantity(0)} aria-label={tx(`Remove ${title}`, `${title} நீக்கு`)} className="py-1 text-sm font-semibold text-temple-700 underline underline-offset-4">{tx('Remove', 'நீக்கு')}</button></div>
      <div className="col-span-2 flex items-center justify-between sm:contents">
        <Quantity of={title} value={item.qty} max={item.stock || 100} onChange={onQuantity} />
        <b className="text-right text-lg text-temple-800">{rupee(item.price * item.qty)}</b>
      </div>
    </li>
  );
}

function DeliveryAddress({ value, onChange }) {
  const { tx } = useLanguage(), saved = useStored('addresses', NONE);
  const field = (key, label, extra) => ({ label, value: value[key], onChange: e => onChange({ ...value, [key]: e.target.value }), ...extra });
  const choose = e => { const a = saved[e.target.value]; if (a) onChange({ ...value, line: a.line, city: a.city, state: a.state || value.state, pin: a.pin }); };
  return (
    <div className="card p-5 md:p-7 mt-6"><h2 className={LINE}>{tx('Delivery address', 'டெலிவரி முகவரி')}</h2>
      {saved.length > 0 && <Select wrapClassName="mt-4" label={tx('Saved addresses', 'சேமித்த முகவரிகள்')} defaultValue="" onChange={choose}><option value="">{tx('Use a saved address', 'சேமித்த முகவரியைப் பயன்படுத்து')}</option>{saved.map((a, i) => <option key={i} value={i}>{a.label}: {a.line}, {a.city}</option>)}</Select>}
      <div className="grid sm:grid-cols-2 gap-4 mt-4">
        <Input {...field('name', tx('Full name', 'முழுப் பெயர்'), { autoComplete: 'name' })} /><Input {...field('mobile', tx('Mobile', 'மொபைல்'), { inputMode: 'tel', autoComplete: 'tel' })} />
        <Textarea {...field('line', tx('Address', 'முகவரி'), { rows: 2, wrapClassName: 'sm:col-span-2', autoComplete: 'street-address' })} /><Input {...field('city', tx('City', 'ஊர்'), { autoComplete: 'address-level2' })} /><Input {...field('pin', tx('PIN code', 'பின்கோடு'), { inputMode: 'numeric', autoComplete: 'postal-code' })} /><Select {...field('state', tx('State', 'மாநிலம்'), { wrapClassName: 'min-w-0', autoComplete: 'address-level1' })}>{STATES.map(x => <option key={x}>{x}</option>)}</Select>
      </div></div>
  );
}

function OrderSummary({ subtotal, shipping, sending, error, onOrder }) {
  const { tx } = useLanguage(), row = (label, value) => <div className="flex justify-between"><span>{label}</span><b>{value}</b></div>;
  return (
    <aside className="card p-5 md:p-7 lg:sticky lg:top-24"><h2 className={LINE}>{tx('Order summary', 'ஆர்டர் விவரம்')}</h2>
      <div className="mt-4 space-y-2 text-stone-700">{row(tx('Products', 'பொருட்கள்'), rupee(subtotal))}{row(tx('Delivery', 'டெலிவரி'), shipping ? rupee(shipping) : tx('Free', 'இலவசம்'))}
        {shipping > 0 && <p className="text-sm text-green-700 font-semibold">{tx(`Add ${rupee(FREE_SHIPPING_FROM - subtotal)} more for free delivery`, `இன்னும் ${rupee(FREE_SHIPPING_FROM - subtotal)}-க்கு வாங்கினால் டெலிவரி இலவசம்`)}</p>}
        <div className="flex justify-between items-baseline border-t border-sandal pt-3 text-lg text-temple-900"><b>{tx('Total', 'மொத்தம்')}</b><b className="text-2xl text-temple-800">{rupee(subtotal + shipping)}</b></div></div>
      <Button className="w-full h-12 mt-5" disabled={sending} onClick={onOrder}>{sending ? tx('Saving your order…', 'சேமிக்கிறது…') : tx('Create order request', 'ஆர்டர் செய்க')}</Button>
      <FormError>{error}</FormError>
      <PaymentNote className="text-sm text-stone-600 mt-4">{tx('You do not pay here. The temple office confirms your order and shares the payment details on WhatsApp.', 'இங்கு பணம் செலுத்த வேண்டியதில்லை. கோவில் அலுவலகம் ஆர்டரை உறுதிசெய்து, கட்டண விவரங்களை WhatsApp-இல் அனுப்பும்.')}</PaymentNote></aside>
  );
}

function Checkout({ items, cart, request }) {
  const user = useUser(), { tx } = useLanguage(), [error, setError] = useState('');
  const [address, setAddress] = useState({ name: user?.name || '', mobile: user?.mobile || '', line: '', city: '', state: 'Tamil Nadu', pin: '' });
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0), shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING;

  async function order() {
    setError('');
    const { name, mobile, line, city, state, pin } = address;
    if (!name.trim() || !mobile || !line.trim() || !city.trim() || !pin) return setError(tx('Please fill in the whole delivery address.', 'டெலிவரி முகவரியை முழுமையாக நிரப்பவும்.'));
    if (!isPin(pin)) return setError(tx('Please enter a PIN code with 6 digits.', '6 இலக்க பின்கோடை நிரப்பவும்.'));
    if (!isValidMobile(mobile)) return setError(tx('Please enter a valid mobile number with 10 digits.', '10 இலக்க மொபைல் எண்ணைச் சரியாக நிரப்பவும்.'));
    const saved = await request.send('orders', {
      id: newId('OD'), items: items.map(({ id, name, qty, price }) => ({ id, name, qty, price })), amount: subtotal + shipping,
      name, contact: name, mobile, address: { line, city: city.trim(), state, pin: pin.trim() }, status: 'Requested',
    }, s => ({
      title: 'Order request ready', summary: `${s.items.length} item(s) · ${rupee(s.amount)} including shipping`,
      lines: ['Vanakkam, I would like to order:', ...s.items.map(i => `${i.name} × ${i.qty}`), `Request ID: ${s.id}`, `Total: ${rupee(s.amount)}`, `Deliver to: ${s.name}, ${s.address.line}, ${s.address.city}, ${s.address.state} ${s.address.pin}`, `Mobile: ${s.mobile}`],
    }));
    if (saved) cart.clear();
  }
  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_24rem] gap-6 lg:gap-8 items-start">
      <div className="min-w-0"><ul className="card px-5 md:px-7 divide-y divide-sandal">{items.map(i => <CartRow key={i.id} item={i} onQuantity={qty => cart.setQty(i.id, qty)} />)}</ul><DeliveryAddress value={address} onChange={a => { setAddress(a); setError(''); }} /></div>
      <OrderSummary subtotal={subtotal} shipping={shipping} sending={request.sending} error={error} onOrder={order} />
    </div>
  );
}

export function CartPage() {
  const { products, prasadam } = useCatalog(), { tx } = useLanguage(), ready = useHydrated(), cart = useCart(), request = useRequest();
  const all = [...products, ...prasadam];
  const items = cart.items.map(i => ({ ...all.find(p => p.id === i.id), qty: i.qty }));
  return (
    <>
      <PageHero title={tx('Cart', 'கூடை')} crumbs={[[tx('Cart', 'கூடை')]]} />
      <section className="max-w-7xl mx-auto px-4 py-8 md:py-12 min-h-[20rem]">
        {ready && (items.length
          ? <Checkout items={items} cart={cart} request={request} />
          : <EmptyState title={tx('Your cart is empty', 'உங்கள் கூடை காலியாக உள்ளது')} className="px-6 py-14"><Button href="/shop">{tx('See our products', 'பொருட்களைப் பார்க்க')}</Button><Button variant="outline" href="/prasadam">{tx('Order prasadam', 'பிரசாதம் ஆர்டர்')}</Button></EmptyState>)}
      </section>
      {request.dialog}
    </>
  );
}
