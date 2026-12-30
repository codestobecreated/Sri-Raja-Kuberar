'use client';
import { Select } from '@/components/ui';
import { GOTHRAMS, NAKSHATRAS, NAKSHATRAS_EN, RASIS, RASIS_EN } from '@/data/astrology';
import { useLanguage } from '@/providers/LanguageProvider';

// The saved value stays Tamil (it is read out in the sankalpam); the text shown is in both languages.
function BilingualSelect({ tamil, english, ...props }) {
  const { lang } = useLanguage();
  return (
    <Select {...props}>
      <option value="">{lang === 'ta' ? 'தேர்வு செய்க' : 'Select'}</option>
      {tamil.map((ta, i) => <option key={ta} value={ta}>{lang === 'ta' ? `${ta} · ${english[i]}` : `${english[i]} · ${ta}`}</option>)}
    </Select>
  );
}
export const NakshatraSelect = props => <BilingualSelect tamil={NAKSHATRAS} english={NAKSHATRAS_EN} {...props} />;
export const RasiSelect = props => <BilingualSelect tamil={RASIS} english={RASIS_EN} {...props} />;
export const GothramSelect = props => <Select {...props}>{GOTHRAMS.map(g => <option key={g}>{g}</option>)}</Select>;
