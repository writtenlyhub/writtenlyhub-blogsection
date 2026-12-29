import type { Metadata } from 'next';
import { CaseStudyTemplate } from '@/components/case-study/CaseStudyTemplate';
import {
  RallyUpAiVisitsChart,
  RallyUpHeroVisual,
  RallyUpImpressionsChart,
  RallyUpPositionTrackChart,
  RallyUpPromptsChart,
  RallyUpSignupShareChart,
} from '@/components/case-study/NewCaseStudyVisuals';
import type { CaseStudyData } from '@/components/case-study/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');
const CANONICAL_URL = `${SITE_URL}/our-work/rallyup`;

const SEO_TITLE = 'RallyUp: #1 in AI Answers and 31x AI Visits | WrittenlyHub';
const SEO_DESCRIPTION =
  'See how WrittenlyHub made RallyUp the top-ranked fundraising platform in AI answers, with 31x more AI visits and 54% of sign-ups from search.';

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
        alt: 'RallyUp Case Study by WrittenlyHub',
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

const rallyUpCaseStudyData: CaseStudyData = {
  slug: 'rallyup',
  breadcrumbClient: 'RallyUp',
  eyebrow: 'CASE STUDY · FULL-FUNNEL ORGANIC MARKETING',
  h1Segments: [
    { text: 'How we made RallyUp the fundraising platform ' },
    { text: 'AI ranks highest', orange: true },
  ],
  intro:
    "Nonprofits now ask ChatGPT and Google's AI which fundraising platform to use. In those answers, RallyUp ranks above the other nine platforms AI names most, and organic search brings in 54% of its sign-ups.",
  factBoxes: [
    { label: 'CLIENT', value: 'RallyUp', boldValue: true },
    { label: 'INDUSTRY', value: 'Fundraising software' },
    { label: 'PARTNERSHIP', value: 'Since August 2025' },
    { label: 'SERVICE', value: 'Full-funnel organic marketing' },
    { label: 'CHANNELS', value: 'Blog, web, Reddit, email, social, PR' },
    { label: 'AUDIENCE', value: 'Nonprofits, schools and fundraisers' },
  ],
  heroVisual: {
    customVisual: <RallyUpHeroVisual />,
  },
  headlineStats: [
    { value: '31x', label: 'MORE VISITS FROM AI ASSISTANTS' },
    { value: '48%', label: 'OF AI ANSWERS CITE RALLYUP.COM' },
    { value: '54%', label: 'OF SIGN-UPS FROM ORGANIC SEARCH' },
    { value: '2,622', label: 'CAMPAIGNS CREATED FROM SEARCH', highlightOrange: true },
  ],
  tldr: {
    label: 'TL;DR',
    points: [
      {
        lead: 'The problem:',
        text: 'nonprofits pick platforms by asking Google and AI, and RallyUp sat on page three.',
      },
      {
        lead: 'The fix:',
        text: 'one organic plan across the blog, web pages, Reddit, email, social and PR.',
      },
      {
        lead: 'The result:',
        text: '31x AI visits, the top rank in AI answers and 54% of sign-ups from search.',
      },
    ],
  },
  proof: {
    eyebrow: 'THE PROOF',
    headingSegments: [
      { text: 'Graphs that go ' },
      { text: 'up and to the right.', orange: true },
    ],
    subline: 'Consistent visibility gains across AI answer engines and organic search.',
    layout: 'grid',
    tiles: [
      {
        boldPrefix: '31x more visits from AI assistants.',
        caption: 'ChatGPT alone went from 213 visits a quarter to 7,158.',
        customChart: <RallyUpAiVisitsChart />,
      },
      {
        boldPrefix: 'Search now brings in most sign-ups.',
        caption: '54% of new accounts in Aug–Oct 2026, more than every other channel combined.',
        customChart: <RallyUpSignupShareChart />,
      },
      {
        boldPrefix: 'Up to 98% of raffle answers name RallyUp.',
        caption: 'Share of AI answers that mention RallyUp, June vs October 2026.',
        customChart: <RallyUpPromptsChart />,
      },
      {
        boldPrefix: 'From page three to page one.',
        caption: "RallyUp's average Google position climbed 18 spots in eight months.",
        customChart: <RallyUpPositionTrackChart />,
      },
    ],
  },
  problem: {
    eyebrow: 'THE PROBLEM',
    headingSegments: [
      { text: 'Buyers moved their research to AI before ' },
      { text: 'RallyUp got there', orange: true },
    ],
    paragraph:
      "A school planning its first raffle now asks ChatGPT for a shortlist, then checks Google. In August 2025, RallyUp's pages averaged position 26 on Google, deep on page three.",
    points: [
      {
        lead: 'Page three on Google.',
        text: 'Few buyers scroll that far, and AI tools lean on pages that already rank.',
      },
      {
        lead: 'Thin outside proof.',
        text: "AI answers draw on Reddit threads, reviews and roundups, not only a brand's own site.",
      },
      {
        lead: 'Seven channels to run.',
        text: 'Blog, web pages, Reddit, email, Instagram, LinkedIn and PR all needed weekly work.',
      },
    ],
  },
  beforeAfter: {
    beforeLabel: 'Before · May–Jul 2025',
    afterLabel: 'After · Aug–Oct 2026',
    beforeCaption: 'May–Jul 2025',
    afterCaption: 'Aug–Oct 2026',
    beforeTable: [
      { label: 'Organic search visits', value: '58,384' },
      { label: 'Visits from AI assistants', value: '1,596' },
      { label: 'Sign-ups from AI assistants', value: '67' },
      { label: 'Campaigns created from search', value: '376' },
      { label: 'Share of sign-ups from search', value: '47%' },
    ],
    afterTable: [
      { label: 'Organic search visits', value: '110,390', bold: true },
      { label: 'Visits from AI assistants', value: '8,194', bold: true },
      { label: 'Sign-ups from AI assistants', value: '93' },
      { label: 'Campaigns created from search', value: '611' },
      { label: 'Share of sign-ups from search', value: '54%' },
    ],
  },
  impact: {
    eyebrow: 'THE IMPACT',
    headingSegments: [
      { text: "More than half of RallyUp's sign-ups " },
      { text: 'now start with a search', orange: true },
    ],
    stats: [
      { value: '4,390', label: 'SIGN-UPS FROM ORGANIC SEARCH' },
      { value: '409', label: 'SIGN-UPS FROM AI ASSISTANTS' },
      { value: '1.6x', label: 'SIGN-UP RATE, AI VS SEARCH' },
      { value: '1.3M', label: 'VIEWS IN GOOGLE AI ANSWERS' },
    ],
    primaryMetricLabel: 'Google Impressions',
    secondaryMetricLabel: 'Sign-ups',
    customChart: <RallyUpImpressionsChart />,
    summaryFallback: {
      clicksHeadline: '4,390 sign-ups from organic search',
      impressionsHeadline: '732K → 2.5M monthly Google impressions',
    },
    paragraph:
      'From August 2025 to October 2026, organic search sent more sign-ups than direct, paid and referral traffic combined. Visitors from AI assistants signed up at 1.7%, against 1.05% from search.',
    ctaLine: "If your buyers ask AI before they ask for a demo, let's talk.",
    ctaButtonLabel: 'BOOK A CALL',
  },
  execution: {
    eyebrow: 'THE EXECUTION',
    headingSegments: [
      { text: 'How we ran seven channels ' },
      { text: 'as one plan', orange: true },
    ],
    steps: [
      {
        number: '01',
        title: 'Guides fundraisers search',
        body: 'We wrote guides, idea lists and templates for what fundraisers search. By September 2026, nearly 9 in 10 blog clicks went to our posts.',
        pendingSlot: 'Visual: a guide ranking on Google, with its AI Overview citation',
      },
      {
        number: '02',
        title: 'Pages AI can quote',
        body: 'We wrote web pages that answer what buyers ask before they choose. AI answers now cite rallyup.com more than any other website.',
        pendingSlot: 'Visual: an AI answer citing rallyup.com',
      },
      {
        number: '03',
        title: 'Daily on Reddit',
        body: 'We spent 3 to 4 hours a day in nonprofit and fundraising communities. 70+ threads now rank on Google, and AI answers quote them.',
        pendingSlot: 'Visual: a fundraising thread with a RallyUp answer',
      },
      {
        number: '04',
        title: 'A weekly newsletter',
        body: 'We sent practical fundraising advice every week. One edition alone sent nearly 50 readers to the sign-up page.',
        pendingSlot: 'Visual: a newsletter edition and its click report',
      },
      {
        number: '05',
        title: 'Founder and social',
        body: "We wrote Steve's LinkedIn posts and RallyUp's Instagram. His profile now appears 4,500+ times a week, and Instagram reach roughly tripled.",
        pendingSlot: 'Visual: a founder post and an Instagram carousel',
      },
      {
        number: '06',
        title: 'Mentions AI trusts',
        body: 'We got RallyUp into fundraising roundups and Steve quoted in 80+ articles, the kind of sources AI reads before it recommends a platform.',
        pendingSlot: 'Visual: a roundup that lists RallyUp',
      },
    ],
  },
  meetClient: {
    eyebrow: 'MEET THE CLIENT',
    headingSegments: [
      { text: 'Meet RallyUp, ' },
      { text: 'the platform behind $1B raised', orange: true },
    ],
    paragraph:
      'Nonprofits, schools and teams run raffles, auctions, galas, a-thons and crowdfunding on one RallyUp account. More than 55,000 nonprofits use it.',
    badgeName: 'RallyUp',
    badgeLogo: { src: '/images/clients/rallyup.svg', alt: 'RallyUp' },
    pendingSlot: 'Visual: the RallyUp campaign builder',
  },
  testimonial: {
    quote: '[Quote from RallyUp]',
    name: '[Name]',
    role: '[Title], RallyUp',
    initials: 'R',
  },
  clients: {
    eyebrow: 'OUR CLIENTS',
    headingSegments: [
      { text: 'Brands that trust us with ' },
      { text: 'their reputation', orange: true },
    ],
    logos: null,
  },
  finalCta: {
    heading: "When buyers ask AI for a shortlist, make sure you're on it.",
    paragraph: 'Book a call with our client partnership team.',
    buttonLabel: 'BOOK A CALL',
    handwrittenNote: '← bring your toughest prompt',
    teamAvatars: [
      { src: '/images/authors/alex.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/elena.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/marcus.webp', alt: 'WrittenlyHub team member' },
    ],
  },
  bookingUrl: '/contact',
};

export default function RallyUpCaseStudyPage() {
  return <CaseStudyTemplate data={rallyUpCaseStudyData} />;
}
