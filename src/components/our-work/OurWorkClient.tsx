'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { AnimatedHeroTitle } from '@/components/contact/AnimatedHeroTitle';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CommonCtaStrip } from '@/components/ui/CommonCtaStrip';
import { AnimatedThumbnailFrame } from '@/components/case-study/AnimatedThumbnailFrame';
import { CaseStudyClientGrid } from '@/components/case-study/CaseStudyClientGrid';

interface CaseStudyHubItem {
  id: string;
  slug: string;
  clientName: string;
  industry: string;
  industryFilter: 'Healthcare' | 'SaaS & Nonprofit Tech' | 'Fintech' | 'EdTech';
  typeTag: 'SEO' | 'AI search' | 'Content at scale' | 'Bilingual & Compliance' | 'Forum marketing';
  problemPrompt: string;
  title: string;
  metricPrefix?: string;
  metricValue: string;
  metricLabel: string;
  imageUrl?: string;
  animatedSrc?: string;
  imageAlt: string;
}

const CASE_STUDIES: CaseStudyHubItem[] = [
  {
    id: 'everhope-oncology',
    slug: 'everhope-oncology',
    clientName: 'Everhope Oncology',
    industry: 'Healthcare',
    industryFilter: 'Healthcare',
    typeTag: 'Bilingual & Compliance',
    problemPrompt: "We're a new brand in a strict category with zero search trust.",
    title: 'How we took a new cancer care brand from 0 to 423K+ Google clicks',
    metricPrefix: '0',
    metricValue: '423K+',
    metricLabel: 'organic clicks',
    imageUrl: '/images/case-studies/everhope-oncology/thumbnail.jpg',
    imageAlt: 'Everhope Oncology Google Search results case study',
  },
  {
    id: 'zeffy',
    slug: 'zeffy',
    clientName: 'Zeffy',
    industry: 'SaaS & Nonprofit Tech',
    industryFilter: 'SaaS & Nonprofit Tech',
    typeTag: 'AI search',
    problemPrompt: "Rivals own search and AI answers don't mention us.",
    title: "How we grew Zeffy's organic traffic 25x and got it recommended by AI",
    metricPrefix: '9K',
    metricValue: '64K',
    metricLabel: 'ranking keywords & 25x traffic',
    imageUrl: '/images/case-studies/zeffy/thumbnail.png',
    animatedSrc: '/thumbnails/zeffy/O-zeffy.dc.html',
    imageAlt: 'Zeffy organic growth and AI search case study',
  },
  {
    id: 'fi-money',
    slug: 'fi-money',
    clientName: 'Fi Money',
    industry: 'Fintech',
    industryFilter: 'Fintech',
    typeTag: 'SEO',
    problemPrompt: 'Our product is modern, but our content reads like fine print.',
    title: "How we taught money to speak Gen Z and grew Fi's organic traffic 41% in 120 days",
    metricPrefix: '363K',
    metricValue: '513K',
    metricLabel: 'organic visits (+41% in 120 days)',
    imageUrl: '/images/case-studies/fi-money/thumbnail.jpg',
    imageAlt: 'Fi Money organic traffic growth case study',
  },
  {
    id: 'upgrad-study-abroad',
    slug: 'upgrad-study-abroad',
    clientName: 'upGrad Study Abroad',
    industry: 'EdTech',
    industryFilter: 'EdTech',
    typeTag: 'Content at scale',
    problemPrompt: 'Students search faster than our team can publish.',
    title: 'How we grew upGrad Study Abroad to 1.2M+ organic visits a month',
    metricPrefix: '843K',
    metricValue: '1.2M+',
    metricLabel: 'monthly organic visits',
    imageUrl: '/images/case-studies/upgrad-study-abroad/thumbnail.png',
    animatedSrc: '/thumbnails/upgrad/O-upgrad-growth.dc.html',
    imageAlt: 'upGrad Study Abroad organic growth case study',
  },
  {
    id: 'apollo-24-7',
    slug: 'apollo-24-7',
    clientName: 'Apollo 24/7',
    industry: 'Healthcare',
    industryFilter: 'Healthcare',
    typeTag: 'Content at scale',
    problemPrompt: 'Our product catalog is growing faster than our medical writers.',
    title: "How we grew Apollo 24/7's organic traffic 2.5x, to 1.6M visits a month",
    metricPrefix: '648K',
    metricValue: '1.6M',
    metricLabel: 'monthly organic visits',
    imageAlt: 'Apollo 24/7 organic traffic growth case study',
  },
  {
    id: 'coindcx',
    slug: 'coindcx',
    clientName: 'CoinDCX',
    industry: 'Fintech',
    industryFilter: 'Fintech',
    typeTag: 'Forum marketing',
    problemPrompt: 'Buyers ask Reddit who to trust, and we are nowhere in the thread.',
    title: 'CoinDCX got 20% more sign-ups from 400+ Reddit threads',
    metricValue: '+20%',
    metricLabel: 'sign-ups from 400+ Reddit threads',
    imageAlt: 'CoinDCX Reddit marketing case study',
  },
  {
    id: 'rallyup',
    slug: 'rallyup',
    clientName: 'RallyUp',
    industry: 'SaaS & Nonprofit Tech',
    industryFilter: 'SaaS & Nonprofit Tech',
    typeTag: 'AI search',
    problemPrompt: 'AI answers recommend competitors while we sit on page three.',
    title: 'How we made RallyUp the fundraising platform AI ranks highest',
    metricValue: '31x',
    metricLabel: 'more visits from AI assistants',
    imageAlt: 'RallyUp AI search and organic growth case study',
  },
  {
    id: 'growthjockey',
    slug: 'growthjockey',
    clientName: 'GrowthJockey',
    industry: 'B2B & D2C',
    industryFilter: 'SaaS & Nonprofit Tech',
    typeTag: 'Content at scale',
    problemPrompt: 'Our own blog keeps losing to client deadlines.',
    title: "How we grew GrowthJockey's organic traffic from 254 to 30K+ visitors a month",
    metricPrefix: '254',
    metricValue: '30.5K',
    metricLabel: 'monthly organic visitors',
    imageAlt: 'GrowthJockey organic traffic growth case study',
  },
  {
    id: 'kreatr',
    slug: 'kreatr',
    clientName: 'Kreatr',
    industry: 'B2B Branding',
    industryFilter: 'SaaS & Nonprofit Tech',
    typeTag: 'SEO',
    problemPrompt: 'We sell premium work, but have no marketing team or pipeline.',
    title: 'Kreatr got 50+ sales-qualified leads a quarter from organic marketing',
    metricValue: '50+',
    metricLabel: 'SQLs every quarter',
    imageAlt: 'Kreatr full-funnel organic marketing case study',
  },
];

const TYPE_FILTERS = [
  'All types',
  'SEO',
  'AI search',
  'Content at scale',
  'Bilingual & Compliance',
  'Forum marketing',
] as const;

export function OurWorkClient() {
  const [activeProblem, setActiveProblem] = useState(0);
  const [isCycling, setIsCycling] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('All types');

  useEffect(() => {
    if (!isCycling) return;
    const timer = setInterval(() => {
      setActiveProblem((prev) => (prev + 1) % CASE_STUDIES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isCycling]);

  const activeStory = CASE_STUDIES[activeProblem];

  const filteredStories = CASE_STUDIES.filter(
    (story) => selectedType === 'All types' || story.typeTag === selectedType
  );

  return (
    <div className="bg-white text-writtenly-navy antialiased">
      {/* ── 01 HERO ── */}
      <section className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 pt-12 pb-16 md:pt-18 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div
              className="animate-fade-in-up flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#55554F]"
              style={{ animationDelay: '100ms' }}
            >
              <span className="w-2 h-2 bg-writtenly-orange inline-block shrink-0" />
              CASE STUDIES
            </div>

            <AnimatedHeroTitle
              parts={[
                { text: 'Client stories from brands that got', className: 'text-writtenly-navy' },
                { text: 'found.', className: 'text-writtenly-orange' },
              ]}
              className="font-jakarta font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.08] tracking-[-0.03em]"
              baseDelay={0.15}
              letterDelay={0.025}
            />

            <div className="animate-fade-in-up" style={{ animationDelay: '550ms' }}>
              <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#44443F] max-w-[500px]">
                Real stories across Healthcare, SaaS, FinTech, and EdTech: what was broken, what we
                built, and what changed.
              </p>
            </div>

            <div
              className="animate-fade-in-up flex flex-wrap items-center gap-5 pt-2"
              style={{ animationDelay: '650ms' }}
            >
              <a
                href="#find-story"
                className="inline-flex items-center justify-center rounded-full bg-writtenly-orange hover:bg-[#e24e06] text-white text-[14px] sm:text-[15px] font-semibold px-6 py-3.5 shadow-[0_10px_24px_-6px_rgba(254,107,0,0.45)] transition-all hover:-translate-y-0.5"
              >
                <span>Find a story like yours</span>
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </a>
              <a
                href="#all-stories"
                className="inline-flex items-center gap-1.5 text-[14px] sm:text-[15px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:text-writtenly-orange hover:decoration-writtenly-orange transition-colors"
              >
                <span>Browse all stories</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Featured Case Study Card */}
          <div className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
            <Link
              href="/our-work/everhope-oncology"
              className="group block rounded-[22px] bg-[#FAF9F5] border border-[#ECECE6] p-7 sm:p-8 shadow-[0_18px_45px_-16px_rgba(2,33,80,0.12)] hover:shadow-[0_24px_55px_-16px_rgba(2,33,80,0.18)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-3 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#55554F] mb-5">
                <span className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-writtenly-orange inline-block" />
                  CASE STUDY 01
                </span>
                <span>Healthcare</span>
              </div>

              <h2 className="font-jakarta font-bold text-[24px] sm:text-[26px] text-writtenly-navy leading-tight">
                Everhope Oncology
              </h2>
              <p className="text-[13px] text-[#6B6B66] mt-1">
                English &amp; Hindi content engine
              </p>

              {/* Minimal Document Progress Bars */}
              <div className="mt-6 space-y-3">
                <div className="h-2.5 w-[88%] rounded-full bg-[#E6E6DF]" />
                <div className="h-2.5 w-[72%] rounded-full bg-[#E6E6DF]" />
                <div className="flex items-center gap-3 py-2">
                  <div className="h-3 flex-1 rounded-full bg-writtenly-orange" />
                  <span className="font-jakarta font-bold text-[15px] text-writtenly-orange tabular-nums">
                    0 → 423K+
                  </span>
                </div>
                <div className="h-2.5 w-[80%] rounded-full bg-[#E6E6DF]" />
                <div className="h-2.5 w-[64%] rounded-full bg-[#E6E6DF]" />
              </div>

              <div className="mt-7 pt-4 border-t border-[#E6E6DF] inline-flex items-center gap-1.5 text-[13px] font-semibold text-writtenly-navy group-hover:text-writtenly-orange transition-colors">
                <span>Read the case study</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 02 THE NUMBERS, ALL IN (Bento Stats Grid) ── */}
      <section className="bg-[#F6F6F2] border-y border-[#ECECE6] py-16 md:py-20">
        <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl mb-10">
            <ScrollReveal>
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#55554F] mb-2.5">
                <span className="w-2 h-2 bg-writtenly-orange inline-block" />
                THE NUMBERS, ALL IN
              </div>
              <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.12] tracking-[-0.025em] text-writtenly-navy">
                What our clients have to show for it.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <p className="text-[15px] sm:text-[16px] text-[#55554F] mt-3">
                Verified outcomes from our published case studies. No cherry-picking.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Column (5 cols): Quote Card + Dark Industry Summary Card */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <ScrollReveal delay={0.1} className="flex-1 flex flex-col">
                <div className="rounded-[20px] bg-white border border-[#ECECE6] overflow-hidden flex-1 flex flex-col justify-between">
                <div className="relative aspect-[16/10] bg-[#E8E8E2] overflow-hidden">
                  <AnimatedThumbnailFrame
                    src="/thumbnails/upgrad/O-upgrad-growth.dc.html"
                    title="upGrad Study Abroad case study"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <blockquote className="font-jakarta font-bold text-[18px] sm:text-[20px] leading-[1.35] text-writtenly-navy">
                    &ldquo;Their strategic support, consistent quality, and deep understanding of
                    academic tone helped us scale high-conversion pages.&rdquo;
                  </blockquote>
                  <p className="text-[12px] text-[#55554F] mt-3">
                    upGrad Study Abroad ·{' '}
                    <Link
                      href="/our-work/upgrad-study-abroad"
                      className="underline font-semibold text-writtenly-navy hover:text-writtenly-orange"
                    >
                      Read their story
                    </Link>
                  </p>
                </div>
              </div>
              </ScrollReveal>

              <ScrollReveal delay={0.18}>
                <div className="rounded-[20px] bg-writtenly-navy text-white p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-jakarta font-bold text-[36px] sm:text-[42px] leading-none">
                    4
                  </span>
                  <span className="text-[14px] text-white/75">
                    regulated &amp; high-growth verticals
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Healthcare', 'SaaS & Nonprofit', 'Fintech', 'EdTech'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-medium text-white/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              </ScrollReveal>
            </div>

            {/* Right Column (7 cols): Wide Orange Highlight + 2x2 Metric Cards */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <ScrollReveal delay={0.12}>
                <div className="rounded-[20px] bg-writtenly-orange text-white p-7 sm:p-8 flex flex-col justify-between min-h-[175px]">
                <span className="text-[12px] font-medium text-white/85">
                  Zeffy · Nonprofit SaaS
                </span>
                <div className="flex flex-wrap items-baseline gap-3 mt-4">
                  <span className="font-jakarta font-bold text-[44px] sm:text-[54px] leading-none tracking-tight">
                    25x
                  </span>
                  <span className="text-[15px] sm:text-[17px] text-white/90 font-medium">
                    organic traffic growth &amp; +35% sign-ups
                  </span>
                </div>
              </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2} className="flex-1 flex flex-col">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
                <div className="rounded-[20px] bg-white border border-[#ECECE6] p-6 sm:p-7 flex flex-col justify-between">
                  <span className="text-[12px] font-medium text-[#6B6B66]">
                    Everhope Oncology
                  </span>
                  <div className="mt-5">
                    <p className="font-jakarta font-bold text-[34px] sm:text-[38px] leading-none text-writtenly-navy">
                      423K+
                    </p>
                    <p className="text-[13px] text-[#55554F] mt-2">
                      Google organic clicks from 0
                    </p>
                  </div>
                </div>

                <div className="rounded-[20px] bg-white border border-[#ECECE6] p-6 sm:p-7 flex flex-col justify-between">
                  <span className="text-[12px] font-medium text-[#6B6B66]">
                    AI visibility (Everhope)
                  </span>
                  <div className="mt-5">
                    <p className="font-jakarta font-bold text-[34px] sm:text-[38px] leading-none text-writtenly-navy">
                      4K+
                    </p>
                    <p className="text-[13px] text-[#55554F] mt-2">
                      AI citations earned for guides
                    </p>
                  </div>
                </div>

                <div className="rounded-[20px] bg-white border border-[#ECECE6] p-6 sm:p-7 flex flex-col justify-between">
                  <span className="text-[12px] font-medium text-[#6B6B66]">
                    Fi Money · 120-day sprint
                  </span>
                  <div className="mt-5">
                    <p className="font-jakarta font-bold text-[34px] sm:text-[38px] leading-none text-writtenly-navy">
                      +41%
                    </p>
                    <p className="text-[13px] text-[#55554F] mt-2">
                      organic traffic &amp; 4.6x search share
                    </p>
                  </div>
                </div>

                <div className="rounded-[20px] bg-white border border-[#ECECE6] p-6 sm:p-7 flex flex-col justify-between">
                  <span className="text-[12px] font-medium text-[#6B6B66]">
                    upGrad Study Abroad
                  </span>
                  <div className="mt-5">
                    <p className="font-jakarta font-bold text-[34px] sm:text-[38px] leading-none text-writtenly-navy">
                      1.2M+
                    </p>
                    <p className="text-[13px] text-[#55554F] mt-2">
                      monthly organic visits across 774 articles
                    </p>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 FIND YOUR STORY ("Which one sounds like you?") ── */}
      <section id="find-story" className="py-16 md:py-22">
        <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <ScrollReveal>
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#55554F] mb-2.5">
                <span className="w-2 h-2 bg-writtenly-orange inline-block" />
                FIND YOUR STORY
              </div>
              <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.12] tracking-[-0.025em] text-writtenly-navy">
                Which one sounds like you?
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <p className="text-[14px] text-[#55554F] max-w-[270px]">
                Pick the problem closest to yours. We&apos;ll show you how another brand solved it.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.12}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: 4 Interactive Problem Rows */}
            <div className="lg:col-span-5 flex flex-col">
              {CASE_STUDIES.map((story, idx) => {
                const isActive = activeProblem === idx;
                return (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => {
                      setActiveProblem(idx);
                      setIsCycling(false);
                    }}
                    className={`w-full text-left flex items-start gap-4 py-5 border-t transition-colors cursor-pointer ${
                      isActive ? 'border-writtenly-orange' : 'border-[#E6E6E0]'
                    } ${idx === CASE_STUDIES.length - 1 ? 'border-b border-b-[#E6E6E0]' : ''}`}
                  >
                    <span
                      className={`text-[12px] font-bold pt-1 tabular-nums ${
                        isActive ? 'text-writtenly-orange' : 'text-[#8E8E87]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-jakarta text-[17px] sm:text-[18px] leading-[1.35] transition-colors ${
                        isActive
                          ? 'font-bold text-writtenly-navy'
                          : 'font-medium text-[#6B6B66] hover:text-writtenly-navy'
                      }`}
                    >
                      {story.problemPrompt}
                    </span>
                  </button>
                );
              })}

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsCycling((prev) => !prev)}
                  aria-label={isCycling ? 'Pause cycling stories' : 'Play cycling stories'}
                  className="w-8 h-8 rounded-full border border-[#DCDCD7] flex items-center justify-center text-writtenly-navy hover:border-writtenly-orange hover:text-writtenly-orange transition-colors cursor-pointer"
                >
                  {isCycling ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
                <span className="text-[12px] text-[#6B6B66]">
                  {isCycling
                    ? 'Cycling through. Pick one to stay on it.'
                    : 'Paused on your selection.'}
                </span>
              </div>
            </div>

            {/* Right: Active Story Preview Card */}
            <div className="lg:col-span-7">
              <div className="rounded-[22px] border border-[#E6E6E0] bg-white p-6 sm:p-8 shadow-[0_12px_36px_-14px_rgba(2,33,80,0.08)]">
                <div className="relative aspect-[16/9] rounded-[14px] overflow-hidden bg-[#F3F3F0] mb-6">
                  {activeStory.imageUrl ? (
                    <ImageWithFallback
                      src={activeStory.imageUrl}
                      alt={activeStory.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-writtenly-navy text-white p-6 flex flex-col justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                        {activeStory.clientName} · {activeStory.industry}
                      </span>
                      <div>
                        <p className="font-jakarta font-bold text-[36px] sm:text-[42px] text-writtenly-orange leading-none">
                          {activeStory.metricPrefix ? `${activeStory.metricPrefix} → ` : ''}
                          {activeStory.metricValue}
                        </p>
                        <p className="text-[13px] text-white/80 mt-2">{activeStory.metricLabel}</p>
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-[12px] font-medium text-[#6B6B66]">
                  <span className="font-bold text-writtenly-navy">{activeStory.clientName}</span> ·{' '}
                  {activeStory.industry}
                </p>

                <h3 className="font-jakarta font-bold text-[22px] sm:text-[26px] leading-[1.25] text-writtenly-navy mt-2">
                  {activeStory.title}
                </h3>

                <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
                  {activeStory.metricPrefix && (
                    <>
                      <span className="font-jakarta font-bold text-[28px] sm:text-[32px] text-[#8E8E87] leading-none">
                        {activeStory.metricPrefix}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#8E8E87] self-center" aria-hidden="true" />
                    </>
                  )}
                  <span className="font-jakarta font-bold text-[28px] sm:text-[32px] text-writtenly-orange leading-none">
                    {activeStory.metricValue}
                  </span>
                  <span className="text-[13px] text-[#55554F]">{activeStory.metricLabel}</span>
                </div>

                <div className="mt-6 pt-5 border-t border-[#ECECE6]">
                  <Link
                    href={`/our-work/${activeStory.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:text-writtenly-orange hover:decoration-writtenly-orange transition-colors"
                  >
                    <span>Read the full story</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 04 ALL STORIES ("Browse every case study.") ── */}
      <section id="all-stories" className="border-t border-[#ECECE6] py-16 md:py-20">
        <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12">
          <ScrollReveal className="mb-8">
            <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#55554F] mb-2.5">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              ALL STORIES
            </div>
            <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.12] tracking-[-0.025em] text-writtenly-navy">
              Browse every case study.
            </h2>
          </ScrollReveal>

          {/* Type Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#ECECE6]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B6B66] w-16 shrink-0">
                TYPE
              </span>
              {TYPE_FILTERS.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-writtenly-navy text-white'
                        : 'bg-[#F6F6F2] text-[#44443F] hover:bg-[#ECECE6]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>

            <span className="text-[12px] text-[#6B6B66]">
              Showing {filteredStories.length} of {CASE_STUDIES.length} stories
            </span>
          </div>

          {/* 3-Column Story Grid */}
          {filteredStories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-10">
              {filteredStories.map((story, idx) => (
                <ScrollReveal key={story.id} delay={Math.min(idx * 0.07, 0.28)}>
                <Link
                  href={`/our-work/${story.slug}`}
                  className="group flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#F3F3F0] border border-[#ECECE6] mb-4">
                    {story.animatedSrc ? (
                      <AnimatedThumbnailFrame
                        src={story.animatedSrc}
                        title={story.imageAlt}
                      />
                    ) : story.imageUrl ? (
                      <ImageWithFallback
                        src={story.imageUrl}
                        alt={story.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-writtenly-navy text-white p-5 flex flex-col justify-end">
                        <p className="font-jakarta font-bold text-[28px] text-writtenly-orange leading-none">
                          {story.metricPrefix ? `${story.metricPrefix} → ` : ''}
                          {story.metricValue}
                        </p>
                        <p className="text-[12px] text-white/80 mt-1.5">{story.clientName}</p>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-semibold text-writtenly-navy shadow-2xs">
                      {story.typeTag}
                    </span>
                  </div>

                  <p className="text-[12px] text-[#6B6B66]">
                    <span className="font-semibold text-writtenly-navy">{story.clientName}</span> ·{' '}
                    {story.industry}
                  </p>

                  <h3 className="font-jakarta font-bold text-[17px] leading-[1.35] text-writtenly-navy mt-2 group-hover:text-writtenly-orange transition-colors">
                    {story.title}
                  </h3>

                  <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 group-hover:text-writtenly-orange group-hover:decoration-writtenly-orange transition-colors w-fit">
                    Read story <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-[15px] text-[#55554F] mb-4">
                No case studies match both filters.
              </p>
              <button
                type="button"
                onClick={() => setSelectedType('All types')}
                className="rounded-full bg-writtenly-navy text-white text-[13px] font-semibold px-5 py-2.5 cursor-pointer hover:bg-writtenly-navy-hover transition-colors"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── LOGO BLOCK ── */}
      <section className="bg-white py-12 border-t border-[#ECECE6]">
        <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12">
          <CaseStudyClientGrid />
        </div>
      </section>

      {/* ── 05 WHAT'S NEXT (CTA Strip) ── */}
      <CommonCtaStrip
        heading="Your story could be the next case study."
        subtext="Get a growth audit with real projections for your brand, before you sign anything."
      />
    </div>
  );
}
