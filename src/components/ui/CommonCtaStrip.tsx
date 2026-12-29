import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CommonCtaStripProps {
  heading?: string;
  subtext?: string;
  buttonLabel?: string;
  href?: string;
  className?: string;
}

export function CommonCtaStrip({
  heading = 'Have a content project in mind?',
  subtext = 'Talk to our team at services@writtenlyhub.com or book a call.',
  buttonLabel = 'Contact us',
  href = '/contact',
  className = '',
}: CommonCtaStripProps) {
  return (
    <section className={`bg-white py-12 md:py-16 ${className}`}>
      <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12">
        <div className="rounded-2xl bg-writtenly-navy text-white px-6 sm:px-10 py-6 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-md">
          <div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-white">
              {heading}
            </h2>
            <p className="text-sm text-white/75 mt-1">{subtext}</p>
          </div>
          <Link
            href={href}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-writtenly-orange hover:bg-[#e24e06] text-white text-sm font-bold px-6 py-3 transition-colors"
          >
            <span>{buttonLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
