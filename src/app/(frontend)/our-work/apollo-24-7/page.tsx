import type { Metadata } from 'next';
import { CaseStudyTemplate } from '@/components/case-study/CaseStudyTemplate';
import { ApolloKeywordsChart } from '@/components/case-study/NewCaseStudyVisuals';
import type { CaseStudyData } from '@/components/case-study/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.writtenlyhub.com').replace(/\/$/, '');
const CANONICAL_URL = `${SITE_URL}/our-work/apollo-24-7`;

const SEO_TITLE = "How We Grew Apollo 24/7's Organic Traffic 2.5x | WrittenlyHub";
const SEO_DESCRIPTION =
  "See how WrittenlyHub grew Apollo 24/7's organic traffic from 648K to 1.6M visits a month with lab test, doctor and clinic pages and 3,000+ Google listings.";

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
        alt: 'Apollo 24/7 Case Study by WrittenlyHub',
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

const apolloCaseStudyData: CaseStudyData = {
  slug: 'apollo-24-7',
  breadcrumbClient: 'Apollo 24/7',
  eyebrow: 'CASE STUDY',
  h1Segments: [
    { text: "How we grew Apollo 24/7's organic traffic " },
    { text: '2.5x, to 1.6M visits a month', orange: true },
  ],
  intro:
    'When Apollo 24/7 started selling medicines, lab tests and doctor visits online, all of it needed pages people could trust. We wrote them for over two years, and organic traffic went from 648K to 1.6M visits a month.',
  factBoxes: [
    { label: 'CLIENT', value: 'Apollo 24/7', boldValue: true },
    { label: 'INDUSTRY', value: 'Healthcare, digital health' },
    { label: 'PARTNERSHIP', value: '2+ years' },
    { label: 'ROLE', value: 'One of the first teams on the pharmacy launch' },
    { label: 'WE RAN', value: 'Blogs and pages for lab tests, doctors, clinics and categories' },
    { label: 'ALSO', value: '3,000+ Google Business listings and 150+ YouTube descriptions' },
  ],
  heroVisual: {
    laptopChart: {
      title: 'Organic traffic, apollo247.com',
      source: 'Source: Semrush',
      beforeLabel: '2022',
      beforeValue: '648K',
      beforeHeightPct: 40,
      afterLabel: '2024',
      afterValue: '1.6M',
      afterHeightPct: 95,
      growthLabel: '2.5x',
      tags: ['2.5x organic traffic', '3,000+ Google Business listings', '70% more bookings'],
    },
  },
  headlineStats: [
    { prefix: '648K → ', value: '1.6M', label: 'MONTHLY ORGANIC VISITS' },
    { value: '2.2x', label: 'MORE TOP-3 RANKINGS' },
    { value: '3,000+', label: 'GOOGLE BUSINESS LISTINGS WRITTEN' },
    { value: '+70%', label: 'MORE BOOKINGS', highlightOrange: true },
  ],
  tldr: {
    label: 'TL;DR',
    points: [
      {
        lead: 'The problem:',
        text: "new tests, doctors and clinics kept coming, and there weren't enough writers.",
      },
      {
        lead: 'The fix:',
        text: "we wrote Apollo's lab test, doctor, clinic and category pages, plus 3,000+ Google listings.",
      },
      {
        lead: 'The result:',
        text: 'organic traffic grew 2.5x, top-3 rankings more than doubled, and bookings went up 70%.',
      },
    ],
  },
  proof: {
    eyebrow: 'THE PROOF',
    headingSegments: [
      { text: 'Graphs that go ' },
      { text: 'up and to the right.', orange: true },
    ],
    subline: "We'll let the charts talk for a minute.",
    layout: 'grid',
    footnote: 'apollo247.com, 2022 vs 2024. Source: Semrush.',
    tiles: [
      {
        boldPrefix: '648K → 1.6M visits a month.',
        caption: "That's 2.5 times as many people landing on Apollo 24/7 from Google.",
        chart: {
          variant: 'two-bar',
          beforeLabel: '2022',
          beforeValueLabel: '648K',
          beforeHeightPct: 40,
          afterLabel: '2024',
          afterValueLabel: '1.6M',
          afterHeightPct: 95,
          growthBadge: '2.5x',
        },
      },
      {
        boldPrefix: "60K more keywords in Google's top 20.",
        caption: 'The top-3 count alone went from 4.7K to 10.2K.',
        customChart: <ApolloKeywordsChart />,
      },
      {
        boldPrefix: '97% of the traffic is non-branded.',
        caption: 'People found Apollo while searching for a test or a symptom, not the name.',
        chart: {
          variant: 'horizontal-two-bar',
          beforeLabel: '2022',
          beforeValueLabel: '94% non-branded',
          afterLabel: '2024',
          afterValueLabel: '97% non-branded',
          afterHeightPct: 97,
          note: 'Share of organic traffic from searches that don\'t include "Apollo".',
        },
      },
      {
        boldPrefix: '3,000+ Google Business listings.',
        caption: 'For the clinics and doctors people look up on Maps when they need someone close by.',
        pendingSlots: ["Screenshot of one Apollo clinic's Google Business listing"],
      },
    ],
  },
  problem: {
    eyebrow: 'THE PROBLEM',
    headingSegments: [
      { text: 'Every launch needed ' },
      { text: 'hundreds of new pages', orange: true },
    ],
    paragraph:
      "Apollo 24/7 was rolling out its pharmacy, home lab tests and online consults across India at the same time. The in-house team couldn't keep up, and in healthcare you can't just write faster and hope for the best.",
    points: [
      {
        lead: 'The catalog kept growing.',
        text: "Every new lab test, doctor and clinic needed its own page, and the launches didn't wait.",
      },
      {
        lead: "Mistakes weren't an option.",
        text: "One wrong line on a lab test page can mislead a patient, and Apollo's name is on every page.",
      },
      {
        lead: 'Patients search nearby.',
        text: 'People look for a doctor or lab close to home, and thousands of local listings needed the right details.',
      },
    ],
  },
  beforeAfter: {
    beforeLabel: 'Before · 2022',
    afterLabel: 'After · 2024',
    beforeCaption: 'apollo247.com organic traffic and rankings. Source: Semrush.',
    afterCaption: 'apollo247.com organic traffic and rankings. Source: Semrush.',
    beforeTable: [
      { label: 'Monthly organic traffic', value: '648.4K' },
      { label: 'Non-branded share', value: '94%' },
      { label: 'Keywords in top 1–3', value: '4.7K' },
      { label: 'Keywords in top 4–10', value: '12.9K' },
      { label: 'Keywords in top 11–20', value: '24.5K' },
    ],
    afterTable: [
      { label: 'Monthly organic traffic', value: '1.6M', bold: true },
      { label: 'Non-branded share', value: '97%' },
      { label: 'Keywords in top 1–3', value: '10.2K', bold: true },
      { label: 'Keywords in top 4–10', value: '36.9K' },
      { label: 'Keywords in top 11–20', value: '55K' },
    ],
    tableCaption: 'apollo247.com organic traffic and rankings. Source: Semrush.',
  },
  impact: {
    eyebrow: 'THE IMPACT',
    headingSegments: [
      { text: 'Most of it came from people who ' },
      { text: 'never searched for Apollo', orange: true },
    ],
    stats: [
      { value: '2.6x', label: 'NON-BRANDED TRAFFIC (611.8K → 1.6M)' },
      { value: '+60K', label: "KEYWORDS IN GOOGLE'S TOP 20 (42.1K → 102.1K)" },
      { value: '2.9x', label: 'KEYWORDS IN POSITIONS 4–10 (12.9K → 36.9K)' },
      { value: '400K+', label: 'KEYWORDS RANKING ON GOOGLE (Semrush, 2024)' },
    ],
    primaryMetricLabel: 'Organic Traffic',
    secondaryMetricLabel: 'Rankings',
    hideChart: true,
    summaryFallback: {
      clicksHeadline: '648.4K → 1.6M monthly visits',
      impressionsHeadline: '400K+ keywords ranking on Google',
    },
    paragraph:
      'Not everything we wrote shows up in a traffic chart. Google Business listings send people straight to a clinic instead of the website, and bookings grew 70%.',
    ctaLine: "If your catalog is outgrowing your writers, that's our cue.",
    ctaButtonLabel: 'BOOK A CALL',
  },
  execution: {
    eyebrow: 'THE EXECUTION',
    headingSegments: [
      { text: "How we took Apollo 24/7's top-3 rankings " },
      { text: 'from 4.7K to 10.2K', orange: true },
    ],
    steps: [
      {
        number: '01',
        title: 'The pharmacy launch',
        body: 'Apollo brought us in when it started marketing its online pharmacy, and we wrote many of its first product and category pages.',
        pendingSlot: 'Visual: early Apollo 24/7 pharmacy pages',
      },
      {
        number: '02',
        title: 'Lab tests and doctors',
        body: 'Lab test pages, doctor and clinic pages, specialty pages, 140+ category pages, 150+ YouTube descriptions and a steady run of blogs every month.',
        pendingSlot: 'Visual: a lab test page and a doctor page',
      },
      {
        number: '03',
        title: '3,000+ Google listings',
        body: "We wrote 3,000+ Google Business listings, so when someone searched for a doctor or a lab nearby, Apollo's listing had the right details.",
        pendingSlot: 'Visual: Google Business listings for Apollo clinics',
      },
      {
        number: '04',
        title: 'Clinically reviewed',
        body: "Nothing went live until Apollo's clinical team had reviewed it. Then we checked it against the brand guidelines and optimized it for search.",
        pendingSlot: "Visual: a page with Apollo's clinical review note",
      },
    ],
  },
  meetClient: {
    eyebrow: 'MEET THE CLIENT',
    headingSegments: [
      { text: 'Meet Apollo 24/7, ' },
      { text: 'the digital side of Apollo Hospitals', orange: true },
    ],
    paragraph:
      'It launched in 2020 and now has 39.6M+ registered users who use it to see a doctor online, book lab tests at home and order medicines.',
    badgeName: 'Apollo 24/7',
    badgeLogo: { src: '/images/clients/apollo.svg', alt: 'Apollo 24/7' },
    pendingSlot: 'Visual: the Apollo 24/7 app',
  },
  testimonial: {
    quote:
      "It's hard to find a team that gets medical content right, but WrittenlyHub really delivered. Their work on our lab test and category pages was accurate, easy to read, and thoughtfully written. You could tell they paid close attention to the details, and it made a real difference in the way our content connects with users.",
    name: '[Name]',
    role: '[Title], Apollo 24/7',
    initials: 'A',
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
    heading: "Healthcare content is hard to get right. We've had a lot of practice.",
    paragraph: 'Book a call with our client partnership team.',
    buttonLabel: 'BOOK A CALL',
    handwrittenNote: '← we speak fluent lab report',
    teamAvatars: [
      { src: '/images/authors/alex.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/elena.webp', alt: 'WrittenlyHub team member' },
      { src: '/images/authors/marcus.webp', alt: 'WrittenlyHub team member' },
    ],
  },
  bookingUrl: '/contact',
};

export default function ApolloCaseStudyPage() {
  return <CaseStudyTemplate data={apolloCaseStudyData} />;
}
