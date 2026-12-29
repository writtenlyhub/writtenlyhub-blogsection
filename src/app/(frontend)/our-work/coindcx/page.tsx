import type { Metadata } from 'next';
import { CaseStudyTemplate } from '@/components/case-study/CaseStudyTemplate';
import {
  CoinDcxAiCitationsChart,
  CoinDcxExecutionVisuals,
  CoinDcxHeroVisual,
  CoinDcxRankingThreadsChart,
  CoinDcxSignupsChart,
} from '@/components/case-study/NewCaseStudyVisuals';
import type { CaseStudyData } from '@/components/case-study/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');
const CANONICAL_URL = `${SITE_URL}/our-work/coindcx`;

const SEO_TITLE = 'CoinDCX Reddit Marketing Case Study | WrittenlyHub';
const SEO_DESCRIPTION =
  "How WrittenlyHub's Reddit marketing got CoinDCX 20% more sign-ups from 400+ threads, with 150+ ranking on Google and 40+ cited by AI.";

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
        alt: 'CoinDCX Reddit Marketing Case Study by WrittenlyHub',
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

const coindcxCaseStudyData: CaseStudyData = {
  slug: 'coindcx',
  breadcrumbClient: 'CoinDCX',
  eyebrow: 'CASE STUDY · B2C · FORUM MARKETING',
  h1Segments: [
    { text: 'CoinDCX got ' },
    { text: '20% more sign-ups', orange: true },
    { text: ' from 400+ Reddit threads' },
  ],
  intro:
    "For two years, we ran Reddit marketing for India's first crypto unicorn. 150+ of our threads now rank on Google, and 40+ are cited in AI answers.",
  factBoxes: [
    { label: 'CLIENT', value: 'CoinDCX', boldValue: true },
    { label: 'CATEGORY', value: 'B2C crypto investing app' },
    { label: 'OFFERING', value: 'Forum marketing on Reddit' },
    { label: 'DURATION', value: '2 years' },
  ],
  heroVisual: {
    customVisual: <CoinDcxHeroVisual />,
  },
  headlineStats: [
    { value: '+20%', label: 'SIGN-UPS IN 2 YEARS', highlightOrange: true },
    { value: '400+', label: 'HIGH-INTENT THREADS' },
    { value: '150+', label: 'THREADS RANKING ON GOOGLE' },
    { value: '40+', label: 'THREADS CITED BY AI' },
  ],
  tldr: {
    label: 'TL;DR',
    points: [
      {
        lead: 'The problem:',
        text: 'new investors picked crypto apps from Reddit threads that rarely named CoinDCX.',
      },
      {
        lead: 'What we did:',
        text: 'answered 400+ high-intent threads and ran 10+ AMAs over two years.',
      },
      {
        lead: 'The result:',
        text: 'sign-ups grew 20%, and 150+ of those threads rank on Google.',
      },
    ],
  },
  proof: {
    eyebrow: 'THE PROOF',
    headingSegments: [
      { text: 'What two years of Reddit did for ' },
      { text: "CoinDCX's growth", orange: true },
    ],
    subline: 'Every stage of the funnel compounded over eight quarters.',
    layout: 'grid',
    tiles: [
      {
        boldPrefix: '+20% sign-ups in two years.',
        caption: 'Every quarter beat the one before it.',
        customChart: <CoinDcxSignupsChart />,
      },
      {
        boldPrefix: '150+ threads ranking on Google.',
        caption: 'Each answer kept bringing in searchers after the thread went quiet.',
        customChart: <CoinDcxRankingThreadsChart />,
      },
      {
        boldPrefix: '40+ threads cited in AI answers.',
        caption: 'Some are cited by more than one tool, so the bars add up to more than 40.',
        customChart: <CoinDcxAiCitationsChart />,
      },
      {
        boldPrefix: '3x the share of recommendations.',
        caption: 'In the threads we tracked, CoinDCX went from 9% of app picks to 27%.',
        chart: {
          variant: 'two-bar',
          beforeLabel: 'First quarter',
          beforeValueLabel: '9%',
          beforeHeightPct: 30,
          afterLabel: 'Eighth quarter',
          afterValueLabel: '27%',
          afterHeightPct: 90,
          growthBadge: '3x',
        },
      },
    ],
  },
  problem: {
    eyebrow: 'THE PROBLEM',
    headingSegments: [
      { text: 'New investors asked Reddit which crypto app to trust ' },
      { text: 'before they downloaded one', orange: true },
    ],
    paragraph:
      'Threads like "best crypto app for beginners" decided where first-time investors signed up. CoinDCX was rarely the answer people saw.',
    points: [
      {
        lead: 'The top reply decides the download.',
        text: 'Most readers stop at the first reply.',
      },
      {
        lead: 'Myths filled the gap.',
        text: '"Is crypto banned?" and "why was 1% cut?" got confident, wrong answers that others repeated.',
      },
      {
        lead: 'Brand accounts get ignored.',
        text: 'Redditors downvote anything that reads like an ad, and moderators remove it.',
      },
    ],
  },
  beforeAfter: {
    beforeLabel: 'Before · when we started',
    afterLabel: 'After · two years',
    beforeCaption: 'When we started',
    afterCaption: 'Two years later',
    beforeTable: [
      { label: 'Sign-ups, indexed', value: '100' },
      { label: 'High-intent threads with our answer', value: '0' },
      { label: 'Threads ranking on Google', value: '0' },
      { label: 'Threads cited in AI answers', value: '0' },
      { label: 'Share of app recommendations', value: '9%' },
      { label: 'AMAs run', value: '0' },
    ],
    afterTable: [
      { label: 'Sign-ups, indexed', value: '120', bold: true },
      { label: 'High-intent threads with our answer', value: '400+' },
      { label: 'Threads ranking on Google', value: '150+', bold: true },
      { label: 'Threads cited in AI answers', value: '40+' },
      { label: 'Share of app recommendations', value: '27%' },
      { label: 'AMAs run', value: '10+' },
    ],
  },
  impact: {
    eyebrow: 'THE IMPACT',
    headingSegments: [
      { text: 'Reddit became a sign-up channel ' },
      { text: 'that keeps compounding', orange: true },
    ],
    stats: [
      { value: '1 in 3', label: 'THREADS RANK ON GOOGLE (150+ of 400+ threads)' },
      { value: '3x', label: 'SHARE OF APP PICKS (9% to 27%)' },
      { value: '12K+', label: 'UPVOTES ON OUR ANSWERS' },
      { value: '10+', label: 'AMAs WITH THE COMMUNITY' },
    ],
    primaryMetricLabel: 'Sign-ups',
    secondaryMetricLabel: 'Ranking Threads',
    hideChart: true,
    summaryFallback: {
      clicksHeadline: '+20% sign-ups in 2 years',
      impressionsHeadline: '150+ threads ranking on Google',
    },
    paragraph:
      'Our answers keep working for CoinDCX long after they go up. People searching Google and asking ChatGPT still land on those threads.',
    ctaLine: "If your buyers ask Reddit before they buy, let's talk.",
    ctaButtonLabel: 'BOOK A CALL',
  },
  execution: {
    eyebrow: 'THE EXECUTION',
    headingSegments: [
      { text: 'How we got CoinDCX into the threads ' },
      { text: 'where Indians pick a crypto app', orange: true },
    ],
    steps: [
      {
        number: '01',
        title: 'Found the buying threads.',
        body: "We tracked the threads where Indians ask which app to use, how crypto is taxed and whether it's legal. Those are the threads Google ranks and AI tools read.",
        customVisual: CoinDcxExecutionVisuals.step01,
      },
      {
        number: '02',
        title: 'Posted from aged accounts.',
        body: 'Our replies came from a set of established accounts with real history in crypto communities. New accounts get filtered out, so these got read.',
        customVisual: CoinDcxExecutionVisuals.step02,
      },
      {
        number: '03',
        title: 'Answered the question first.',
        body: 'Every reply solved the problem in the thread. CoinDCX came up only where it was part of the answer, so the replies earned upvotes.',
        customVisual: CoinDcxExecutionVisuals.step03,
      },
      {
        number: '04',
        title: 'Ran 10+ AMAs.',
        body: 'AMAs let the community put tax, safety and KYC questions to CoinDCX directly. We kept answering in the threads that followed.',
        customVisual: CoinDcxExecutionVisuals.step04,
      },
      {
        number: '05',
        title: 'Kept winners current.',
        body: 'We watched which threads ranked and got cited by AI. When tax rules or the product changed, we updated those answers first.',
        customVisual: CoinDcxExecutionVisuals.step05,
      },
    ],
  },
  meetClient: {
    eyebrow: 'MEET THE CLIENT',
    headingSegments: [
      { text: 'Meet CoinDCX, ' },
      { text: "India's first crypto unicorn", orange: true },
    ],
    paragraph:
      "Founded in Mumbai in 2018 by two IIT Bombay graduates, CoinDCX lets Indians buy, sell and invest in crypto. In 2021, it became India's first crypto unicorn at a $1.1 billion valuation.",
    badgeName: 'CoinDCX',
    factTiles: [
      { value: '2018', label: 'FOUNDED' },
      { value: '2.33 crore', label: 'REGISTERED USERS (OCT 2026)' },
      { value: '$1.1B', label: 'VALUATION IN 2021' },
    ],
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
    heading: 'Your next customers are asking Reddit which brand to pick',
    paragraph: 'Book a call with our client partnership team.',
    buttonLabel: 'BOOK A CALL',
    handwrittenNote: "← we'll bring the threads your buyers read",
    teamAvatars: [
      { src: '/images/authors/alex.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/elena.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/marcus.webp', alt: 'WrittenlyHub team member' },
    ],
  },
  bookingUrl: '/contact',
};

export default function CoinDcxCaseStudyPage() {
  return <CaseStudyTemplate data={coindcxCaseStudyData} />;
}
