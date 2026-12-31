import type { Metadata } from 'next';
import { CaseStudyTemplate } from '@/components/case-study/CaseStudyTemplate';
import {
  KreatrExecutionVisuals,
  KreatrHeroVisual,
  KreatrInstagramViewsChart,
  KreatrLeadsByChannelChart,
  KreatrLinkedInEngagementChart,
  KreatrLinkedInImpressionsChart,
} from '@/components/case-study/NewCaseStudyVisuals';
import type { CaseStudyData } from '@/components/case-study/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(
  /\/$/,
  ''
);
const CANONICAL_URL = `${SITE_URL}/our-work/kreatr`;

const SEO_TITLE = 'Kreatr Full-Funnel Organic Marketing Case Study | WrittenlyHub';
const SEO_DESCRIPTION =
  "How WrittenlyHub built Kreatr's organic marketing from zero and got the studio 50+ sales-qualified leads a quarter, with no in-house hire.";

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
        alt: 'Kreatr Full-Funnel Organic Marketing Case Study by WrittenlyHub',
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

const kreatrCaseStudyData: CaseStudyData = {
  slug: 'kreatr',
  breadcrumbClient: 'Kreatr',
  eyebrow: 'CASE STUDY · B2B · FULL-FUNNEL ORGANIC MARKETING',
  h1Segments: [
    { text: 'Kreatr got ' },
    { text: '50+ sales-qualified leads a quarter', orange: true },
    { text: ' from organic marketing' },
  ],
  intro:
    'Kreatr was a Bengaluru studio that designed luxury brands. In one year, we built its whole marketing function from zero, with no in-house hire.',
  factBoxes: [
    { label: 'CLIENT', value: 'Kreatr', boldValue: true },
    { label: 'CATEGORY', value: 'B2B branding and design studio' },
    { label: 'OFFERING', value: 'Full-funnel organic marketing' },
    { label: 'DURATION', value: '1 year' },
  ],
  heroVisual: {
    customVisual: <KreatrHeroVisual />,
  },
  headlineStats: [
    { value: '50+', label: 'SQLs EVERY QUARTER', highlightOrange: true },
    { value: '21x', label: 'INSTAGRAM VIEWS' },
    { value: '+133%', label: 'LINKEDIN IMPRESSIONS' },
    { value: '50+', label: 'DECISION-MAKER CONVERSATIONS' },
  ],
  tldr: {
    label: 'TL;DR',
    points: [
      {
        lead: 'The problem:',
        text: 'Kreatr had premium work but no marketing team, plan or pipeline.',
      },
      {
        lead: 'What we did:',
        text: "built its full organic funnel, from positioning to the founder's LinkedIn.",
      },
      {
        lead: 'The result:',
        text: '50+ sales-qualified leads every quarter, with no marketing hire.',
      },
    ],
  },
  proof: {
    eyebrow: 'THE PROOF',
    headingSegments: [
      { text: "Every stage of Kreatr's funnel " },
      { text: 'grew in the first year', orange: true },
    ],
    subline: 'Consistent execution across LinkedIn, search, and Instagram compounded pipeline.',
    layout: 'grid',
    tiles: [
      {
        boldPrefix: '+133% LinkedIn impressions.',
        caption: 'The company page reached more than twice as many people.',
        customChart: <KreatrLinkedInImpressionsChart />,
      },
      {
        boldPrefix: 'Comments up 6x.',
        caption: 'Reactions doubled too, so people engaged instead of scrolling past.',
        customChart: <KreatrLinkedInEngagementChart />,
      },
      {
        boldPrefix: '21x Instagram views.',
        caption: 'Project stories and moment-marketing posts found a much bigger audience.',
        customChart: <KreatrInstagramViewsChart />,
      },
      {
        boldPrefix: 'Leads came from every channel.',
        caption:
          'No single channel carried the pipeline, so it held up quarter after quarter.',
        customChart: <KreatrLeadsByChannelChart />,
      },
    ],
  },
  problem: {
    eyebrow: 'THE PROBLEM',
    headingSegments: [
      { text: 'Kreatr sold premium design ' },
      { text: 'with no marketing behind it', orange: true },
    ],
    paragraph:
      'Kreatr had a clear vision and premium work, but its marketing had no owner, no plan and no direction.',
    points: [
      {
        lead: 'An in-house team cost too much.',
        text: "Hiring a marketer, a writer and a designer wasn't possible at Kreatr's size.",
      },
      {
        lead: 'Nothing was connected.',
        text: 'Posts, the website and outreach each ran on their own, with no plan tying them together.',
      },
      {
        lead: 'The right buyers never saw it.',
        text: "Without clear positioning, Kreatr's work didn't reach the hotel and F&B founders it was made for.",
      },
    ],
  },
  beforeAfter: {
    beforeLabel: 'BEFORE · WHEN WE STARTED',
    afterLabel: 'AFTER · ONE YEAR',
    beforeCaption: 'When we started',
    afterCaption: 'After one year',
    beforeTable: [
      { label: 'Sales-qualified leads a quarter', value: '0' },
      { label: 'Marketing plan with KPIs', value: 'None' },
      { label: 'Instagram views', value: '1x' },
      { label: 'LinkedIn page impressions', value: '2,551' },
      { label: 'Blogs on the website', value: '0' },
      { label: 'Decision-maker conversations', value: '0' },
    ],
    afterTable: [
      { label: 'Sales-qualified leads a quarter', value: '50+', bold: true },
      { label: 'Marketing plan with KPIs', value: 'Reviewed monthly', bold: true },
      { label: 'Instagram views', value: '21x', bold: true },
      { label: 'LinkedIn page impressions', value: '5,960', bold: true },
      { label: 'Blogs on the website', value: '48', bold: true },
      { label: 'Decision-maker conversations', value: '50+', bold: true },
    ],
  },
  impact: {
    eyebrow: 'THE IMPACT',
    headingSegments: [
      { text: "Kreatr's pipeline filled up " },
      { text: 'without a marketing hire', orange: true },
    ],
    stats: [
      { value: '50+', label: 'SQLs EVERY QUARTER', highlightOrange: true },
      { value: '116x', label: 'SOCIAL INTERACTIONS' },
      { value: '48', label: 'BLOGS PUBLISHED' },
      { value: '0', label: 'IN-HOUSE MARKETING HIRES' },
    ],
    primaryMetricLabel: 'SQLs',
    secondaryMetricLabel: 'Social Interactions',
    hideChart: true,
    summaryFallback: {
      clicksHeadline: '50+ SQLs every quarter',
      impressionsHeadline: '116x social interactions in one year',
    },
    paragraph:
      "The founders stayed on client work. Leads came in every quarter from search, Instagram and the founder's LinkedIn.",
    ctaLine: 'If your work is premium but your pipeline runs on referrals, let’s talk.',
    ctaButtonLabel: 'BOOK A CALL',
  },
  testimonial: {
    quote:
      '“Working with Astha, Saksham, and the WrittenlyHub team felt like having our own in-house marketing partner. They understood our brand, offered tailored advice and handled everything with zero fuss. Their responsiveness, clarity, and commitment made the entire experience seamless.”',
    name: 'Megha',
    role: 'Kreatr',
    initials: 'MK',
  },
  execution: {
    eyebrow: 'THE EXECUTION',
    headingSegments: [
      { text: "How we built Kreatr's " },
      { text: 'full organic funnel', orange: true },
    ],
    steps: [
      {
        number: '01',
        title: 'Positioned the studio.',
        body: 'We defined who Kreatr sells to, why a buyer should pick it and how each channel would be measured. Every post and page after that followed this brief.',
        customVisual: KreatrExecutionVisuals.step01,
      },
      {
        number: '02',
        title: 'Built search presence.',
        body: 'We wrote the service pages and 48 blogs around what buyers search for, from hotel branding to premium packaging.',
        customVisual: KreatrExecutionVisuals.step02,
      },
      {
        number: '03',
        title: "Ran the founder's LinkedIn.",
        body: "We wrote the founder's posts and ran outreach to hotel, F&B and luxury decision-makers. 50+ of them turned into sales conversations.",
        customVisual: KreatrExecutionVisuals.step03,
      },
      {
        number: '04',
        title: 'Made socials show the work.',
        body: 'Instagram and the LinkedIn page showed real projects, the process behind them and timely moment-marketing posts.',
        customVisual: KreatrExecutionVisuals.step04,
      },
      {
        number: '05',
        title: 'Reviewed every week.',
        body: 'Weekly syncs and monthly reviews showed which channel brought leads. We moved effort toward whatever was working.',
        customVisual: KreatrExecutionVisuals.step05,
      },
    ],
  },
  meetClient: {
    eyebrow: 'MEET THE CLIENT',
    headingSegments: [
      { text: 'Meet Kreatr, ' },
      { text: 'a luxury branding studio', orange: true },
    ],
    paragraph:
      'Founded in Bengaluru in 2022, Kreatr designed brand identities, packaging and branded spaces. Its clients were in hospitality, F&B, aviation, energy and luxury, where every touchpoint had to feel premium. The studio has since closed.',
    badgeName: 'Kreatr',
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
    heading: 'Get a full marketing team without hiring one',
    paragraph: 'Book a call with our client partnership team.',
    buttonLabel: 'BOOK A CALL',
    handwrittenNote: "← we'll map your funnel on the call",
    teamAvatars: [
      { src: '/images/authors/alex.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/elena.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/marcus.webp', alt: 'WrittenlyHub team member' },
    ],
  },
  bookingUrl: '/contact',
};

export default function KreatrCaseStudyPage() {
  return <CaseStudyTemplate data={kreatrCaseStudyData} />;
}
