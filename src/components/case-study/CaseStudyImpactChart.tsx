'use client';

import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { MonthlyMetricPoint } from './types';

interface CaseStudyImpactChartProps {
  primaryLabel: string;
  secondaryLabel: string;
  monthlyData?: MonthlyMetricPoint[] | null;
  summaryFallback: {
    clicksHeadline: string;
    impressionsHeadline: string;
  };
  showDevPreviewLayout?: boolean;
}

function formatAxisTick(value: number): string {
  if (value === 0) return '0';
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}K`;
  return String(value);
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    name: string;
    payload: MonthlyMetricPoint;
  }>;
  metricLabel: string;
}

function CustomTooltip({ active, payload, metricLabel }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0];

  return (
    <div className="bg-white rounded-xl shadow-[0_8px_24px_rgba(11,27,54,0.12)] px-4 py-3 border border-slate-200/80">
      <p className="text-xs font-medium text-[#4B5563] mb-1">
        {point.payload.fullLabel || point.payload.month}
      </p>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
        {metricLabel}
      </p>
      <p className="text-xl font-extrabold text-[#0B1B36] font-display">
        {point.value.toLocaleString('en-US')}
      </p>
    </div>
  );
}

export function CaseStudyImpactChart({
  primaryLabel,
  secondaryLabel,
  monthlyData,
  summaryFallback,
  showDevPreviewLayout = false,
}: CaseStudyImpactChartProps) {
  const [selectedMetric, setSelectedMetric] = useState<'clicks' | 'impressions'>('clicks');

  const hasMonthlySeries = Array.isArray(monthlyData) && monthlyData.length > 0;
  const activeLabel = selectedMetric === 'clicks' ? primaryLabel : secondaryLabel;

  return (
    <div className="w-full bg-white rounded-2xl md:rounded-[24px] p-5 sm:p-8 border border-slate-200/80 shadow-xs">
      {/* Toggle Buttons */}
      <div className="flex items-center gap-2 mb-6" role="tablist" aria-label="Search Console performance metric">
        <button
          type="button"
          role="tab"
          aria-selected={selectedMetric === 'clicks'}
          onClick={() => setSelectedMetric('clicks')}
          className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            selectedMetric === 'clicks'
              ? 'bg-white text-[#0B1B36] shadow-sm border border-slate-200/90'
              : 'bg-transparent text-[#4B5563] border border-slate-200/60 hover:text-[#0B1B36] hover:bg-slate-50'
          }`}
        >
          {primaryLabel}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={selectedMetric === 'impressions'}
          onClick={() => setSelectedMetric('impressions')}
          className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            selectedMetric === 'impressions'
              ? 'bg-white text-[#0B1B36] shadow-sm border border-slate-200/90'
              : 'bg-transparent text-[#4B5563] border border-slate-200/60 hover:text-[#0B1B36] hover:bg-slate-50'
          }`}
        >
          {secondaryLabel}
        </button>
      </div>

      {hasMonthlySeries ? (
        <div className="w-full h-[260px] sm:h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData} margin={{ top: 10, right: 16, left: 4, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }}
                tickFormatter={formatAxisTick}
                width={52}
              />
              <Tooltip
                content={<CustomTooltip metricLabel={activeLabel} />}
                cursor={{ stroke: '#D1D5DB', strokeWidth: 1, strokeDasharray: '4 4' }}
              />
              <Line
                type="monotone"
                dataKey={selectedMetric}
                name={activeLabel}
                stroke="#EA580C"
                strokeWidth={3}
                dot={{ r: 3, fill: '#EA580C', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#EA580C', stroke: '#FFFFFF', strokeWidth: 3 }}
                animationDuration={700}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div
          className={`w-full relative rounded-xl bg-slate-50/70 border border-dashed border-slate-200 px-6 text-center flex flex-col items-center justify-center ${
            showDevPreviewLayout ? 'h-[260px] sm:h-[300px]' : 'py-12'
          }`}
        >
          {showDevPreviewLayout && (
            <div className="absolute inset-x-6 inset-y-8 flex flex-col justify-between pointer-events-none" aria-hidden="true">
              <div className="border-t border-dashed border-slate-200/80 w-full" />
              <div className="border-t border-dashed border-slate-200/80 w-full" />
              <div className="border-t border-dashed border-slate-200/80 w-full" />
              <div className="border-t border-dashed border-slate-200/80 w-full" />
            </div>
          )}
          <div className="relative z-10">
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1B36] mb-2">
              {selectedMetric === 'clicks'
                ? summaryFallback.clicksHeadline
                : summaryFallback.impressionsHeadline}
            </p>
            <p className="text-xs sm:text-sm text-[#4B5563] max-w-md mx-auto">
              Awaiting monthly Google Search Console {activeLabel.toLowerCase()} CSV/JSON data from WrittenlyHub.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
