// schema.org structured data, so search engines connect the site, profiles and book to one person.
import { SITE, LINKS, BOOK, TIMELINE, CERTIFICATIONS } from '../site.config';

export function personJsonLd(site: URL) {
  const id = new URL('/#person', site).href;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': id,
        name: SITE.name,
        url: new URL('/', site).href,
        image: new URL('/press/akshata-sawant-headshot.jpg', site).href,
        jobTitle: TIMELINE[0].role,
        worksFor: { '@type': 'Organization', name: TIMELINE[0].org },
        address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
        description: SITE.description,
        knowsAbout: ['AI agents', 'Model Context Protocol', 'Agentforce', 'Salesforce Data Cloud', 'MuleSoft', 'API security'],
        sameAs: [LINKS.linkedin, LINKS.github, LINKS.youtube],
        hasCredential: CERTIFICATIONS.filter((c) => c.url).map((c) => ({
          '@type': 'EducationalOccupationalCredential',
          name: c.name,
          credentialCategory: 'certification',
          url: c.url,
          ...(c.issuer && { recognizedBy: { '@type': 'Organization', name: c.issuer } }),
        })),
      },
      {
        '@type': 'Book',
        name: BOOK.title,
        author: { '@id': id },
        url: BOOK.editions[0].url,
      },
      {
        '@type': 'WebSite',
        name: SITE.name,
        url: new URL('/', site).href,
        author: { '@id': id },
      },
    ],
  };
  return JSON.stringify(data);
}

/** BlogPosting for a post on this site, linked to the Person above. */
export function blogPostingJsonLd(site: URL, p: {
  title: string; description: string; path: string; date: Date; updated?: Date; image?: string; keywords?: string[]; section?: string;
}) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    url: new URL(p.path, site).href,
    mainEntityOfPage: new URL(p.path, site).href,
    datePublished: p.date.toISOString(),
    dateModified: (p.updated ?? p.date).toISOString(),
    image: new URL(p.image ?? SITE.ogImage, site).href,
    inLanguage: 'en-GB',
    ...(p.section && { articleSection: p.section }),
    ...(p.keywords?.length && { keywords: p.keywords.join(', ') }),
    author: { '@type': 'Person', '@id': new URL('/#person', site).href, name: SITE.name, url: new URL('/about/', site).href },
    publisher: { '@type': 'Person', '@id': new URL('/#person', site).href, name: SITE.name },
  });
}

/** FAQPage from question/answer pairs (see faqOf in content.ts). */
export function faqJsonLd(faq: { q: string; a: string }[]) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  });
}
