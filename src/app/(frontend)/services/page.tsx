'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Play,
} from 'lucide-react';
import { CaseStudyClientGrid } from '@/components/case-study/CaseStudyClientGrid';
import { FadeIn } from '@/components/ui/FadeIn';
import { AnimatedHeroTitle } from '@/components/contact/AnimatedHeroTitle';

const SERVICE_OPTIONS = [
  'SEO Content Writing',
  'Content Writing',
  'Social Media Marketing',
  'Automate Your Digital Growth',
];

const SERVICE_RATES: Record<string, number> = {
  'SEO Content Writing': 3.0,
  'Content Writing': 3.5,
  'Social Media Marketing': 4.0,
  'Automate Your Digital Growth': 4.5,
};

const WORD_VOLUME_COUNTS: Record<string, number> = {
  '1,500 words': 1500,
  '3,000 words': 3000,
  '5,000 words': 5000,
  '10,000 words': 10000,
  '15,000 words': 15000,
  '25,000 words': 25000,
};

const SCOPE_OPTIONS = Object.keys(WORD_VOLUME_COUNTS);

function StyledDropdown({
  id,
  label,
  labelClassName = 'block text-xs font-semibold text-slate-700 mb-1.5',
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  labelClassName?: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <label id={`${id}-label`} className={labelClassName}>
        {label}
      </label>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label`}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full h-12 px-4 rounded-xl bg-[#F3F4F8] border text-left text-sm font-medium text-writtenly-navy flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer ${
          open
            ? 'bg-white border-writtenly-orange ring-4 ring-writtenly-orange/15'
            : 'border-transparent hover:border-slate-300/80'
        }`}
      >
        <span className="truncate">{value}</span>
        <ChevronDown
          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-writtenly-orange' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute left-0 right-0 mt-2 z-30 rounded-2xl bg-white border border-slate-200/90 shadow-[0_18px_40px_-10px_rgba(11,27,54,0.2)] p-1.5 space-y-0.5"
        >
          {options.map((option) => {
            const selected = value === option;
            return (
              <li key={option}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-orange-50 text-writtenly-orange font-semibold'
                      : 'text-writtenly-navy hover:bg-slate-50 font-medium'
                  }`}
                >
                  <span>{option}</span>
                  {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const HERO_METRICS = [
  { label: 'Clients', value: '—' },
  { label: 'Countries', value: '—' },
  { label: 'Words Written', value: '—' },
];

const BENEFITS = [
  {
    title: 'Search-Led Content & SEO',
    description:
      'Keyword mapping, topic clusters, and search-intent content built to rank for high-intent queries and earn AI citations.',
  },
  {
    title: 'Bilingual & Regional Reach',
    description:
      'Culturally fluent content in English and regional languages that matches how your audience actually searches.',
  },
  {
    title: 'Compliance-Ready Accuracy',
    description:
      'Editorial workflows built for regulated categories like healthcare and fintech, structured for doctor or compliance review.',
  },
  {
    title: 'Brand Voice & Editorial Clarity',
    description:
      'Clear, jargon-free brand voice systems tailored to your readers—without dense fine print or generic filler.',
  },
  {
    title: 'Comparison & Conversion Pages',
    description:
      'High-intent comparison pages, website copy, and location or landing pages that turn organic search into sign-ups.',
  },
  {
    title: 'Consistent Publishing at Scale',
    description:
      'Dedicated editorial production capable of shipping steady monthly content calendars without slipping on quality.',
  },
];

const WHATS_INCLUDED = [
  'Search intent & keyword research',
  'Subject-matter & compliance-ready editing',
  'SEO structuring & internal linking',
  'Dedicated editorial point of contact',
];

const SERVICES_OFFERED = [
  {
    title: 'SEO Content Writing',
    summary:
      'Research-led articles, pillar guides, and comparison pages engineered around real search intent to build organic traffic and AI search visibility.',
    points: [
      'Topic mapping & search-intent briefs',
      'English and bilingual content production',
      'Structured answers for Google & AI search',
    ],
    href: '/our-work',
    ctaLabel: 'See SEO case studies',
  },
  {
    title: 'Content Writing',
    summary:
      'Website copy, product guides, and brand-voice assets written in plain, accurate language that builds trust with your audience.',
    points: [
      'Brand voice & editorial guidelines',
      'Product, location, and landing pages',
      'Compliance-checked editorial review',
    ],
    href: '/contact',
    ctaLabel: 'Discuss content writing',
  },
  {
    title: 'Social Media Marketing',
    summary:
      'Consistent social storytelling and distribution support that turns your core content engine into ongoing audience engagement.',
    points: [
      'Platform-native content calendars',
      'Campaign and brand narrative support',
      'Aligned with organic search & launch goals',
    ],
    href: '/contact',
    ctaLabel: 'Discuss social marketing',
  },
  {
    title: 'Automate Your Digital Growth',
    summary:
      'Connected content, SEO, and AI search workflows run by one team so your organic channel compounds month after month.',
    points: [
      'End-to-end editorial & publishing cadence',
      'Multi-channel content systems',
      'Ongoing performance & visibility tracking',
    ],
    href: '/contact',
    ctaLabel: 'Explore growth systems',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Search Audit',
    description: 'Review your category, existing rankings, and audience search behavior.',
  },
  {
    step: '02',
    title: 'Content Roadmap & Briefs',
    description: 'Map high-intent topics, brand voice rules, and structured outlines.',
  },
  {
    step: '03',
    title: 'Writing & Review',
    description: 'Drafting by domain writers followed by editorial and compliance checks.',
  },
  {
    step: '04',
    title: 'Publish & Measure',
    description: 'Live publication, search tracking, and ongoing iteration.',
  },
];

const INDUSTRIES_LEFT = [
  'Healthcare & Cancer Care',
  'FinTech & Neobanking',
  'EdTech & Study Abroad',
  'SaaS & Nonprofit Tech',
];

const INDUSTRIES_RIGHT = [
  'B2B Technology',
  'Consumer & Digital Brands',
  'Professional Services',
  'Marketing & Growth Teams',
];

const WH_ADVANTAGES = [
  {
    number: '1',
    title: 'Human-Led Research',
    description:
      'Every piece starts with real search intent and verified facts—never generic filler.',
  },
  {
    number: '2',
    title: 'Built for Strict Categories',
    description:
      'Proven workflows for healthcare, fintech, and education where accuracy is non-negotiable.',
  },
  {
    number: '3',
    title: 'One Integrated Team',
    description:
      'Strategy, writing, SEO, AI search optimization, and editing coordinated under one roof.',
  },
  {
    number: '4',
    title: 'Measurable Outcomes',
    description:
      'Focused on organic clicks, page-one rankings, AI citations, and qualified sign-ups.',
  },
];

const FAQS = [
  {
    question: 'What services does WrittenlyHub offer?',
    answer:
      'WrittenlyHub provides SEO Content Writing, Content Writing, Social Media Marketing, and end-to-end organic growth content systems.',
  },
  {
    question: 'Which industries do you work with?',
    answer:
      'Our published case studies span healthcare (Everhope Oncology), SaaS and nonprofit tech (Zeffy), fintech (Fi Money), and EdTech (upGrad Study Abroad).',
  },
  {
    question: 'How do you handle regulated or technical topics?',
    answer:
      'We build clear editorial and compliance review steps into the workflow—such as doctor-approved medical guides or compliance-reviewed fintech content—before anything goes live.',
  },
  {
    question: 'How is pricing structured?',
    answer:
      'Pricing depends on your selected service, content format, and monthly scope. Use the estimator or reach out via our contact page for a tailored proposal.',
  },
];

const VIDEO_TESTIMONIALS = [
  {
    client: 'upGrad Study Abroad',
    tag: 'EdTech · 843K → 1.2M+ Monthly Organic Visits',
    quote:
      '"For nearly two years, WrittenlyHub has supported us with well-written study abroad content and student essays. Their strategic support, consistent quality, and deep understanding of academic tone helped us scale high-conversion pages and improve student outcomes across regions."',
    videoSrc: '',
    poster: '/images/case-studies/upgrad-study-abroad/thumbnail.jpg',
  },
  {
    client: 'Everhope Oncology',
    tag: 'Healthcare · 0 → 423K+ Organic Clicks',
    quote: null,
    videoSrc: '',
    poster: '/images/case-studies/everhope-oncology/thumbnail.jpg',
  },
  {
    client: 'Zeffy',
    tag: 'Nonprofit SaaS · 25x Organic Traffic Growth',
    quote: null,
    videoSrc: '',
    poster: '/images/case-studies/zeffy/thumbnail.jpg',
  },
  {
    client: 'Fi Money',
    tag: 'FinTech · +41% Organic Traffic in 120 Days',
    quote: null,
    videoSrc: '',
    poster: '/images/case-studies/fi-money/thumbnail.jpg',
  },
];

function CtaStrip({
  heading,
  subtext,
  buttonLabel = 'Book a Call',
  href = '/contact',
}: {
  heading: string;
  subtext: string;
  buttonLabel?: string;
  href?: string;
}) {
  return (
    <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter">
      <div className="rounded-2xl bg-writtenly-navy text-white px-6 sm:px-10 py-6 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-md">
        <div>
          <h3 className="font-display font-bold text-lg sm:text-xl text-white">{heading}</h3>
          <p className="text-sm text-white/75 mt-1">{subtext}</p>
        </div>
        <Link
          href={href}
          className="shrink-0 inline-flex items-center gap-2 rounded-full bg-writtenly-orange hover:bg-writtenly-orange/90 text-white text-sm font-bold px-6 py-3 transition-colors"
        >
          <span>{buttonLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  // Hero 3-field form state
  const [heroName, setHeroName] = useState('');
  const [heroEmail, setHeroEmail] = useState('');
  const [heroService, setHeroService] = useState('SEO Content Writing');
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroError, setHeroError] = useState<string | null>(null);
  const [heroSubmitted, setHeroSubmitted] = useState(false);

  // Pricing calculator 2-field state
  const [calcService, setCalcService] = useState('SEO Content Writing');
  const [calcScope, setCalcScope] = useState('3,000 words');
  const ratePerWord = SERVICE_RATES[calcService] ?? 3.0;
  const selectedWords = WORD_VOLUME_COUNTS[calcScope] ?? 3000;
  const estimatedTotal = Math.round(selectedWords * ratePerWord);
  const formattedTotal = new Intl.NumberFormat('en-IN').format(estimatedTotal);

  // Process Timeline interactive state
  const [activeStep, setActiveStep] = useState(0);
  const [timelinePaused, setTimelinePaused] = useState(false);

  useEffect(() => {
    if (timelinePaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [timelinePaused]);

  // Testimonials video carousel state
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const currentTestimonial = VIDEO_TESTIMONIALS[activeTestimonial];
  const prevTestimonial = () =>
    setActiveTestimonial((prev) => (prev - 1 + VIDEO_TESTIMONIALS.length) % VIDEO_TESTIMONIALS.length);
  const nextTestimonial = () =>
    setActiveTestimonial((prev) => (prev + 1) % VIDEO_TESTIMONIALS.length);

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHeroError(null);
    setHeroSubmitting(true);

    try {
      const res = await fetch('/api/services-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: heroName,
          email: heroEmail,
          service: heroService,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setHeroError(data?.error || 'Please check your details and try again.');
        return;
      }
      setHeroSubmitted(true);
    } catch {
      setHeroError('Unable to submit right now. Please try again.');
    } finally {
      setHeroSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-writtenly-navy antialiased">
      {/* ── Section 1: Service Landing Hero ── */}
      <section className="pt-20 sm:pt-28 pb-20 sm:pb-28 border-b border-slate-200/70 bg-white">
        <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left: Animated Headline + Small Subheading + 3 Horizontal Metric Blocks */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <AnimatedHeroTitle
                  parts={[
                    { text: 'Content & SEO', className: 'text-writtenly-orange block', noSpaceAfter: true },
                    { text: 'Services', className: 'text-writtenly-navy block' },
                  ]}
                  className="font-display font-extrabold text-5xl sm:text-6xl lg:text-[68px] leading-[1.04] tracking-tight"
                  baseDelay={0.15}
                  letterDelay={0.035}
                />

                <div className="animate-fade-in-up" style={{ animationDelay: '550ms' }}>
                  <p className="text-sm sm:text-base text-slate-500 max-w-md mt-5 leading-relaxed">
                    Editorial strategy, SEO content, and growth systems built for measurable organic results.
                  </p>
                </div>
              </div>

              {/* Three key information blocks aligned horizontally */}
              <div
                className="animate-fade-in-up grid grid-cols-3 gap-6 sm:gap-10 mt-12 pt-8 border-t border-slate-200/70 max-w-lg"
                style={{ animationDelay: '650ms' }}
              >
                {HERO_METRICS.map((item) => (
                  <div key={item.label}>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-writtenly-navy leading-none">
                      {item.value}
                    </p>
                    <p className="text-xs sm:text-[13px] font-semibold text-slate-500 mt-2">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Compact 3-Field Form + CTA */}
            <div className="lg:col-span-5 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
              <div className="relative rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-8 shadow-[0_24px_60px_-15px_rgba(11,27,54,0.18),0_4px_16px_-4px_rgba(11,27,54,0.06)] hover:shadow-[0_28px_70px_-15px_rgba(11,27,54,0.24)] transition-shadow duration-300">
                <div className="absolute top-0 left-6 right-6 h-1 rounded-b-full bg-gradient-to-r from-writtenly-orange via-[#ff7b3b] to-writtenly-navy" />
                {heroSubmitted ? (
                  <div className="py-6 text-center space-y-3">
                    <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <Check className="w-5 h-5" />
                    </div>
                    <h2 className="font-display font-bold text-xl text-writtenly-navy">
                      Request Received
                    </h2>
                    <p className="text-sm text-slate-600">
                      Thanks, {heroName}. Our team will follow up at {heroEmail} regarding{' '}
                      <span className="font-semibold text-writtenly-navy">{heroService}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setHeroSubmitted(false);
                        setHeroName('');
                        setHeroEmail('');
                      }}
                      className="text-xs font-semibold text-writtenly-orange hover:underline cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleHeroSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="svc-hero-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="svc-hero-name"
                        type="text"
                        required
                        value={heroName}
                        onChange={(e) => setHeroName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full h-12 px-4 rounded-xl bg-[#F3F4F8] border border-transparent hover:border-slate-300/80 focus:bg-white focus:border-writtenly-orange focus:ring-4 focus:ring-writtenly-orange/15 focus:outline-none text-sm text-writtenly-navy placeholder:text-slate-400 transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="svc-hero-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="svc-hero-email"
                        type="email"
                        required
                        value={heroEmail}
                        onChange={(e) => setHeroEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full h-12 px-4 rounded-xl bg-[#F3F4F8] border border-transparent hover:border-slate-300/80 focus:bg-white focus:border-writtenly-orange focus:ring-4 focus:ring-writtenly-orange/15 focus:outline-none text-sm text-writtenly-navy placeholder:text-slate-400 transition-all duration-200"
                      />
                    </div>

                    <StyledDropdown
                      id="svc-hero-service"
                      label="Service Interested In *"
                      value={heroService}
                      options={SERVICE_OPTIONS}
                      onChange={setHeroService}
                    />

                    {heroError && (
                      <p className="text-xs font-medium text-red-600">{heroError}</p>
                    )}

                    <button
                      type="submit"
                      disabled={heroSubmitting}
                      className="w-full h-12 rounded-xl bg-writtenly-orange hover:bg-[#e24e06] disabled:opacity-60 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_-6px_rgba(234,88,12,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(234,88,12,0.55)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                    >
                      <span>{heroSubmitting ? 'Sending...' : 'Request a Proposal'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2: How We Can Benefit You? (Bento Showcase) ── */}
      <section className="py-16 sm:py-24 border-b border-slate-200/80 bg-white" id="benefits">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-writtenly-navy tracking-tight">
              How We Can <span className="text-writtenly-orange">Benefit You?</span>
            </h2>
          </div>

          {/* Top Asymmetric Bento Cluster */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Card 1 (Tall Featured Left Card): Search-Led Content & SEO */}
            <FadeIn delay={0.05} direction="up" className="lg:col-span-6">
              <div className="h-full min-h-[380px] sm:min-h-[430px] rounded-3xl bg-gradient-to-br from-[#0B1B36] via-[#13294E] to-[#1D3B6E] text-white p-7 sm:p-9 flex flex-col justify-between overflow-hidden shadow-[0_24px_55px_-18px_rgba(11,27,54,0.38)] group">
                <div className="max-w-md">
                  <h3 className="font-display font-extrabold text-2xl sm:text-[26px] tracking-tight text-white">
                    {BENEFITS[0].title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                    {BENEFITS[0].description}
                  </p>
                </div>

                {/* Mini Case-Study Browser Preview */}
                <div className="mt-8 -mb-7 sm:-mb-9 rounded-t-2xl bg-white text-writtenly-navy p-5 shadow-2xl border border-white/20 transform group-hover:-translate-y-1.5 transition-transform duration-300">
                  <div className="flex items-center gap-1.5 mb-3.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <span className="ml-2 text-[11px] font-semibold text-slate-400">
                      writtenlyhub.com/our-work
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#FAFBFD] border border-slate-200/80 p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Everhope Oncology
                      </p>
                      <p className="font-display font-extrabold text-lg sm:text-xl text-writtenly-navy mt-1">
                        0 → 423K+
                      </p>
                      <p className="text-[11px] text-writtenly-orange font-semibold">Organic Clicks</p>
                    </div>
                    <div className="rounded-xl bg-[#FAFBFD] border border-slate-200/80 p-3.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Zeffy
                      </p>
                      <p className="font-display font-extrabold text-lg sm:text-xl text-writtenly-navy mt-1">
                        25x Growth
                      </p>
                      <p className="text-[11px] text-writtenly-orange font-semibold">Organic Traffic</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Right Column: Two Stacked Horizontal Cards */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {/* Card 2: Comparison & Conversion Pages */}
              <FadeIn delay={0.1} direction="up" className="flex-1">
                <div className="h-full min-h-[200px] rounded-3xl bg-gradient-to-br from-[#162C54] to-[#0B1B36] text-white p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6 overflow-hidden shadow-[0_20px_45px_-16px_rgba(11,27,54,0.32)] group">
                  <div className="w-full sm:w-44 shrink-0 rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-sm transform group-hover:scale-[1.03] transition-transform duration-300">
                    <div className="flex items-center justify-between text-[11px] text-white/70 mb-2">
                      <span>Comparison Pages</span>
                      <span className="text-writtenly-orange font-bold">50+</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 w-full rounded-full bg-white/25" />
                      <div className="h-2 w-4/5 rounded-full bg-writtenly-orange/80" />
                      <div className="h-2 w-3/5 rounded-full bg-white/20" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-white">
                      {BENEFITS[4].title}
                    </h3>
                    <p className="mt-2 text-sm text-white/80 leading-relaxed">
                      {BENEFITS[4].description}
                    </p>
                  </div>
                </div>
              </FadeIn>

              {/* Card 3: Bilingual & Regional Reach / AI Visibility */}
              <FadeIn delay={0.15} direction="up" className="flex-1">
                <div className="h-full min-h-[200px] rounded-3xl bg-gradient-to-br from-[#EA580C] to-[#C2410C] text-white p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6 overflow-hidden shadow-[0_20px_45px_-16px_rgba(234,88,12,0.35)] group relative">
                  <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-white/25" />
                    <div className="absolute inset-3 rounded-full border border-white/30" />
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-300">
                      <span className="font-display font-extrabold text-sm text-white">EN / HI</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-white">
                      {BENEFITS[1].title}
                    </h3>
                    <p className="mt-2 text-sm text-white/90 leading-relaxed">
                      {BENEFITS[1].description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Bottom Bento Row (Remaining 3 Benefits) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
            {/* Card 4: Compliance-Ready Accuracy */}
            <FadeIn delay={0.2} direction="up" className="lg:col-span-6">
              <div className="h-full min-h-[240px] rounded-3xl bg-gradient-to-br from-[#0F2444] to-[#08152B] text-white p-7 sm:p-8 flex flex-col justify-between overflow-hidden shadow-[0_20px_45px_-16px_rgba(11,27,54,0.3)]">
                <div>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                    {BENEFITS[2].title}
                  </h3>
                  <p className="mt-2 text-sm text-white/80 leading-relaxed max-w-lg">
                    {BENEFITS[2].description}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {['Doctor-Approved Medical', 'Compliance-Reviewed FinTech', 'Fact-Checked Sources'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Card 5: Brand Voice & Editorial Clarity */}
            <FadeIn delay={0.25} direction="up" className="lg:col-span-3">
              <div className="h-full min-h-[240px] rounded-3xl bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white p-7 flex flex-col justify-between shadow-[0_20px_45px_-16px_rgba(234,88,12,0.32)]">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-white">
                    {BENEFITS[3].title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/90 leading-relaxed">
                    {BENEFITS[3].description}
                  </p>
                </div>
                <span className="mt-6 inline-block text-xs font-bold uppercase tracking-wider text-white/80">
                  Jargon-Free Voice
                </span>
              </div>
            </FadeIn>

            {/* Card 6: Consistent Publishing at Scale */}
            <FadeIn delay={0.3} direction="up" className="lg:col-span-3">
              <div className="h-full min-h-[240px] rounded-3xl bg-gradient-to-br from-[#13294E] to-[#0B1B36] text-white p-7 flex flex-col justify-between shadow-[0_20px_45px_-16px_rgba(11,27,54,0.3)]">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-white">
                    {BENEFITS[5].title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                    {BENEFITS[5].description}
                  </p>
                </div>
                <span className="mt-6 inline-block text-xs font-bold uppercase tracking-wider text-writtenly-orange">
                  Monthly Cadence
                </span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Section 3: Pricing Calculator ── */}
      <section className="py-16 sm:py-20 border-b border-slate-200/80 bg-[#FAFBFD]" id="pricing">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-writtenly-navy tracking-tight">
              Pricing <span className="text-writtenly-orange">Calculator</span>
            </h2>
          </div>

          <div className="relative rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-[0_24px_60px_-15px_rgba(11,27,54,0.18),0_4px_16px_-4px_rgba(11,27,54,0.06)] hover:shadow-[0_28px_70px_-15px_rgba(11,27,54,0.24)] transition-shadow duration-300">
            <div className="absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r from-writtenly-orange via-[#ff7b3b] to-writtenly-navy" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Side: Two Input Fields */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <StyledDropdown
                    id="calc-service"
                    label="Service Type"
                    labelClassName="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2"
                    value={calcService}
                    options={SERVICE_OPTIONS}
                    onChange={setCalcService}
                  />

                  <StyledDropdown
                    id="calc-scope"
                    label="Word Volume"
                    labelClassName="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2"
                    value={calcScope}
                    options={SCOPE_OPTIONS}
                    onChange={setCalcScope}
                  />
                </div>

                {/* Live Calculated Pricing Output */}
                <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Estimated Total
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-extrabold text-writtenly-navy tabular-nums whitespace-nowrap mt-1">
                      ₹&nbsp;{formattedTotal}
                    </p>
                    <p className="text-xs font-medium text-slate-500 mt-1 whitespace-nowrap">
                      ₹ {ratePerWord.toFixed(2)} / word × {calcScope}
                    </p>
                  </div>
                  <Link
                    href={`/contact?service=${encodeURIComponent(calcService)}&scope=${encodeURIComponent(calcScope)}`}
                    className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-writtenly-orange hover:bg-[#e24e06] text-white text-sm font-bold px-6 py-3.5 shadow-[0_10px_24px_-6px_rgba(234,88,12,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(234,88,12,0.55)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right Side: What's Included (separated visually) */}
              <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10">
                <h3 className="font-display font-bold text-xl text-writtenly-navy mb-5">
                  What&apos;s Included
                </h3>
                <ul className="space-y-3.5">
                  {WHATS_INCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-orange-50 text-writtenly-orange flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 4: Services We Offer (Alternating Rows) ── */}
      <section className="py-16 sm:py-20" id="services-we-offer">
        <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-writtenly-navy tracking-tight">
              Services We <span className="text-writtenly-orange">Offer</span>
            </h2>
          </div>

          <div className="space-y-12 sm:space-y-16 max-w-5xl mx-auto">
            {SERVICES_OFFERED.map((service, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <div
                  key={service.title}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
                >
                  <div className={`md:col-span-5 ${isReversed ? 'md:order-2' : ''}`}>
                    <div className="rounded-2xl bg-[#FAFBFD] border border-slate-200/90 p-7 aspect-[4/3] flex flex-col justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-widest text-writtenly-orange">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="font-display font-bold text-xl text-writtenly-navy">
                          {service.title}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {service.points.map((pt) => (
                            <span
                              key={pt}
                              className="text-xs px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600"
                            >
                              {pt}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`md:col-span-7 space-y-4 ${isReversed ? 'md:order-1' : ''}`}>
                    <h3 className="font-display font-bold text-2xl text-writtenly-navy">
                      {service.title}
                    </h3>
                    <p className="text-base text-slate-600 leading-relaxed">{service.summary}</p>
                    <ul className="space-y-2 pt-1">
                      {service.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-sm text-slate-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-writtenly-orange shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-writtenly-orange hover:underline"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Bar 1 ── */}
      <section className="pb-16">
        <CtaStrip
          heading="Ready to build a consistent content engine?"
          subtext="Share your goals with our editorial team and get a tailored scope."
          buttonLabel="Get Started"
        />
      </section>

      {/* ── Section 5: Process Timeline [Animated] ── */}
      <section className="py-16 sm:py-24 border-y border-slate-200/80 bg-[#FAFBFD]" id="process">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-writtenly-navy tracking-tight">
              Process <span className="text-writtenly-orange">Timeline</span>
            </h2>
          </div>

          <div
            className="relative"
            onMouseEnter={() => setTimelinePaused(true)}
            onMouseLeave={() => setTimelinePaused(false)}
          >
            {/* Central horizontal track + animated orange progress line (desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-[12.5%] right-[12.5%] h-1 -translate-y-1/2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-writtenly-orange to-[#ff7b3b] rounded-full transition-all duration-700 ease-out"
                style={{ width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 relative z-10">
              {PROCESS_STEPS.map((step, idx) => {
                const isTop = idx % 2 === 1;
                const isActive = idx === activeStep;
                const isCompleted = idx < activeStep;

                return (
                  <FadeIn key={step.step} delay={idx * 0.08} direction="up">
                    <div
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      className={`relative flex flex-col items-center cursor-pointer lg:h-[360px] ${
                        isTop ? 'lg:justify-start' : 'lg:justify-end'
                      }`}
                    >
                      {/* Timeline Node (centered on track on desktop) */}
                      <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center z-20">
                        {isActive && (
                          <span className="absolute w-11 h-11 rounded-full bg-writtenly-orange/25 animate-ping" />
                        )}
                        <div
                          className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-display font-extrabold text-xs transition-all duration-300 ${
                            isActive
                              ? 'bg-writtenly-orange border-writtenly-orange text-white scale-110 shadow-[0_0_20px_rgba(234,88,12,0.45)]'
                              : isCompleted
                                ? 'bg-writtenly-navy border-writtenly-navy text-white'
                                : 'bg-white border-slate-300 text-slate-500'
                          }`}
                        >
                          {isCompleted ? <Check className="w-4 h-4" aria-hidden="true" /> : step.step}
                        </div>
                      </div>

                      {/* Vertical Stem connecting node to card (desktop) */}
                      <div
                        className={`hidden lg:block absolute left-1/2 -translate-x-1/2 w-0.5 h-8 transition-colors duration-300 ${
                          isTop ? 'bottom-1/2 mb-[18px]' : 'top-1/2 mt-[18px]'
                        } ${isActive || isCompleted ? 'bg-writtenly-orange' : 'bg-slate-200'}`}
                      />

                      {/* Step Card */}
                      <div
                        className={`w-full rounded-2xl bg-white border p-5 sm:p-6 transition-all duration-300 relative overflow-hidden ${
                          isActive
                            ? 'border-writtenly-orange/60 shadow-[0_20px_45px_-15px_rgba(234,88,12,0.25)] -translate-y-1'
                            : 'border-slate-200/90 shadow-xs opacity-80 hover:opacity-100 hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`absolute top-0 left-0 right-0 h-1 transition-opacity duration-300 ${
                            isActive ? 'bg-writtenly-orange opacity-100' : 'opacity-0'
                          }`}
                        />
                        <div className="flex items-center justify-between mb-1.5">
                          <span
                            className={`text-xs font-extrabold tracking-wider ${
                              isActive ? 'text-writtenly-orange' : 'text-slate-400'
                            }`}
                          >
                            STEP {step.step}
                          </span>
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-writtenly-orange animate-pulse" />
                          )}
                        </div>
                        <h3 className="font-display font-bold text-base text-writtenly-navy">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 6: Industries We Serve (2 columns) ── */}
      <section className="py-16 sm:py-24 border-b border-slate-200/80 bg-white" id="industries">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="text-center mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-writtenly-navy tracking-tight">
              Industries We <span className="text-writtenly-orange">Serve</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {INDUSTRIES_LEFT.concat(INDUSTRIES_RIGHT).map((industry, idx) => (
              <div
                key={industry}
                className="group rounded-2xl bg-[#FAFBFD] hover:bg-white border border-slate-200/80 hover:border-writtenly-orange/40 hover:shadow-[0_12px_28px_-14px_rgba(11,27,54,0.16)] px-5 py-4 flex items-center justify-between gap-4 transition-all duration-200"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-7 h-7 rounded-lg bg-orange-50 text-writtenly-orange font-display font-extrabold text-xs flex items-center justify-center shrink-0 group-hover:bg-writtenly-orange group-hover:text-white transition-colors">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-writtenly-navy">
                    {industry}
                  </span>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-slate-300 group-hover:text-writtenly-orange group-hover:translate-x-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 7: Companies (Client Logo Block) ── */}
      <section className="py-12 border-b border-slate-200/80 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-gutter">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C2410C] text-center mb-2">
            Trusted by leading brands
          </p>
          <CaseStudyClientGrid />
        </div>
      </section>

      {/* ── Section 8: The WH Advantage (4 numbered columns) ── */}
      <section className="py-16 sm:py-20" id="advantage">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="text-center mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-writtenly-navy tracking-tight">
              The WH <span className="text-writtenly-orange">Advantage</span>
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90">
            {WH_ADVANTAGES.map((adv) => (
              <div key={adv.number} className="p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-full border-2 border-writtenly-navy text-writtenly-navy font-display font-extrabold text-sm flex items-center justify-center mb-5">
                    {adv.number}
                  </div>
                  <h3 className="font-display font-bold text-base text-writtenly-navy mb-2">
                    {adv.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{adv.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Bar 2 ── */}
      <section className="pb-16">
        <CtaStrip
          heading="Looking for an editorial partner you can rely on?"
          subtext="Book a quick call with our client partnership team."
          buttonLabel="Book a Call"
        />
      </section>

      {/* ── Section 9: Testimonials [videos] (scroll) ── */}
      <section className="py-16 sm:py-24 border-y border-slate-200/80 bg-[#FAFBFD]" id="testimonials">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-writtenly-navy tracking-tight">
              Client <span className="text-writtenly-orange">Testimonials</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 max-w-5xl mx-auto">
            {/* Left Scroll Arrow (desktop) */}
            <button
              type="button"
              onClick={prevTestimonial}
              aria-label="Previous video testimonial"
              className="hidden sm:flex w-11 h-11 rounded-full bg-white border border-slate-200/90 text-writtenly-navy hover:border-writtenly-orange hover:text-writtenly-orange shadow-sm items-center justify-center shrink-0 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Sleek Horizontal Split Video Testimonial Card */}
            <div className="flex-1 relative rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_24px_60px_-15px_rgba(11,27,54,0.16)] grid grid-cols-1 md:grid-cols-12">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-writtenly-orange via-[#ff7b3b] to-writtenly-navy z-20" />

              {/* Left: Clean Video Stage (7 cols) */}
              <div className="md:col-span-7 relative aspect-[16/10] md:aspect-auto md:min-h-[300px] bg-[#0B1B36] overflow-hidden">
                {currentTestimonial.videoSrc ? (
                  <video
                    key={currentTestimonial.client}
                    src={currentTestimonial.videoSrc}
                    poster={currentTestimonial.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center group">
                    {currentTestimonial.poster && (
                      <img
                        src={currentTestimonial.poster}
                        alt={`${currentTestimonial.client} case study`}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B36]/75 via-[#0B1B36]/25 to-transparent" />
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 text-writtenly-orange flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-200">
                        <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" aria-hidden="true" />
                      </div>
                      <span className="mt-3 px-3 py-1 rounded-full bg-[#0B1B36]/80 backdrop-blur-sm text-[11px] font-semibold text-white/90 border border-white/15">
                        Video recording pending
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Clean Editorial Quote / Details Panel (5 cols) */}
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-50 text-writtenly-orange text-xs font-bold">
                    {currentTestimonial.client}
                  </span>
                  <p className="text-xs font-semibold text-slate-400 mt-2.5">
                    {currentTestimonial.tag}
                  </p>

                  {currentTestimonial.quote ? (
                    <blockquote className="mt-4 text-sm sm:text-[15px] text-writtenly-navy font-medium leading-relaxed">
                      {currentTestimonial.quote}
                    </blockquote>
                  ) : (
                    <p className="mt-4 text-sm text-slate-500 leading-relaxed">
                      Verified client video testimonial for {currentTestimonial.client} will appear here once uploaded.
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link
                    href="/our-work"
                    className="font-bold text-writtenly-orange hover:underline inline-flex items-center gap-1"
                  >
                    <span>View case study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <span className="font-semibold text-slate-400">
                    0{activeTestimonial + 1} / 0{VIDEO_TESTIMONIALS.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Scroll Arrow (matching sketch) */}
            <button
              type="button"
              onClick={nextTestimonial}
              aria-label="Next video testimonial"
              className="w-11 h-11 rounded-full bg-white border border-slate-200/90 text-writtenly-navy hover:border-writtenly-orange hover:text-writtenly-orange shadow-sm flex items-center justify-center shrink-0 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Slide Dots + Mobile Prev/Next */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {VIDEO_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.client}
                type="button"
                onClick={() => setActiveTestimonial(idx)}
                aria-label={`View ${item.client} testimonial`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeTestimonial
                    ? 'w-7 bg-writtenly-orange'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 10: Check Out Our Past Work ── */}
      <section className="py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-writtenly-navy">
                Check Out Our <span className="text-writtenly-orange">Past Work</span>
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                See real results for Everhope Oncology, Zeffy, Fi Money, and upGrad Study Abroad.
              </p>
            </div>
            <Link
              href="/our-work"
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-writtenly-navy hover:bg-slate-900 text-white font-bold text-sm px-6 py-3.5 transition-colors"
            >
              <span>View Our Work</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Section 11: FAQs ── */}
      <section className="py-16 sm:py-20 border-t border-slate-200/80 bg-[#FAFBFD]" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-gutter">
          <div className="text-center mb-10">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-writtenly-navy tracking-tight">
              Common <span className="text-writtenly-orange">FAQs</span>
            </h2>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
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
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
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
        </div>
      </section>

      {/* ── Final CTA Bar ── */}
      <section className="py-14 bg-white">
        <CtaStrip
          heading="Have a content project in mind?"
          subtext="Talk to our team at services@writtenlyhub.com or book a call."
          buttonLabel="Contact Us"
        />
      </section>
    </div>
  );
}
