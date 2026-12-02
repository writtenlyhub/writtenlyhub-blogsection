import React from 'react';
import { JsonLd } from './JsonLd';

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL;
const SITE_URL = (rawUrl && rawUrl !== 'undefined' ? rawUrl : 'https://www.writtenlyhub.com').replace(/\/$/, '');
const SITE_NAME = 'WrittenlyHub';
const LOGO_URL = `${SITE_URL}/images/logos/logo.svg`;

export function GlobalJsonLd() {
  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'NewsMediaOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: LOGO_URL,
        width: 200,
        height: 34,
      },
      sameAs: [
        'https://twitter.com/WrittenlyHub',
        'https://www.linkedin.com/company/writtenlyhub',
      ],
      publishingPrinciples: `${SITE_URL}/editorial-policy`,
      correctionsPolicy: `${SITE_URL}/corrections-policy`,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'editorial and corrections',
        email: 'services@writtenlyhub.com',
        url: 'https://www.writtenlyhub.com/contact/',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/blog?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return <JsonLd data={schemas} />;
}
