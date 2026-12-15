'use client';

import React from 'react';

interface BrandLogoItem {
  name: string;
  src: string;
  alt: string;
  imgClass?: string;
  cardClass?: string;
  showLabel?: boolean;
}

const CLIENT_LOGOS: BrandLogoItem[] = [
  {
    name: 'Zeffy',
    src: '/images/clients/zeffy.svg',
    alt: 'Zeffy',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'RallyUp',
    src: '/images/clients/rallyup.svg',
    alt: 'RallyUp',
    imgClass: 'h-7 w-auto',
  },
  {
    name: 'GrowthJockey',
    src: '/images/clients/growthjockey.svg',
    alt: 'GrowthJockey',
    imgClass: 'h-7 w-auto',
    cardClass: 'bg-[#051C2C] border-[#051C2C]',
  },
  {
    name: 'Everhope',
    src: '/images/clients/everhope.png',
    alt: 'Everhope Oncology',
    imgClass: 'h-8 w-auto',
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
  },
  {
    name: 'upGrad',
    src: '/images/clients/upgrad.svg',
    alt: 'upGrad',
    imgClass: 'h-6 w-auto',
  },
  {
    name: 'Fi Money',
    src: '/images/clients/fi-money.svg',
    alt: 'Fi Money',
    imgClass: 'h-7 w-7',
    showLabel: true,
  },
  {
    name: 'CompareTV',
    src: '/images/logos/clients/extracted/comparetv.png',
    alt: 'CompareTV',
    imgClass: 'h-8 w-auto',
  },
  {
    name: 'Digitics Media',
    src: '/images/logos/clients/extracted/digitics_media.png',
    alt: 'Digitics Media',
    imgClass: 'h-8 w-auto',
  },
  {
    name: 'Rysecamp',
    src: '/images/logos/clients/extracted/rysecamp.png',
    alt: 'Rysecamp',
    imgClass: 'h-8 w-auto',
  },
  {
    name: 'Shriram',
    src: '/images/logos/clients/extracted/shriram.png',
    alt: 'Shriram',
    imgClass: 'h-8 w-auto',
  },
  {
    name: 'StandingTableDesk',
    src: '/images/logos/clients/extracted/standingtabledesk.png',
    alt: 'StandingTableDesk',
    imgClass: 'h-8 w-auto',
  },
];

interface ClientLogoRibbonProps {
  label?: string;
  className?: string;
}

export function ClientLogoRibbon({ label, className = '' }: ClientLogoRibbonProps) {
  return (
    <div className={`w-full overflow-hidden py-2 ${className}`}>
      {label && (
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-7">
          {label}
        </p>
      )}

      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] py-3">
        <div className="flex w-max animate-marquee [animation-duration:42s] hover:[animation-play-state:paused]">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14"
              aria-hidden={loopIndex === 1}
            >
              {CLIENT_LOGOS.map((brand) => (
                <div
                  key={`${loopIndex}-${brand.name}`}
                  className={`h-11 flex items-center justify-center gap-2.5 shrink-0 transition-all duration-300 opacity-85 hover:opacity-100 ${
                    brand.cardClass ? `${brand.cardClass} px-4 py-2 rounded-xl` : ''
                  }`}
                >
                  <img
                    src={brand.src}
                    alt={brand.alt}
                    loading="lazy"
                    className={`object-contain block max-w-[150px] ${brand.imgClass || 'h-7 sm:h-8 w-auto'}`}
                  />
                  {brand.showLabel && (
                    <span className="font-display font-bold text-[15px] tracking-tight text-writtenly-navy whitespace-nowrap">
                      {brand.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
