'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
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
import { DoodleNote } from '@/components/ui/DoodleNote';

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

function StatusBadge({ type }: { type: 'check' | 'cross' | 'warn' }) {
  const styles = {
    check:
      'text-[#15803D] bg-gradient-to-br from-[#DCFCE7]/95 via-[#ECFDF5]/85 to-[#BBF7D0]/65 border-[#86EFAC]/80 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.95),0_2px_6px_-1px_rgba(21,128,61,0.18)]',
    cross:
      'text-[#B91C1C] bg-gradient-to-br from-[#FEE2E2]/95 via-[#FEF2F2]/85 to-[#FECACA]/65 border-[#FCA5A5]/80 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.95),0_2px_6px_-1px_rgba(185,28,28,0.16)]',
    warn:
      'text-[#B45309] bg-gradient-to-br from-[#FEF3C7]/95 via-[#FFFBEB]/85 to-[#FDE68A]/65 border-[#FCD34D]/80 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.95),0_2px_6px_-1px_rgba(180,83,9,0.16)]',
  };

  const labels = {
    check: 'Included',
    cross: 'Not included',
    warn: 'Partial or limited',
  };

  return (
    <span
      className={`inline-flex shrink-0 w-[19px] h-[19px] rounded-full items-center justify-center backdrop-blur-md border mt-0.5 ${styles[type]}`}
      aria-label={labels[type]}
    >
      {type === 'check' && (
        <svg
          className="w-[11px] h-[11px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
      )}
      {type === 'cross' && (
        <svg
          className="w-[11px] h-[11px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      )}
      {type === 'warn' && (
        <svg
          className="w-[11px] h-[11px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 7v6" />
          <path d="M12 17h.01" />
        </svg>
      )}
    </span>
  );
}

function HighlightedCopy({ text, enabled }: { text: string; enabled: boolean }) {
  if (!enabled) return <>{text}</>;

  // Bold the lead-in sentence/clause (up to first ". " or ": ") like the reference template
  const leadMatch = text.match(/^([^.:]{4,95}[.:])\s+(.+)$/);
  if (leadMatch) {
    return (
      <>
        <strong className="font-semibold text-writtenly-navy">{leadMatch[1]}</strong>{' '}
        <span className="font-normal text-slate-600">{leadMatch[2]}</span>
      </>
    );
  }

  const parts = text.split(HIGHLIGHT_REGEX);
  return (
    <>
      {parts.map((part, i) =>
        HIGHLIGHT_REGEX.test(part) ? (
          <mark
            key={i}
            className="rounded px-1.5 py-0.5 font-semibold not-italic bg-[#FFE1CC] text-[#9A3412]"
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
    const isStatsRow =
      lowerLabel.includes('proven') ||
      lowerLabel.includes('result') ||
      lowerLabel.includes('metric');

    if (isStatsRow) {
      return (
        <div className="space-y-3 text-left w-full">
          {lines.map((rawLine, i) => {
            const cleanLine = rawLine.replace(/^[•➢]\s*/, '').trim();
            const leadingMatch = cleanLine.match(/^([+#]?\d+(?:\.\d+)?[KkMmXx%+]*)\s+(.+)$/);
            const inlineMatch = !leadingMatch
              ? cleanLine.match(/^(.*?)\s+([+#]?\d+(?:\.\d+)?[KkMmXx%+]+)\s+(.+)$/)
              : null;

            const metric = leadingMatch
              ? leadingMatch[1]
              : inlineMatch
                ? inlineMatch[2]
                : null;
            const desc = leadingMatch
              ? leadingMatch[2]
              : inlineMatch
                ? inlineMatch[1].toLowerCase().includes('organic')
                  ? `of ${inlineMatch[3].replace(/^revenue/i, 'revenue from organic')}`
                  : `${inlineMatch[1]} ${inlineMatch[3]}`
                : null;

            if (metric && desc) {
              return (
                <div
                  key={i}
                  className="grid grid-cols-[68px_1fr] items-baseline gap-x-3 leading-snug"
                >
                  <span
                    className={`text-[18px] md:text-[19px] font-extrabold tracking-tight tabular-nums ${
                      isPrimary ? 'text-[#EA580C]' : 'text-writtenly-navy'
                    }`}
                  >
                    {metric}
                  </span>
                  <span className="text-[13px] md:text-[13.5px] text-slate-600 font-normal">
                    {desc}
                  </span>
                </div>
              );
            }
            return (
              <div
                key={i}
                className={`text-[13px] md:text-[13.5px] leading-snug ${
                  isPrimary ? 'font-normal text-writtenly-navy' : 'font-normal text-slate-600'
                }`}
              >
                <HighlightedCopy text={cleanLine} enabled={isPrimary} />
              </div>
            );
          })}
        </div>
      );
    }

    return (
      <ul className="space-y-1.5 text-left text-[13px] md:text-[14px] leading-snug w-full">
        {lines.map((line, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className={isPrimary ? 'text-[#F4772B] font-bold' : 'text-slate-400'}>•</span>
            <span
              className={
                isPrimary ? 'font-normal text-writtenly-navy' : 'font-normal text-slate-600'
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
      {isWarn && <StatusBadge type="warn" />}
      <span
        className={`text-[13px] md:text-[14px] leading-snug ${
          isPrimary ? 'font-normal text-writtenly-navy' : 'font-normal text-slate-600'
        }`}
      >
        <HighlightedCopy text={textBody} enabled={isPrimary} />
      </span>
    </div>
  );
}

const BENTO_TESTIMONIAL_SLIDES = [
  {
    featured: {
      quote:
        "“WrittenlyHub didn't just write content. They worked out what our buyers were asking, and made sure we were the answer, on Google and in ChatGPT.”",
      name: 'Ira Menon',
      role: 'VP Marketing, Stackwise',
      initials: 'IM',
      result: 'Result: 6x organic traffic',
    },
    secondary: [
      {
        quote: '“The first agency that reported on pipeline, not pageviews.”',
        author: 'Rohan Das',
        role: 'Head of Growth, Ledgerline',
      },
      {
        quote:
          '“Their writers actually understood our product. Our engineers stopped rewriting drafts.”',
        author: 'Sara Joseph',
        role: 'Director of Content, Orbitly',
      },
    ],
  },
  {
    featured: {
      quote:
        '“Our comparison and integration pages now close deals before our AEs even get on the first discovery call.”',
      name: 'Rohan Das',
      role: 'Head of Growth, Ledgerline',
      initials: 'RD',
      result: 'Result: +212% non-brand clicks',
    },
    secondary: [
      {
        quote:
          '“We went from zero AI citations to being the top recommended tool in our category in 90 days.”',
        author: 'Meera Nair',
        role: 'Co-founder, MetricFlow',
      },
      {
        quote:
          '“WrittenlyHub feels like an embedded SaaS growth squad, not an outsourced content vendor.”',
        author: 'Ira Menon',
        role: 'VP Marketing, Stackwise',
      },
    ],
  },
  {
    featured: {
      quote:
        '“They restructured our entire blog around high-intent buyer questions and turned organic into our #1 demo channel.”',
      name: 'Sara Joseph',
      role: 'Director of Content, Orbitly',
      initials: 'SJ',
      result: 'Result: 38% of demos from organic',
    },
    secondary: [
      {
        quote:
          '“Every piece ships with real product context—zero fluff, zero generic AI phrasing.”',
        author: 'Kabir Verma',
        role: 'Head of Product Marketing, RelayOps',
      },
      {
        quote:
          '“Monthly reporting ties every article directly to SQLs and influenced pipeline.”',
        author: 'Rohan Das',
        role: 'Head of Growth, Ledgerline',
      },
    ],
  },
  {
    featured: {
      quote:
        '“Switching to WrittenlyHub completely transformed our content pipeline. We doubled our publishing velocity without adding headcount.”',
      name: 'Sarah Jenkins',
      role: 'VP of Marketing, CloudOps Tech',
      initials: 'SJ',
      result: 'Result: 2x publishing velocity',
    },
    secondary: [
      {
        quote:
          '“The live SERP optimization alone is worth it—we saw a 291% increase in organic traffic.”',
        author: 'David Chen',
        role: 'Head of Content, upGrad Abroad',
      },
      {
        quote:
          '“WrittenlyHub bridges our strategists, writers, and compliance reviewers seamlessly.”',
        author: 'Elena Rodriguez',
        role: 'Director of SEO, SaaS Growth',
      },
    ],
  },
  {
    featured: {
      quote:
        '“When buyers ask ChatGPT who to shortlist, our brand now shows up first—backed by clean, verifiable proof.”',
      name: 'Nadia Kulkarni',
      role: 'CMO, Pathlight',
      initials: 'NK',
      result: 'Result: 5x AI answer visibility',
    },
    secondary: [
      {
        quote:
          '“Clear editorial standards, fast turnaround, and zero hand-holding required from engineering.”',
        author: 'Sara Joseph',
        role: 'Director of Content, Orbitly',
      },
      {
        quote:
          '“Comparison pages became our #1 asset shared by sales reps in late-stage evaluations.”',
        author: 'Ira Menon',
        role: 'VP Marketing, Stackwise',
      },
    ],
  },
];

export function CompareDetailClient({ data }: { data: ComparePageData }) {
  const isKnownBrand = KNOWN_BRAND_SLUGS.has(data.slug);
  const [annualSpend, setAnnualSpend] = useState('10000');
  const [avgProject, setAvgProject] = useState('100');
  const [estimatedSavings, setEstimatedSavings] = useState<number | null>(null);
  const [isTableStuck, setIsTableStuck] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const tableWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isTestimonialPaused) return;
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % BENTO_TESTIMONIAL_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isTestimonialPaused]);

  const activeTestimonialSlide = BENTO_TESTIMONIAL_SLIDES[testimonialIdx];

  useEffect(() => {
    const updateStuck = () => {
      const el = tableWrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyTop = window.innerWidth >= 1024 ? 98 : 88;
      setIsTableStuck(rect.top <= stickyTop + 2 && rect.bottom > stickyTop + 120);
    };
    updateStuck();
    window.addEventListener('scroll', updateStuck, { passive: true });
    window.addEventListener('resize', updateStuck, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateStuck);
      window.removeEventListener('resize', updateStuck);
    };
  }, []);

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

                  <span className="hidden sm:inline-flex items-center text-[15px] sm:text-[17px] text-[#0B1B36] whitespace-nowrap ml-2 shrink-0">
                    <DoodleNote text={data.handwrittenNote} arrow="left" />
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

      {/* ── 02 MASTER COMPARISON TABLE (Grey Page, Highlighted White Table, Mirror-Morph Frozen Header) ── */}
      <section id="table" className="py-20 bg-[#F3F3F0] relative scroll-mt-28">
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

          {isTableStuck && (
            <div
              aria-hidden="true"
              className="fixed top-0 inset-x-0 h-[92px] lg:h-[102px] bg-[#F3F3F0] z-[15] pointer-events-none"
            />
          )}

          <div ref={tableWrapperRef} className="relative pb-6">
            {/* White Canvas Container */}
            <div className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_14px_44px_-12px_rgba(2,33,80,0.12)]">
              {/* Frozen Mirror-Morph Header (stays inside the white canvas, collapses rows behind it) */}
              <div className="sticky top-[88px] lg:top-[98px] z-20 pt-3 px-3 sm:px-4 bg-white/85 backdrop-blur-xl rounded-t-3xl border-b border-slate-200/80 shadow-[0_6px_20px_-10px_rgba(2,33,80,0.08)]">
                <div className="grid grid-cols-1 md:grid-cols-3 items-stretch">
                  {/* Col 1: What to compare */}
                  <div className="hidden md:flex items-end justify-start pt-4 pb-3.5 px-4">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      What to compare
                    </span>
                  </div>

                  {/* Col 2: WrittenlyHub Tinted Card Inside White Canvas */}
                  <div className="bg-[#FFF4EC]/90 backdrop-blur-xl rounded-t-2xl pt-4 pb-3.5 px-4 flex flex-col items-center justify-center border-t border-x border-[#FDE2CE]/80 shadow-[0_-2px_12px_-6px_rgba(234,88,12,0.14)]">
                    <div className="flex items-center justify-center gap-2.5">
                      <img
                        src="/images/logos/bird-accent.svg"
                        alt="WrittenlyHub Icon"
                        className="h-6 sm:h-7 w-auto"
                      />
                      <span className="text-lg sm:text-[19px] font-bold tracking-[-0.02em] text-writtenly-navy">
                        WrittenlyHub
                      </span>
                    </div>
                  </div>

                  {/* Col 3: Competitor Header */}
                  <div className="pt-4 pb-3.5 px-4 flex items-center justify-center">
                    <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-lg border border-slate-200/90 bg-slate-50/90">
                      <span className="w-5 h-5 rounded border border-slate-200 bg-white flex items-center justify-center text-slate-500 font-bold text-[10px]">
                        {data.badgeLetter}
                      </span>
                      <span className="text-sm sm:text-[16px] font-bold text-writtenly-navy tracking-tight">
                        {data.shortName}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean White Table Body Inside White Canvas */}
              <div className="px-3 sm:px-4 pb-4 rounded-b-3xl overflow-hidden">
                {data.sideBySide.categories.map((category, index) => {
                  const cleanTitle = category.title.replace(/^[A-F]\.\s*/, '');
                  return (
                    <div
                      key={category.id}
                      id={`cat-${category.id}`}
                      className="flex flex-col scroll-mt-36"
                    >
                      {/* Clean Category Heading Row (No Dark Blue Bars) */}
                      <div
                        className={`grid grid-cols-1 md:grid-cols-3 ${
                          index > 0 ? 'border-t border-slate-200/80' : ''
                        }`}
                      >
                        <div className="px-3 md:px-4 pt-7 pb-3 bg-white border-b border-slate-900/75 flex items-center gap-2.5">
                          <span className="text-writtenly-orange shrink-0">
                            <CategoryIcon id={category.id} />
                          </span>
                          <h3 className="text-[17px] md:text-[19px] font-bold text-writtenly-navy tracking-[-0.02em]">
                            {cleanTitle}
                          </h3>
                        </div>
                        <div className="hidden md:block bg-[#FFF7F1] border-x border-[#FDE2CE]/70 border-b border-b-[#F5D0B5]" />
                        <div className="hidden md:block bg-white border-b border-slate-200/80" />
                      </div>

                      {/* Top-Aligned Comparison Rows */}
                      <div className="flex flex-col">
                        {category.rows.map((row, fIdx) => (
                          <div
                            key={fIdx}
                            className={`grid grid-cols-1 md:grid-cols-3 ${
                              fIdx > 0 ? 'border-t border-slate-200/70' : ''
                            }`}
                          >
                            <div className="p-4 md:px-4 md:py-5 bg-white flex flex-col items-start justify-start border-b md:border-b-0 border-slate-200/70">
                              <div className="text-[13px] md:text-[14px] text-writtenly-navy font-semibold">
                                {row.label}
                              </div>
                            </div>

                            <div className="p-4 md:px-5 md:py-5 bg-[#FFF7F1] border-b md:border-b-0 border-x border-[#FDE2CE]/70 flex flex-col items-start justify-start gap-1.5">
                              <span className="md:hidden text-[11px] font-bold uppercase tracking-wider text-[#F4772B]">
                                WrittenlyHub
                              </span>
                              <ComparisonValue label={row.label} value={row.wh} isPrimary />
                            </div>

                            <div className="p-4 md:px-5 md:py-5 bg-white flex flex-col items-start justify-start gap-1.5">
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

      {/* ── 05 TESTIMONIAL BENTO GRID ── */}
      <section
        className="py-16 md:py-20 bg-slate-50 border-y border-slate-200/60"
        onMouseEnter={() => setIsTestimonialPaused(true)}
        onMouseLeave={() => setIsTestimonialPaused(false)}
      >
        <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-wrap justify-between items-end gap-5">
            <div>
              <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#55554F] mb-3 uppercase">
                <span className="w-2 h-2 bg-writtenly-orange inline-block" />
                {data.customerStory.eyebrow}
              </div>
              <h2 className="font-display-lg text-[28px] sm:text-[34px] lg:text-[38px] leading-tight text-writtenly-navy font-extrabold">
                {data.customerStory.heading}
              </h2>
            </div>

            <div className="flex items-center gap-3 text-[14px] text-[#44443F]">
              <span className="tabular-nums font-medium">
                {testimonialIdx + 1} / {BENTO_TESTIMONIAL_SLIDES.length}
              </span>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (prev) =>
                      (prev - 1 + BENTO_TESTIMONIAL_SLIDES.length) %
                      BENTO_TESTIMONIAL_SLIDES.length
                  )
                }
                className="w-11 h-11 rounded-full border border-[#CFCFC9] bg-white hover:border-writtenly-navy text-writtenly-navy flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev + 1) % BENTO_TESTIMONIAL_SLIDES.length)
                }
                className="w-11 h-11 rounded-full bg-writtenly-navy hover:bg-writtenly-orange text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            {/* Featured Left Quote */}
            <div className="flex-[2] basis-[500px] bg-white rounded-[24px] p-8 sm:p-11 border border-slate-200/70 shadow-xs flex flex-col gap-8">
              <p className="text-[24px] sm:text-[30px] leading-[1.25] tracking-[-0.02em] font-medium text-writtenly-navy">
                {activeTestimonialSlide.featured.quote}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-full bg-writtenly-navy text-white font-bold text-[15px] flex items-center justify-center shrink-0">
                    {activeTestimonialSlide.featured.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-writtenly-navy">
                      {activeTestimonialSlide.featured.name}
                    </div>
                    <div className="text-[14px] text-[#55554F]">
                      {activeTestimonialSlide.featured.role}
                    </div>
                  </div>
                </div>
                <span className="text-[13px] font-semibold text-writtenly-orange bg-writtenly-orange/10 px-3.5 py-2 rounded-full">
                  {activeTestimonialSlide.featured.result}
                </span>
              </div>
            </div>

            {/* Secondary Stacked Cards */}
            <div className="flex-1 basis-[300px] flex flex-col gap-6">
              {activeTestimonialSlide.secondary.map((sec) => (
                <div
                  key={sec.author}
                  className="bg-white rounded-[24px] p-7 border border-slate-200/70 shadow-xs flex flex-col gap-4 flex-1"
                >
                  <p className="text-[17px] leading-[1.5] font-medium text-writtenly-navy">
                    {sec.quote}
                  </p>
                  <div className="text-[14px] text-[#55554F] mt-auto">
                    <b className="text-writtenly-navy">{sec.author}</b> · {sec.role}
                  </div>
                </div>
              ))}
            </div>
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
