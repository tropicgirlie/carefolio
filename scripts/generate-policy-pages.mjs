import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { publicPageMeta } from '../src/lib/public-page-meta.js';

const out = new URL('../build/', import.meta.url);
const html = await readFile(new URL('index.html', out), 'utf8');
const feed = JSON.parse(await readFile(new URL('carefolio-index-feed.json', out), 'utf8'));
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const pages = [
  ...['/directory', '/methodology', '/corrections'].map(path => ({ path })),
  ...feed.companies.map(company => ({ path: `/companies/${encodeURIComponent(company.id)}`, company })),
];
await mkdir(new URL('policy-pages/companies/', out), { recursive: true });
for (const { path, company } of pages) {
  const meta = publicPageMeta(path, company);
  const url = `https://www.carefolio.io${path}`;
  const page = html.replace(/<title>.*?<\/title>/, () => `<title>${escape(meta.title)}</title>`)
    .replace(/(<meta\s+(?:name|property)="(?:og:title|twitter:title)"\s+content=")[^"]*/g, (_, start) => start + escape(meta.title))
    .replace(/(<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content=")[^"]*/g, (_, start) => start + escape(meta.description))
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, start) => start + url)
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, start) => start + url);
  await writeFile(new URL(`policy-pages${path}.html`, out), page);
}
