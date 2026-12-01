import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postHref, getBlogPosts, blogHref } from '../lib/content';
import { SITE } from '../site.config';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  const blog = await getBlogPosts();
  const items = [
    ...blog.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description,
      link: blogHref(p),
      categories: [p.data.topic, ...p.data.tags],
    })),
    ...posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description,
      link: postHref(p),
      categories: p.data.tags,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
  return rss({
    title: `${SITE.name}: Blog and writing`,
    description: SITE.description,
    site: context.site!,
    items,
    customData: '<language>en-gb</language>',
  });
}
