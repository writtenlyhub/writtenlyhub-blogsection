import type { Metadata } from 'next';
import { CaseStudyTemplate } from '@/components/case-study/CaseStudyTemplate';
import type { CaseStudyData } from '@/components/case-study/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');
const CANONICAL_URL = `${SITE_URL}/our-work/fi-money`;

const SEO_TITLE = "How We Grew Fi's Organic Traffic 41% in 120 Days | WrittenlyHub";
const SEO_DESCRIPTION =
  "See how WrittenlyHub helped grow Fi Money's organic traffic 41% in 120 days with 20 compliance-approved finance guides a month for Gen Z.";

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
        alt: 'Fi Money Case Study by WrittenlyHub',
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

const fiMoneyCaseStudyData: CaseStudyData = {
  slug: 'fi-money',
  breadcrumbClient: 'Fi Money – Growth Story',
  eyebrow: 'CASE STUDY',
  h1Segments: [
    { text: "How we taught money to speak Gen Z and grew Fi's organic traffic " },
    { text: '41% in 120 days', orange: true },
  ],
  intro:
    "Most finance content in India talks over people's heads or down to them, and Gen Z scrolls past both. We gave Fi a content engine that explained finance the way its users talk, and helped grow its organic traffic 41%.",
  factBoxes: [
    { label: 'CLIENT', value: 'Fi Money', boldValue: true },
    { label: 'INDUSTRY', value: 'Fintech, neobanking' },
    { label: 'AUDIENCE', value: 'Gen Z and young earners' },
    { label: 'MARKET', value: 'India' },
    { label: 'WE RAN', value: 'Content strategy, guides and SEO' },
    { label: 'OUTPUT', value: '20 guides a month' },
  ],
  heroVisual: {
    phoneMockupPendingSlot: 'Visual: a Fi guide on a phone screen',
  },
  headlineStats: [
    { value: '+41%', label: 'ORGANIC TRAFFIC' },
    { value: '+70%', label: 'ORGANIC KEYWORDS' },
    { value: '120', label: "DAYS. THAT'S ALL IT TOOK.", highlightOrange: true },
    { value: '4.6x', label: 'SEARCH TRAFFIC SHARE' },
  ],
  tldr: {
    label: 'TL;DR',
    points: [
      {
        lead: 'The problem:',
        text: "Fi's app was built for Gen Z, but its content hadn't caught up.",
      },
      {
        lead: 'The fix:',
        text: "20 guides a month that made finance concepts clear, approved by Fi's compliance team.",
      },
      {
        lead: 'The result:',
        text: '41% more organic traffic, 70% more keywords and 4.6x the search traffic share.',
      },
    ],
  },
  proof: {
    eyebrow: 'THE PROOF',
    headingSegments: [
      { text: 'Graphs that go ' },
      { text: 'up and to the right.', orange: true },
    ],
    subline: "Gen Z doesn't read? Our graphs disagree.",
    layout: 'bento',
    tiles: [
      {
        bentoSpan: 'md:col-span-7',
        boldPrefix: 'Organic traffic 363K → 513K.',
        caption: '41% more people found Fi on Google.',
        chart: {
          variant: 'two-bar',
          beforeLabel: 'Before',
          beforeValueLabel: '363K',
          beforeHeightPct: 62,
          afterLabel: 'After',
          afterValueLabel: '513K',
          afterHeightPct: 88,
          growthBadge: '+41%',
        },
      },
      {
        bentoSpan: 'md:col-span-5',
        boldPrefix: 'Search traffic share 5% → 23%.',
        caption: 'Among its competitors in India, Fi went from a sliver to nearly a quarter.',
        chart: {
          variant: 'two-bar',
          beforeLabel: 'Before',
          beforeValueLabel: '5%',
          beforeHeightPct: 22,
          afterLabel: 'After',
          afterValueLabel: '23%',
          afterHeightPct: 88,
          growthBadge: '4.6x',
        },
      },
      {
        bentoSpan: 'md:col-span-5',
        boldPrefix: 'Organic keywords 62K → 105K.',
        caption: '70% more searches where Fi shows up.',
        chart: {
          variant: 'two-bar',
          beforeLabel: 'Before',
          beforeValueLabel: '62K',
          beforeHeightPct: 52,
          afterLabel: 'After',
          afterValueLabel: '105K',
          afterHeightPct: 88,
          growthBadge: '+70%',
        },
      },
      {
        bentoSpan: 'md:col-span-7',
        boldPrefix: 'Tax season, explained.',
        caption: 'Guides like "Old vs new tax regime" answered what young earners Google every tax season.',
        pendingSlots: ['Visual: Fi\'s "Old vs new tax regime" guide'],
      },
      {
        bentoSpan: 'md:col-span-6',
        boldPrefix: '120-day publishing sprint.',
        caption: '20 compliance-approved guides shipped every month.',
        pendingSlots: ['Additional verified graph pending: 120-day publishing & traffic curve'],
      },
      {
        bentoSpan: 'md:col-span-6',
        boldPrefix: 'Topical authority in personal finance.',
        caption: 'Growing non-branded visibility across banking and tax queries.',
        pendingSlots: ['Additional verified graph pending: Fi Money category ranking breakdown'],
      },
    ],
  },
  problem: {
    eyebrow: 'THE PROBLEM',
    headingSegments: [
      { text: 'Fi spoke Gen Z. ' },
      { text: "Its content didn't.", orange: true },
    ],
    paragraph:
      'Fi built a sleek app for young Indians. Its content still read like the fine print.',
    points: [
      {
        lead: 'Over their heads, or down to them.',
        text: 'Most finance content was too dense or too dumbed down, and Gen Z had patience for neither.',
      },
      {
        lead: 'Searches going elsewhere.',
        text: 'People were already Googling what Fi offered, and finding someone else.',
      },
      {
        lead: 'Fast, but never sloppy.',
        text: 'Fintech content has to be accurate and compliant, and Gen Z expects it at internet speed.',
      },
    ],
  },
  beforeAfter: {
    beforeLabel: 'Before',
    afterLabel: 'After',
    beforeCaption: '',
    afterCaption: '',
    beforeTable: [
      { label: 'Learning (informational)', value: '8.6K' },
      { label: 'Heading somewhere (navigational)', value: '350' },
      { label: 'Comparing (commercial)', value: '3.1K' },
      { label: 'Ready to act (transactional)', value: '437' },
      { label: 'Total', value: '12.5K', bold: true },
    ],
    afterTable: [
      { label: 'Learning (informational)', value: '16.1K' },
      { label: 'Heading somewhere (navigational)', value: '998' },
      { label: 'Comparing (commercial)', value: '7.8K' },
      { label: 'Ready to act (transactional)', value: '917' },
      { label: 'Total', value: '25.8K', bold: true },
    ],
    tableCaption: 'Organic keywords by search intent. Source: Semrush.',
  },
  impact: {
    eyebrow: 'THE IMPACT',
    headingSegments: [
      { text: 'Fi showed up from ' },
      { text: 'first question to final choice', orange: true },
    ],
    stats: [
      { value: '4.6x', label: 'TRAFFIC FROM PEOPLE LEARNING ABOUT FINANCE' },
      { value: '5.2x', label: 'TRAFFIC FROM PEOPLE COMPARING OPTIONS' },
      { value: '5.5x', label: 'TRAFFIC FROM PEOPLE HEADING TO A SPECIFIC SITE' },
      { value: '2x', label: 'KEYWORDS FROM PEOPLE READY TO ACT' },
    ],
    primaryMetricLabel: 'Traffic',
    secondaryMetricLabel: 'Keywords',
    groupedBarChart: {
      title: 'Organic traffic by search intent',
      source: 'Source: Semrush. Informational, navigational, commercial and transactional intent.',
      groups: [
        {
          label: 'Learning',
          beforeLabel: '2.1K',
          beforeHeightPct: 22,
          afterLabel: '9.6K',
          afterHeightPct: 90,
        },
        {
          label: 'Heading somewhere',
          beforeLabel: '617',
          beforeHeightPct: 10,
          afterLabel: '3.4K',
          afterHeightPct: 36,
        },
        {
          label: 'Comparing',
          beforeLabel: '877',
          beforeHeightPct: 14,
          afterLabel: '4.6K',
          afterHeightPct: 48,
        },
        {
          label: 'Ready to act',
          beforeLabel: '166',
          beforeHeightPct: 4,
          afterLabel: '592',
          afterHeightPct: 9,
        },
      ],
    },
    summaryFallback: {
      clicksHeadline: '+41% Organic Traffic',
      impressionsHeadline: '+70% Organic Keywords',
    },
    paragraph:
      'No, we didn\'t just sprinkle "no cap" on finance articles. Every guide started with a real search and ended with an answer a 22-year-old could act on.',
    ctaLine: "Let's get your numbers moving next.",
    ctaButtonLabel: 'BOOK A CALL',
  },
  execution: {
    eyebrow: 'THE EXECUTION',
    headingSegments: [
      { text: "How we took Fi's search share " },
      { text: 'from 5% to 23%', orange: true },
    ],
    steps: [
      {
        number: '01',
        title: 'We followed the product',
        body: "We planned content around Fi's tools and the moments its users actually face: the first salary slip, the first tax return, the first credit card.",
        image: null,
        pendingSlot: 'Visual: the content plan, by life moment',
      },
      {
        number: '02',
        title: 'We wrote like a friend',
        body: 'Not a bank. Plain words, real examples and zero jargon. Even "20% TCS on US stocks" made sense in one read, which is more than most tax notices manage.',
        image: null,
        pendingSlot: 'Visual: an excerpt from the TCS guide',
      },
      {
        number: '03',
        title: 'We chased real searches',
        body: 'Each guide answered a question people were already Googling, like how to download an Aadhaar card without an OTP. Then we structured it to answer fast and rank.',
        image: null,
        pendingSlot: 'Visual: the Aadhaar without OTP guide',
      },
      {
        number: '04',
        title: '20 guides, every month',
        body: "Every guide went past Fi's compliance team before it went live. Gen Z speed, bank-grade accuracy.",
        image: null,
        pendingSlot: 'Visual: the fi.money/guides library',
      },
    ],
  },
  meetClient: {
    eyebrow: 'MEET THE CLIENT',
    headingSegments: [
      { text: 'Meet Fi, the neobank built for ' },
      { text: "India's Gen Z", orange: true },
    ],
    paragraph:
      'Founded by former Google Pay executives and built with Federal Bank, Fi put smart savings, auto-save rules, mutual funds and zero-forex spending in one app.',
    note: 'Fi has since wound down its banking services. These results are from our time working together.',
    badgeName: 'Fi',
    badgeLogo: null,
    photo: null,
    pendingSlot: 'Visual: the Fi app',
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
    heading: 'Does your content make sense to a 22-year-old?',
    paragraph:
      "If you had to think about it, let's talk. Book a call with our client partnership team.",
    buttonLabel: 'BOOK A CALL',
    handwrittenNote: '← jargon-free, we promise',
    teamAvatars: [
      { src: '/images/authors/alex.webp', alt: 'WrittenlyHub Client Partnership Lead' },
      { src: '/images/authors/elena.webp', alt: 'WrittenlyHub Content Strategist' },
      { src: '/images/authors/marcus.webp', alt: 'WrittenlyHub SEO Specialist' },
    ],
  },
  bookingUrl: 'https://calendly.com/writtenlyhub',
};

export default function FiMoneyCaseStudyPage() {
  return (
    <CaseStudyTemplate
      data={fiMoneyCaseStudyData}
      showDevPreviewLayout={process.env.NODE_ENV === 'development'}
    />
  );
}
