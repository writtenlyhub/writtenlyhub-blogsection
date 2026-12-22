'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CaseStudyTldrPoint } from './types';

interface CaseStudyTldrCardProps {
  label: string;
  points: CaseStudyTldrPoint[];
}

export function CaseStudyTldrCard({ label, points }: CaseStudyTldrCardProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div className="mt-9 sm:mt-10 rounded-2xl sm:rounded-[22px] bg-white border border-slate-200/80 shadow-[0_12px_36px_rgba(11,27,54,0.07)] p-5 sm:p-9">
      <div className="mb-4">
        <span className="inline-flex items-center rounded-full bg-[#FFF4EC] border border-[#FED7AA] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] shadow-2xs">
          {label}
        </span>
      </div>

      <ul className="space-y-2.5">
        {points.map((point, idx) => {
          const isActive = activeIndex === idx;
          return (
            <li key={idx}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`w-full text-left flex items-start gap-3.5 rounded-xl px-3.5 py-3 transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-[#FFF9F5] border-[#FED7AA]/90 shadow-[0_4px_14px_-4px_rgba(234,88,12,0.14)]'
                    : 'bg-transparent border-transparent hover:bg-slate-50/80'
                }`}
              >
                <span
                  className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 transition-all duration-200 ${
                    isActive
                      ? 'bg-[#EA580C] text-white shadow-sm scale-105'
                      : 'bg-slate-100 text-[#0B1B36]'
                  }`}
                  aria-hidden="true"
                >
                  {isActive ? <ArrowRight className="w-3.5 h-3.5" /> : idx + 1}
                </span>

                <span className="text-[15px] sm:text-base leading-[1.6] text-[#4B5563]">
                  <strong className="font-bold text-[#0B1B36]">{point.lead}</strong> {point.text}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
