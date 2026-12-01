import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { youtubeVideosLoader } from './lib/youtube-loader';
import { YOUTUBE, BLOG_TOPICS } from './site.config';

// Writing. Local posts get a page at /writing/<file-name>/.
// Posts with `externalUrl` (e.g. Salesforce Developers Blog) are listed and link out.
const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    externalUrl: z.url().optional(),
    publication: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

// Blog. Original posts hosted here, at /blog/<folder-name>/. Each post is a folder with
// index.md or index.mdx plus its images, e.g. src/content/blog/my-post/index.mdx.
const topicSlugs = BLOG_TOPICS.map((t) => t.slug) as [string, ...string[]];
const blog = defineCollection({
  loader: glob({ pattern: '*/index.{md,mdx}', base: './src/content/blog', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    title: z.string(),
    // Full <title> for search results (no " · Akshata Sawant" suffix). Keep it under 60 characters.
    seoTitle: z.string().max(60).optional(),
    subtitle: z.string().optional(),
    description: z.string().max(160),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topic: z.enum(topicSlugs),
    tags: z.array(z.string()).default([]),
    tldr: z.string().optional(),
    learn: z.array(z.string()).default([]),
    // Social card (1200x630) in /public, e.g. /blog/my-post/og.png.
    ogImage: z.string().optional(),
    ogImageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Videos. source "own" = embeddable from my channel (click-to-load);
// "external" = official copy elsewhere, so we link out instead of embedding.
// Curated videos come from videos.yaml; new uploads are pulled from YouTube RSS at build time.
const videos = defineCollection({
  loader: youtubeVideosLoader({ path: './src/data/videos.yaml', ...YOUTUBE }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
    source: z.enum(['own', 'external']),
    channel: z.string(),
    series: z.string().optional(),
    description: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

const talks = defineCollection({
  loader: file('./src/data/talks.yaml'),
  schema: z.object({
    title: z.string(),
    event: z.string(),
    date: z.coerce.date(),
    location: z.string().optional(),
    kind: z.enum(['talk', 'workshop', 'webinar', 'panel']).default('talk'),
    recording: z.url().optional(),
    slides: z.url().optional(),
    register: z.url().optional(),
    // Upcoming events: a banner like the registration page. `badge` is the pill text,
    // `host` the organiser shown on the banner.
    badge: z.string().optional(),
    host: z.string().optional(),
    description: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: file('./src/data/projects.yaml'),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    url: z.url(),
    repo: z.url().optional(),
    stack: z.array(z.string()).default([]),
    status: z.enum(['building', 'active', 'archived']).default('active'),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { posts, blog, videos, talks, projects };
