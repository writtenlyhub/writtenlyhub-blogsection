import React from 'react';
import Link from 'next/link';

interface StaticLogoItem {
  name: string;
  src: string;
  alt: string;
  imgClass: string;
  cardClass?: string;
  showLabel?: boolean;
  caseStudyHref?: string;
}

const CASE_STUDY_CLIENT_LOGOS: StaticLogoItem[] = [
  {
    name: 'Zeffy',
    src: '/images/clients/zeffy.svg',
    alt: 'Zeffy',
    imgClass: 'h-7 w-auto',
    caseStudyHref: '/our-work/zeffy',
  },
  {
    name: 'RallyUp',
    src: '/images/clients/rallyup.svg',
    alt: 'RallyUp',
    imgClass: 'h-7 w-auto',
    caseStudyHref: '/our-work/rallyup',
  },
  {
    name: 'GrowthJockey',
    src: '/images/clients/growthjockey.svg',
    alt: 'GrowthJockey',
    imgClass: 'h-6 w-auto',
    cardClass: 'bg-[#051C2C] rounded-lg px-3 py-1.5',
  },
  {
    name: 'Everhope',
    src: '/images/clients/everhope.png',
    alt: 'Everhope Oncology',
    imgClass: 'h-8 w-auto',
    caseStudyHref: '/our-work/everhope-oncology',
  },
  {
    name: 'Appinventiv',
    src: '/images/clients/appinventiv.svg',
    alt: 'Appinventiv',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Apollo',
    src: '/images/clients/apollo.svg',
    alt: 'Apollo Hospitals',
    imgClass: 'h-8 w-auto',
    caseStudyHref: '/our-work/apollo-24-7',
  },
  {
    name: 'upGrad',
    src: '/images/clients/upgrad.svg',
    alt: 'upGrad Study Abroad',
    imgClass: 'h-6 w-auto',
    caseStudyHref: '/our-work/upgrad-study-abroad',
  },
  {
    name: 'Fi Money',
    src: '/images/clients/fi-money.svg',
    alt: 'Fi Money',
    imgClass: 'h-7 w-7',
    showLabel: true,
    caseStudyHref: '/our-work/fi-money',
  },
  {
    name: 'CompareTV',
    src: '/images/logos/clients/extracted/comparetv.png',
    alt: 'CompareTV',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Digitics Media',
    src: '/images/logos/clients/extracted/digitics_media.png',
    alt: 'Digitics Media',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Rysecamp',
    src: '/images/logos/clients/extracted/rysecamp.png',
    alt: 'Rysecamp',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Shriram',
    src: '/images/logos/clients/extracted/shriram.png',
    alt: 'Shriram',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'StandingTableDesk',
    src: '/images/logos/clients/extracted/standingtabledesk.png',
    alt: 'StandingTableDesk',
    imgClass: 'h-7 w-auto',
  },
];

export function CaseStudyClientGrid() {
  return (
    <div className="mt-8 rounded-2xl sm:rounded-[24px] bg-[#FAF7F2] border border-slate-200/70 px-6 sm:px-10 py-8 sm:py-10">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-7 items-start justify-items-center">
        {CASE_STUDY_CLIENT_LOGOS.map((brand) => {
          const logoVisual = (
            <div className="flex flex-col items-center justify-center gap-2 min-h-[52px]">
              <div
                className={`flex items-center justify-center gap-2 transition-transform duration-200 ${
                  brand.caseStudyHref ? 'group-hover:-translate-y-0.5' : ''
                } ${brand.cardClass || ''}`}
              >
                <img
                  src={brand.src}
                  alt={brand.alt}
                  loading="lazy"
                  className={`${brand.imgClass} object-contain select-none`}
                />
                {brand.showLabel && (
                  <span className="font-display font-bold text-sm text-[#0B1B36] whitespace-nowrap">
                    {brand.name}
                  </span>
                )}
              </div>

              {brand.caseStudyHref && (
                <span className="inline-flex items-center rounded-md bg-[#EDE9FE] text-[#4338CA] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                  CASE STUDY
                </span>
              )}
            </div>
          );

          if (brand.caseStudyHref) {
            return (
              <Link
                key={brand.name}
                href={brand.caseStudyHref}
                aria-label={`Read ${brand.name} case study`}
                className="group flex items-center justify-center w-full py-1.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
              >
                {logoVisual}
              </Link>
            );
          }

          return (
            <div key={brand.name} className="flex items-center justify-center w-full py-1.5">
              {logoVisual}
            </div>
          );
        })}
      </div>

      <p className="mt-8 pt-6 border-t border-slate-200/70 text-center text-xs sm:text-sm font-medium text-[#4B5563]">
        ...and many more, or{' '}
        <Link
          href="/contact"
          className="font-bold text-[#0B1B36] underline decoration-[#EA580C]/60 underline-offset-4 hover:text-[#EA580C] transition-colors"
        >
          your brand could be here
        </Link>
        .
      </p>
    </div>
  );
}
