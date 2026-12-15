import type { Metadata } from 'next';
import Link from 'next/link';
import { AnimatedHeroTitle } from '@/components/contact/AnimatedHeroTitle';
import { WriteForUsClient } from '@/components/write-for-us/WriteForUsClient';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Write for Us | WrittenlyHub',
  description:
    'Contribute original, high-quality content on content marketing, SEO, and digital growth, and get featured on WrittenlyHub.',
  alternates: {
    canonical: `${SITE_URL}/write-for-us`,
  },
  openGraph: {
    title: 'Write for Us | WrittenlyHub',
    description:
      'Contribute original, high-quality content on content marketing, SEO, and digital growth, and get featured on WrittenlyHub.',
    url: `${SITE_URL}/write-for-us`,
    siteName: 'WrittenlyHub',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Write for Us | WrittenlyHub',
    description:
      'Contribute original, high-quality content on content marketing, SEO, and digital growth, and get featured on WrittenlyHub.',
  },
};

function ArrowIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function WriteForUsPage() {
  return (
    <div className="relative overflow-hidden">
      {/* ── Hero section (matching Contact page) ── */}
      <section className="pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-10 text-center px-gutter max-w-4xl mx-auto relative z-10">
        <AnimatedHeroTitle
          parts={[
            { text: 'Write for', className: 'text-writtenly-navy' },
            { text: 'Us', className: 'text-writtenly-orange' },
          ]}
          baseDelay={0.15}
          letterDelay={0.035}
        />

        <div className="animate-fade-in-up" style={{ animationDelay: '550ms' }}>
          <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
            Contribute original, high-quality content on content, marketing, SEO and digital growth, and get featured on{' '}
            <span className="font-bold text-writtenly-navy">WrittenlyHub</span>.
          </p>
        </div>
      </section>

      {/* ── Pitch Form & Guidelines ── */}
      <section className="max-w-[680px] mx-auto px-4 sm:px-6 pb-12 sm:pb-16 relative z-10">
        <WriteForUsClient />
      </section>

      {/* ── Bottom Dark Navy CTA Banner (matching Contact page) ── */}
      <section className="w-full max-w-4xl mx-auto px-gutter pb-20 relative z-10">
        <div className="animate-fade-in-up" style={{ animationDelay: '1050ms' }}>
          <div className="bg-writtenly-navy rounded-3xl p-6 sm:p-9 text-white relative overflow-hidden shadow-xl">
            <svg
              className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 800 200"
            >
              <path d="M-50,150 C150,50 350,250 550,100 C750,-50 850,120 950,50" stroke="white" strokeWidth="4" />
              <path d="M-50,50 C200,200 400,0 600,180 C800,20 850,150 950,100" stroke="white" strokeWidth="2" />
            </svg>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Want to discuss an idea first?
                </h2>
                <p className="text-slate-300 text-sm sm:text-base mt-0.5">
                  Feel free to reach out to our editorial team.
                </p>
              </div>

              <Link
                href="/contact"
                className="shrink-0 inline-flex items-center gap-3 bg-writtenly-orange hover:bg-writtenly-orange/90 text-white text-sm font-bold pl-6 pr-2 py-2 rounded-full shadow-lg transition-all duration-200"
              >
                <span>CONTACT US</span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-writtenly-orange">
                  <ArrowIcon />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
