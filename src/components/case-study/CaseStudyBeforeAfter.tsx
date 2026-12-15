'use client';

import React, { useState, useRef, PointerEvent, KeyboardEvent } from 'react';
import Image from 'next/image';
import { GripVertical } from 'lucide-react';
import type { CaseStudyAssetImage, CaseStudyTableRow } from './types';

interface CaseStudyBeforeAfterProps {
  beforeLabel: string;
  afterLabel: string;
  beforeCaption: string;
  afterCaption: string;
  beforeImage?: CaseStudyAssetImage | null;
  afterImage?: CaseStudyAssetImage | null;
  beforeTable?: CaseStudyTableRow[] | null;
  afterTable?: CaseStudyTableRow[] | null;
  tableCaption?: string;
  showDevPreviewLayout?: boolean;
}

export function CaseStudyBeforeAfter({
  beforeLabel,
  afterLabel,
  beforeCaption,
  afterCaption,
  beforeImage,
  afterImage,
  beforeTable,
  afterTable,
  tableCaption,
  showDevPreviewLayout = false,
}: CaseStudyBeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = Math.max(2, Math.min((x / rect.width) * 100, 98));
    setSliderPosition(percentage);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(2, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(98, prev + 5));
    }
  };

  const hasBothImages = Boolean(beforeImage?.src && afterImage?.src);
  const hasTables = Boolean(beforeTable?.length && afterTable?.length);

  return (
    <div className="w-full">
    <div className="w-full rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_24px_rgba(11,27,54,0.05)] overflow-hidden">
      {/* Minimal Header Strip */}
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-slate-100 bg-white">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-[#0B1B36] text-xs font-bold">
          {beforeLabel}
        </span>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EA580C] text-white text-xs font-bold">
          {afterLabel}
        </span>
      </div>

      {/* Unified Comparison Stage */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Before and after comparison slider"
        aria-valuemin={2}
        aria-valuemax={98}
        aria-valuenow={Math.round(sliderPosition)}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full touch-none ${
          hasBothImages
            ? 'aspect-[2/1]'
            : hasTables
              ? 'min-h-[270px] sm:min-h-[290px]'
              : showDevPreviewLayout
                ? 'min-h-[260px] sm:min-h-[340px]'
                : 'min-h-[180px]'
        } bg-white overflow-hidden cursor-ew-resize select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EA580C]`}
      >
        {/* Base Layer: Before Image or Before Table (Left side visible by default) */}
        <div className="absolute inset-0 pointer-events-none">
          {beforeImage?.src ? (
            <Image
              src={beforeImage.src}
              alt={beforeImage.alt}
              fill
              quality={95}
              sizes="(max-width: 768px) 100vw, 896px"
              loading="lazy"
              draggable={false}
              className="object-contain pointer-events-none"
            />
          ) : (
            hasTables &&
            beforeTable && (
              <div className="w-full h-full bg-[#F8FAFC] p-5 sm:p-8 flex flex-col justify-center">
                <div className="w-full max-w-[680px] mx-auto rounded-xl bg-white border border-slate-200/80 divide-y divide-slate-100 px-5 sm:px-6 py-2 shadow-2xs">
                  {beforeTable.map((row, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between py-2.5 text-xs sm:text-sm ${
                        row.bold ? 'font-bold text-[#0B1B36]' : 'text-[#4B5563]'
                      }`}
                    >
                      <span>{row.label}</span>
                      <span className="font-bold text-[#0B1B36] tabular-nums">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>

        {/* Revealed Layer: After Image or After Table (Clipped from sliderPosition% to 100%) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
        >
          {afterImage?.src ? (
            <Image
              src={afterImage.src}
              alt={afterImage.alt}
              fill
              quality={95}
              sizes="(max-width: 768px) 100vw, 896px"
              loading="lazy"
              draggable={false}
              className="object-contain pointer-events-none"
            />
          ) : (
            hasTables &&
            afterTable && (
              <div className="w-full h-full bg-[#FFF4EC] p-5 sm:p-8 flex flex-col justify-center">
                <div className="w-full max-w-[680px] mx-auto rounded-xl bg-white border border-[#FED7AA]/70 divide-y divide-slate-100 px-5 sm:px-6 py-2 shadow-2xs">
                  {afterTable.map((row, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between py-2.5 text-xs sm:text-sm ${
                        row.bold ? 'font-bold text-[#0B1B36]' : 'text-[#4B5563]'
                      }`}
                    >
                      <span>{row.label}</span>
                      <span className="font-bold text-[#C2410C] tabular-nums">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>

        {/* Minimal Divider & Drag Handle */}
        <div
          className="absolute inset-y-0 w-0.5 bg-[#EA580C] z-20 pointer-events-none"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border-2 border-[#EA580C] text-[#EA580C] shadow-md flex items-center justify-center">
            <GripVertical className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Minimal Footer Captions */}
      {(beforeCaption || afterCaption) && (
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-t border-slate-100 bg-white">
          <span className="text-xs font-medium text-[#4B5563]">{beforeCaption}</span>
          <span className="text-xs font-medium text-[#4B5563]">{afterCaption}</span>
        </div>
      )}
    </div>
    {tableCaption && (
      <p className="text-center text-[11px] text-[#6B7280] mt-3">{tableCaption}</p>
    )}
    </div>
  );
}
