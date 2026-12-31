import type { Metadata } from 'next';
import { CaseStudyTemplate } from '@/components/case-study/CaseStudyTemplate';
import {
  GrowthJockeyAnnualVisitorsChart,
  GrowthJockeyD2CSection,
  GrowthJockeyExecutionVisuals,
  GrowthJockeyHeroVisual,
  GrowthJockeyLeadsByChannelChart,
  GrowthJockeyMeetClientVisual,
  GrowthJockeyOrganicShareVisual,
  GrowthJockeyTopKeywordsTable,
} from '@/components/case-study/NewCaseStudyVisuals';
import type { CaseStudyData } from '@/components/case-study/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(
  /\/$/,
  ''
);
const CANONICAL_URL = `${SITE_URL}/our-work/growthjockey`;

const SEO_TITLE = "How We Grew GrowthJockey's Organic Traffic 120x | WrittenlyHub";
const SEO_DESCRIPTION =
  "See how WrittenlyHub grew GrowthJockey's organic visitors from 254 to 30,521 a month and wrote for its D2C brands SleepyHug, Livguard and Femica.";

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
        alt: "How We Grew GrowthJockey's Organic Traffic 120x",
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

const growthJockeyCaseStudyData: CaseStudyData = {
  slug: 'growthjockey',
  breadcrumbClient: 'GrowthJockey',
  eyebrow: 'CASE STUDY · B2B · D2C · CONTENT MARKETING',
  h1Segments: [
    { text: "How we grew GrowthJockey's organic traffic " },
    { text: 'from 254 to 30K+ visitors a month', orange: true },
  ],
  intro:
    'GrowthJockey sells venture building and Intellsys, its AI platform, to large companies. In June 2023, only 254 people a month found it through search. By October 2025, 30,521 did. We also write for three of its D2C brands.',
  factBoxes: [
    { label: 'CLIENT', value: 'GrowthJockey', boldValue: true },
    { label: 'INDUSTRY', value: 'B2B venture building' },
    { label: 'PARTNERSHIP', value: '3+ years' },
    { label: 'WE RAN', value: 'Content marketing, end to end' },
    { label: 'D2C BRANDS', value: 'SleepyHug, Livguard and Femica' },
    { label: 'DELIVERED', value: '3,000+ blogs across all four brands' },
  ],
  heroVisual: {
    customVisual: <GrowthJockeyHeroVisual />,
  },
  headlineStats: [
    { prefix: '254 →', value: '30.5K', label: 'MONTHLY ORGANIC VISITORS' },
    { value: '490', label: 'LEADS FROM SEARCH IN 2025' },
    { value: '10K+', label: 'KEYWORDS RANKED IN 3 YEARS' },
    { value: '3,000+', label: 'BLOGS ACROSS 4 BRANDS', highlightOrange: true },
  ],
  tldr: {
    label: 'TL;DR',
    points: [
      {
        lead: 'The problem:',
        text: 'the team was busy building ventures, and search sent just 254 visitors a month.',
      },
      {
        lead: 'The fix:',
        text: 'we took over its content end to end, then did the same for three of its brands.',
      },
      {
        lead: 'The result:',
        text: '120x the organic visitors, and more leads from search than any other channel.',
      },
    ],
  },
  proof: {
    eyebrow: 'THE PROOF',
    headingSegments: [
      { text: 'Graphs that go ' },
      { text: 'up and to the right.', orange: true },
    ],
    subline: 'GrowthJockey runs on data, and its own numbers show what our content did.',
    layout: 'grid',
    footnote: '*2025 runs to November 10.',
    tiles: [
      {
        boldPrefix: '4.5K → 120.6K organic visitors a year.',
        caption: '2024 grew 9x on 2023, and 2025 nearly tripled that by November.',
        customChart: <GrowthJockeyAnnualVisitorsChart />,
      },
      {
        boldPrefix: '490 leads from search in 2025.',
        caption: "That's more than every other channel put together.",
        customChart: <GrowthJockeyLeadsByChannelChart />,
      },
      {
        boldPrefix: '#1 for "venture capital india".',
        caption: "One post on India's VC firms ranked first for searches made 33,000+ times a month.",
        customChart: <GrowthJockeyTopKeywordsTable />,
      },
      {
        boldPrefix: '5.8% → 63.3% of visitors from search.',
        caption:
          'In 2023, hardly anyone found GrowthJockey on Google. By October 2025, most visitors did.',
        customChart: <GrowthJockeyOrganicShareVisual />,
      },
    ],
  },
  problem: {
    eyebrow: 'THE PROBLEM',
    headingSegments: [
      { text: 'Everyone at GrowthJockey was busy ' },
      { text: "building someone else's company", orange: true },
    ],
    paragraph:
      'GrowthJockey runs strategy, tech and marketing for the ventures it builds. Its own website got 254 visitors from search in June 2023.',
    points: [
      {
        lead: 'Client work came first.',
        text: 'Blog posts kept losing to venture deadlines.',
      },
      {
        lead: 'Too many subjects.',
        text: 'Venture capital, AI and D2C each needed a writer who knew the field.',
      },
      {
        lead: 'The brands needed content too.',
        text: 'SleepyHug, Livguard and Femica each had their own buyers and their own voice.',
      },
    ],
  },
  beforeAfter: {
    beforeLabel: 'BEFORE · JUNE 2023',
    afterLabel: 'AFTER · OCTOBER 2025',
    beforeCaption: 'June 2023',
    afterCaption: 'October 2025',
    beforeTable: [
      { label: 'Visitors from organic search', value: '254' },
      { label: 'Visits from Google', value: '264' },
      { label: 'Share of visitors from search', value: '5.8%' },
      { label: 'Bounce rate, whole site', value: '69.2%' },
      { label: 'Average session, whole site', value: '1m 24s' },
    ],
    afterTable: [
      { label: 'Visitors from organic search', value: '30,521', bold: true },
      { label: 'Visits from Google', value: '29,166', bold: true },
      { label: 'Share of visitors from search', value: '63.3%', bold: true },
      { label: 'Bounce rate, whole site', value: '54.6%', bold: true },
      { label: 'Average session, whole site', value: '2m 03s', bold: true },
    ],
  },
  impact: {
    eyebrow: 'THE IMPACT',
    headingSegments: [
      { text: "Search became GrowthJockey's " },
      { text: 'biggest source of leads', orange: true },
    ],
    stats: [
      { value: '91', label: "KEYWORDS IN GOOGLE'S TOP 3" },
      { value: '142', label: 'KEYWORDS ON PAGE ONE' },
      { value: '307K', label: 'BLOG VISITORS SINCE 2023' },
      { value: '3,420', label: 'VISITORS FROM AI ASSISTANTS' },
    ],
    primaryMetricLabel: 'Organic Visitors',
    secondaryMetricLabel: 'Search Leads',
    hideChart: true,
    summaryFallback: {
      clicksHeadline: '254 → 30,521 monthly organic visitors',
      impressionsHeadline: '490 of 946 leads from search in 2025',
    },
    paragraph:
      'By late 2025, founders searching for "venture capital india" found GrowthJockey first, and over half its leads came from search.',
    ctaLine: "If client work keeps beating your own blog, let's talk.",
    ctaButtonLabel: 'BOOK A CALL',
  },
  customMiddleSection: <GrowthJockeyD2CSection />,
  execution: {
    eyebrow: 'THE EXECUTION',
    headingSegments: [
      { text: 'How we ran content for GrowthJockey ' },
      { text: 'and its D2C brands', orange: true },
    ],
    steps: [
      {
        number: '01',
        title: 'We ran everything',
        body: "Topics, research, writing and search optimization all sat with us. GrowthJockey's team audited the work from time to time.",
        customVisual: GrowthJockeyExecutionVisuals.step01,
      },
      {
        number: '02',
        title: 'The right writer',
        body: 'We gave each topic to a writer who knew it, whether that was VC funding, AI or D2C.',
        customVisual: GrowthJockeyExecutionVisuals.step02,
      },
      {
        number: '03',
        title: 'Ready for AI answers',
        body: 'We wrote for ChatGPT and Perplexity as well as Google. ChatGPT visitors went from 108 to 374 a month in 2025.',
        customVisual: GrowthJockeyExecutionVisuals.step03,
      },
      {
        number: '04',
        title: 'Then the D2C brands',
        body: "SleepyHug, Livguard and Femica each got writers who knew their shoppers. Across all four brands, that's 3,000+ blogs.",
        customVisual: GrowthJockeyExecutionVisuals.step04,
      },
    ],
  },
  meetClient: {
    eyebrow: 'MEET THE CLIENT',
    headingSegments: [
      { text: 'Meet GrowthJockey, ' },
      { text: 'the venture builder behind SleepyHug', orange: true },
    ],
    paragraph:
      'Founded in Gurugram in 2020, it has built or scaled 33 ventures across 29 sectors and runs them on Intellsys, its own AI platform.',
    badgeName: 'GrowthJockey',
    customVisual: <GrowthJockeyMeetClientVisual />,
  },
  testimonial: null,
  clients: {
    eyebrow: 'OUR CLIENTS',
    headingSegments: [
      { text: 'Brands that trust us with ' },
      { text: 'their reputation', orange: true },
    ],
    logos: null,
  },
  finalCta: {
    heading: 'Let us write while your team builds the business.',
    paragraph: 'Book a call with our client partnership team.',
    buttonLabel: 'BOOK A CALL',
    handwrittenNote: '← we know VC from D2C',
    teamAvatars: [
      { src: '/images/authors/alex.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/elena.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/marcus.webp', alt: 'WrittenlyHub team member' },
    ],
  },
  bookingUrl: '/contact',
};

export default function GrowthJockeyCaseStudyPage() {
  return <CaseStudyTemplate data={growthJockeyCaseStudyData} />;
}
