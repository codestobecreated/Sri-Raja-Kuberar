import { useLanguage } from '@/providers/LanguageProvider';
import { minutesToRead } from './ArticleBody';

/** Texts of an article in the chosen language: article(a) → { title, excerpt, body, info: '10 November 2026 · 3 min read' }; the minutes only from 2 up */
export function useArticle() {
  const { lang, tx, name, dayText } = useLanguage();
  return a => {
    const body = name(a, 'body', 'body_ta') || '', minutes = minutesToRead(body, lang);
    return {
      title: name(a, 'title', 'ta'), excerpt: name(a, 'excerpt', 'excerpt_ta'), body,
      info: `${dayText(a.date, { day: 'numeric', month: 'long', year: 'numeric' })}${minutes > 1 ? ` · ${tx(`${minutes} min read`, `${minutes} நிமிட வாசிப்பு`)}` : ''}`,
    };
  };
}
