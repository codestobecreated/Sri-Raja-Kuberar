'use client';
import { Button } from '@/components/ui';
import { useLanguage } from '@/providers/LanguageProvider';

/** Heading of a home page section. title and text: [English, Tamil]; link: [address, English, Tamil] shown at the right; light: on a dark background */
export function SectionHeading({ title, text, link, light = false }) {
  const i = useLanguage().lang === 'ta' ? 1 : 0;
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-2xl">
        <h2 className={`font-display font-bold text-balance ${i ? 'text-2xl md:text-[2rem] leading-snug' : 'text-[2rem] md:text-[2.75rem] leading-[1.1]'} ${light ? 'text-gold-200' : 'text-temple-900'}`}>{title[i]}</h2>
        {text && <p className={`mt-2 text-base ${light ? 'text-stone-300' : 'text-stone-700'}`}>{text[i]}</p>}
      </div>
      {link && <Button variant={light ? 'ghost' : 'outline'} href={link[0]} className="text-sm !py-2.5 whitespace-nowrap">{link[i + 1]}</Button>}
    </div>
  );
}
