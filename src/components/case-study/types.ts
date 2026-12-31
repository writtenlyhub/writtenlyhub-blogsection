import type { ReactNode } from 'react';

export interface CaseStudyAssetImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface CaseStudyFactBox {
  label: string;
  value: string;
  boldValue?: boolean;
}

export interface CaseStudyStat {
  prefix?: string;
  value: string;
  label: string;
  highlightOrange?: boolean;
}

export interface CaseStudyHighlightedSegment {
  text: string;
  orange?: boolean;
}

export interface CaseStudyTldrPoint {
  lead: string;
  text: string;
}

export interface CaseStudyBarChartData {
  variant: 'two-bar' | 'stacked-two-bar' | 'horizontal-two-bar';
  beforeLabel: string;
  beforeValueLabel: string;
  beforeHeightPct?: number;
  beforeSegmentLabel?: string;
  beforeSegmentPct?: number;
  afterLabel: string;
  afterValueLabel: string;
  afterHeightPct?: number;
  afterSegmentLabel?: string;
  afterSegmentPct?: number;
  growthBadge?: string;
  legendLabel?: string;
  note?: string;
}

export interface CaseStudyHeroLaptopChart {
  title: string;
  source: string;
  beforeLabel: string;
  beforeValue: string;
  beforeHeightPct: number;
  afterLabel: string;
  afterValue: string;
  afterHeightPct: number;
  growthLabel: string;
  tags: string[];
}

export interface CaseStudyTableRow {
  label: string;
  value: string;
  bold?: boolean;
}

export interface CaseStudyGroupedIntentChart {
  title: string;
  source: string;
  groups: Array<{
    label: string;
    beforeLabel: string;
    beforeHeightPct: number;
    afterLabel: string;
    afterHeightPct: number;
  }>;
}

export interface CaseStudyProofTile {
  boldPrefix: string;
  caption: string;
  images?: CaseStudyAssetImage[];
  chart?: CaseStudyBarChartData | null;
  customChart?: ReactNode;
  pendingSlots?: string[];
  darkTheme?: boolean;
  fullWidth?: boolean;
  bentoSpan?: string;
}

export interface CaseStudyProblemPoint {
  lead: string;
  text: string;
}

export interface CaseStudyExecutionStep {
  number: string;
  title: string;
  body: string;
  image?: CaseStudyAssetImage | null;
  customVisual?: ReactNode;
  pendingSlot?: string;
}

export interface MonthlyMetricPoint {
  month: string;
  fullLabel?: string;
  clicks: number;
  impressions: number;
}

export interface CaseStudyTestimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  photo?: CaseStudyAssetImage | null;
}

export interface CaseStudyClientLogo {
  name: string;
  image?: CaseStudyAssetImage | null;
}

export interface CaseStudyData {
  slug: string;
  breadcrumbClient: string;
  eyebrow: string;
  h1Segments: CaseStudyHighlightedSegment[];
  intro: string;
  factBoxes: CaseStudyFactBox[];
  heroVisual: {
    searchQuery?: string;
    screenshot?: CaseStudyAssetImage | null;
    video?: {
      src?: string;
      poster?: string;
      title?: string;
    } | null;
    laptopChart?: CaseStudyHeroLaptopChart | null;
    customVisual?: ReactNode;
    phoneMockupPendingSlot?: string;
    pendingSlot?: string;
  };
  headlineStats: CaseStudyStat[];
  tldr: {
    label: string;
    points: CaseStudyTldrPoint[];
  };
  proof: {
    eyebrow: string;
    headingSegments: CaseStudyHighlightedSegment[];
    subline: string;
    layout?: 'grid' | 'bento';
    footnote?: string;
    tiles: CaseStudyProofTile[];
  };
  problem: {
    eyebrow: string;
    headingSegments: CaseStudyHighlightedSegment[];
    paragraph: string;
    points: CaseStudyProblemPoint[];
  };
  beforeAfter: {
    beforeLabel: string;
    afterLabel: string;
    beforeCaption: string;
    afterCaption: string;
    beforeImage?: CaseStudyAssetImage | null;
    afterImage?: CaseStudyAssetImage | null;
    beforeTable?: CaseStudyTableRow[] | null;
    afterTable?: CaseStudyTableRow[] | null;
    tableCaption?: string;
  };
  impact: {
    eyebrow: string;
    headingSegments: CaseStudyHighlightedSegment[];
    stats: CaseStudyStat[];
    primaryMetricLabel: string;
    secondaryMetricLabel: string;
    monthlyData?: MonthlyMetricPoint[] | null;
    groupedBarChart?: CaseStudyGroupedIntentChart | null;
    customChart?: ReactNode;
    hideChart?: boolean;
    summaryFallback: {
      clicksHeadline: string;
      impressionsHeadline: string;
    };
    paragraph: string;
    ctaLine: string;
    ctaButtonLabel: string;
  };
  execution: {
    eyebrow: string;
    headingSegments: CaseStudyHighlightedSegment[];
    steps: CaseStudyExecutionStep[];
  };
  meetClient: {
    eyebrow: string;
    headingSegments: CaseStudyHighlightedSegment[];
    paragraph: string;
    note?: string;
    badgeName: string;
    badgeLogo?: CaseStudyAssetImage | null;
    photo?: CaseStudyAssetImage | null;
    factTiles?: Array<{ value: string; label: string }>;
    customVisual?: ReactNode;
    pendingSlot?: string;
  };
  customMiddleSection?: ReactNode;
  testimonial?: CaseStudyTestimonial | null;
  clients: {
    eyebrow: string;
    headingSegments: CaseStudyHighlightedSegment[];
    logos?: CaseStudyClientLogo[] | null;
  };
  finalCta: {
    heading: string;
    paragraph: string;
    buttonLabel: string;
    handwrittenNote: string;
    teamAvatars: CaseStudyAssetImage[];
  };
  bookingUrl: string;
}
