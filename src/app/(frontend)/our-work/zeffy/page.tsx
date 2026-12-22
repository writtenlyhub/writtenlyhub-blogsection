import type { Metadata } from 'next';
import { CaseStudyTemplate } from '@/components/case-study/CaseStudyTemplate';
import type { CaseStudyData } from '@/components/case-study/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');
const CANONICAL_URL = `${SITE_URL}/our-work/zeffy`;

const SEO_TITLE = "How We Grew Zeffy's Organic Traffic 25x | WrittenlyHub";
const SEO_DESCRIPTION =
  "How WrittenlyHub grew Zeffy's organic traffic 25x, earned 3,600+ AI mentions a day and lifted sign-ups 35% with one content, SEO and AI search team.";

export const metadata: Metadata = {
  title: {
    absolute: SEO_TITLE,
  },
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: CANONICAL_URL,
    siteName: 'WrittenlyHub',
    type: 'article',
    images: [
      {
        url: `${SITE_URL}/images/og/default-og.webp`,
        width: 1200,
        height: 630,
        alt: 'Zeffy Case Study by WrittenlyHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [`${SITE_URL}/images/og/default-og.webp`],
  },
};

const zeffyCaseStudyData: CaseStudyData = {
  slug: 'zeffy',
  breadcrumbClient: 'Zeffy – Growth Story',
  eyebrow: 'CASE STUDY',
  h1Segments: [
    { text: 'How ', orange: true },
    { text: "we grew Zeffy's organic traffic 25x and got it recommended by AI" },
  ],
  intro:
    "A crowded category, low authority and rivals with a big head start. We built Zeffy's organic growth from scratch, with one team running strategy, content, SEO, AI search, social and design. Sign-ups grew 35%.",
  factBoxes: [
    { label: 'CLIENT', value: 'Zeffy', boldValue: true },
    { label: 'INDUSTRY', value: 'Nonprofit tech' },
    { label: 'PARTNERSHIP', value: '2024–2025' },
    { label: 'WE RAN', value: 'Strategy, content, SEO, AI search, social, design' },
    { label: 'MARKET', value: 'US and Canada' },
    { label: 'GOAL', value: 'More sign-ups from organic' },
  ],
  heroVisual: {
    searchQuery: 'best free fundraising platform for nonprofits',
    pendingSlot: 'Google results and a ChatGPT answer, both with Zeffy on top (Asset 1)',
  },
  headlineStats: [
    { prefix: '9K → ', value: '64K', label: 'KEYWORDS RANKED' },
    { value: '25x', label: 'ORGANIC TRAFFIC' },
    { value: '+35%', label: 'SIGN-UPS. THE ONE THAT MATTERS.', highlightOrange: true },
    { value: '3,600+', label: 'AI MENTIONS DAILY' },
  ],
  tldr: {
    label: 'TL;DR, FOR THE BUSY ONES',
    points: [
      {
        lead: 'The problem:',
        text: 'nonprofits searching for free fundraising found paid platforms first.',
      },
      {
        lead: 'The fix:',
        text: 'a research-led content system, 30 blogs a month, 50+ comparison pages, and SEO and LLM optimization, run by one team.',
      },
      {
        lead: 'The result:',
        text: 'Zeffy became the name Google and AI recommend for free fundraising.',
      },
    ],
  },
  proof: {
    eyebrow: 'THE PROOF',
    headingSegments: [
      { text: 'Graphs ', orange: true },
      { text: 'that go up and to the right.' },
    ],
    subline: 'Sorry, we had to.',
    layout: 'bento',
    tiles: [
      {
        bentoSpan: 'md:col-span-7',
        boldPrefix: '9K → 64K keywords.',
        caption: 'You can probably guess where we started.',
        pendingSlots: ['Semrush keyword trend for zeffy.com (9K → 64K) (Asset 2)'],
      },
      {
        bentoSpan: 'md:col-span-5',
        boldPrefix: 'Ask ChatGPT.',
        caption: 'It names Zeffy first.',
        pendingSlots: ['ChatGPT answer to "What\'s the best free fundraising platform for nonprofits?" (Asset 3)'],
      },
      {
        bentoSpan: 'md:col-span-5',
        boldPrefix: '50+ comparison pages.',
        caption: "Zeffy's $0 next to everyone's fees.",
        pendingSlots: ['Screenshot of one live Zeffy comparison page (Asset 4)'],
      },
      {
        bentoSpan: 'md:col-span-7',
        boldPrefix: 'The topic map.',
        caption: 'Every nonprofit question, one page to answer it.',
        pendingSlots: ['Zeffy topic map (Asset 5)'],
      },
      {
        bentoSpan: 'md:col-span-6',
        boldPrefix: '25x organic traffic growth.',
        caption: 'Compounding non-branded search traffic across US and Canada.',
        pendingSlots: ['Additional verified graph pending: Zeffy organic traffic curve'],
      },
      {
        bentoSpan: 'md:col-span-6',
        boldPrefix: '3,600+ daily AI mentions.',
        caption: 'Consistent visibility across AI answer engines.',
        pendingSlots: ['Additional verified graph pending: Zeffy AI visibility trend'],
      },
    ],
  },
  problem: {
    eyebrow: 'THE PROBLEM',
    headingSegments: [
      { text: 'Zeffy ', orange: true },
      { text: 'had the better product. Its rivals had the authority.' },
    ],
    paragraph:
      "Bigger, older platforms owned the search results, so nonprofits looking for free fundraising found paid tools first. Winning meant building Zeffy's authority from scratch.",
    points: [
      {
        lead: 'Low authority.',
        text: 'Established competitors had years of content and links behind them. Zeffy had to earn its place.',
      },
      {
        lead: 'A crowded market.',
        text: 'Every fundraising platform was fighting for the same searches, "free fundraising platform" included.',
      },
      {
        lead: "Someone else's story.",
        text: 'Search results and AI answers repeated what competitors said. Zeffy needed a narrative of its own.',
      },
    ],
  },
  beforeAfter: {
    beforeLabel: 'Before: 9K keywords',
    afterLabel: 'After: 64K keywords',
    beforeCaption: 'Semrush, start of the partnership',
    afterCaption: 'Semrush, end of the partnership',
  },
  impact: {
    eyebrow: 'THE IMPACT',
    headingSegments: [
      { text: 'Visible ', orange: true },
      { text: 'on Google. Recommended by AI.' },
    ],
    stats: [
      { value: '+220%', label: 'IMPRESSIONS IN 6 MONTHS' },
      { value: '+180%', label: 'CLICKS IN 6 MONTHS' },
      { prefix: '29 → ', value: '61', label: 'AI VISIBILITY SCORE' },
      { value: '3,400+', label: 'PAGES CITED BY AI' },
    ],
    primaryMetricLabel: 'Traffic',
    secondaryMetricLabel: 'Keywords',
    summaryFallback: {
      clicksHeadline: '2.5K/mo → 64.8K/mo',
      impressionsHeadline: '9K → 64K keywords',
    },
    paragraph:
      "We'd love to say there was one clever trick, but we'd be lying. It was a system: research, publish, measure, improve. Every month, for two years.",
    ctaLine: 'Results like these start with one call.',
    ctaButtonLabel: 'BOOK A CALL',
  },
  execution: {
    eyebrow: 'THE EXECUTION',
    headingSegments: [
      { text: 'The ', orange: true },
      { text: 'system behind the numbers' },
    ],
    steps: [
      {
        number: '01',
        title: 'We learned to speak the nonprofit language',
        body: 'We studied how nonprofits search, which platforms they compare, and where competitors were weak. Every topic came from that research, not guesswork.',
        pendingSlot: 'Zeffy topic map (Asset 5)',
      },
      {
        number: '02',
        title: 'We set the narrative',
        body: "50+ comparison pages showed Zeffy's $0 next to every competitor's fees. Soon, search results and AI answers were telling Zeffy's story, not theirs.",
        pendingSlot: 'Live Zeffy comparison page screenshot (Asset 4)',
      },
      {
        number: '03',
        title: 'We built a system, not a guessing game',
        body: '30 blogs a month for two years, plus on-page SEO, copy, social and design. Every month we tracked what worked in Semrush and Ahrefs, and did more of it.',
        pendingSlot: 'Monthly performance report (Asset 9)',
      },
      {
        number: '04',
        title: 'We optimized for LLMs, early',
        body: "While most agencies were still asking if AI search was real, we structured content for it: direct answers, FAQs and schema. Today ChatGPT, Gemini and Google's AI Overviews mention Zeffy 3,600+ times a day.",
        pendingSlot: 'Semrush AI visibility report, by platform (Asset 10)',
      },
    ],
  },
  meetClient: {
    eyebrow: 'MEET THE CLIENT',
    headingSegments: [
      { text: 'Meet ', orange: true },
      { text: 'Zeffy, the #1 fundraising tool LLMs recommend' },
    ],
    paragraph:
      'Zeffy is a 100% free fundraising platform: no platform fees, no transaction fees. 50,000+ nonprofits use it for donations, events and memberships, and have raised over $1B through it. Every one of those dollars reached the cause, fee-free.',
    badgeName: 'Zeffy',
    pendingSlot: 'Zeffy product or team image + logo badge (Assets 11 & 12)',
  },
  testimonial: {
    quote:
      "From the very beginning, I felt like I was in good hands. Those first calls made it clear that WrittenlyHub was a team I could trust, and that feeling of being 'at home' was why I decided to go with you in the first place.",
    name: 'Camille Duboz',
    role: 'Growth Specialist, Zeffy',
    initials: 'CD',
  },
  clients: {
    eyebrow: 'OUR CLIENTS',
    headingSegments: [
      { text: 'Brands ', orange: true },
      { text: 'that trust us with their reputation' },
    ],
    logos: null,
  },
  finalCta: {
    heading: "Ask ChatGPT who's best in your category. Did it say you?",
    paragraph: "If the answer annoyed you, let's talk. Book a call with our client partnership team.",
    buttonLabel: 'BOOK A CALL',
    handwrittenNote: '← bring the annoying answer',
    teamAvatars: [
      { src: '/images/authors/alex.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/elena.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/marcus.webp', alt: 'WrittenlyHub team member' },
    ],
  },
  bookingUrl: '/contact',
};

export default function ZeffyCaseStudyPage() {
  return <CaseStudyTemplate data={zeffyCaseStudyData} />;
}
