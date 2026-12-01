// Extra site-search records for things that have no page of their own here: posts published
// on other sites. scripts/build-search.mjs adds these to the Pagefind index after `astro build`.
import { getPosts } from '../lib/content';

export async function GET() {
  const records = (await getPosts())
    .filter((p) => p.data.externalUrl && !p.data.placeholder)
    .map((p) => ({
      url: p.data.externalUrl!,
      title: p.data.title,
      content: [p.data.title, p.data.description, p.data.tags.join(' '), p.data.publication].filter(Boolean).join('. '),
      publication: p.data.publication ?? 'External',
    }));
  return new Response(JSON.stringify(records), { headers: { 'Content-Type': 'application/json' } });
}
