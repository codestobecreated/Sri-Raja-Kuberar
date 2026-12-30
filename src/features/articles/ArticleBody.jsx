const KINDS = [['heading', /^## /], ['list', /^- /], ['steps', /^\d+\. /], ['kolam', /^\| /]];

/** The lines of an article in blocks: [{ kind: 'text' | 'heading' | 'list' | 'steps' | 'kolam', lines }] – see data/articles.js */
function blocksOf(text) {
  const blocks = [];
  let kind = '';
  for (const line of text.split('\n')) {
    if (!line.trim()) { kind = ''; continue; }
    const [now, mark] = KINDS.find(([, m]) => m.test(line)) || ['text'], words = mark ? line.replace(mark, '') : line;
    if (now === kind && kind !== 'heading') blocks.at(-1).lines.push(words); else blocks.push({ kind: now, lines: [words] });
    kind = now;
  }
  return blocks;
}

const SHOW = {
  heading: ([text]) => <h2 className="pt-5 text-2xl md:text-[1.75rem] font-bold leading-snug text-temple-900 text-balance">{text}</h2>,
  text: lines => lines.map(l => <p key={l}>{l}</p>),
  list: lines => <ul className="border-b border-sandal">{lines.map(l => <li key={l} className="border-t border-sandal py-2.5">{l}</li>)}</ul>,
  steps: lines => <ol className="border-b border-sandal">{lines.map((l, i) => <li key={l} className="border-t border-sandal py-2.5 grid grid-cols-[2rem_1fr]"><b className="text-gold-700">{i + 1}</b><span>{l}</span></li>)}</ol>,
  kolam: lines => <div className="grid grid-cols-3 w-60 max-w-full mx-auto my-6 border-2 border-temple-700 bg-white text-center text-2xl font-bold tabular-nums text-temple-800">{lines.flatMap(l => l.split(' ')).map(n => <span key={n} className="border border-gold-300 aspect-square grid place-items-center">{n}</span>)}</div>,
};

export const ArticleBody = ({ text }) => <div className="space-y-4 text-lg leading-relaxed text-stone-800">{blocksOf(text).map(({ kind, lines }, i) => <div key={i} className="space-y-4">{SHOW[kind](lines)}</div>)}</div>;

const WORDS_A_MINUTE = { en: 200, ta: 130 };
export const minutesToRead = (text, lang) => Math.max(1, Math.round((text || '').split(/\s+/).length / WORDS_A_MINUTE[lang === 'ta' ? 'ta' : 'en']));
