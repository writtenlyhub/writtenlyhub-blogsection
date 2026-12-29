'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import type { CaseStudyExecutionStep, CaseStudyHighlightedSegment } from './types';

interface CaseStudyExecutionSectionProps {
  eyebrow: string;
  headingSegments: CaseStudyHighlightedSegment[];
  steps: CaseStudyExecutionStep[];
  footnote?: string;
  showDevPreviewLayout?: boolean;
}

export function CaseStudyExecutionSection({
  eyebrow,
  headingSegments,
  steps,
  footnote,
  showDevPreviewLayout = false,
}: CaseStudyExecutionSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-10 sm:py-14 border-t border-slate-200/70">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="w-full lg:w-[38%] lg:sticky lg:top-28 flex flex-col gap-5 shrink-0">
            <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#C2410C]">
              <span className="w-2 h-2 bg-[#EA580C] inline-block shrink-0" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>

            <h2 className="font-display font-extrabold text-[28px] sm:text-[34px] leading-[1.12] tracking-tight text-[#0B1B36]">
              {headingSegments.map((seg, idx) =>
                seg.orange ? (
                  <span key={idx} className="text-[#EA580C]">
                    {seg.text}
                  </span>
                ) : (
                  <React.Fragment key={idx}>{seg.text}</React.Fragment>
                )
              )}
            </h2>

            <div className="flex gap-2 mt-1">
              {steps.map((step, i) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Highlight step ${step.number}`}
                  className={`w-9 h-[3px] transition-colors cursor-pointer ${
                    activeIndex === i ? 'bg-[#EA580C]' : 'bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Stacked Numbered Steps */}
          <div className="w-full lg:w-[62%] flex flex-col">
            {steps.map((step, i) => {
              const isActive = activeIndex === i;
              const hasImage = Boolean(step.image?.src);

              return (
                <div
                  key={step.number}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => setActiveIndex(i)}
                  className={`flex flex-col sm:flex-row gap-3 sm:gap-7 cursor-pointer transition-colors ${
                    i === 0
                      ? 'pb-9 sm:pb-10'
                      : i === steps.length - 1
                        ? 'pt-9 sm:pt-10 border-t border-slate-200/80'
                        : 'py-9 sm:py-10 border-t border-slate-200/80'
                  }`}
                >
                  <div
                    className={`font-display text-[44px] sm:text-[54px] font-bold leading-none sm:w-20 shrink-0 transition-colors tabular-nums ${
                      isActive ? 'text-[#EA580C]' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {step.number}
                  </div>

                  <div className="flex-1 flex flex-col gap-2.5">
                    <h3
                      className={`font-display text-[20px] sm:text-[24px] font-bold leading-snug tracking-tight transition-colors ${
                        isActive ? 'text-[#0B1B36]' : 'text-[#4B5563]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-[15px] leading-[1.65] transition-colors ${
                        isActive ? 'text-[#374151]' : 'text-[#6B7280]'
                      }`}
                    >
                      {step.body}
                    </p>

                    {step.customVisual ? (
                      <div className="mt-4">{step.customVisual}</div>
                    ) : hasImage && step.image ? (
                      <div className="mt-4 rounded-2xl overflow-hidden border border-slate-200/70 bg-white shadow-[0_4px_20px_rgba(11,27,54,0.04)]">
                        <Image
                          src={step.image.src}
                          alt={step.image.alt}
                          width={step.image.width || 1000}
                          height={step.image.height || 660}
                          quality={95}
                          sizes="(max-width: 768px) 100vw, 540px"
                          loading="lazy"
                          className="w-full h-auto object-contain block"
                        />
                      </div>
                    ) : (
                      showDevPreviewLayout &&
                      step.pendingSlot && (
                        <div className="mt-3 rounded-xl border border-dashed border-slate-300/80 bg-[#F7F5F0] py-4 px-5 text-xs text-[#6B7280]">
                          {step.pendingSlot}
                        </div>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {footnote && (
          <p className="text-center text-[11px] text-[#6B7280] mt-8">{footnote}</p>
        )}
      </div>
    </section>
  );
}
