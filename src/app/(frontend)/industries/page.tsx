import type { Metadata } from 'next';
import { IndustryClient } from '@/components/industries/IndustryClient';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'B2B SaaS Content & AI Visibility | Industries | WrittenlyHub',
  description:
    'We help B2B SaaS brands show up where software gets researched now: Google, G2, Reddit, and AI answers. Then we turn that visibility into pipeline.',
  alternates: {
    canonical: `${SITE_URL}/industries`,
  },
  openGraph: {
    title: 'B2B SaaS Content & AI Visibility | WrittenlyHub',
    description:
      'We help B2B SaaS brands show up where software gets researched now: Google, G2, Reddit, and AI answers.',
    url: `${SITE_URL}/industries`,
    siteName: 'WrittenlyHub',
    type: 'website',
  },
};

export default function IndustriesPage() {
  return <IndustryClient />;
}
