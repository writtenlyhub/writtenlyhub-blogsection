import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CompareDetailClient } from '@/components/compare/CompareDetailClient';
import { COMPARE_PAGES, getComparePageBySlug } from '@/data/comparePages';

export function generateStaticParams() {
  return COMPARE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getComparePageBySlug(slug);
  if (!page) {
    return {
      title: 'Compare | WrittenlyHub',
    };
  }
  return {
    title: {
      absolute: page.metaTitle,
    },
    description: page.metaDescription,
  };
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getComparePageBySlug(slug);
  if (!page) {
    notFound();
  }
  return <CompareDetailClient data={page} />;
}
