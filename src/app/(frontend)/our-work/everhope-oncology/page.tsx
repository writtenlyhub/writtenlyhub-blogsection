import type { Metadata } from 'next';
import { CaseStudyTemplate } from '@/components/case-study/CaseStudyTemplate';
import type { CaseStudyData } from '@/components/case-study/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');
const CANONICAL_URL = `${SITE_URL}/our-work/everhope-oncology`;

/**
 * NOTE (Pending SEO Sign-off):
 * Title and meta description below are taken directly from the Everhope Case Study
 * Developer Handoff, where both are marked "Needs approval".
 * Robots is currently set to noindex/nofollow until the 16 pending evidence assets
 * and SEO copy approvals are completed prior to live release.
 */
const SEO_TITLE = 'How We Took Everhope from 0 to 423K+ Google Clicks | WrittenlyHub';
const SEO_DESCRIPTION =
  'See how WrittenlyHub took Everhope Oncology from 0 to 423K+ Google clicks and 4K+ AI citations with doctor-approved content in English and Hindi.';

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
        alt: 'Everhope Oncology Case Study by WrittenlyHub',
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

const everhopeCaseStudyData: CaseStudyData = {
  slug: 'everhope-oncology',
  breadcrumbClient: 'Everhope – Growth Story',
  eyebrow: 'CASE STUDY',
  h1Segments: [
    { text: 'How we took a new cancer care brand ' },
    { text: 'from 0 to 423K+ Google clicks', orange: true },
  ],
  intro:
    'Everhope was a new cancer care brand, backed by Narayana Health, in the category where Google trusts new names least. We built its content engine from scratch, with doctor-approved content in English and Hindi, and made organic search its biggest channel.',
  factBoxes: [
    { label: 'CLIENT', value: 'Everhope Oncology', boldValue: true },
    { label: 'INDUSTRY', value: 'Healthcare, cancer care' },
    { label: 'BACKED BY', value: 'Narayana Health, W Health Ventures, 2070 Health' },
    { label: 'LANGUAGES', value: 'English and Hindi' },
    { label: 'WE RAN', value: 'Brand voice, content, SEO, AI search, website, location and store pages' },
    { label: 'NETWORK', value: 'Everhope and SSO hospitals' },
  ],
  heroVisual: {
    searchQuery: 'mri kya hota hai',
    video: {
      poster: '/images/case-studies/everhope-oncology/thumbnail.jpg',
      title: 'Everhope Oncology — Search & AI Growth Walkthrough',
    },
    pendingSlot: 'Drop your video file at public/videos/everhope-hero.mp4 and set heroVisual.video.src',
  },
  headlineStats: [
    { prefix: '0 → ', value: '423K+', label: 'ORGANIC CLICKS' },
    { prefix: '6 → ', value: '36', label: 'AUTHORITY SCORE' },
    { value: '62%', label: 'OF ALL WEBSITE USERS CAME FROM ORGANIC', highlightOrange: true },
    { value: '4K+', label: 'AI CITATIONS' },
  ],
  tldr: {
    label: 'TL;DR',
    points: [
      {
        lead: 'The problem:',
        text: 'a brand-new name in cancer care, the category where Google is strictest.',
      },
      {
        lead: 'The fix:',
        text: "patient-friendly content in English and Hindi, approved by Everhope's doctors, plus location pages, store listings and SEO, all run by one team.",
      },
      {
        lead: 'The result:',
        text: '0 to 423K+ Google clicks, 4K+ AI citations and 62% of all website users from organic. A brand-new name now competes with cancer.org and cancercenter.com.',
      },
    ],
  },
  proof: {
    eyebrow: 'THE PROOF',
    headingSegments: [
      { text: 'Graphs that go ' },
      { text: 'up and to the right.', orange: true },
    ],
    subline: "Even in Google's strictest category.",
    layout: 'bento',
    tiles: [
      {
        bentoSpan: 'md:col-span-7',
        boldPrefix: '"MRI kya hota hai" in Hindi.',
        caption: 'Everhope ranks in the top 4 on Google.',
        images: [
          {
            src: '/images/case-studies/everhope-oncology/google-serp-mri-kya-hota-hai.jpg',
            alt: 'Google search results for "mri kya hota hai" with Everhope Oncology at the top',
            width: 1024,
            height: 341,
          },
        ],
      },
      {
        bentoSpan: 'md:col-span-5',
        boldPrefix: '"What to eat after chemotherapy".',
        caption: 'Top-4 organic ranking in English.',
        images: [
          {
            src: '/images/case-studies/everhope-oncology/google-serp-what-to-eat-after-chemotherapy.jpg',
            alt: 'Google search results for "what to eat after chemotherapy" with Everhope Oncology at the top',
            width: 1024,
            height: 341,
          },
        ],
      },
      {
        bentoSpan: 'md:col-span-5',
        boldPrefix: 'Authority score 6 → 36.',
        caption: 'Google learned to trust a new name.',
        darkTheme: true,
        images: [
          {
            src: '/images/case-studies/everhope-oncology/semrush-authority-score.jpg',
            alt: 'Semrush Authority Score growth from 6 to 36 for Everhope Oncology',
            width: 1024,
            height: 682,
          },
        ],
      },
      {
        bentoSpan: 'md:col-span-7',
        boldPrefix: '4K+ AI citations.',
        caption: "AI search tools quote Everhope's guides as a source.",
        images: [
          {
            src: '/images/case-studies/everhope-oncology/semrush-ai-citations.jpg',
            alt: 'Semrush AI Citations growth reaching 4,267 citations for Everhope Oncology',
            width: 1024,
            height: 682,
          },
        ],
      },
      {
        bentoSpan: 'md:col-span-6',
        boldPrefix: 'Monthly Search Console clicks.',
        caption: '0 → 423K+ organic clicks over the growth period.',
        pendingSlots: ['Additional verified graph pending: Google Search Console clicks trend'],
      },
      {
        bentoSpan: 'md:col-span-6',
        boldPrefix: 'Hindi & English ranking footprint.',
        caption: '1,170+ page-one keywords across both languages.',
        pendingSlots: ['Additional verified graph pending: Page-one keyword distribution'],
      },
    ],
  },
  problem: {
    eyebrow: 'THE PROBLEM',
    headingSegments: [
      { text: 'A new name in ' },
      { text: "Google's strictest category", orange: true },
    ],
    paragraph:
      'Google holds health content to its highest standard. Everhope was new, up against hospital chains and global health sites with years of trust behind them.',
    points: [
      {
        lead: 'No search history.',
        text: 'Everhope started with 3 ranking keywords and almost no organic traffic.',
      },
      {
        lead: 'No room for error.',
        text: 'Every claim had to be medically right, in words a worried patient could follow.',
      },
      {
        lead: 'Giants on every query.',
        text: 'Hospital chains and global names like cancer.org, Mayo Clinic and Cleveland Clinic already owned the answers.',
      },
    ],
  },
  beforeAfter: {
    beforeLabel: 'Before: 3 keywords',
    afterLabel: 'After: 4,100+ keywords',
    beforeCaption: 'Semrush, at the start',
    afterCaption: 'Semrush, now',
    beforeImage: {
      src: '/images/case-studies/everhope-oncology/semrush-keywords-before.jpg',
      alt: 'Semrush Organic Keywords at the start showing 3 ranking keywords',
      width: 1024,
      height: 512,
    },
    afterImage: {
      src: '/images/case-studies/everhope-oncology/semrush-keywords-after.jpg',
      alt: 'Semrush Organic Keywords now showing 4,103 ranking keywords',
      width: 1024,
      height: 512,
    },
  },
  impact: {
    eyebrow: 'THE IMPACT',
    headingSegments: [
      { text: 'Patients ask Google and AI. ' },
      { text: 'Everhope answers.', orange: true },
    ],
    stats: [
      { value: '95M+', label: 'SEARCH IMPRESSIONS' },
      { value: '1,170+', label: 'PAGE-ONE KEYWORDS' },
      { value: '1 in 3', label: 'CLICKS FROM HINDI SEARCHES' },
      { value: '2x', label: 'LONGER VISITS THAN DIRECT TRAFFIC' },
    ],
    primaryMetricLabel: 'Clicks',
    secondaryMetricLabel: 'Impressions',
    // Asset #8 pending: Monthly Google Search Console clicks and impressions data from WrittenlyHub
    monthlyData: null,
    summaryFallback: {
      clicksHeadline: '0 → 423K+ Organic Clicks',
      impressionsHeadline: '95M+ Search Impressions',
    },
    paragraph:
      "There's no shortcut in health content, and we'd be lying if we said there was. It came from answering real questions well, in the words patients use, with doctors approving the answers.",
    ctaLine: 'Results like these start with one call.',
    ctaButtonLabel: 'BOOK A CALL',
  },
  execution: {
    eyebrow: 'THE EXECUTION',
    headingSegments: [
      { text: "How we earned Google's trust and took Everhope " },
      { text: 'from 3 keywords to 4,100+', orange: true },
    ],
    steps: [
      {
        number: '01',
        title: 'We gave Everhope a voice',
        body: 'We built the brand voice and content guidelines from scratch: warm, clear and approachable. A voice patients can trust with advice.',
        // Asset #9 pending: Brand voice guidelines visual
        image: null,
        pendingSlot: 'Asset #9 pending: Brand voice guidelines screenshot',
      },
      {
        number: '02',
        title: 'We wrote the way India searches',
        body: 'One patient searches "what to eat after chemotherapy". Another searches "chemotherapy ke baad kya khana chahiye". Same worry, two languages. We wrote for both.',
        // Asset #10 pending: English guide and Hindi version visual
        image: null,
        pendingSlot: 'Asset #10 pending: English guide and Hindi version screenshot',
      },
      {
        number: '03',
        title: 'Doctors gave every guide the green light',
        body: "No guide went live until Everhope's doctors approved it. Clear, well-structured answers then helped Google and AI tools trust and quote them.",
        // Asset #11 pending: Guide showing doctor approval byline
        image: null,
        pendingSlot: 'Asset #11 pending: Guide showing doctor approval byline',
      },
      {
        number: '04',
        title: "We built the whole network's presence",
        body: 'Location pages, pages for the SSO hospitals, key website pages and 50+ compliance-checked store listings, all in one voice.',
        // Asset #12 pending: Location page and store listing visual
        image: null,
        pendingSlot: 'Asset #12 pending: Location page and store listing screenshot',
      },
    ],
  },
  meetClient: {
    eyebrow: 'MEET THE CLIENT',
    headingSegments: [
      { text: 'Meet Everhope, the brand putting ' },
      { text: 'care back into cancer care', orange: true },
    ],
    paragraph:
      'Cancer care has always felt clinical and cold. Everhope, backed by Narayana Health, W Health Ventures and 2070 Health, is bringing warmth, support and therapy into it.',
    badgeName: 'Everhope',
    // Assets #13 & #14 pending: Photo of an Everhope center & Everhope logo badge
    badgeLogo: null,
    photo: null,
    pendingSlot: 'Asset #13 pending: Photo of an Everhope center (with Asset #14 Everhope logo badge)',
  },
  // Asset #15 pending: Testimonial quote, name, role and photo from Saksham
  testimonial: null,
  clients: {
    eyebrow: 'OUR CLIENTS',
    headingSegments: [
      { text: 'Brands that trust us with ' },
      { text: 'their reputation', orange: true },
    ],
    // Asset #16 pending: Client logos selected by Saksham
    logos: null,
  },
  finalCta: {
    heading: 'Highly compliant categories welcome here!',
    paragraph:
      'Health, finance, education: if your category runs on strict rules, we know how to earn trust inside them. Book a call with our client partnership team.',
    buttonLabel: 'BOOK A CALL',
    handwrittenNote: '← bring your toughest brief',
    teamAvatars: [
      { src: '/images/authors/alex.webp', alt: 'WrittenlyHub Client Partnership Lead' },
      { src: '/images/authors/elena.webp', alt: 'WrittenlyHub Content Strategist' },
      { src: '/images/authors/marcus.webp', alt: 'WrittenlyHub SEO Specialist' },
    ],
  },
  bookingUrl: 'https://calendly.com/writtenlyhub',
};

export default function EverhopeOncologyCaseStudyPage() {
  return (
    <CaseStudyTemplate
      data={everhopeCaseStudyData}
      showDevPreviewLayout={process.env.NODE_ENV === 'development'}
    />
  );
}
