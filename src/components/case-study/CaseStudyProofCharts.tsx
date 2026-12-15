import React from 'react';
import type {
  CaseStudyBarChartData,
  CaseStudyGroupedIntentChart,
  CaseStudyHeroLaptopChart,
} from './types';

export function ProofBarChart({ chart }: { chart: CaseStudyBarChartData }) {
  if (chart.variant === 'horizontal-two-bar') {
    return (
      <div className="w-full px-5 sm:px-6 pt-6 pb-5 bg-white flex-1 flex flex-col justify-center">
        <div className="space-y-3.5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-[#4B5563] w-10 shrink-0">
              {chart.beforeLabel}
            </span>
            <div className="flex-1 h-7 rounded-lg bg-[#F1F5F9] overflow-hidden flex items-center px-3">
              <span className="text-xs font-semibold text-[#64748B]">
                {chart.beforeValueLabel}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-[#0B1B36] w-10 shrink-0">
              {chart.afterLabel}
            </span>
            <div className="flex-1 h-7 rounded-lg bg-[#F1F5F9] overflow-hidden">
              <div
                className="h-full rounded-lg bg-[#EA580C] flex items-center px-3"
                style={{ width: `${chart.afterHeightPct ?? 92}%` }}
              >
                <span className="text-xs font-bold text-white whitespace-nowrap">
                  {chart.afterValueLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
        {chart.note && (
          <p className="text-[11px] text-[#6B7280] mt-4 leading-snug">{chart.note}</p>
        )}
      </div>
    );
  }

  const beforeH = chart.beforeHeightPct ?? 45;
  const afterH = chart.afterHeightPct ?? 88;

  return (
    <div className="w-full px-5 sm:px-6 pt-6 pb-4 bg-white flex-1 flex flex-col justify-end">
      {chart.legendLabel && (
        <div className="flex items-center gap-1.5 text-[11px] text-[#4B5563] mb-3">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#EA580C] inline-block" />
          <span>{chart.legendLabel}</span>
        </div>
      )}

      <div className="relative flex items-end justify-center gap-8 sm:gap-12 h-[165px] border-b border-slate-200/80 pb-0">
        {/* Before bar */}
        <div className="flex flex-col items-center justify-end h-full w-16 sm:w-20">
          <span className="text-xs sm:text-[13px] font-bold text-[#0B1B36] mb-1.5">
            {chart.beforeValueLabel}
          </span>
          {chart.variant === 'stacked-two-bar' ? (
            <div
              className="w-full rounded-t-md bg-[#CBD5E1] overflow-hidden flex flex-col justify-end"
              style={{ height: `${beforeH}%` }}
            >
              <div
                className="w-full bg-[#EA580C]"
                style={{ height: `${chart.beforeSegmentPct ?? 18}%` }}
              />
            </div>
          ) : (
            <div
              className="w-full rounded-t-md bg-[#CBD5E1]"
              style={{ height: `${beforeH}%` }}
            />
          )}
        </div>

        {/* Growth badge in the middle */}
        {chart.growthBadge && (
          <div className="self-center mb-4">
            <span className="text-xs sm:text-sm font-extrabold text-[#EA580C]">
              {chart.growthBadge}
            </span>
          </div>
        )}

        {/* After bar */}
        <div className="flex flex-col items-center justify-end h-full w-16 sm:w-20">
          <span className="text-xs sm:text-[13px] font-bold text-[#0B1B36] mb-1.5">
            {chart.afterValueLabel}
          </span>
          {chart.variant === 'stacked-two-bar' ? (
            <div
              className="w-full rounded-t-md bg-[#CBD5E1] overflow-hidden flex flex-col justify-end"
              style={{ height: `${afterH}%` }}
            >
              <div
                className="w-full bg-[#EA580C]"
                style={{ height: `${chart.afterSegmentPct ?? 14}%` }}
              />
            </div>
          ) : (
            <div
              className="w-full rounded-t-md bg-[#EA580C]"
              style={{ height: `${afterH}%` }}
            />
          )}
        </div>
      </div>

      {/* X-axis labels */}
      <div className="flex items-center justify-center gap-8 sm:gap-12 pt-2">
        <span className="w-16 sm:w-20 text-center text-[11px] font-medium text-[#6B7280]">
          {chart.beforeLabel}
        </span>
        {chart.growthBadge && <span className="w-8" />}
        <span className="w-16 sm:w-20 text-center text-[11px] font-medium text-[#6B7280]">
          {chart.afterLabel}
        </span>
      </div>
    </div>
  );
}

export function HeroLaptopChart({ data }: { data: CaseStudyHeroLaptopChart }) {
  return (
    <div className="w-full max-w-[540px] flex flex-col items-center">
      {/* Laptop screen frame */}
      <div className="w-full rounded-t-2xl border-[6px] border-[#1E293B] bg-white p-4 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between gap-2 mb-4">
          <p className="text-xs sm:text-[13px] font-bold text-[#0B1B36]">{data.title}</p>
          <span className="text-[10px] sm:text-[11px] text-[#6B7280]">{data.source}</span>
        </div>

        <div className="flex items-end justify-center gap-8 sm:gap-12 h-[145px] border-b border-slate-200/80">
          <div className="flex flex-col items-center justify-end h-full w-20">
            <span className="text-xs sm:text-sm font-bold text-[#0B1B36] mb-1.5">
              {data.beforeValue}
            </span>
            <div
              className="w-full rounded-t-md bg-[#CBD5E1]"
              style={{ height: `${data.beforeHeightPct}%` }}
            />
          </div>

          <div className="self-center mb-3">
            <span className="text-xs sm:text-sm font-extrabold text-[#EA580C]">
              {data.growthLabel}
            </span>
          </div>

          <div className="flex flex-col items-center justify-end h-full w-20">
            <span className="text-xs sm:text-sm font-bold text-[#0B1B36] mb-1.5">
              {data.afterValue}
            </span>
            <div
              className="w-full rounded-t-md bg-[#EA580C]"
              style={{ height: `${data.afterHeightPct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 sm:gap-12 pt-2">
          <span className="w-20 text-center text-[11px] text-[#6B7280]">{data.beforeLabel}</span>
          <span className="w-8" />
          <span className="w-20 text-center text-[11px] text-[#6B7280]">{data.afterLabel}</span>
        </div>
      </div>

      {/* Laptop base lip */}
      <div className="w-[106%] h-3 rounded-b-xl bg-gradient-to-b from-[#334155] to-[#1E293B] shadow-md" />

      {/* White pills under laptop */}
      {data.tags.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
          {data.tags.map((tag, idx) => (
            <span
              key={idx}
              className="rounded-full bg-white px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-[#0B1B36] shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function GroupedIntentChart({ data }: { data: CaseStudyGroupedIntentChart }) {
  return (
    <div className="w-full bg-white rounded-2xl md:rounded-[24px] p-5 sm:p-8 border border-slate-200/80 shadow-xs">
      <div className="mb-6">
        <p className="text-sm font-bold text-[#0B1B36] mb-2">{data.title}</p>
        <div className="flex items-center gap-4 text-xs text-[#4B5563]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#CBD5E1]" />
            Before
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#EA580C]" />
            After
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-end h-[210px] border-b border-slate-200/80 pb-0">
        {data.groups.map((group, idx) => (
          <div key={idx} className="flex items-end justify-center gap-2 sm:gap-2.5 h-full">
            <div className="flex flex-col items-center justify-end h-full w-10 sm:w-12">
              <span className="text-[11px] font-semibold text-[#6B7280] mb-1">
                {group.beforeLabel}
              </span>
              <div
                className="w-full rounded-t-md bg-[#CBD5E1]"
                style={{ height: `${group.beforeHeightPct}%` }}
              />
            </div>
            <div className="flex flex-col items-center justify-end h-full w-10 sm:w-12">
              <span className="text-[11px] font-bold text-[#0B1B36] mb-1">
                {group.afterLabel}
              </span>
              <div
                className="w-full rounded-t-md bg-[#EA580C]"
                style={{ height: `${group.afterHeightPct}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-2.5 text-center">
        {data.groups.map((group, idx) => (
          <span key={idx} className="text-xs font-medium text-[#4B5563]">
            {group.label}
          </span>
        ))}
      </div>

      <p className="text-[11px] text-[#6B7280] mt-5">{data.source}</p>
    </div>
  );
}
