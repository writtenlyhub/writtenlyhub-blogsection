'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ProofBarChart } from './CaseStudyProofCharts';
import type { CaseStudyProofTile } from './types';

interface CaseStudyProofTileCardProps {
  tile: CaseStudyProofTile;
  colSpanClass: string;
  showDevPreviewLayout: boolean;
}

export function CaseStudyProofTileCard({
  tile,
  colSpanClass,
  showDevPreviewLayout,
}: CaseStudyProofTileCardProps) {
  const [revealed, setRevealed] = useState(false);

  const images = tile.images || [];
  const pendingSlots = tile.pendingSlots || [];
  const hasChart = Boolean(tile.chart || tile.customChart);
  const totalVisuals = images.length + pendingSlots.length + (hasChart ? 1 : 0);
  const hasVisualArea = totalVisuals > 0;
  const isSingleFlushImage = !hasChart && images.length === 1 && pendingSlots.length === 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setRevealed((prev) => !prev);
    }
  };

  return (
    <div
      data-proof-tile="true"
      tabIndex={hasVisualArea ? 0 : undefined}
      role={hasVisualArea ? 'button' : undefined}
      aria-expanded={hasVisualArea ? revealed : undefined}
      onClick={hasVisualArea ? () => setRevealed((prev) => !prev) : undefined}
      onKeyDown={hasVisualArea ? handleKeyDown : undefined}
      className={`${colSpanClass} group relative rounded-2xl border border-slate-200/60 bg-white overflow-hidden shadow-[0_2px_12px_rgba(11,27,54,0.04)] hover:shadow-[0_10px_28px_rgba(11,27,54,0.09)] hover:border-slate-300/70 transition-all duration-300 flex flex-col justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
        hasVisualArea ? 'cursor-pointer' : ''
      }`}
    >
      {tile.customChart ? (
        tile.customChart
      ) : hasChart && tile.chart ? (
        <ProofBarChart chart={tile.chart} />
      ) : hasVisualArea && isSingleFlushImage ? (
        <div className="w-full h-full flex items-center justify-center p-2.5 bg-white">
          <Image
            src={images[0].src}
            alt={images[0].alt}
            width={images[0].width || 1024}
            height={images[0].height || 682}
            quality={95}
            sizes={
              tile.fullWidth
                ? '(max-width: 768px) 100vw, 896px'
                : '(max-width: 768px) 100vw, 540px'
            }
            loading="lazy"
            className="w-full h-auto object-contain block rounded-xl"
          />
        </div>
      ) : (
        hasVisualArea && (
          <div
            className={`w-full h-full flex-1 flex flex-col justify-center ${
              images.length > 0 ? 'p-2.5 grid gap-3 items-center bg-white' : 'bg-[#F8FAFC]'
            } ${totalVisuals > 1 && images.length > 0 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}
          >
            {images.map((img, imgIdx) => (
              <div
                key={`img-${imgIdx}`}
                className="relative rounded-xl overflow-hidden border border-slate-200/50 bg-white"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width || 1024}
                  height={img.height || 341}
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 430px"
                  loading="lazy"
                  className="w-full h-auto object-contain block"
                />
              </div>
            ))}

            {pendingSlots.map((slotLabel, sIdx) => (
              <div
                key={`slot-${sIdx}`}
                className="w-full h-full min-h-[150px] flex flex-col items-center justify-center px-6 py-6 text-center"
              >
                <span className="inline-flex items-center rounded-full bg-white border border-slate-200/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#6B7280] mb-2">
                  Asset Pending
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-[#4B5563] leading-relaxed max-w-[230px]">
                  {slotLabel.replace(/^Additional verified graph pending:\s*/i, '')}
                </span>
              </div>
            ))}
          </div>
        )
      )}

      {/* Hover-reveal caption on desktop (md+), accessible via keyboard focus & tap; always readable on mobile (<md) */}
      <div
        className={`px-5 py-3.5 transition-all duration-300 ${
          hasVisualArea
            ? `bg-white/95 md:backdrop-blur-sm border-t border-slate-200/80 md:absolute md:inset-x-0 md:bottom-0 md:z-10 ${
                revealed
                  ? 'md:opacity-100 md:translate-y-0'
                  : 'md:opacity-0 md:translate-y-2 md:pointer-events-none md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:opacity-100 md:group-focus-within:translate-y-0'
              }`
            : 'bg-white'
        }`}
      >
        <p className="text-xs sm:text-sm leading-relaxed text-[#4B5563]">
          <strong className="font-bold text-[#0B1B36]">{tile.boldPrefix}</strong> {tile.caption}
        </p>
      </div>
    </div>
  );
}
