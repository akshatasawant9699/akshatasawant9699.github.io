// Builds the site-search index with Pagefind (https://pagefind.app). Runs after `astro build`.
// Indexes every page's <main data-pagefind-body>, plus posts published on other sites
// (from dist/search-records.json) so a search finds them and links straight to them.
import { readFile, rm } from 'node:fs/promises';
import * as pagefind from 'pagefind';

const { index, errors } = await pagefind.createIndex({});
if (!index) throw new Error(`Pagefind: ${errors.join(', ')}`);

const pages = await index.addDirectory({ path: 'dist' });
if (pages.errors.length) throw new Error(`Pagefind: ${pages.errors.join(', ')}`);

const records = JSON.parse(await readFile('dist/search-records.json', 'utf8'));
for (const r of records) {
  const res = await index.addCustomRecord({
    url: r.url,
    content: r.content,
    language: 'en',
    meta: { title: r.title, publication: r.publication },
  });
  if (res.errors.length) throw new Error(`Pagefind: ${res.errors.join(', ')}`);
}
await rm('dist/search-records.json');

const out = await index.writeFiles({ outputPath: 'dist/pagefind' });
if (out.errors.length) throw new Error(`Pagefind: ${out.errors.join(', ')}`);
await pagefind.close();
console.log(`Search index: ${pages.page_count} pages + ${records.length} external posts`);
