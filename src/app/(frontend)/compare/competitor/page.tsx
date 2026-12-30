import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { DoodleNote } from '@/components/ui/DoodleNote';

export const metadata: Metadata = {
  title: 'WrittenlyHub vs Competitors | Compare',
  description: 'See how WrittenlyHub compares to other content platforms.',
};

interface ComparisonFeature {
  name: string;
  wh: string;
  comp: string;
}

interface ComparisonCategory {
  id: string;
  title: string;
  features: ComparisonFeature[];
}

const comparisonData: ComparisonCategory[] = [
  {
    id: "fit",
    title: "Fit",
    features: [
      {
        name: "Built for",
        wh: "B2B SaaS, D2C, nonprofit tech",
        comp: "Enterprise brands",
      },
      {
        name: "Industries with proven results",
        wh: "SaaS, health, edtech",
        comp: "Mostly SaaS",
      },
      {
        name: "Regions served",
        wh: "India, US, Europe",
        comp: "US only",
      },
    ],
  },
  {
    id: "proof",
    title: "Proof",
    features: [
      {
        name: "Published case studies",
        wh: "[X] with real numbers",
        comp: "3, no numbers",
      },
      {
        name: "Client rating",
        wh: "[4.9 on Clutch]",
        comp: "4.6 on G2",
      },
      {
        name: "Proven AI search results",
        wh: "✓",
        comp: "✗",
      },
    ],
  },
  {
    id: "channels",
    title: "Channels under one roof",
    features: [
      {
        name: "SEO",
        wh: "✓",
        comp: "✓",
      },
      {
        name: "AI search (AEO/GEO)",
        wh: "✓",
        comp: "Add-on",
      },
      {
        name: "Social media",
        wh: "✓",
        comp: "✗",
      },
      {
        name: "Reddit and communities",
        wh: "✓",
        comp: "✗",
      },
      {
        name: "Website copy and design",
        wh: "✓",
        comp: "✗",
      },
    ],
  },
  {
    id: "team",
    title: "Who does the work",
    features: [
      {
        name: "Day-to-day team",
        wh: "Dedicated senior team",
        comp: "Account manager + freelancers",
      },
      {
        name: "Who writes",
        wh: "In-house specialists",
        comp: "Freelance network",
      },
    ],
  },
  {
    id: "reporting",
    title: "Reporting",
    features: [
      {
        name: "What's reported",
        wh: "Sign-ups and pipeline",
        comp: "Traffic and rankings",
      },
      {
        name: "AI visibility tracked",
        wh: "✓ Monthly",
        comp: "✗",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and contract",
    features: [
      {
        name: "Starting price",
        wh: "From $[X]/month",
        comp: "Custom quote",
      },
      {
        name: "Minimum commitment",
        wh: "[3] months",
        comp: "12 months",
      },
      {
        name: "Notice to leave",
        wh: "[30] days",
        comp: "90 days",
      },
      {
        name: "You own all content",
        wh: "✓",
        comp: "✓",
      },
    ],
  },
];

function StatusBadge({ type }: { type: 'check' | 'cross' }) {
  const isCheck = type === 'check';
  return (
    <span
      className={`inline-flex shrink-0 w-5 h-5 rounded-full items-center justify-center text-white ${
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

function ComparisonValue({ value, isPrimary = false }: { value: string; isPrimary?: boolean }) {
  const trimmed = value.trim();
  const isCheck = trimmed === '✓' || trimmed.startsWith('✓ ');
  const isCross = trimmed === '✗' || trimmed === '✕' || trimmed.startsWith('✗ ') || trimmed.startsWith('✕ ');

  if (trimmed === '✓') {
    return <StatusBadge type="check" />;
  }

  if (trimmed === '✗' || trimmed === '✕') {
    return <StatusBadge type="cross" />;
  }

  const label = isCheck || isCross ? trimmed.slice(1).trim() : trimmed;

  return (
    <div className="inline-flex items-center justify-center gap-2 text-center">
      {isCheck && <StatusBadge type="check" />}
      {isCross && <StatusBadge type="cross" />}
      <span
        className={`text-sm md:text-[15px] leading-snug ${
          isPrimary ? 'font-bold text-writtenly-navy' : 'font-medium text-slate-600'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

const testimonials = [
  {
    id: 1,
    quote: "Switching to WrittenlyHub completely transformed our content pipeline. We retired three fragmented tools and doubled our publishing velocity without adding headcount.",
    author: "Sarah Jenkins",
    role: "VP of Marketing, CloudOps Tech",
    image: "/images/bento/bento2.png"
  },
  {
    id: 2,
    quote: "The live SERP optimization alone is worth the investment. We've seen a 291% increase in organic traffic since migrating our entire editorial team to this unified workspace.",
    author: "David Chen",
    role: "Head of Content, upGrad Abroad",
    image: "/images/bento/bento1.png"
  },
  {
    id: 3,
    quote: "Finally, a platform that understands enterprise compliance. Our financial literacy funnels are now scaling faster and safer than ever before thanks to the built-in guardrails.",
    author: "Michael Ross",
    role: "CMO, FinServ Capital",
    image: "/images/bento/bento3.png"
  },
  {
    id: 4,
    quote: "WrittenlyHub bridges the gap between our strategists, writers, and compliance officers seamlessly. It's not just a tool, it's a completely optimized methodology.",
    author: "Elena Rodriguez",
    role: "Director of SEO, SaaS Growth",
    image: "/images/bento/bento4.png"
  }
];

export default function ComparePage() {
  return (
    <main className="w-full relative">







      <section id="hero" className="relative py-16 lg:py-20 bg-white">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center lg:items-stretch">


            <div className="lg:col-span-7 flex flex-col lg:pt-6 pb-2">



              <div className="my-auto py-6 lg:py-8">
                {/* Comparison illustration badge */}
                <div className="mb-6 animate-fade-in-up" style={{ animationDelay: '50ms' }}>
                  <Image
                    src="/images/compare-vs.png"
                    alt="WrittenlyHub vs Competitors Comparison"
                    width={280}
                    height={180}
                    priority
                    className="h-28 sm:h-32 md:h-36 w-auto object-contain -ml-2"
                  />
                </div>

                <h1 className="text-display-lg font-display-lg text-writtenly-navy mb-4 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
                  Writtenly<span className="text-writtenly-orange">Hub</span> vs [Competitor]
                </h1>

                <p className="text-body-lg font-body-lg text-on-surface-variant max-w-lg mb-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                  Compare pricing, AI workflows, collaboration, and publishing in one place.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2 mb-12 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                  <a href="#table" className="inline-flex shrink-0 items-center justify-center px-7 py-3.5 rounded-full bg-writtenly-orange hover:bg-[#e65005] text-white text-sm font-bold shadow-sm transition-colors text-center">
                    Get Started with WrittenlyHub
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                  </a>
                  
                  <span className="hidden sm:inline-flex items-center text-[15px] sm:text-[17px] text-[#0B1B36] whitespace-nowrap ml-2 shrink-0">
                    <DoodleNote text="We get booked fast" arrow="left" />
                  </span>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border-t border-slate-100 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest whitespace-nowrap">Comparing</p>
                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="flex items-center opacity-80 hover:opacity-100 transition-opacity">
                      <img src="/images/logos/bird-accent.svg" alt="WrittenlyHub Icon" className="h-8 sm:h-9 w-auto" />
                    </div>
                    <span className="text-slate-300 font-bold text-sm">VS</span>
                    <div className="flex items-center opacity-50 hover:opacity-100 transition-opacity">
                      <span className="font-bold text-slate-500 text-lg sm:text-xl tracking-tight">[Competitor Logo]</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>


            <div className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: '250ms' }}>
              <div className="bg-white rounded-[20px] p-6 sm:p-7 border border-outline-variant/60 shadow-[0_12px_35px_rgba(0,27,61,0.08),0_4px_12px_rgba(0,0,0,0.03)]">
                <h2 className="text-[22px] sm:text-[26px] font-bold text-writtenly-navy text-center leading-tight mb-6">
                  How much are you losing to <span className="text-writtenly-orange">[Competitor]</span> platform fees?
                </h2>

                <div className="space-y-5">
                  <div>
                    <label className="block text-[15px] font-semibold text-writtenly-navy mb-1">
                      Annual Spending Amount
                    </label>
                    <p className="text-[13px] text-slate-500 mb-2">
                      Total amount you spend on the platform in a year.
                    </p>
                    <div className="relative">
                      <input
                        type="text"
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
                      Optional: Helps calculate how much you lose per project.
                    </p>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. 100"
                        className="w-full h-12 pl-4 pr-16 rounded-xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-writtenly-orange/50 focus:border-writtenly-orange text-[15px] transition-all"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-semibold text-slate-600">
                        ($) USD
                      </span>
                    </div>
                  </div>

                  <button type="button" className="w-full py-3 rounded-xl bg-writtenly-orange hover:bg-[#e65005] text-white text-[15px] font-bold transition-colors mt-2">
                    Discover What You're Losing
                  </button>

                  <p className="text-[12px] text-slate-500 text-center mt-4 leading-relaxed">
                    We use standard competitor platform fees for this calculation. This doesn't include their monthly subscription or premium add-on options.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>






      <section id="table" className="py-24 bg-surface-container-lowest relative scroll-mt-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="font-label-md text-label-md text-[#F4772B] uppercase tracking-widest font-bold mb-3 block text-xs md:text-sm">
              COMPARE FEATURES
            </span>
            <h2 className="font-display-lg text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4 text-center w-full">
              <span className="text-[#F4772B] font-extrabold">WrittenlyHub</span>
              <span className="text-writtenly-navy font-bold mx-2.5 md:mx-3 text-2xl md:text-3xl opacity-80">vs</span>
              <span className="text-writtenly-navy font-extrabold">[Competitor]</span>
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant font-body mt-2 max-w-xl mx-auto">
              See how the two platforms compare across the features that matter most to your team.
            </p>
          </div>

          {/* Master Comparison Table */}
          <div className="relative pb-16">
            {/* Top Brand Logo Header Cards (protruding above the category bar) */}
            <div className="grid grid-cols-1 md:grid-cols-3 items-end">
              {/* Col 1: Empty space above Category 1 */}
              <div className="hidden md:block"></div>

              {/* Col 2: WrittenlyHub Elevated Card (Soft Light Orange #FFF0E5) */}
              <div className="bg-[#FFF0E5] rounded-t-2xl md:rounded-t-3xl pt-5 pb-4 px-5 flex items-center justify-center border-t border-x border-[#E1E6EF]">
                <div className="flex items-center justify-center gap-2.5">
                  <img src="/images/logos/bird-accent.svg" alt="WrittenlyHub Icon" className="h-6 sm:h-7 w-auto" />
                  <span className="text-lg sm:text-[21px] font-black tracking-tight text-writtenly-navy">
                    Writtenly<span className="text-[#F4772B]">Hub</span>
                  </span>
                </div>
              </div>

              {/* Col 3: Competitor Elevated Card */}
              <div className="bg-white rounded-t-2xl md:rounded-t-3xl pt-5 pb-4 px-5 flex items-center justify-center border-t border-x border-[#E1E6EF]">
                <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-lg border border-[#E1E6EF] bg-[#F8FAFC] shadow-xs">
                  <span className="w-4 h-4 rounded border border-[#E1E6EF] bg-white flex items-center justify-center text-slate-400 font-bold text-[10px]">
                    VS
                  </span>
                  <span className="text-sm sm:text-[16px] font-bold text-writtenly-navy tracking-tight">
                    [Competitor]
                  </span>
                </div>
              </div>
            </div>

            {/* Table Container */}
            <div className="border border-[#E1E6EF] rounded-b-2xl md:rounded-b-3xl md:rounded-tl-2xl overflow-hidden shadow-sm bg-white">
              {comparisonData.map((category, index) => (
                <div key={category.id} className="flex flex-col">
                  {/* Category Header Bar */}
                  <div className={`px-4 py-3.5 md:px-5 md:py-4 bg-writtenly-navy text-white flex items-center ${index === 0 ? 'md:rounded-tl-2xl' : ''}`}>
                    <h3 className="text-sm md:text-[16px] font-bold flex items-center gap-2.5 text-white">
                      <svg className="w-5 h-5 opacity-90 shrink-0 text-[#F4772B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      {category.title}
                    </h3>
                  </div>

                  {/* Table Body (Parameters) */}
                  <div className="flex flex-col">
                    {category.features.map((feature, fIdx) => (
                      <div key={fIdx} className="grid grid-cols-1 md:grid-cols-3 border-t border-[#E1E6EF]">
                        {/* Parameter Name */}
                        <div className="p-4 md:p-5 bg-white flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#E1E6EF]">
                          <div className="text-[13px] md:text-[14px] text-writtenly-navy font-semibold">
                            {feature.name}
                          </div>
                        </div>

                        {/* WrittenlyHub Value */}
                        <div className="p-4 md:p-5 bg-[#FFF0E5] border-b md:border-b-0 md:border-r border-[#E1E6EF] flex flex-col md:flex-row items-center justify-center gap-1.5">
                          <span className="md:hidden text-[11px] font-bold uppercase tracking-wider text-[#F4772B]">
                            WrittenlyHub
                          </span>
                          <ComparisonValue value={feature.wh} isPrimary />
                        </div>

                        {/* Competitor Value */}
                        <div className="p-4 md:p-5 bg-white flex flex-col md:flex-row items-center justify-center gap-1.5">
                          <span className="md:hidden text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            [Competitor]
                          </span>
                          <ComparisonValue value={feature.comp} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>





      <section id="ui-preview" className="bg-white py-16 md:py-24">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col gap-12">

            <div className="flex flex-col items-center text-center">
              <span className="font-label-md text-label-md text-secondary-container uppercase tracking-widest font-bold mb-4 block">
                MODERN PRODUCT EXPERIENCE
              </span>
              <h2 className="font-display-lg text-[28px] sm:text-[34px] lg:text-[38px] leading-tight mb-6 flex flex-row gap-3 justify-center w-full">
                <span className="text-[#fd5a0a] font-extrabold">The</span>
                <span className="text-[#001b3d] font-extrabold">Product Experience</span>
              </h2>
              <p className="text-on-surface-variant font-body text-lg max-w-3xl mx-auto leading-relaxed mt-2">
                While [Competitor] relies on fragmented screens and external browser extensions, WrittenlyHub integrates editorial composition, live SERP optimization, brand guideline enforcement, and automated publishing into a singular, fluid canvas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[200px] mt-8">
              {/* Box 1 (Spans 2 columns) */}
              <div className="md:col-span-2 relative bg-white rounded-3xl shadow-lg border border-border-subtle overflow-hidden group">
                <Image src="/images/bento/bento1.png" alt="Strategic Approach Visual" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>

              {/* Box 2 (Spans 1 column, 2 rows) */}
              <div className="md:col-span-1 md:row-span-2 relative bg-white rounded-3xl shadow-lg border border-border-subtle overflow-hidden group">
                <Image src="/images/bento/bento2.png" alt="Strategy Execution Visual" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>

              {/* Box 3 */}
              <div className="md:col-span-1 relative bg-white rounded-3xl shadow-lg border border-border-subtle overflow-hidden group">
                <Image src="/images/bento/bento3.png" alt="High-Intent Mapping Visual" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>

              {/* Box 4 */}
              <div className="md:col-span-1 relative bg-white rounded-3xl shadow-lg border border-border-subtle overflow-hidden group">
                <Image src="/images/bento/bento4.png" alt="Content Ecosystem Visual" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
          </div>
        </div>
      </section>











      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col items-center text-center mb-12">
            <span className="font-label-md text-label-md text-secondary-container uppercase tracking-widest font-bold mb-4 block">
              CASE STUDIES
            </span>
            <h2 className="font-display-lg text-[28px] sm:text-[34px] lg:text-[38px] leading-tight mb-6 flex flex-row gap-3 justify-center w-full">
              <span className="text-[#fd5a0a] font-extrabold">The</span>
              <span className="text-[#001b3d] font-extrabold">Real Results</span>
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant font-body mt-2 max-w-3xl mx-auto">
              Real verifiable growth achieved by teams using our unified methodology.
            </p>
            <a href="#demo" className="mt-6 text-sm font-bold text-writtenly-orange hover:text-writtenly-orange-hover flex items-center gap-1">
              Explore all case studies →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20 lg:px-12 xl:px-16">

            {/* Case Study 1 - Blog Style */}
            <div className="group flex flex-col cursor-pointer h-full">
              <div className="aspect-[4/3] w-full rounded-[24px] overflow-hidden bg-surface-variant relative mb-4">
                <Image
                  src="/images/bento/bento1.png"
                  alt="upGrad Abroad Case Study"
                  fill
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
              </div>

              <div className="flex flex-col flex-1 px-1 mt-1">
                <div className="font-body-sm text-[12px] text-on-surface-variant/70 mb-2 font-medium uppercase tracking-wider">
                  EdTech • Full Funnel SEO
                </div>
                <h3 className="font-headline-md text-[19px] md:text-[22px] leading-[1.35] font-black text-writtenly-navy tracking-tight mb-2 group-hover:text-writtenly-orange transition-colors">
                  Boosting digital presence and search dominance
                </h3>
                <p className="text-sm text-on-surface-variant font-body leading-relaxed line-clamp-2">
                  Scaled high-intent topical authority clusters, increasing qualified student inquiries while lowering customer acquisition costs.
                </p>
              </div>
            </div>

            {/* Case Study 2 - Blog Style */}
            <div className="group flex flex-col cursor-pointer h-full">
              <div className="aspect-[4/3] w-full rounded-[24px] overflow-hidden bg-surface-variant relative mb-4">
                <Image
                  src="/images/bento/bento2.png"
                  alt="FinServ Capital Case Study"
                  fill
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
              </div>

              <div className="flex flex-col flex-1 px-1 mt-1">
                <div className="font-body-sm text-[12px] text-on-surface-variant/70 mb-2 font-medium uppercase tracking-wider">
                  FinTech • Compliance Briefs
                </div>
                <h3 className="font-headline-md text-[19px] md:text-[22px] leading-[1.35] font-black text-writtenly-navy tracking-tight mb-2 group-hover:text-writtenly-orange transition-colors">
                  Scaling customer acquisition with financial literacy funnels
                </h3>
                <p className="text-sm text-on-surface-variant font-body leading-relaxed line-clamp-2">
                  Deployed compliant content models that doubled verified loan inquiries and built long-term borrower trust.
                </p>
              </div>
            </div>

            {/* Case Study 3 - Blog Style */}
            <div className="group flex flex-col cursor-pointer h-full">
              <div className="aspect-[4/3] w-full rounded-[24px] overflow-hidden bg-surface-variant relative mb-4">
                <Image
                  src="/images/bento/bento3.png"
                  alt="CloudOps Tech Case Study"
                  fill
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
              </div>

              <div className="flex flex-col flex-1 px-1 mt-1">
                <div className="font-body-sm text-[12px] text-on-surface-variant/70 mb-2 font-medium uppercase tracking-wider">
                  B2B SaaS • Technical Content
                </div>
                <h3 className="font-headline-md text-[19px] md:text-[22px] leading-[1.35] font-black text-writtenly-navy tracking-tight mb-2 group-hover:text-writtenly-orange transition-colors">
                  Establishing uncontested thought leadership in cloud tooling
                </h3>
                <p className="text-sm text-on-surface-variant font-body leading-relaxed line-clamp-2">
                  Developed technical benchmark whitepapers and engineering teardowns that converted developers into enterprise contracts.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 md:py-32 bg-slate-50 border-y border-slate-200/60 relative overflow-hidden">
        {/* Modern ambient gradients */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-writtenly-orange/[0.03] rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-writtenly-navy/[0.04] rounded-full blur-3xl pointer-events-none"></div>

        <style dangerouslySetInnerHTML={{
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
    `}} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-writtenly-navy/[0.03] border border-writtenly-navy/[0.06] text-[11px] font-bold text-writtenly-navy uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-writtenly-orange"></span>
            Customer Success
          </span>
          <h2 className="font-display-lg text-[28px] sm:text-[34px] lg:text-[38px] leading-tight mb-6 flex flex-row gap-3 justify-center w-full">
            <span className="text-[#fd5a0a] font-extrabold">Trusted by</span>
            <span className="text-[#001b3d] font-extrabold">top teams</span>
          </h2>
        </div>

        <div className="flex overflow-hidden relative z-10 w-full group [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] pb-8 pt-4">
          <div className="flex w-max animate-marquee">
            {/* We map twice to create the seamless infinite loop */}
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex gap-4 md:gap-6 pr-4 md:pr-6">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="w-[360px] md:w-[420px] shrink-0 bg-white rounded-3xl p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 cursor-pointer">
                    <div className="flex flex-col h-full">
                      <div className="flex gap-1 text-[#fdb022] mb-5">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
                          </svg>
                        ))}
                      </div>

                      <p className="text-[15px] md:text-[16px] leading-[1.65] text-slate-700 font-normal mb-8">
                        {testimonial.quote}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 mt-auto">
                      <div className="w-11 h-11 rounded-full overflow-hidden relative shrink-0 border-[2px] border-[#fdb022]">
                        <Image src={testimonial.image} alt={testimonial.author} fill className="object-cover" />
                      </div>
                      <div className="flex flex-col text-left">
                        <div className="font-medium text-slate-900 text-[14px] leading-tight">{testimonial.author}</div>
                        <div className="text-[13px] font-normal text-slate-500 mt-0.5 line-clamp-1">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col items-center text-center mb-10">
            <span className="font-label-md text-label-md text-secondary-container uppercase tracking-widest font-bold mb-4 block">
              ALTERNATIVE COMPARISONS
            </span>
            <h2 className="font-display-lg text-[28px] sm:text-[34px] lg:text-[38px] leading-tight mb-6 flex flex-row gap-3 justify-center w-full">
              <span className="text-[#fd5a0a] font-extrabold">The</span>
              <span className="text-[#001b3d] font-extrabold">Alternative Options</span>
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant font-body mt-2 max-w-3xl mx-auto">
              See how WrittenlyHub stacks up against specific competitors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-outline-variant/50">

            {/* Card 1 */}
            <div className="group relative bg-white transition-all duration-0 group-hover:duration-500 h-[380px] cursor-pointer p-2 sm:p-4 border-outline-variant/50 border-b sm:border-r lg:border-b-0">
              {/* Base Content */}
              <div className="absolute inset-0 p-6 flex flex-col items-center justify-center transition-all duration-0 ease-in-out group-hover:duration-[1600ms] group-hover:opacity-0 group-hover:scale-95">
                <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-500 font-extrabold flex items-center justify-center text-2xl shrink-0 transition-transform duration-0 group-hover:duration-[1600ms] group-hover:scale-110 mb-4">
                  W
                </div>
                <h4 className="text-[16px] font-bold text-writtenly-navy leading-snug text-center">Competitor A</h4>
              </div>

              {/* Hover Overlay Panel */}
              <div className="absolute inset-1 sm:inset-3 bg-writtenly-navy rounded-[24px] p-8 flex flex-col z-10 transition-all duration-0 ease-out group-hover:duration-[1600ms] [clip-path:circle(0%_at_50%_50%)] group-hover:[clip-path:circle(150%_at_50%_50%)]">
                <div className="flex flex-col h-full opacity-0 transition-all duration-0 delay-0 group-hover:duration-[1000ms] group-hover:delay-[250ms] group-hover:opacity-100">
                  <h4 className="text-[22px] font-bold text-white mb-3 tracking-tight">Competitor A</h4>

                  <p className="text-[15px] text-blue-100/70 font-body leading-relaxed">
                    A collaborative GRC risk assessment platform trusted by leading institutions.
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-widest bg-white/10 text-white px-3.5 py-2 rounded-md">Platform</span>
                    <span className="text-[11px] font-bold uppercase tracking-widest bg-white/10 text-white px-3.5 py-2 rounded-md">SAAS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative bg-white transition-all duration-0 group-hover:duration-500 h-[380px] cursor-pointer p-2 sm:p-4 border-outline-variant/50 border-b lg:border-b-0 sm:border-r-0 lg:border-r">
              {/* Base Content */}
              <div className="absolute inset-0 p-6 flex flex-col items-center justify-center transition-all duration-0 ease-in-out group-hover:duration-[1600ms] group-hover:opacity-0 group-hover:scale-95">
                <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-500 font-extrabold flex items-center justify-center text-2xl shrink-0 transition-transform duration-0 group-hover:duration-[1600ms] group-hover:scale-110 mb-4">
                  W
                </div>
                <h4 className="text-[16px] font-bold text-writtenly-navy leading-snug text-center">Competitor B</h4>
              </div>

              {/* Hover Overlay Panel */}
              <div className="absolute inset-1 sm:inset-3 bg-writtenly-navy rounded-[24px] p-8 flex flex-col z-10 transition-all duration-0 ease-out group-hover:duration-[1600ms] [clip-path:circle(0%_at_50%_50%)] group-hover:[clip-path:circle(150%_at_50%_50%)]">
                <div className="flex flex-col h-full opacity-0 transition-all duration-0 delay-0 group-hover:duration-[1000ms] group-hover:delay-[250ms] group-hover:opacity-100">
                  <h4 className="text-[22px] font-bold text-white mb-3 tracking-tight">Competitor B</h4>

                  <p className="text-[15px] text-blue-100/70 font-body leading-relaxed">
                    A collaborative GRC risk assessment platform trusted by leading institutions.
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-widest bg-white/10 text-white px-3.5 py-2 rounded-md">Platform</span>
                    <span className="text-[11px] font-bold uppercase tracking-widest bg-white/10 text-white px-3.5 py-2 rounded-md">SAAS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative bg-white transition-all duration-0 group-hover:duration-500 h-[380px] cursor-pointer p-2 sm:p-4 border-outline-variant/50 border-b sm:border-b-0 sm:border-r">
              {/* Base Content */}
              <div className="absolute inset-0 p-6 flex flex-col items-center justify-center transition-all duration-0 ease-in-out group-hover:duration-[1600ms] group-hover:opacity-0 group-hover:scale-95">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 font-extrabold flex items-center justify-center text-2xl shrink-0 transition-transform duration-0 group-hover:duration-[1600ms] group-hover:scale-110 mb-4">
                  W
                </div>
                <h4 className="text-[16px] font-bold text-writtenly-navy leading-snug text-center">Competitor C</h4>
              </div>

              {/* Hover Overlay Panel */}
              <div className="absolute inset-1 sm:inset-3 bg-writtenly-navy rounded-[24px] p-8 flex flex-col z-10 transition-all duration-0 ease-out group-hover:duration-[1600ms] [clip-path:circle(0%_at_50%_50%)] group-hover:[clip-path:circle(150%_at_50%_50%)]">
                <div className="flex flex-col h-full opacity-0 transition-all duration-0 delay-0 group-hover:duration-[1000ms] group-hover:delay-[250ms] group-hover:opacity-100">
                  <h4 className="text-[22px] font-bold text-white mb-3 tracking-tight">Competitor C</h4>

                  <p className="text-[15px] text-blue-100/70 font-body leading-relaxed">
                    A collaborative GRC risk assessment platform trusted by leading institutions.
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-widest bg-white/10 text-white px-3.5 py-2 rounded-md">Platform</span>
                    <span className="text-[11px] font-bold uppercase tracking-widest bg-white/10 text-white px-3.5 py-2 rounded-md">SAAS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="group relative bg-white transition-all duration-0 group-hover:duration-500 h-[380px] cursor-pointer p-2 sm:p-4">
              {/* Base Content */}
              <div className="absolute inset-0 p-6 flex flex-col items-center justify-center transition-all duration-0 ease-in-out group-hover:duration-[1600ms] group-hover:opacity-0 group-hover:scale-95">
                <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 font-extrabold flex items-center justify-center text-2xl shrink-0 transition-transform duration-0 group-hover:duration-[1600ms] group-hover:scale-110 mb-4">
                  W
                </div>
                <h4 className="text-[16px] font-bold text-writtenly-navy leading-snug text-center">Competitor D</h4>
              </div>

              {/* Hover Overlay Panel */}
              <div className="absolute inset-1 sm:inset-3 bg-writtenly-navy rounded-[24px] p-8 flex flex-col z-10 transition-all duration-0 ease-out group-hover:duration-[1600ms] [clip-path:circle(0%_at_50%_50%)] group-hover:[clip-path:circle(150%_at_50%_50%)]">
                <div className="flex flex-col h-full opacity-0 transition-all duration-0 delay-0 group-hover:duration-[1000ms] group-hover:delay-[250ms] group-hover:opacity-100">
                  <h4 className="text-[22px] font-bold text-white mb-3 tracking-tight">Competitor D</h4>

                  <p className="text-[15px] text-blue-100/70 font-body leading-relaxed">
                    A collaborative GRC risk assessment platform trusted by leading institutions.
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-widest bg-white/10 text-white px-3.5 py-2 rounded-md">Platform</span>
                    <span className="text-[11px] font-bold uppercase tracking-widest bg-white/10 text-white px-3.5 py-2 rounded-md">SAAS</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      <section id="cta" className="py-10 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-writtenly-navy rounded-[32px] border border-border-subtle ambient-shadow p-8 md:p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">

            {/* Subtle background glow for the banner */}
            <div className="absolute inset-0 bg-gradient-to-b from-writtenly-orange/10 to-transparent pointer-events-none"></div>

            <div className="max-w-2xl relative z-10 flex flex-col items-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight tracking-tight">
                Ready to achieve similar results for your brand?
              </h3>
              <p className="font-body-md text-white/80 text-base mb-8 max-w-xl mx-auto">
                Let&apos;s build an authoritative content ecosystem that drives qualified traffic, buyer trust, and measurable revenue.
              </p>

              {/* Ultra Premium Button with Avatars */}
              <Link
                href="/contact"
                className="relative flex items-center justify-between pl-6 pr-1.5 py-1.5 bg-gradient-to-br from-[#f8651c] to-[#e65005] shadow-[0_8px_20px_-6px_rgba(230,80,5,0.4)] hover:shadow-[0_15px_30px_-10px_rgba(230,80,5,0.7)] border border-white/20 rounded-full group transition-all duration-300 transform hover:-translate-y-1 w-max"
              >
                <span className="font-label-md text-[12px] uppercase tracking-[0.15em] font-bold text-white ml-2 mr-5 whitespace-nowrap">LET'S TALK</span>

                <div className="flex -space-x-2.5 bg-white/15 rounded-full p-1 backdrop-blur-sm shadow-inner transition-transform group-hover:scale-105">
                  <img src="/images/authors/alex.webp" alt="Client" className="w-7 h-7 rounded-full border border-white/60 object-cover shadow-sm relative z-30" />
                  <img src="/images/authors/elena.webp" alt="Client" className="w-7 h-7 rounded-full border border-white/60 object-cover shadow-sm relative z-20" />
                  <img src="/images/authors/david.webp" alt="Client" className="w-7 h-7 rounded-full border border-white/60 object-cover shadow-sm relative z-10" />
                  <div className="w-7 h-7 rounded-full border border-white/60 bg-white/20 flex items-center justify-center backdrop-blur-md shadow-sm relative z-0 group-hover:bg-white group-hover:text-[#e65005] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:text-[#e65005] transition-colors" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>




































    </main>
  );
}
