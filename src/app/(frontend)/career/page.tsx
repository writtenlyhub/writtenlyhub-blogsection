import type { Metadata } from 'next';
import { CareerClient } from '@/components/career/CareerClient';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Careers | WrittenlyHub',
  description:
    "Be creative. Be useful. Ideally, both. Explore open teams at WrittenlyHub and pitch yourself in five minutes.",
  alternates: {
    canonical: `${SITE_URL}/career`,
  },
  openGraph: {
    title: 'Careers | WrittenlyHub',
    description:
      "Be creative. Be useful. Ideally, both. Explore open teams at WrittenlyHub and pitch yourself in five minutes.",
    url: `${SITE_URL}/career`,
    siteName: 'WrittenlyHub',
    type: 'website',
  },
};

export default function CareerPage() {
  return <CareerClient />;
}
