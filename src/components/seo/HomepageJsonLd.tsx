import { JsonLd } from './JsonLd';

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL;
const SITE_URL = (rawUrl && rawUrl !== 'undefined' ? rawUrl : 'https://www.writtenlyhub.com').replace(/\/$/, '');
const SITE_NAME = 'WrittenlyHub';

/**
 * JSON-LD for the homepage.
 * GlobalJsonLd already emits NewsMediaOrganization (#organization) and WebSite (#website),
 * so HomepageJsonLd emits only the homepage WebPage node referencing them.
 */
export function HomepageJsonLd() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: `${SITE_NAME} Blog — Expert Guides, SEO & Content Marketing`,
      description:
        'Explore insightful articles, expert guides, SEO strategies, AI updates and content marketing resources from WrittenlyHub.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ];

  return <JsonLd data={schemas} />;
}
