import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/blog/Breadcrumbs';

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL;
const SITE_URL = (rawUrl && rawUrl !== 'undefined' ? rawUrl : 'https://www.writtenlyhub.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Corrections Policy | WrittenlyHub',
  description:
    'How to report errors or request corrections on WrittenlyHub articles and how verified updates are handled.',
  alternates: {
    canonical: `${SITE_URL}/corrections-policy`,
  },
  openGraph: {
    title: 'Corrections Policy | WrittenlyHub',
    description:
      'How to report errors or request corrections on WrittenlyHub articles and how verified updates are handled.',
    url: `${SITE_URL}/corrections-policy`,
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CorrectionsPolicyPage() {
  return (
    <div className="w-full pt-8 pb-20">
      <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Corrections Policy', href: '/corrections-policy' },
          ]}
        />

        <article className="max-w-3xl mx-auto pt-4">
          <header className="mb-10 pb-8 border-b border-outline-variant">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-writtenly-orange mb-3">
              Accuracy &amp; Accountability
            </span>
            <h1 className="font-display-md text-3xl sm:text-4xl font-bold text-on-surface mb-4">
              Corrections Policy
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              WrittenlyHub is committed to accurate reporting and timely corrections when errors are identified.
            </p>
          </header>

          <div className="space-y-8 text-on-surface-variant leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-on-surface mb-3">How to Report an Error</h2>
              <p>
                If you believe an article published on WrittenlyHub contains a factual error, outdated statistic, or attribution mistake, please email{' '}
                <a
                  href="mailto:services@writtenlyhub.com"
                  className="text-writtenly-orange underline underline-offset-2 hover:opacity-80"
                >
                  services@writtenlyhub.com
                </a>{' '}
                with:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>The full URL of the article</li>
                <li>The specific statement or detail in question</li>
                <li>Supporting source links or documentation, where available</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-on-surface mb-3">How Corrections Are Handled</h2>
              <p>
                Submitted reports are reviewed against the referenced sources. When a correction is verified, the article is updated and its{' '}
                <strong className="font-semibold text-on-surface">Updated</strong> timestamp is refreshed to reflect the revision.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-on-surface mb-3">Related Standards</h2>
              <p>
                For more information on authorship and sponsored content labeling, see our{' '}
                <Link href="/editorial-policy" className="text-writtenly-orange underline underline-offset-2 hover:opacity-80">
                  Editorial Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
