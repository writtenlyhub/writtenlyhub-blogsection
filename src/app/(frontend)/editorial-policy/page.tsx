import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/blog/Breadcrumbs';

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL;
const SITE_URL = (rawUrl && rawUrl !== 'undefined' ? rawUrl : 'https://www.writtenlyhub.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Editorial Policy | WrittenlyHub',
  description:
    'Editorial standards, author attribution, sponsored content disclosure, and update transparency at WrittenlyHub.',
  alternates: {
    canonical: `${SITE_URL}/editorial-policy`,
  },
  openGraph: {
    title: 'Editorial Policy | WrittenlyHub',
    description:
      'Editorial standards, author attribution, sponsored content disclosure, and update transparency at WrittenlyHub.',
    url: `${SITE_URL}/editorial-policy`,
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function EditorialPolicyPage() {
  return (
    <div className="w-full pt-8 pb-20">
      <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Editorial Policy', href: '/editorial-policy' },
          ]}
        />

        <article className="max-w-3xl mx-auto pt-4">
          <header className="mb-10 pb-8 border-b border-outline-variant">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-writtenly-orange mb-3">
              Standards &amp; Transparency
            </span>
            <h1 className="font-display-md text-3xl sm:text-4xl font-bold text-on-surface mb-4">
              Editorial Policy
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              How WrittenlyHub attributes authorship, labels sponsored content, and maintains transparent publication records across our blog and news coverage.
            </p>
          </header>

          <div className="space-y-8 text-on-surface-variant leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-on-surface mb-3">Author Attribution</h2>
              <p>
                Every article published on WrittenlyHub displays an author byline linking to the contributor&apos;s{' '}
                <Link href="/blog" className="text-writtenly-orange underline underline-offset-2 hover:opacity-80">
                  author profile
                </Link>
                , where readers can view the author&apos;s biography, role, and published articles.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-on-surface mb-3">Publication &amp; Update Dates</h2>
              <p>
                Articles display their original publication date and, when material edits or updates are made, their most recent update date so readers can assess the timeliness of the information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-on-surface mb-3">Sponsored Content Disclosure</h2>
              <p>
                When an article is produced in partnership with or sponsored by an external organization, it is clearly marked with a{' '}
                <strong className="font-semibold text-on-surface">Sponsored</strong> disclosure banner at the top of the article identifying the sponsorship.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-on-surface mb-3">Corrections &amp; Feedback</h2>
              <p>
                If you spot a factual inaccuracy, broken reference, or attribution issue in any WrittenlyHub article, please review our{' '}
                <Link href="/corrections-policy" className="text-writtenly-orange underline underline-offset-2 hover:opacity-80">
                  Corrections Policy
                </Link>{' '}
                or email us directly at{' '}
                <a
                  href="mailto:services@writtenlyhub.com"
                  className="text-writtenly-orange underline underline-offset-2 hover:opacity-80"
                >
                  services@writtenlyhub.com
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
