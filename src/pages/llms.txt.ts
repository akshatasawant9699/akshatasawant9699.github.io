// /llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants and search tools.
import type { APIContext } from 'astro';
import { getBlogPosts, blogHref, topicHref, getPosts, postHref, isoDate } from '../lib/content';
import { SITE, BLOG_TOPICS } from '../site.config';

export async function GET({ site }: APIContext) {
  const abs = (path: string) => (path.startsWith('http') ? path : new URL(path, site).href);
  const blog = await getBlogPosts();
  const elsewhere = (await getPosts()).filter((p) => !p.data.placeholder).slice(0, 15);

  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    '## Blog (original posts on this site)',
    '',
    ...blog.map((p) => `- [${p.data.title}](${abs(blogHref(p))}) (${isoDate(p.data.date)}): ${p.data.description}`),
    '',
    '## Blog topics',
    '',
    ...BLOG_TOPICS.map((t) => `- [${t.name}](${abs(topicHref(t.slug))}): ${t.description}`),
    '',
    '## Writing on other sites (latest)',
    '',
    ...elsewhere.map((p) => `- [${p.data.title}](${abs(postHref(p))})${p.data.publication ? ` (${p.data.publication})` : ''}`),
    '',
    '## Pages',
    '',
    `- [About](${abs('/about/')}): background, awards and certifications`,
    `- [Talks](${abs('/talks/')}): conference talks, workshops and recordings`,
    `- [Videos](${abs('/videos/')}): tutorials and livestreams`,
    `- [Projects](${abs('/projects/')}): open-source projects`,
    `- [Book](${abs('/book/')}): MuleSoft for Salesforce Developers (Packt)`,
    `- [Writing](${abs('/writing/')}): every post published elsewhere`,
    `- [RSS feed](${abs('/rss.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
