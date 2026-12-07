import fs from 'node:fs';
import path from 'node:path';

// Renders a page's original <body> markup (from /legacy/<name>.html) at build time.
// Its inline <script> blocks run while the browser parses the page, the same way they did
// in the static site, so the header, footer and page content are built by the original JS.
// `display: contents` keeps the wrapper out of the layout.
export default function LegacyPage({ name }) {
  const html = fs.readFileSync(path.join(process.cwd(), 'legacy', `${name}.html`), 'utf8');
  return <div style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />;
}
