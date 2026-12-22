import type { Metadata } from 'next';
import { CaseStudyTemplate } from '@/components/case-study/CaseStudyTemplate';
import type { CaseStudyData } from '@/components/case-study/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');
const CANONICAL_URL = `${SITE_URL}/our-work/upgrad-study-abroad`;

const SEO_TITLE = 'How We Grew upGrad to 1.2M+ Organic Visits | WrittenlyHub';
const SEO_DESCRIPTION =
  "See how WrittenlyHub grew upGrad Study Abroad's organic traffic from 843K to 1.2M+ visits a month with 774 research-led articles in two years.";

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
        alt: 'upGrad Study Abroad Case Study by WrittenlyHub',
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

const upgradCaseStudyData: CaseStudyData = {
  slug: 'upgrad-study-abroad',
  breadcrumbClient: 'upGrad – Growth Story',
  eyebrow: 'CASE STUDY',
  h1Segments: [
    { text: 'How we grew upGrad Study Abroad to ' },
    { text: '1.2M+ organic visits a month', orange: true },
  ],
  intro:
    'Every intake brings a fresh wave of student questions to Google. For two years, we answered them for upGrad and grew its organic traffic from 843K to 1.2M+ visits a month.',
  factBoxes: [
    { label: 'CLIENT', value: 'upGrad Study Abroad', boldValue: true },
    { label: 'INDUSTRY', value: 'EdTech, study abroad' },
    { label: 'PARTNERSHIP', value: '2 years' },
    { label: 'AUDIENCE', value: 'Indian students planning to study abroad' },
    { label: 'WE RAN', value: 'Keyword research, content strategy, articles' },
    { label: 'OUTPUT', value: '774 articles, 1.1M words' },
  ],
  heroVisual: {
    laptopChart: {
      title: 'Organic traffic, upGrad Study Abroad',
      source: 'Source: Semrush',
      beforeLabel: '2022',
      beforeValue: '843K',
      beforeHeightPct: 60,
      afterLabel: '2024',
      afterValue: '1.2M',
      afterHeightPct: 86,
      growthLabel: '+42%',
      tags: ['Rise in organic traffic', 'Higher search visibility'],
    },
  },
  headlineStats: [
    { prefix: '843K → ', value: '1.2M', label: 'MONTHLY ORGANIC VISITS' },
    { prefix: '72K → ', value: '137K', label: 'RANKING KEYWORDS' },
    { value: '$812K', label: "MONTHLY TRAFFIC VALUE. THE CFO'S FAVORITE.", highlightOrange: true },
    { prefix: '0 → ', value: '10K+', label: 'SERP FEATURES WON' },
  ],
  tldr: {
    label: 'TL;DR',
    points: [
      {
        lead: 'The problem:',
        text: "rivals answered the student questions upGrad's busy team couldn't get to.",
      },
      {
        lead: 'The fix:',
        text: 'a map of student searches and 774 research-led articles, written by our team.',
      },
      {
        lead: 'The result:',
        text: '1.2M+ organic visits a month, worth $812K a month in ad spend.',
      },
    ],
  },
  proof: {
    eyebrow: 'THE PROOF',
    headingSegments: [
      { text: 'Graphs that go ' },
      { text: 'up and to the right.', orange: true },
    ],
    subline: 'Students do their homework. So did we.',
    footnote: 'All figures from Semrush.',
    layout: 'bento',
    tiles: [
      {
        bentoSpan: 'md:col-span-7',
        boldPrefix: '72K → 137K ranking keywords.',
        caption: 'Nearly twice the searches where students found upGrad.',
        chart: {
          variant: 'stacked-two-bar',
          beforeLabel: '2022',
          beforeValueLabel: '72K',
          beforeHeightPct: 48,
          beforeSegmentPct: 17,
          afterLabel: '2024',
          afterValueLabel: '137K',
          afterHeightPct: 88,
          afterSegmentPct: 14,
          legendLabel: 'Page-one keywords',
        },
      },
      {
        bentoSpan: 'md:col-span-5',
        boldPrefix: '$281K → $812K a month.',
        caption: 'What upGrad would pay Google Ads for the same visits.',
        chart: {
          variant: 'two-bar',
          beforeLabel: '2022',
          beforeValueLabel: '$281K',
          beforeHeightPct: 34,
          afterLabel: '2024',
          afterValueLabel: '$812K',
          afterHeightPct: 88,
          growthBadge: '2.9x',
        },
      },
      {
        bentoSpan: 'md:col-span-5',
        boldPrefix: '0 → 10,261 SERP features.',
        caption: "upGrad started showing up in Google's answer boxes, not just the blue links.",
        chart: {
          variant: 'horizontal-two-bar',
          beforeLabel: '2022',
          beforeValueLabel: '0 SERP features',
          afterLabel: '2024',
          afterValueLabel: '10,261 SERP features',
          afterHeightPct: 92,
          note: 'Featured snippets, "People also ask" boxes and other special results on Google.',
        },
      },
      {
        bentoSpan: 'md:col-span-7',
        boldPrefix: '774 articles, 1.1M words.',
        caption: 'One answer for every question a student asks before applying.',
        pendingSlots: [
          'Visual: four published upGrad articles, one each on IELTS, scholarships, education loans and university shortlists',
        ],
      },
      {
        bentoSpan: 'md:col-span-6',
        boldPrefix: '843K → 1.2M+ monthly visits.',
        caption: 'Sustained organic growth across two academic intake cycles.',
        pendingSlots: ['Additional verified graph pending: Monthly organic traffic curve'],
      },
      {
        bentoSpan: 'md:col-span-6',
        boldPrefix: 'Topical coverage across study destinations.',
        caption: 'Structured guides covering exams, visas, and university shortlists.',
        pendingSlots: ['Additional verified graph pending: Topic cluster visibility breakdown'],
      },
    ],
  },
  problem: {
    eyebrow: 'THE PROBLEM',
    headingSegments: [
      { text: 'Students searched faster than ' },
      { text: 'upGrad could publish', orange: true },
    ],
    paragraph:
      "Every intake, students Google exams, scholarships, loans and shortlists. upGrad's team was busy building the programs they'd join.",
    points: [
      {
        lead: 'Rivals answered first.',
        text: 'Competing platforms covered more student questions, so they met students earlier.',
      },
      {
        lead: 'Close, but no application.',
        text: 'Without an SEO playbook, the searches closest to applying slipped through.',
      },
      {
        lead: 'Speed vs. standards.',
        text: "Publishing more couldn't mean shakier facts or a voice that wasn't upGrad's.",
      },
    ],
  },
  beforeAfter: {
    beforeLabel: 'Before · Jan 2022',
    afterLabel: 'After · Mar 2024',
    beforeCaption: '',
    afterCaption: '',
    beforeTable: [
      { label: 'Page one (1–10)', value: '12,250' },
      { label: 'Positions 11–20', value: '6,882' },
      { label: 'Positions 21–100', value: '52,956' },
      { label: 'SERP features', value: '0' },
      { label: 'Total', value: '72,088', bold: true },
    ],
    afterTable: [
      { label: 'Page one (1–10)', value: '18,391' },
      { label: 'Positions 11–20', value: '17,082' },
      { label: 'Positions 21–100', value: '91,295' },
      { label: 'SERP features', value: '10,261' },
      { label: 'Total', value: '137,029', bold: true },
    ],
    tableCaption: 'Ranking keywords by Google position. Source: Semrush.',
  },
  impact: {
    eyebrow: 'THE IMPACT',
    headingSegments: [
      { text: 'upGrad moved up to ' },
      { text: 'where students actually click', orange: true },
    ],
    stats: [
      { value: '+50%', label: 'PAGE-ONE KEYWORDS' },
      { value: '2.5x', label: 'KEYWORDS ONE PAGE AWAY' },
      { value: '~32', label: 'ARTICLES A MONTH, ON AVERAGE' },
      { value: '2x', label: 'KEYWORDS RANKING 4–10' },
    ],
    primaryMetricLabel: 'Traffic',
    secondaryMetricLabel: 'Keywords',
    hideChart: true,
    summaryFallback: {
      clicksHeadline: '843K → 1.2M Monthly Organic Visits',
      impressionsHeadline: '72K → 137K Ranking Keywords',
    },
    paragraph:
      'There was no viral moment. There was a keyword map, a calendar and 774 articles, one deadline at a time.',
    ctaLine: "Let's draw your graph next.",
    ctaButtonLabel: 'BOOK A CALL',
  },
  execution: {
    eyebrow: 'THE EXECUTION',
    headingSegments: [
      { text: "How we nearly doubled upGrad's keywords " },
      { text: 'without adding to its team', orange: true },
    ],
    steps: [
      {
        number: '01',
        title: 'We mapped student searches',
        body: 'From picking an exam to funding a degree, we mapped what students search at every step: exams, courses, admissions, destinations, careers.',
        image: null,
        pendingSlot: 'Visual: the student search map, exam to enrollment',
      },
      {
        number: '02',
        title: 'We found the gaps',
        body: "Keyword research showed the high-intent questions rivals answered and upGrad didn't. Those gaps became the content calendar.",
        image: null,
        pendingSlot: 'Visual: a slice of the keyword gap sheet',
      },
      {
        number: '03',
        title: 'We wrote like counselors',
        body: 'Research-led articles with updated facts and FAQs, in the academic tone students trust with a big decision.',
        image: null,
        pendingSlot: 'Visual: an article excerpt with its FAQ section',
      },
      {
        number: '04',
        title: 'We scaled without slipping',
        body: "774 articles and 1.1M words in two years, while upGrad's team stayed on universities and programs.",
        image: null,
        pendingSlot: 'Visual: a month of the publishing calendar',
      },
    ],
  },
  meetClient: {
    eyebrow: 'MEET THE CLIENT',
    headingSegments: [
      { text: 'Meet upGrad Study Abroad, ' },
      { text: 'the smarter route to a degree abroad', orange: true },
    ],
    paragraph:
      'Part of upGrad, it lets Indian students start a degree online and finish it on campus at one of 300+ partner universities.',
    badgeName: 'upGrad',
    badgeLogo: null,
    photo: null,
    pendingSlot: 'Visual: upGrad Study Abroad students on campus',
  },
  testimonial: {
    quote:
      '"For nearly two years, WrittenlyHub has supported us with well-written study abroad content and student essays. Their strategic support, consistent quality, and deep understanding of academic tone helped us scale high-conversion pages and improve student outcomes across regions."',
    name: 'Partner Team',
    role: 'upGrad Study Abroad',
    initials: 'uG',
    photo: null,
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
    heading: 'Is your content team writing, or just keeping up?',
    paragraph: "If it's the second one, book a call with our client partnership team.",
    buttonLabel: 'BOOK A CALL',
    handwrittenNote: '← we bring the bandwidth',
    teamAvatars: [
      { src: '/images/authors/alex.webp', alt: 'WrittenlyHub Client Partnership Lead' },
      { src: '/images/authors/elena.webp', alt: 'WrittenlyHub Content Strategist' },
      { src: '/images/authors/marcus.webp', alt: 'WrittenlyHub SEO Specialist' },
    ],
  },
  bookingUrl: 'https://calendly.com/writtenlyhub',
};

export default function UpgradStudyAbroadCaseStudyPage() {
  return (
    <CaseStudyTemplate
      data={upgradCaseStudyData}
      showDevPreviewLayout={process.env.NODE_ENV === 'development'}
    />
  );
}
