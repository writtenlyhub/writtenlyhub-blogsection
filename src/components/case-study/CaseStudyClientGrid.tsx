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
    src: '/images/clients/original/Zeffy.png',
    alt: 'Zeffy',
    imgClass: 'h-7 w-auto',
    caseStudyHref: '/our-work/zeffy',
  },
  {
    name: 'RallyUp',
    src: '/images/clients/original/RallyUp.png',
    alt: 'RallyUp',
    imgClass: 'h-7 w-auto',
    caseStudyHref: '/our-work/rallyup',
  },
  {
    name: 'Everhope Oncology',
    src: '/images/clients/original/Everhope.png',
    alt: 'Everhope Oncology',
    imgClass: 'h-8 w-auto',
    caseStudyHref: '/our-work/everhope-oncology',
  },
  {
    name: 'Apollo 24/7',
    src: '/images/clients/original/Apollo.png',
    alt: 'Apollo 24/7',
    imgClass: 'h-8 w-auto',
    caseStudyHref: '/our-work/apollo-24-7',
  },
  {
    name: 'CoinDCX',
    src: '/images/clients/original/CoinDCX.png',
    alt: 'CoinDCX',
    imgClass: 'h-7 w-auto',
    caseStudyHref: '/our-work/coindcx',
  },
  {
    name: 'Fi Money',
    src: '/images/clients/original/Fimoney.png',
    alt: 'Fi Money',
    imgClass: 'h-7 w-auto',
    caseStudyHref: '/our-work/fi-money',
  },
  {
    name: 'GrowthJockey',
    src: '/images/clients/original/GrowthJockey.png',
    alt: 'GrowthJockey',
    imgClass: 'h-6 w-auto',
    cardClass: 'bg-[#051C2C] rounded-lg px-3 py-1.5',
    caseStudyHref: '/our-work/growthjockey',
  },
  {
    name: 'Appinventiv',
    src: '/images/clients/original/Appinventiv.png',
    alt: 'Appinventiv',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Demand NXT',
    src: '/images/clients/original/Demand NXT.png',
    alt: 'Demand NXT',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Dentsu',
    src: '/images/clients/original/Dentsu.png',
    alt: 'Dentsu',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Drip Capital',
    src: '/images/clients/original/Dripcapital.png',
    alt: 'Drip Capital',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Hiver',
    src: '/images/clients/original/Hiver.png',
    alt: 'Hiver',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Jar',
    src: '/images/clients/original/Jar.png',
    alt: 'Jar',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'JD Institute',
    src: '/images/clients/original/JD Institute logo.jpg',
    alt: 'JD Institute of Fashion Technology',
    imgClass: 'h-9 w-auto mix-blend-multiply',
  },
  {
    name: 'Kerala Ayurveda',
    src: '/images/clients/original/Kerala Ayurveda.png',
    alt: 'Kerala Ayurveda',
    imgClass: 'h-8 w-auto',
  },
  {
    name: 'MAI Labs',
    src: '/images/clients/original/MAI Labs.png',
    alt: 'MAI Labs',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'My Pahadi Dukan',
    src: '/images/clients/original/My pahadi dukan.png',
    alt: 'My Pahadi Dukan',
    imgClass: 'h-8 w-auto',
  },
  {
    name: 'PledgeIt',
    src: '/images/clients/original/PledgeIt.png',
    alt: 'PledgeIt',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Rainmaker',
    src: '/images/clients/original/Rainmaker.png',
    alt: 'Rainmaker',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Shriram Finance',
    src: '/images/clients/original/shriramfinance.png',
    alt: 'Shriram Finance',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'Testsigma',
    src: '/images/clients/original/Testsigma.png',
    alt: 'Testsigma',
    imgClass: 'h-7 w-auto',
  },
];

export function CaseStudyClientGrid({ showHeading = true }: { showHeading?: boolean } = {}) {
  return (
    <div className="mt-8 rounded-2xl sm:rounded-[24px] bg-[#FAF7F2] border border-slate-200/70 px-6 sm:px-10 py-8 sm:py-10">
      {showHeading && (
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C2410C] text-center mb-7">
          TRUSTED BY LEADING BRANDS
        </p>
      )}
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
                <span className="inline-flex items-center rounded-md bg-writtenly-navy text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] group-hover:bg-writtenly-orange group-hover:text-white transition-colors">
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
