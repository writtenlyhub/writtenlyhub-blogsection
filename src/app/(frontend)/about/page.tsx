import type { Metadata } from 'next';
import { AboutClient } from '@/components/about/AboutClient';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Our Story | WrittenlyHub',
  description:
    'In 2020, we asked a simple question: why do good brands get lost in the noise? Read how WrittenlyHub bet on trust, systems, and organic growth.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'Our Story | WrittenlyHub',
    description:
      'The story of how WrittenlyHub helps ambitious brands earn attention that lasts across search and AI.',
    url: `${SITE_URL}/about`,
    siteName: 'WrittenlyHub',
    type: 'website',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
