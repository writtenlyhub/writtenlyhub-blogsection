'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({
  items,
  defaultOpenIndex = null,
}: {
  items: FaqItem[];
  defaultOpenIndex?: number | null;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="space-y-3.5">
      {items.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-2xl bg-white border transition-all duration-200 overflow-hidden ${
              isOpen
                ? 'border-writtenly-orange/50 shadow-[0_16px_36px_-16px_rgba(234,88,12,0.22)]'
                : 'border-slate-200/90 shadow-xs hover:border-slate-300'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`w-8 h-8 rounded-xl font-display font-extrabold text-xs flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-writtenly-orange text-white'
                      : 'bg-orange-50 text-writtenly-orange'
                  }`}
                >
                  Q
                </span>
                <span className="font-display font-bold text-sm sm:text-base text-writtenly-navy">
                  {faq.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-writtenly-orange' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-0 pl-[62px] sm:pl-[70px] text-sm text-slate-600 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
