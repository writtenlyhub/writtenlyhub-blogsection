import React from 'react';
import { Metadata } from 'next';
import { OurWorkClient } from '@/components/our-work/OurWorkClient';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://writtenlyhub.com';

interface SuccessStoriesArchivePageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    q?: string;
  }>;
}

export async function generateMetadata({ searchParams }: SuccessStoriesArchivePageProps): Promise<Metadata> {
  const { q, page, category } = await searchParams;
  const isSearchPage = Boolean(q);
  const isCategoryPage = Boolean(category && category !== 'all');
  const currentPage = parseInt(page || '1', 10);
  
  let archiveUrl = `${SITE_URL}/our-work`;
  if (isCategoryPage) {
    archiveUrl = `${SITE_URL}/our-work?category=${category}`;
  }
  
  const canonicalUrl = currentPage > 1 ? `${archiveUrl}${isCategoryPage ? '&' : '?'}page=${currentPage}` : archiveUrl;

  return {
    title: isSearchPage
      ? `Search results for "${q}" | Our Work | WrittenlyHub`
      : 'Our Work | WrittenlyHub',
    description:
      'Explore our portfolio of client success stories where we showcase strategic content execution and digital authority.',
    alternates: {
      canonical: isSearchPage ? undefined : canonicalUrl,
    },
    openGraph: {
      title: 'Our Work | WrittenlyHub',
      description:
        'Explore our portfolio of client success stories where we showcase strategic content execution and digital authority.',
      url: canonicalUrl,
      siteName: 'WrittenlyHub',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/images/og/default-og.jpg`,
          width: 1200,
          height: 630,
          alt: 'WrittenlyHub Our Work',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Our Work | WrittenlyHub',
      description:
        'Explore our portfolio of client success stories where we showcase strategic content execution and digital authority.',
      images: [`${SITE_URL}/images/og/default-og.jpg`],
    },
    ...(isSearchPage ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function SuccessStoriesArchivePage() {
  return <OurWorkClient />;
}
