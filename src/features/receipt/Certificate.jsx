import { Icon, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { formatDate } from '@/lib/format';

export const Certificate = ({ booking: b }) => (
  <div className="p-6"><div className="border-[6px] border-double border-gold-500 p-6 sm:p-10 text-center bg-gold-50/40">
    <p className="text-gold-700 tracking-[.3em] text-xs font-bold">ஓம் சரவணபவ · OM SARAVANABHAVA</p>
    <TempleImage src={IMG.logoFull} alt="" className="w-32 h-auto mx-auto mt-4" />
    <h1 className="font-display text-4xl text-temple-900 mt-4">Sankalpam Certificate</h1><p className="text-sm text-gray-500">சங்கல்ப சான்றிதழ்</p>
    <p className="mt-8 text-gray-700">This is to certify that the sacred</p><h2 className="font-display text-2xl text-maroon-600 mt-1">{b.name}</h2>
    <p className="text-gray-700 mt-1">was performed at <b>{b.temple}</b> on <b>{formatDate(b.date)}</b> at {b.time}<br />with sankalpam in the names of</p>
    <div className="mt-4 inline-block text-left">{b.members.map((m, i) => <p key={i} className="font-semibold text-temple-900"><Icon name="mdi:hands-pray" /> {m.name} <span className="font-normal text-sm text-gray-600">· {m.nak} · {m.rasi} · {m.goth}</span></p>)}</div>
    <p className="mt-8 text-gray-700 italic">May the divine grace of Sri Navapasana Raja Murugan bless you and your family with health, wealth and peace.</p>
    <div className="mt-10 flex justify-between items-end text-sm"><span>Booking ID: <b>{b.id}</b></span><div className="text-center"><div className="font-display text-lg text-temple-800">Swamigal</div><div className="border-t border-gray-400 w-40 mt-1 pt-1 text-xs text-gray-500">Peedam Seal & Signature</div></div></div>
  </div></div>
);
