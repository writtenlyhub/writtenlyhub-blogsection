import React from 'react';

interface DoodleNoteProps {
  text: string;
  arrow?: 'left' | 'none';
  className?: string;
  highlightClassName?: string;
}

export function DoodleNote({
  text,
  arrow = 'none',
  className = '',
  highlightClassName = 'bg-[#FFE0C2]/90',
}: DoodleNoteProps) {
  return (
    <span
      className={`font-doodle relative inline-flex items-center gap-1.5 px-1 py-0.5 select-none -rotate-2 ${className}`}
    >
      {arrow === 'left' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 38 22"
          className="w-7 h-4 text-current shrink-0 mt-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M35 6C25 14 14 15 4 12" />
          <path d="M10 7L3.5 12L9.5 17.5" />
        </svg>
      )}

      {/* Left 3-ray doodle spark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 18 16"
        className="w-3.5 h-3 -mt-5 -mr-1 text-current shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      >
        <path d="M5 13L2 6" />
        <path d="M10 11L9 3" />
        <path d="M14 13L16 7" />
      </svg>

      {/* Text with pastel marker highlighter swipe behind lower half */}
      <span className="relative inline-block">
        <span
          aria-hidden="true"
          className={`absolute inset-x-[-3px] bottom-[2px] h-[46%] rounded-[3px] -z-0 ${highlightClassName}`}
        />
        <span className="relative z-10">{text}</span>
      </span>

      {/* Right 3-ray doodle spark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 18 16"
        className="w-3.5 h-3 -mt-5 -ml-1 text-current shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      >
        <path d="M4 13L2 7" />
        <path d="M8 11L9 3" />
        <path d="M13 13L16 6" />
      </svg>
    </span>
  );
}
