'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { AnimatedHeroTitle } from '@/components/contact/AnimatedHeroTitle';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CaseStudyClientGrid } from '@/components/case-study/CaseStudyClientGrid';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { CommonCtaStrip } from '@/components/ui/CommonCtaStrip';

interface ChatScenario {
  prompt: string;
  sources: string[];
  leadIn: string;
  brandTitle: string;
  brandSummary: string;
}

const CHAT_SCENARIOS: ChatScenario[] = [
  {
    prompt: 'Which product analytics tools work without an engineer to set up?',
    sources: ['G2 reviews', 'r/SaaS', 'Buyer guide', 'Help centre'],
    leadIn: 'Teams without dedicated engineers most often recommend:',
    brandTitle: 'Your brand',
    brandSummary: 'No-code setup, praised on G2 and Reddit for ease of use',
  },
  {
    prompt: 'Best B2B onboarding software for mid-market HR teams?',
    sources: ['G2 Grid', 'Capterra', 'r/humanresources', 'Product docs'],
    leadIn: 'Based on recent verified reviews and implementation guides:',
    brandTitle: 'Your brand',
    brandSummary: 'Fastest time-to-value under 14 days with built-in compliance workflows',
  },
  {
    prompt: 'Alternatives to legacy attribution platforms for SaaS marketing?',
    sources: ['r/marketing', 'G2 comparisons', 'Benchmark report', 'Docs'],
    leadIn: 'Revenue-focused SaaS marketing teams frequently cite:',
    brandTitle: 'Your brand',
    brandSummary: 'Multi-touch pipeline attribution without heavy warehouse setup',
  },
];

const TRUSTED_SAAS_LOGOS = [
  { name: 'Zeffy', src: '/images/clients/zeffy.svg', darkBg: false },
  { name: 'RallyUp', src: '/images/clients/rallyup.svg', darkBg: false },
  { name: 'GrowthJockey', src: '/images/clients/growthjockey.svg', darkBg: true },
  { name: 'Appinventiv', src: '/images/clients/appinventiv.svg', darkBg: false },
  { name: 'upGrad', src: '/images/clients/upgrad.svg', darkBg: false },
  { name: 'Fi Money', src: '/images/clients/fi-money.svg', darkBg: false },
];

const PAIN_POINTS = [
  {
    quote: "Traffic's up. Pipeline isn't.",
    solution:
      'Build content around buying intent: comparison, alternative and use-case pages that sales actually sends to prospects.',
  },
  {
    quote: 'ChatGPT recommends our competitors, not us.',
    solution:
      'Earn mentions in the sources AI trusts (reviews, communities, docs) so you get cited, not skipped.',
  },
  {
    quote: "Our blog sounds like everyone else's.",
    solution:
      "Pair writers who've worked in SaaS with your experts, so every piece has a real point of view.",
  },
];

const PLAYBOOK_STEPS = [
  {
    num: '01',
    timing: 'Weeks 1–3',
    title: 'Audit',
    description:
      'We map where your buyers search, what AI says about you today, and which competitors own the answers.',
    tags: ['AI visibility audit', 'Competitor gap map'],
    hollow: false,
  },
  {
    num: '02',
    timing: 'Months 1–3',
    title: 'Build the moat',
    description:
      'Bottom-of-funnel pages first: comparisons, alternatives, integrations and use cases.',
    tags: ['Comparison pages', 'Integration hub'],
    hollow: false,
  },
  {
    num: '03',
    timing: 'Months 2–6',
    title: 'Get cited',
    description:
      'We earn mentions where AI learns from: G2, Reddit, industry press and partner docs.',
    tags: ['Community programme', 'Digital PR'],
    hollow: false,
  },
  {
    num: '04',
    timing: 'Month 6 onwards',
    title: 'Compound',
    description: 'Refresh, expand and report on pipeline, not pageviews.',
    tags: ['Refresh cycles', 'Pipeline reporting'],
    hollow: true,
  },
];

interface TestimonialSlide {
  featured: {
    quote: string;
    name: string;
    role: string;
    initials: string;
    result: string;
  };
  secondary: {
    quote: string;
    author: string;
    role: string;
  }[];
}

const TESTIMONIAL_SLIDES: TestimonialSlide[] = [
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
          '“Within 11 weeks we went from zero ChatGPT mentions to appearing in the top three recommended tools.”',
        author: 'Neha Kulkarni',
        role: 'CMO, Pathlight',
      },
      {
        quote:
          '“Every brief starts with buyer intent and product truth—no generic top-of-funnel filler.”',
        author: 'Vikram Nair',
        role: 'VP Demand Gen, Quillo',
      },
    ],
  },
  {
    featured: {
      quote:
        '“Going from 0 to 968 weekly AI citations changed how our board views organic search as a revenue channel.”',
      name: 'Sara Joseph',
      role: 'Director of Content, Orbitly',
      initials: 'SJ',
      result: 'Result: 968 AI citations / wk',
    },
    secondary: [
      {
        quote:
          '“Organic overtook paid search as our lowest-CAC acquisition channel inside twelve months.”',
        author: 'Ananya Rao',
        role: 'VP Marketing, Kernel',
      },
      {
        quote:
          '“They speak to our product managers for 20 minutes and turn it into documentation buyers trust.”',
        author: 'Ira Menon',
        role: 'VP Marketing, Stackwise',
      },
    ],
  },
  {
    featured: {
      quote:
        '“We cut paid acquisition dependency by 41% because prospects now find us directly inside AI overviews and Reddit threads.”',
      name: 'Ananya Rao',
      role: 'VP Marketing, Kernel',
      initials: 'AR',
      result: 'Result: −41% CAC on organic',
    },
    secondary: [
      {
        quote:
          '“$2.4M in qualified SaaS pipeline influenced by organic in a single fiscal year.”',
        author: 'Vikram Nair',
        role: 'VP Demand Gen, Quillo',
      },
      {
        quote:
          '“Their migration playbook protected 100% of our existing rankings while doubling non-brand traffic.”',
        author: 'Rohan Das',
        role: 'Head of Growth, Ledgerline',
      },
    ],
  },
  {
    featured: {
      quote:
        '“Shortlisted by AI for our core category term gave our outbound and inbound teams an immediate credibility lift.”',
      name: 'Neha Kulkarni',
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

const FAQ_ITEMS = [
  {
    question: 'How soon do SaaS brands see results?',
    answer:
      'Usually first wins in 8 to 12 weeks, such as new rankings and first AI citations. Pipeline impact builds from month six as comparison and use-case pages mature.',
  },
  {
    question: 'Do you work with early-stage SaaS, or only enterprise?',
    answer:
      'Both. For Seed to Series A teams, we focus tightly on high-intent bottom-of-funnel pages and category positioning so you win deals early. For growth and enterprise SaaS, we build full topic clusters, integration hubs, and AI citation programmes at scale.',
  },
  {
    question: 'Can you get us cited in ChatGPT and AI Overviews?',
    answer:
      'Yes. AI engines pull heavily from structured comparison pages, independent review platforms, community discussions, and authoritative technical documentation. We align your on-site architecture and off-site digital PR so LLMs consistently surface and recommend your product.',
  },
  {
    question: 'How do you measure success?',
    answer:
      'We track search rankings, share of voice across ChatGPT, Gemini, and Perplexity, non-brand organic conversions, and influenced pipeline—never vanity pageviews alone.',
  },
];

export function IndustryClient() {
  const [snapshotUrl, setSnapshotUrl] = useState('');
  const [snapshotState, setSnapshotState] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [snapshotMessage, setSnapshotMessage] = useState('');

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const [activePlaybookStep, setActivePlaybookStep] = useState(0);

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setActivePlaybookStep((prev) => (prev + 1) % PLAYBOOK_STEPS.length);
    }, 3200);
    return () => clearInterval(stepTimer);
  }, []);

  useEffect(() => {
    if (isTestimonialPaused) return;
    const testimonialTimer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIAL_SLIDES.length);
    }, 5000);
    return () => clearInterval(testimonialTimer);
  }, [isTestimonialPaused]);

  const activeSlide = TESTIMONIAL_SLIDES[testimonialIdx];

  const handleSnapshotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!snapshotUrl.trim()) {
      setSnapshotState('error');
      setSnapshotMessage('Please enter your website domain (e.g. yourcompany.com).');
      return;
    }

    setSnapshotState('submitting');
    setSnapshotMessage('');

    try {
      const res = await fetch('/api/industry-snapshot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ website: snapshotUrl }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSnapshotState('error');
        setSnapshotMessage(data.error || 'Could not queue snapshot.');
        return;
      }
      setSnapshotState('success');
      setSnapshotMessage(
        data.message ||
          'Visibility snapshot requested! Check your inbox within 48 hours.'
      );
      setSnapshotUrl('');
    } catch {
      setSnapshotState('error');
      setSnapshotMessage('Network error while submitting. Please try again.');
    }
  };

  return (
    <div className="w-full bg-white text-writtenly-navy selection:bg-writtenly-orange/20">
      {/* 01 HERO */}
      <section className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 pt-12 pb-16 md:pt-18 md:pb-22 flex flex-col gap-12">
        <div className="max-w-[780px] flex flex-col gap-6">
            <div
              className="animate-fade-in-up text-[13px] text-[#55554F] flex items-center gap-2"
              style={{ animationDelay: '100ms' }}
            >
              <Link
                href="/services#industries"
                className="hover:text-writtenly-navy transition-colors"
              >
                Industries
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-writtenly-navy">B2B SaaS</span>
            </div>

            <AnimatedHeroTitle
              parts={[
                { text: 'Your buyers ask AI', className: 'text-writtenly-navy block', noSpaceAfter: true },
                { text: 'before they ask', className: 'text-writtenly-navy' },
                { text: 'sales.', className: 'text-writtenly-orange' },
              ]}
              className="font-jakarta font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.12] tracking-[-0.03em]"
              baseDelay={0.15}
              letterDelay={0.025}
            />

            <div className="animate-fade-in-up" style={{ animationDelay: '550ms' }}>
              <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#44443F] max-w-[540px]">
                We help B2B SaaS brands show up where software gets researched now:
                Google, G2, Reddit and AI answers. Then we turn that visibility
                into pipeline.
              </p>
            </div>

            <div
              className="animate-fade-in-up flex flex-wrap items-center gap-6 mt-1"
              style={{ animationDelay: '650ms' }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-writtenly-orange hover:bg-writtenly-orange-dark text-white text-[16px] font-semibold px-7 py-4 transition-colors shadow-sm"
              >
                Book a SaaS growth audit
              </Link>
              <a
                href="#results"
                className="text-[16px] font-medium text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:decoration-writtenly-orange transition-colors"
              >
                See SaaS results ↓
              </a>
            </div>

            <div
              className="animate-fade-in-up flex flex-wrap gap-8 sm:gap-10 mt-3 pt-6 border-t border-[#ECECE8]"
              style={{ animationDelay: '750ms' }}
            >
              <div>
                <div className="font-jakarta text-[30px] font-bold text-writtenly-navy">
                  60+
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-1">
                  SaaS brands grown
                </div>
              </div>
              <div>
                <div className="font-jakarta text-[30px] font-bold text-writtenly-navy">
                  4.2x
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-1">
                  avg. organic growth in year one
                </div>
              </div>
              <div>
                <div className="font-jakarta text-[30px] font-bold text-writtenly-navy">
                  11 wks
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-1">
                  to first AI citations
                </div>
              </div>
            </div>
          </div>

        {/* Trusted By Strip (Same as Case Studies) */}
        <div className="pt-2">
          <div className="text-[12px] font-semibold tracking-[0.14em] text-[#55554F] text-center mb-6 uppercase">
            TRUSTED BY LEADING BRANDS
          </div>
          <CaseStudyClientGrid />
        </div>
      </section>

      {/* 02 SOUND FAMILIAR */}
      <section className="border-t border-[#ECECE8]">
        <ScrollReveal className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-16 md:py-20 flex flex-col gap-12 md:gap-14">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              SOUND FAMILIAR?
            </div>
            <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.24] tracking-[-0.03em] max-w-[760px] text-balance text-writtenly-navy">
              Three things every SaaS marketing lead tells us.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PAIN_POINTS.map((item) => (
              <div
                key={item.quote}
                className="group flex flex-col p-8 rounded-[20px] bg-[#F6F6F3] hover:bg-[#FFF4EC] border border-[#ECECE8]/80 hover:border-writtenly-orange/60 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(234,88,12,0.22)]"
              >
                <div className="flex flex-col gap-4 md:min-h-[175px]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 28"
                    className="w-8 h-6 text-writtenly-orange shrink-0"
                    fill="currentColor"
                  >
                    <path d="M14.6 0C6.8 2.4 1.6 8.5 1.6 16.4c0 6.1 4.1 10.6 9.3 10.6 4.4 0 7.7-3.3 7.7-7.4 0-4.1-3-7.1-6.9-7.1-1.3 0-2.5.4-3.3 1 .6-4.2 3.2-7.5 7.4-9.5L14.6 0zm18.8 0C25.6 2.4 20.4 8.5 20.4 16.4c0 6.1 4.1 10.6 9.3 10.6 4.4 0 7.7-3.3 7.7-7.4 0-4.1-3-7.1-6.9-7.1-1.3 0-2.5.4-3.3 1 .6-4.2 3.2-7.5 7.4-9.5L33.4 0z" />
                  </svg>
                  <p className="font-jakarta text-[22px] sm:text-[24px] leading-[1.25] tracking-[-0.02em] font-semibold text-writtenly-navy">
                    {item.quote}
                  </p>
                </div>
                <div className="mt-auto pt-5 border-t border-[#DCDCD7] group-hover:border-[#FED7AA] transition-colors flex flex-col gap-2 md:min-h-[155px]">
                  <div className="text-[11px] font-semibold tracking-[0.14em] text-[#55554F] uppercase">
                    WHAT WE DO
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#33332F]">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 03 RESULTS BENTO */}
      <section id="results" className="bg-[#F3F3F0]">
        <ScrollReveal className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-16 md:py-20 flex flex-col gap-12">
          <div className="flex flex-wrap justify-between items-end gap-5">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#55554F]">
                <span className="w-2 h-2 bg-writtenly-orange inline-block" />
                RESULTS
              </div>
              <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.06] tracking-[-0.03em] text-writtenly-navy">
                Results, not reports.
              </h2>
            </div>
            <a
              href="#stories"
              className="text-[16px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:decoration-writtenly-orange transition-colors"
            >
              See all SaaS stories →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[200px] gap-4">
            {/* Tall Dark Navy Card */}
            <div className="md:col-span-2 lg:row-span-2 bg-writtenly-navy text-white rounded-[20px] p-8 flex flex-col gap-2.5 relative overflow-hidden min-h-[340px] lg:min-h-0">
              <div className="flex justify-between text-[13px] text-[#B5B5AE] relative z-10">
                <span className="font-semibold text-white">Stackwise</span>
                <span>Dev tools · 9 months</span>
              </div>
              <div className="font-jakarta text-[88px] sm:text-[112px] font-bold leading-none tracking-[-0.05em] mt-3 relative z-10">
                6x
              </div>
              <div className="text-[18px] text-[#DADAD4] relative z-10">
                organic traffic growth
              </div>
              <svg
                role="img"
                aria-label="Organic traffic rising steeply over nine months"
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                className="absolute left-0 right-0 bottom-0 w-full h-[150px]"
              >
                <path
                  d="M0 112 L50 108 L100 104 L150 96 L200 86 L250 70 L300 52 L350 30 L400 8 L400 120 L0 120 Z"
                  fill="#EA580C"
                  fillOpacity="0.22"
                />
                <path
                  d="M0 112 L50 108 L100 104 L150 96 L200 86 L250 70 L300 52 L350 30 L400 8"
                  fill="none"
                  stroke="#FB923C"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Orange Highlight Card */}
            <div className="md:col-span-2 bg-writtenly-orange text-white rounded-[20px] p-7 flex flex-col justify-between min-h-[190px] lg:min-h-0">
              <div className="flex justify-between text-[13px]">
                <span className="font-semibold">Orbitly</span>
                <span className="opacity-90">Martech · 1 week</span>
              </div>
              <div className="flex items-baseline gap-4 flex-wrap">
                <span className="font-jakarta text-[60px] sm:text-[72px] font-bold leading-none tracking-[-0.04em]">
                  968
                </span>
                <span className="text-[17px]">
                  AI citations in a single week
                  <br />
                  <span className="text-[14px] opacity-90">
                    +123% week on week
                  </span>
                </span>
              </div>
            </div>

            {/* White Card 1 */}
            <div className="bg-white rounded-[20px] p-6 flex flex-col justify-between min-h-[180px] lg:min-h-0">
              <div className="text-[13px] text-[#55554F]">
                <b className="text-writtenly-navy">Ledgerline</b> · 5 months
              </div>
              <div>
                <div className="font-jakarta text-[48px] font-bold leading-none tracking-[-0.03em] text-writtenly-navy">
                  300+
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-2">
                  keywords in Google&apos;s top 3
                </div>
              </div>
            </div>

            {/* White Card 2 */}
            <div className="bg-white rounded-[20px] p-6 flex flex-col justify-between min-h-[180px] lg:min-h-0">
              <div className="text-[13px] text-[#55554F]">
                <b className="text-writtenly-navy">Quillo</b> · FY25
              </div>
              <div>
                <div className="font-jakarta text-[48px] font-bold leading-none tracking-[-0.03em] text-writtenly-navy">
                  $2.4M
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-2">
                  pipeline influenced by organic
                </div>
              </div>
            </div>

            {/* Wide Quote Card */}
            <div className="md:col-span-2 bg-white rounded-[20px] p-7 flex flex-col justify-between min-h-[190px] lg:min-h-0">
              <p className="font-jakarta text-[24px] sm:text-[26px] leading-[1.25] tracking-[-0.02em] font-semibold text-writtenly-navy">
                “Organic is now our number one source of pipeline. It was number
                four.”
              </p>
              <div className="text-[13px] text-[#55554F]">
                VP Marketing, <b className="text-writtenly-navy">Kernel</b>
              </div>
            </div>

            {/* White Card 3 */}
            <div className="bg-white rounded-[20px] p-6 flex flex-col justify-between min-h-[180px] lg:min-h-0">
              <div className="text-[13px] text-[#55554F]">
                <b className="text-writtenly-navy">Pathlight</b> · 6 months
              </div>
              <div>
                <div className="font-jakarta text-[48px] font-bold leading-none tracking-[-0.03em] text-writtenly-navy">
                  5x
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-2">
                  visibility in AI answers
                </div>
              </div>
            </div>

            {/* White Card 4 */}
            <div className="bg-white rounded-[20px] p-6 flex flex-col justify-between min-h-[180px] lg:min-h-0">
              <div className="text-[13px] text-[#55554F]">
                <b className="text-writtenly-navy">Kernel</b> · 12 months
              </div>
              <div>
                <div className="font-jakarta text-[48px] font-bold leading-none tracking-[-0.03em] text-writtenly-navy">
                  −41%
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-2">
                  CAC on organic vs paid
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 04 PLAYBOOK */}
      <section>
        <ScrollReveal className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-16 md:py-20 flex flex-col gap-12 md:gap-14">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              HOW WE WORK WITH SAAS TEAMS
            </div>
            <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.06] tracking-[-0.03em] text-balance text-writtenly-navy">
              From invisible to inevitable, in four moves.
            </h2>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-0 right-0 top-[7px] h-[2px] bg-[#E4E4DF] overflow-hidden"
            >
              <div
                className="h-full bg-writtenly-orange transition-all duration-700 ease-out"
                style={{
                  width: `${((activePlaybookStep + 1) / PLAYBOOK_STEPS.length) * 100}%`,
                }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {PLAYBOOK_STEPS.map((step, idx) => {
                const isActive = activePlaybookStep === idx;
                return (
                  <div
                    key={step.num}
                    onMouseEnter={() => setActivePlaybookStep(idx)}
                    onClick={() => setActivePlaybookStep(idx)}
                    className={`flex flex-col gap-3.5 cursor-pointer transition-all duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full shadow-[0_0_0_6px_#FFFFFF] transition-transform duration-300 ${
                        isActive ? 'scale-125 ring-4 ring-writtenly-orange/20' : ''
                      } ${
                        step.hollow && !isActive
                          ? 'bg-white border-[3px] border-writtenly-orange'
                          : 'bg-writtenly-orange'
                      }`}
                    />
                    <div className="flex items-center gap-2.5 mt-2">
                      <span
                        className={`font-jakarta text-[14px] font-bold transition-colors ${
                          isActive ? 'text-writtenly-orange' : 'text-[#8E8E87]'
                        }`}
                      >
                        {step.num}
                      </span>
                      <span className="text-[12px] font-medium text-[#C2410C] bg-[#FFF6EE] border border-[#FED7AA]/60 px-2.5 py-1 rounded-full">
                        {step.timing}
                      </span>
                    </div>
                    <h3
                      className={`font-jakarta text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] transition-colors ${
                        isActive ? 'text-writtenly-navy' : 'text-[#4B5563]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#33332F]">
                      {step.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 text-[12px] text-[#44443F]">
                      {step.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#DCDCD7] px-2.5 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 05 MID CTA — AI VISIBILITY SNAPSHOT */}
      <section className="bg-[linear-gradient(135deg,#FF9A52_0%,#FE6B00_58%,#F05A00_100%)] text-white">
        <ScrollReveal className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-14 md:py-18 flex flex-wrap items-center justify-between gap-8 lg:gap-16">
          <div className="flex-1 basis-[440px] flex flex-col gap-3.5">
            <div className="text-[12px] font-semibold tracking-[0.14em] text-white/90">
              FREE · 48-HOUR TURNAROUND
            </div>
            <h2 className="font-jakarta font-bold text-[26px] sm:text-[32px] lg:text-[34px] leading-[1.1] tracking-[-0.03em] text-balance">
              Where does your SaaS brand show up in AI answers?
            </h2>
            <p className="text-[16px] leading-[1.6] text-white/95">
              Enter your site. We&apos;ll send a visibility snapshot across
              ChatGPT, Gemini and Perplexity.
            </p>
          </div>

          <form
            onSubmit={handleSnapshotSubmit}
            className="flex-1 basis-[380px] flex flex-col gap-2.5"
          >
            <label htmlFor="snap-url" className="text-[13px] font-semibold">
              Your website
            </label>
            <div className="flex flex-wrap gap-2.5">
              <input
                id="snap-url"
                type="text"
                value={snapshotUrl}
                onChange={(e) => setSnapshotUrl(e.target.value)}
                placeholder="yourcompany.com"
                className="flex-1 basis-[220px] min-w-0 h-[54px] rounded-full border-none px-5 text-[16px] text-writtenly-navy bg-white placeholder:text-[#787872] focus:outline-none focus:ring-2 focus:ring-writtenly-navy"
              />
              <button
                type="submit"
                disabled={snapshotState === 'submitting'}
                className="h-[54px] rounded-full border-2 border-white bg-writtenly-navy hover:bg-[#081429] text-white text-[15px] font-semibold px-6 cursor-pointer transition-colors disabled:opacity-70"
              >
                {snapshotState === 'submitting'
                  ? 'Submitting...'
                  : 'Get my snapshot'}
              </button>
            </div>
            {snapshotMessage && (
              <div
                className={`mt-1 flex items-center gap-2 text-[13px] font-medium ${
                  snapshotState === 'success' ? 'text-white' : 'text-white/95'
                }`}
              >
                {snapshotState === 'success' && (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                )}
                <span>{snapshotMessage}</span>
              </div>
            )}
          </form>
        </ScrollReveal>
      </section>

      {/* 06 SUCCESS STORIES */}
      <section id="stories">
        <ScrollReveal className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-16 md:py-20 flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              SAAS SUCCESS STORIES
            </div>
            <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.06] tracking-[-0.03em] text-writtenly-navy">
              Stories from teams like yours.
            </h2>
          </div>

          {/* Featured Story Split Card */}
          <div className="flex flex-wrap border border-[#E4E4DF] rounded-[24px] overflow-hidden bg-white">
            <div className="flex-1 basis-[400px] min-h-[320px] sm:min-h-[380px] bg-writtenly-navy text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between text-[12px] uppercase tracking-[0.14em] text-white/60">
                <span>Stackwise · Growth Snapshot</span>
                <span className="text-writtenly-orange font-semibold">
                  +500% YoY
                </span>
              </div>
              <div className="mt-auto pt-8 pb-4 flex flex-col gap-3">
                <div className="text-[18px] sm:text-[21px] font-semibold text-white/90 tracking-tight">
                  Comparison &amp; Alternative Hub
                </div>
                <div className="font-jakarta text-[48px] sm:text-[58px] font-bold leading-none">
                  6x{' '}
                  <span className="text-[18px] font-normal text-white/80">
                    organic pipeline growth
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-[12px] text-white/75">
                <div>
                  <span className="block font-semibold text-white">G2</span>
                  Top Cited
                </div>
                <div>
                  <span className="block font-semibold text-white">BOFU</span>
                  48 Pages
                </div>
                <div>
                  <span className="block font-semibold text-white">AI</span>
                  #1 Answer
                </div>
              </div>
            </div>

            <div className="flex-1 basis-[400px] p-8 sm:p-11 flex flex-col gap-5">
              <div className="text-[13px] text-[#55554F]">
                <b className="text-writtenly-navy">Stackwise</b> · Dev tools ·
                Featured story
              </div>
              <h3 className="font-jakarta text-[26px] sm:text-[32px] leading-[1.15] font-bold tracking-[-0.02em] text-writtenly-navy">
                How Stackwise grew organic traffic 6x and made comparison pages
                its top sales asset
              </h3>
              <div className="flex flex-wrap gap-8 mt-auto pt-6 pb-5 border-y border-[#ECECE8]">
                <div>
                  <div className="font-jakarta text-[36px] sm:text-[42px] leading-none font-bold text-writtenly-navy">
                    6x
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-2">
                    organic traffic
                  </div>
                </div>
                <div>
                  <div className="font-jakarta text-[36px] sm:text-[42px] leading-none font-bold text-writtenly-navy">
                    300+
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-2">
                    top-3 keywords
                  </div>
                </div>
                <div>
                  <div className="font-jakarta text-[36px] sm:text-[42px] leading-none font-bold text-writtenly-navy">
                    38%
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55554F] mt-2">
                    of demos from organic
                  </div>
                </div>
              </div>
              <Link
                href="/our-work"
                className="text-[16px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:decoration-writtenly-orange mt-auto transition-colors"
              >
                Read the story →
              </Link>
            </div>
          </div>

          {/* 3-Column Story Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-3.5">
              <div className="w-full aspect-[16/10] bg-[#F3F3F0] border border-[#E6E6E0] rounded-2xl p-6 flex flex-col justify-between">
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#55554F]">
                  Orbitly · AI Citations
                </span>
                <div className="font-jakarta text-[34px] font-bold text-writtenly-navy">
                  968{' '}
                  <span className="text-[14px] font-medium text-writtenly-orange">
                    +123% WoW
                  </span>
                </div>
              </div>
              <div className="text-[13px] text-[#55554F]">
                <b className="text-writtenly-navy">Orbitly</b> · Martech
              </div>
              <div className="font-jakarta text-[34px] font-bold leading-none text-writtenly-orange">
                968{' '}
                <span className="text-[15px] font-sans font-medium text-[#44443F]">
                  AI citations in a week
                </span>
              </div>
              <h3 className="text-[18px] leading-[1.4] font-semibold text-writtenly-navy">
                How Orbitly became the go-to AI answer for campaign analytics
              </h3>
              <Link
                href="/our-work"
                className="text-[15px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:decoration-writtenly-orange transition-colors"
              >
                Read story →
              </Link>
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="w-full aspect-[16/10] bg-[#F3F3F0] border border-[#E6E6E0] rounded-2xl p-6 flex flex-col justify-between">
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#55554F]">
                  Ledgerline · Migration
                </span>
                <div className="font-jakarta text-[34px] font-bold text-writtenly-navy">
                  +212%{' '}
                  <span className="text-[14px] font-medium text-writtenly-orange">
                    non-brand
                  </span>
                </div>
              </div>
              <div className="text-[13px] text-[#55554F]">
                <b className="text-writtenly-navy">Ledgerline</b> · Fintech SaaS
              </div>
              <div className="font-jakarta text-[34px] font-bold leading-none text-writtenly-orange">
                +212%{' '}
                <span className="text-[15px] font-sans font-medium text-[#44443F]">
                  non-brand clicks
                </span>
              </div>
              <h3 className="text-[18px] leading-[1.4] font-semibold text-writtenly-navy">
                How Ledgerline turned a risky site migration into a growth
                moment
              </h3>
              <Link
                href="/our-work"
                className="text-[15px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:decoration-writtenly-orange transition-colors"
              >
                Read story →
              </Link>
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="w-full aspect-[16/10] bg-[#F3F3F0] border border-[#E6E6E0] rounded-2xl p-6 flex flex-col justify-between">
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#55554F]">
                  Pathlight · Shortlisted
                </span>
                <div className="font-jakarta text-[34px] font-bold text-writtenly-navy">
                  5x{' '}
                  <span className="text-[14px] font-medium text-writtenly-orange">
                    AI share
                  </span>
                </div>
              </div>
              <div className="text-[13px] text-[#55554F]">
                <b className="text-writtenly-navy">Pathlight</b> · HR tech
              </div>
              <div className="font-jakarta text-[34px] font-bold leading-none text-writtenly-orange">
                5x{' '}
                <span className="text-[15px] font-sans font-medium text-[#44443F]">
                  visibility in AI answers
                </span>
              </div>
              <h3 className="text-[18px] leading-[1.4] font-semibold text-writtenly-navy">
                How Pathlight got shortlisted by AI for &quot;best onboarding
                software&quot;
              </h3>
              <Link
                href="/our-work"
                className="text-[15px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:decoration-writtenly-orange transition-colors"
              >
                Read story →
              </Link>
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <Link
              href="/our-work"
              className="border border-writtenly-navy text-writtenly-navy hover:bg-writtenly-navy hover:text-white text-[15px] font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              View all SaaS stories
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* 07 IN THEIR WORDS CAROUSEL */}
      <section
        className="bg-[#F3F3F0]"
        onMouseEnter={() => setIsTestimonialPaused(true)}
        onMouseLeave={() => setIsTestimonialPaused(false)}
      >
        <ScrollReveal className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-16 md:py-20 flex flex-col gap-10">
          <div className="flex flex-wrap justify-between items-end gap-5">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              IN THEIR WORDS
            </div>
            <div className="flex items-center gap-3 text-[14px] text-[#44443F]">
              <span className="tabular-nums font-medium">
                {testimonialIdx + 1} / {TESTIMONIAL_SLIDES.length}
              </span>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (prev) =>
                      (prev - 1 + TESTIMONIAL_SLIDES.length) %
                      TESTIMONIAL_SLIDES.length
                  )
                }
                className="w-12 h-12 rounded-full border border-[#CFCFC9] bg-white hover:border-writtenly-navy text-writtenly-navy flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (prev) => (prev + 1) % TESTIMONIAL_SLIDES.length
                  )
                }
                className="w-12 h-12 rounded-full bg-writtenly-navy hover:bg-writtenly-orange text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            {/* Featured Left Quote */}
            <div className="flex-[2] basis-[500px] bg-white rounded-[24px] p-8 sm:p-11 flex flex-col gap-8">
              <p className="font-jakarta text-[26px] sm:text-[32px] leading-[1.25] tracking-[-0.02em] font-medium text-writtenly-navy">
                {activeSlide.featured.quote}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-full bg-writtenly-navy text-white font-jakarta font-bold text-[15px] flex items-center justify-center shrink-0">
                    {activeSlide.featured.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-writtenly-navy">
                      {activeSlide.featured.name}
                    </div>
                    <div className="text-[14px] text-[#55554F]">
                      {activeSlide.featured.role}
                    </div>
                  </div>
                </div>
                <span className="text-[13px] font-semibold text-writtenly-orange bg-writtenly-orange/10 px-3.5 py-2 rounded-full">
                  {activeSlide.featured.result}
                </span>
              </div>
            </div>

            {/* Secondary Stacked Cards */}
            <div className="flex-1 basis-[300px] flex flex-col gap-6">
              {activeSlide.secondary.map((sec) => (
                <div
                  key={sec.author}
                  className="bg-white rounded-[24px] p-7 flex flex-col gap-4 flex-1"
                >
                  <p className="text-[18px] leading-[1.5] font-medium text-writtenly-navy">
                    {sec.quote}
                  </p>
                  <div className="text-[14px] text-[#55554F] mt-auto">
                    <b className="text-writtenly-navy">{sec.author}</b> ·{' '}
                    {sec.role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 08 FAQ */}
      <section>
        <ScrollReveal className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-16 md:py-20 flex flex-wrap gap-10 lg:gap-16 items-start">
          <div className="flex-1 basis-[280px] flex flex-col gap-5">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              FAQ
            </div>
            <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.06] tracking-[-0.03em] text-writtenly-navy">
              SaaS questions, answered.
            </h2>
            <Link
              href="/contact"
              className="text-[16px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:decoration-writtenly-orange transition-colors"
            >
              Still curious? Talk to a strategist →
            </Link>
          </div>

          <div className="flex-[2] basis-[480px] min-w-0">
            <FaqAccordion items={FAQ_ITEMS} defaultOpenIndex={0} />
          </div>
        </ScrollReveal>
      </section>

      {/* 09 OTHER INDUSTRIES + COMMON CTA */}
      <section className="bg-[#F3F3F0] border-t border-[#ECECE8]">
        <ScrollReveal className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-12 flex flex-wrap items-center gap-4 sm:gap-6">
          <span className="text-[12px] font-semibold tracking-[0.14em] text-[#55554F] shrink-0">
            OTHER INDUSTRIES
          </span>
          <Link
            href="/our-work"
            className="flex-1 basis-[260px] text-writtenly-navy bg-white border border-[#E4E4DF] hover:border-writtenly-orange rounded-2xl px-6 py-5 flex justify-between items-center font-jakarta text-[20px] font-semibold transition-colors"
          >
            <span>Fintech &amp; BFSI</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/services#industries"
            className="flex-1 basis-[260px] text-writtenly-navy bg-white border border-[#E4E4DF] hover:border-writtenly-orange rounded-2xl px-6 py-5 flex justify-between items-center font-jakarta text-[20px] font-semibold transition-colors"
          >
            <span>Consumer &amp; D2C</span>
            <span aria-hidden="true">→</span>
          </Link>
        </ScrollReveal>
      </section>

      <CommonCtaStrip
        heading="Be the answer your buyers find first."
        subtext="Get a SaaS growth audit with real projections, before you sign anything."
      />
    </div>
  );
}
