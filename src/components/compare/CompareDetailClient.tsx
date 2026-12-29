'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  BarChart3,
  CreditCard,
  Layers,
  Star,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { COMPARE_PAGES, type ComparePageData } from '@/data/comparePages';
import { CommonCtaStrip } from '@/components/ui/CommonCtaStrip';
import { CaseStudyClientGrid } from '@/components/case-study/CaseStudyClientGrid';

const KNOWN_BRAND_SLUGS = new Set([
  'upwork',
  'pepper-content',
  'content-whale',
  'social-panga',
]);

const HIGHLIGHT_REGEX =
  /(\$1,000 a month|3-month pilot|100K\+ daily AI mentions|1\.3M views|55K\+ sign-ups|#1 average AI rank|60%\+ revenue|unlimited revisions|Looker Studio|from day one|You own everything|4\.3|\+70% bookings|\+35% sign-ups|490 leads|100M\+ Google impressions|3M\+ organic visits|2\.5x to 25x)/gi;

function CategoryIcon({ id }: { id: string }) {
  const cls = 'w-5 h-5 shrink-0 text-[#F4772B]';
  switch (id) {
    case 'fit':
      return <Target className={cls} aria-hidden="true" />;
    case 'channels':
      return <Layers className={cls} aria-hidden="true" />;
    case 'team':
      return <Users className={cls} aria-hidden="true" />;
    case 'results':
    case 'proof':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'reporting':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'pricing':
      return <CreditCard className={cls} aria-hidden="true" />;
    default:
      return <Layers className={cls} aria-hidden="true" />;
  }
}

function StatusBadge({ type }: { type: 'check' | 'cross' }) {
  const isCheck = type === 'check';
  return (
    <span
      className={`inline-flex shrink-0 w-5 h-5 rounded-full items-center justify-center text-white mt-0.5 ${
        isCheck ? 'bg-[#45B982]' : 'bg-[#E86C6C]'
      }`}
      aria-label={isCheck ? 'Included' : 'Not included'}
    >
      {isCheck ? (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </span>
  );
}

function HighlightedCopy({ text, enabled }: { text: string; enabled: boolean }) {
  if (!enabled) return <>{text}</>;
  const parts = text.split(HIGHLIGHT_REGEX);
  return (
    <>
      {parts.map((part, i) =>
        HIGHLIGHT_REGEX.test(part) ? (
          <mark
            key={i}
            className="rounded px-1.5 py-0.5 font-bold not-italic bg-[#FFE1CC] text-[#9A3412]"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

function ComparisonValue({
  label,
  value,
  isPrimary = false,
}: {
  label: string;
  value: string;
  isPrimary?: boolean;
}) {
  const lowerLabel = label.toLowerCase();

  if (lowerLabel === 'brands' && value.includes(',')) {
    const brands = value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    return (
      <div className="flex flex-wrap gap-1.5">
        {brands.map((b) => (
          <span
            key={b}
            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-writtenly-navy shadow-2xs"
          >
            {b}
          </span>
        ))}
      </div>
    );
  }

  if (lowerLabel.includes('client rating') && /^\d+(\.\d+)?$/.test(value.trim())) {
    const score = parseFloat(value.trim());
    const fullStars = Math.round(score);
    return (
      <div className="flex items-center gap-2 flex-wrap">
        <span
          className={`font-display font-extrabold text-xl ${
            isPrimary ? 'text-[#EA580C]' : 'text-writtenly-navy'
          }`}
        >
          {value.trim()}
        </span>
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              className={`w-3.5 h-3.5 ${
                n <= fullStars
                  ? 'fill-[#F59E0B] text-[#F59E0B]'
                  : 'fill-slate-200 text-slate-200'
              }`}
            />
          ))}
        </div>
        <span className="text-[11px] text-slate-500">out of 5</span>
      </div>
    );
  }

  const lines = value.split('\n');
  if (lines.length > 1) {
    return (
      <ul className="space-y-1.5 text-left text-[13px] md:text-[14px] leading-snug w-full">
        {lines.map((line, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className={isPrimary ? 'text-[#F4772B] font-bold' : 'text-slate-400'}>•</span>
            <span
              className={
                isPrimary ? 'font-semibold text-writtenly-navy' : 'font-medium text-slate-600'
              }
            >
              <HighlightedCopy text={line.replace(/^[•➢]\s*/, '')} enabled={isPrimary} />
            </span>
          </li>
        ))}
      </ul>
    );
  }

  const trimmed = value.trim();
  const isCheck = trimmed === '✓' || trimmed.startsWith('✓ ');
  const isCross =
    trimmed === '✗' ||
    trimmed === '✕' ||
    trimmed === '❌' ||
    trimmed.startsWith('✗ ') ||
    trimmed.startsWith('✕ ') ||
    trimmed.startsWith('❌ ');
  const isWarn = trimmed.startsWith('⛔');

  if (trimmed === '✓') return <StatusBadge type="check" />;
  if (trimmed === '✗' || trimmed === '✕' || trimmed === '❌') return <StatusBadge type="cross" />;

  const textBody = isCheck || isCross || isWarn ? trimmed.slice(1).trim() : trimmed;

  return (
    <div className="inline-flex items-start justify-start gap-2 text-left w-full">
      {isCheck && <StatusBadge type="check" />}
      {isCross && <StatusBadge type="cross" />}
      {isWarn && <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />}
      <span
        className={`text-[13px] md:text-[14px] leading-snug ${
          isPrimary ? 'font-semibold text-writtenly-navy' : 'font-medium text-slate-600'
        }`}
      >
        <HighlightedCopy text={textBody} enabled={isPrimary} />
      </span>
    </div>
  );
}

const testimonials = [
  {
    id: 1,
    quote:
      "Switching to WrittenlyHub completely transformed our content pipeline. We retired three fragmented tools and doubled our publishing velocity without adding headcount.",
    author: 'Sarah Jenkins',
    role: 'VP of Marketing, CloudOps Tech',
    image: '/images/bento/bento2.png',
  },
  {
    id: 2,
    quote:
      "The live SERP optimization alone is worth the investment. We've seen a 291% increase in organic traffic since migrating our entire editorial team to this unified workspace.",
    author: 'David Chen',
    role: 'Head of Content, upGrad Abroad',
    image: '/images/bento/bento1.png',
  },
  {
    id: 3,
    quote:
      'Finally, a platform that understands enterprise compliance. Our financial literacy funnels are now scaling faster and safer than ever before thanks to the built-in guardrails.',
    author: 'Michael Ross',
    role: 'CMO, FinServ Capital',
    image: '/images/bento/bento3.png',
  },
  {
    id: 4,
    quote:
      "WrittenlyHub bridges the gap between our strategists, writers, and compliance officers seamlessly. It's not just a tool, it's a completely optimized methodology.",
    author: 'Elena Rodriguez',
    role: 'Director of SEO, SaaS Growth',
    image: '/images/bento/bento4.png',
  },
];

export function CompareDetailClient({ data }: { data: ComparePageData }) {
  const isKnownBrand = KNOWN_BRAND_SLUGS.has(data.slug);
  const [annualSpend, setAnnualSpend] = useState('10000');
  const [avgProject, setAvgProject] = useState('100');
  const [estimatedSavings, setEstimatedSavings] = useState<number | null>(null);

  const otherPages = COMPARE_PAGES.filter((p) => p.slug !== data.slug);

  const handleCalculate = () => {
    const parsedSpend = Number(annualSpend.replace(/[^0-9.]/g, '')) || 0;
    const parsedProj = Number(avgProject.replace(/[^0-9.]/g, '')) || 0;
    const overhead = Math.round(parsedSpend * 0.2 + parsedProj * 1.5);
    setEstimatedSavings(overhead > 0 ? overhead : 2150);
  };

  const ratingRow = data.sideBySide.categories
    .flatMap((c) => c.rows)
    .find((r) => r.label.toLowerCase().includes('client rating'));
  const priceRow = data.sideBySide.categories
    .flatMap((c) => c.rows)
    .find((r) => r.label.toLowerCase().includes('starting price'));
  const commitRow = data.sideBySide.categories
    .flatMap((c) => c.rows)
    .find((r) => r.label.toLowerCase().includes('commitment'));

  const compPriceShort = priceRow?.comp.split('.')[0] || 'Custom quote';
  const compCommitShort = commitRow?.comp.split(',')[0] || 'Varies';
  const compRatingShort = ratingRow ? `${ratingRow.comp} / 5` : 'Not published';

  return (
    <main className="w-full relative overflow-x-clip">
      {/* ── 01 EXISTING HERO + CONDITIONAL CALCULATOR / AT A GLANCE ── */}
      <section id="hero" className="relative py-16 lg:py-20 bg-white">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center lg:items-stretch">
            <div className="lg:col-span-7 flex flex-col lg:pt-6 pb-2">
              <div className="my-auto py-6 lg:py-8">
                <div className="mb-6 animate-fade-in-up" style={{ animationDelay: '50ms' }}>
                  <Image
                    src="/images/compare-vs.png"
                    alt={`WrittenlyHub vs ${data.shortName} Comparison`}
                    width={280}
                    height={180}
                    priority
                    className="h-28 sm:h-32 md:h-36 w-auto object-contain -ml-2"
                  />
                </div>

                <h1
                  className="text-display-lg font-display-lg text-writtenly-navy mb-4 animate-fade-in-up"
                  style={{ animationDelay: '150ms' }}
                >
                  WrittenlyHub vs. {data.heroHighlight}
                </h1>

                <p
                  className="text-body-lg font-body-lg text-on-surface-variant max-w-lg mb-6 animate-fade-in-up"
                  style={{ animationDelay: '200ms' }}
                >
                  {data.heroContext}
                </p>

                <div
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2 mb-12 animate-fade-in-up"
                  style={{ animationDelay: '300ms' }}
                >
                  <Link
                    href="/contact"
                    className="inline-flex shrink-0 items-center justify-center px-7 py-3.5 rounded-full bg-writtenly-orange hover:bg-[#e65005] text-white text-sm font-bold shadow-sm transition-colors text-center"
                  >
                    {data.heroButtonLabel}
                    <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Link>

                  <span className="hidden sm:inline-block font-['Caveat',_cursive] font-semibold text-xl sm:text-2xl text-[#0B1B36] whitespace-nowrap ml-2 shrink-0">
                    ← {data.handwrittenNote}
                  </span>
                </div>

                <div
                  className="pt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border-t border-slate-100 animate-fade-in-up"
                  style={{ animationDelay: '400ms' }}
                >
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest whitespace-nowrap">
                    Comparing
                  </p>
                  <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                    <div className="flex items-center opacity-80 hover:opacity-100 transition-opacity">
                      <img
                        src="/images/logos/bird-accent.svg"
                        alt="WrittenlyHub Icon"
                        className="h-8 sm:h-9 w-auto"
                      />
                    </div>
                    <span className="text-slate-300 font-bold text-sm">VS</span>
                    <div className="flex items-center gap-2 opacity-90">
                      <span
                        className={`w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold ${data.badgeColor}`}
                      >
                        {data.badgeLetter}
                      </span>
                      <span className="font-bold text-slate-600 text-lg sm:text-xl tracking-tight">
                        {data.comparingLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card: Calculator for Known Brands, AT A GLANCE Otherwise */}
            <div className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: '250ms' }}>
              {isKnownBrand ? (
                <div className="bg-white rounded-[20px] p-6 sm:p-7 border border-outline-variant/60 shadow-[0_12px_35px_rgba(0,27,61,0.08),0_4px_12px_rgba(0,0,0,0.03)]">
                  <h2 className="text-[22px] sm:text-[26px] font-bold text-writtenly-navy text-center leading-tight mb-6">
                    How much are you losing to {data.shortName} overhead?
                  </h2>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-[15px] font-semibold text-writtenly-navy mb-1">
                        Annual Spending Amount
                      </label>
                      <p className="text-[13px] text-slate-500 mb-2">
                        Total amount you spend on content &amp; organic channels in a year.
                      </p>
                      <div className="relative">
                        <input
                          type="text"
                          value={annualSpend}
                          onChange={(e) => setAnnualSpend(e.target.value)}
                          placeholder="e.g. 10,000"
                          className="w-full h-12 pl-4 pr-16 rounded-xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-writtenly-orange/50 focus:border-writtenly-orange text-[15px] transition-all"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-semibold text-slate-600">
                          ($) USD
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[15px] font-semibold text-writtenly-navy mb-1">
                        Average Project Size
                      </label>
                      <p className="text-[13px] text-slate-500 mb-2">
                        Optional: Helps estimate management &amp; coordination overhead.
                      </p>
                      <div className="relative">
                        <input
                          type="text"
                          value={avgProject}
                          onChange={(e) => setAvgProject(e.target.value)}
                          placeholder="e.g. 100"
                          className="w-full h-12 pl-4 pr-16 rounded-xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-writtenly-orange/50 focus:border-writtenly-orange text-[15px] transition-all"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-semibold text-slate-600">
                          ($) USD
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCalculate}
                      className="w-full py-3 rounded-full bg-writtenly-orange hover:bg-[#e65005] text-white text-[15px] font-bold transition-colors mt-2 cursor-pointer"
                    >
                      Discover what you&apos;re losing
                    </button>

                    {estimatedSavings !== null && (
                      <div className="rounded-xl bg-[#FFF0E5] border border-[#FED7AA] px-4 py-3 text-center">
                        <p className="text-xs font-semibold text-writtenly-navy">
                          Estimated annual overhead / coordination drag:
                        </p>
                        <p className="text-xl font-extrabold text-writtenly-orange mt-0.5">
                          ~${estimatedSavings.toLocaleString()} / yr
                        </p>
                      </div>
                    )}

                    <p className="text-[12px] text-slate-500 text-center mt-4 leading-relaxed">
                      Estimate reflects typical tool, coordination, and management overhead across
                      fragmented setups.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-[0_14px_38px_rgba(2,33,80,0.06)]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-4">
                    AT A GLANCE
                  </p>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 pb-5 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-xs bg-writtenly-orange shrink-0" />
                      <span className="font-display font-bold text-base text-writtenly-navy">
                        WrittenlyHub
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-writtenly-navy text-white text-[10px] font-bold flex items-center justify-center">
                      VS
                    </span>
                    <div className="flex items-center gap-2 justify-end">
                      <span className="w-2 h-2 rounded-full bg-slate-300 shrink-0" />
                      <span className="font-display font-bold text-base text-slate-600">
                        {data.shortName}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-y-4 gap-x-6 py-5 text-sm border-b border-slate-100">
                    <div>
                      <p className="text-[11px] text-slate-400 mb-0.5">Commitment</p>
                      <p className="font-display font-bold text-writtenly-orange">3-month pilot</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400 mb-0.5">Commitment</p>
                      <p className="font-display font-bold text-writtenly-navy truncate">
                        {compCommitShort}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-slate-400 mb-0.5">Starting price</p>
                      <p className="font-display font-bold text-writtenly-orange">
                        From $1,000/mo
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400 mb-0.5">Starting price</p>
                      <p className="font-display font-bold text-writtenly-navy truncate">
                        {compPriceShort}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-slate-400 mb-0.5">Client rating</p>
                      <p className="font-display font-bold text-writtenly-orange">4.3 / 5</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400 mb-0.5">Client rating</p>
                      <p className="font-display font-bold text-writtenly-navy">
                        {compRatingShort}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-slate-400 mb-0.5">Channels run end to end</p>
                      <p className="font-display font-bold text-writtenly-orange">6 of 6</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400 mb-0.5">Channels run end to end</p>
                      <p className="font-display font-bold text-writtenly-navy">Fragmented</p>
                    </div>
                  </div>

                  <a
                    href="#table"
                    className="pt-4 flex items-center justify-between text-xs font-semibold text-writtenly-navy hover:text-writtenly-orange transition-colors"
                  >
                    <span>See the full comparison</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 MASTER COMPARISON TABLE (Original Visual Header + Highlights + Jump Pills) ── */}
      <section id="table" className="py-20 bg-surface-container-lowest relative scroll-mt-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-10">
            <span className="font-label-md text-label-md text-[#F4772B] uppercase tracking-widest font-bold mb-3 block text-xs md:text-sm">
              {data.sideBySide.eyebrow}
            </span>
            <h2 className="font-display-lg text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4 text-center w-full text-writtenly-navy font-extrabold">
              WrittenlyHub vs {data.shortName}
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant font-body mt-2 max-w-xl mx-auto">
              {data.sideBySide.subheadline}
            </p>
          </div>

          <div className="relative pb-12">
            {/* Frozen Original Protruding Brand Header Cards */}
            <div className="sticky top-[74px] sm:top-[82px] z-20 grid grid-cols-1 md:grid-cols-3 items-end bg-surface-container-lowest/95 backdrop-blur-xs pt-2">
              <div className="hidden md:flex items-center justify-start pb-4 px-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Comparison Criteria
                </span>
              </div>

              {/* Col 2: WrittenlyHub Elevated Card (Soft Light Orange #FFF0E5) */}
              <div className="bg-[#FFF0E5] rounded-t-2xl md:rounded-t-3xl pt-5 pb-4 px-5 flex flex-col items-center justify-center border-t border-x border-[#E1E6EF] border-l-4 border-l-[#FE6B00] shadow-[0_-4px_16px_-6px_rgba(2,33,80,0.08)]">
                <div className="flex items-center justify-center gap-2.5">
                  <img
                    src="/images/logos/bird-accent.svg"
                    alt="WrittenlyHub Icon"
                    className="h-6 sm:h-7 w-auto"
                  />
                  <span className="text-lg sm:text-[21px] font-black tracking-tight text-writtenly-navy">
                    WrittenlyHub
                  </span>
                </div>
              </div>

              {/* Col 3: Competitor Elevated Card */}
              <div className="bg-white rounded-t-2xl md:rounded-t-3xl pt-5 pb-4 px-5 flex items-center justify-center border-t border-x border-[#E1E6EF] shadow-[0_-4px_16px_-6px_rgba(2,33,80,0.05)]">
                <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-lg border border-[#E1E6EF] bg-[#F8FAFC] shadow-xs">
                  <span className="w-5 h-5 rounded border border-[#E1E6EF] bg-white flex items-center justify-center text-slate-500 font-bold text-[10px]">
                    {data.badgeLetter}
                  </span>
                  <span className="text-sm sm:text-[16px] font-bold text-writtenly-navy tracking-tight">
                    {data.shortName}
                  </span>
                </div>
              </div>
            </div>

            {/* Table Container with Navy Category Bars */}
            <div className="border border-[#E1E6EF] rounded-b-2xl md:rounded-b-3xl md:rounded-tl-2xl overflow-hidden shadow-sm bg-white">
              {data.sideBySide.categories.map((category, index) => {
                const cleanTitle = category.title.replace(/^[A-F]\.\s*/, '');
                return (
                  <div
                    key={category.id}
                    id={`cat-${category.id}`}
                    className="flex flex-col scroll-mt-36"
                  >
                    {/* Navy Category Header Bar with Contextual Icon */}
                    <div
                      className={`px-4 py-3.5 md:px-5 md:py-4 bg-writtenly-navy text-white flex items-center ${
                        index === 0 ? 'md:rounded-tl-2xl' : ''
                      }`}
                    >
                      <h3 className="text-sm md:text-[16px] font-bold flex items-center gap-2.5 text-white">
                        <CategoryIcon id={category.id} />
                        {cleanTitle}
                      </h3>
                    </div>

                    {/* Top-Aligned Comparison Rows */}
                    <div className="flex flex-col">
                      {category.rows.map((row, fIdx) => (
                        <div
                          key={fIdx}
                          className="grid grid-cols-1 md:grid-cols-3 border-t border-[#E1E6EF]"
                        >
                          <div className="p-4 md:p-5 bg-white flex flex-col items-start justify-start border-b md:border-b-0 md:border-r border-[#E1E6EF]">
                            <div className="text-[13px] md:text-[14px] text-writtenly-navy font-semibold">
                              {row.label}
                            </div>
                          </div>

                          <div className="p-4 md:p-5 bg-[#FFF0E5] border-b md:border-b-0 md:border-r border-[#E1E6EF] border-l-4 border-l-[#FE6B00] flex flex-col items-start justify-start gap-1.5">
                            <span className="md:hidden text-[11px] font-bold uppercase tracking-wider text-[#F4772B]">
                              WrittenlyHub
                            </span>
                            <ComparisonValue label={row.label} value={row.wh} isPrimary />
                          </div>

                          <div className="p-4 md:p-5 bg-white flex flex-col items-start justify-start gap-1.5">
                            <span className="md:hidden text-[11px] font-bold uppercase tracking-wider text-slate-400">
                              {data.shortName}
                            </span>
                            <ComparisonValue label={row.label} value={row.comp} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 EXISTING PRODUCT EXPERIENCE / THE DIFFERENCE BENTO ── */}
      <section id="ui-preview" className="bg-white py-16 md:py-24">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col items-center text-center">
              <span className="font-label-md text-label-md text-secondary-container uppercase tracking-widest font-bold mb-4 block">
                {data.difference.eyebrow}
              </span>
              <h2 className="font-display-lg text-[28px] sm:text-[34px] lg:text-[38px] leading-tight mb-6 text-center max-w-3xl text-writtenly-navy font-extrabold">
                {data.difference.heading}
              </h2>
              <p className="text-on-surface-variant font-body text-lg max-w-3xl mx-auto leading-relaxed mt-2">
                {data.difference.context}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[200px] mt-8">
              <div className="md:col-span-2 relative bg-white rounded-3xl shadow-lg border border-border-subtle overflow-hidden group">
                <Image
                  src="/images/bento/bento1.png"
                  alt="Strategic Approach Visual"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="md:col-span-1 md:row-span-2 relative bg-white rounded-3xl shadow-lg border border-border-subtle overflow-hidden group">
                <Image
                  src="/images/bento/bento2.png"
                  alt="Strategy Execution Visual"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="md:col-span-1 relative bg-white rounded-3xl shadow-lg border border-border-subtle overflow-hidden group">
                <Image
                  src="/images/bento/bento3.png"
                  alt="High-Intent Mapping Visual"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="md:col-span-1 relative bg-white rounded-3xl shadow-lg border border-border-subtle overflow-hidden group">
                <Image
                  src="/images/bento/bento4.png"
                  alt="Content Ecosystem Visual"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 EXISTING CLIENT RESULTS (COMPACT) ── */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col items-center text-center mb-8">
            <span className="font-label-md text-label-md text-secondary-container uppercase tracking-widest font-bold mb-2.5 block">
              {data.results.eyebrow}
            </span>
            <h2 className="font-display-lg text-[26px] sm:text-[32px] leading-tight mb-3 text-center text-writtenly-navy font-extrabold">
              {data.results.heading}
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant font-body max-w-2xl mx-auto">
              {data.results.context}
            </p>
            <Link
              href="/our-work"
              className="mt-4 text-xs sm:text-sm font-bold text-writtenly-orange hover:text-writtenly-orange-hover flex items-center gap-1"
            >
              {data.results.ctaLabel} →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            <Link href="/our-work/upgrad-study-abroad" className="group flex flex-col h-full">
              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface-variant relative mb-3.5 border border-slate-200/70">
                <Image
                  src="/images/case-studies/upgrad-study-abroad/thumbnail.jpg"
                  alt="upGrad Study Abroad Case Study"
                  fill
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
              </div>
              <div className="flex flex-col flex-1 px-0.5">
                <div className="font-body-sm text-[11px] text-on-surface-variant/70 mb-1.5 font-semibold uppercase tracking-wider">
                  EdTech • Content at Scale
                </div>
                <h3 className="font-headline-md text-[16px] sm:text-[17px] leading-[1.35] font-bold text-writtenly-navy tracking-tight mb-1.5 group-hover:text-writtenly-orange transition-colors">
                  1.2M+ monthly organic visits for upGrad Study Abroad
                </h3>
                <p className="text-[13px] text-on-surface-variant font-body leading-relaxed line-clamp-2">
                  Scaled high-intent topical authority clusters, growing organic traffic from 843K to
                  1.2M+ visits a month.
                </p>
              </div>
            </Link>

            <Link href="/our-work/fi-money" className="group flex flex-col h-full">
              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface-variant relative mb-3.5 border border-slate-200/70">
                <Image
                  src="/images/case-studies/fi-money/thumbnail.jpg"
                  alt="Fi Money Case Study"
                  fill
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
              </div>
              <div className="flex flex-col flex-1 px-0.5">
                <div className="font-body-sm text-[11px] text-on-surface-variant/70 mb-1.5 font-semibold uppercase tracking-wider">
                  FinTech • SEO
                </div>
                <h3 className="font-headline-md text-[16px] sm:text-[17px] leading-[1.35] font-bold text-writtenly-navy tracking-tight mb-1.5 group-hover:text-writtenly-orange transition-colors">
                  +41% organic traffic in 120 days for Fi Money
                </h3>
                <p className="text-[13px] text-on-surface-variant font-body leading-relaxed line-clamp-2">
                  Taught personal finance to speak Gen Z and grew Fi Money&apos;s organic visits from
                  363K to 513K in 120 days.
                </p>
              </div>
            </Link>

            <Link href="/our-work/everhope-oncology" className="group flex flex-col h-full">
              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface-variant relative mb-3.5 border border-slate-200/70">
                <Image
                  src="/images/case-studies/everhope-oncology/thumbnail.jpg"
                  alt="Everhope Oncology Case Study"
                  fill
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
              </div>
              <div className="flex flex-col flex-1 px-0.5">
                <div className="font-body-sm text-[11px] text-on-surface-variant/70 mb-1.5 font-semibold uppercase tracking-wider">
                  Healthcare • Bilingual &amp; Compliance
                </div>
                <h3 className="font-headline-md text-[16px] sm:text-[17px] leading-[1.35] font-bold text-writtenly-navy tracking-tight mb-1.5 group-hover:text-writtenly-orange transition-colors">
                  0 to 423K+ Google clicks for Everhope Oncology
                </h3>
                <p className="text-[13px] text-on-surface-variant font-body leading-relaxed line-clamp-2">
                  Built a doctor-approved English and Hindi content engine in Google&apos;s strictest
                  YMYL category.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 05 EXISTING TESTIMONIAL MARQUEE ── */}
      <section className="py-20 md:py-28 bg-slate-50 border-y border-slate-200/60 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-writtenly-orange/[0.03] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-writtenly-navy/[0.04] rounded-full blur-3xl pointer-events-none" />

        <style
          dangerouslySetInnerHTML={{
            __html: `
      @keyframes marquee {
        0% { transform: translateX(0%); }
        100% { transform: translateX(-50%); }
      }
      .animate-marquee {
        animation: marquee 50s linear infinite;
      }
      .animate-marquee:hover {
        animation-play-state: paused;
      }
    `,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-14 relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-writtenly-navy/[0.03] border border-writtenly-navy/[0.06] text-[11px] font-bold text-writtenly-navy uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-writtenly-orange" />
            {data.customerStory.eyebrow}
          </span>
          <h2 className="font-display-lg text-[28px] sm:text-[34px] lg:text-[38px] leading-tight mb-6 text-center w-full text-writtenly-navy font-extrabold">
            {data.customerStory.heading}
          </h2>
        </div>

        <div className="flex overflow-hidden relative z-10 w-full group [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] pb-8 pt-4">
          <div className="flex w-max animate-marquee">
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex gap-4 md:gap-6 pr-4 md:pr-6">
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="w-[360px] md:w-[420px] shrink-0 bg-white rounded-3xl p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
                  >
                    <div className="flex flex-col h-full">
                      <div className="flex gap-1 text-[#fdb022] mb-5">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-[18px] h-[18px]"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                        ))}
                      </div>

                      <p className="text-[15px] md:text-[16px] leading-[1.65] text-slate-700 font-normal mb-8">
                        {testimonial.quote}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 mt-auto">
                      <div className="w-11 h-11 rounded-full overflow-hidden relative shrink-0 border-[2px] border-[#fdb022]">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.author}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col text-left">
                        <div className="font-medium text-slate-900 text-[14px] leading-tight">
                          {testimonial.author}
                        </div>
                        <div className="text-[13px] font-normal text-slate-500 mt-0.5 line-clamp-1">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 06 STILL COMPARING? SECTION (Structure from Doc, WrittenlyHub Theme) ── */}
      <section className="py-16 md:py-20 bg-[#F4F4F0]">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#55554F] mb-3">
                <span className="w-2 h-2 bg-writtenly-orange inline-block" />
                <span>{data.otherComparisons.eyebrow}</span>
              </div>
              <h2 className="font-display font-extrabold text-[26px] sm:text-[32px] leading-[1.12] text-writtenly-navy">
                {data.otherComparisons.heading}
              </h2>
              <p className="text-sm text-[#4B5563] mt-3 leading-relaxed">
                {data.otherComparisons.context}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {otherPages.map((comp) => (
                <Link
                  key={comp.slug}
                  href={`/compare/${comp.slug}`}
                  className="group rounded-2xl bg-white border border-[#E6E6DF] px-5 py-4 flex items-center justify-between hover:border-writtenly-orange transition-colors shadow-2xs"
                >
                  <div>
                    <p className="text-[11px] text-slate-500">WrittenlyHub vs</p>
                    <p className="font-display font-bold text-base text-writtenly-navy group-hover:text-writtenly-orange transition-colors">
                      {comp.name}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-writtenly-orange transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 07 LOGO BLOCK ── */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C2410C] text-center mb-6">
            TRUSTED BY LEADING BRANDS
          </p>
          <CaseStudyClientGrid />
        </div>
      </section>

      {/* ── 08 COMMON CTA STRIP ── */}
      <CommonCtaStrip
        heading={data.finalCta.heading}
        subtext={data.finalCta.context}
        buttonLabel={data.heroButtonLabel}
      />
    </main>
  );
}
