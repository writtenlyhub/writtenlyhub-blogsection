import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { SearchX, ArrowRight } from 'lucide-react';
import { FadeIn } from '@/components/ui/FadeIn';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://writtenlyhub.com';

interface SuccessStoriesArchivePageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    q?: string;
  }>;
}

export async function generateMetadata({ searchParams }: SuccessStoriesArchivePageProps): Promise<Metadata> {
  const { q, page, category } = await searchParams;
  const isSearchPage = Boolean(q);
  const isCategoryPage = Boolean(category && category !== 'all');
  const currentPage = parseInt(page || '1', 10);
  
  let archiveUrl = `${SITE_URL}/our-work`;
  if (isCategoryPage) {
    archiveUrl = `${SITE_URL}/our-work?category=${category}`;
  }
  
  const canonicalUrl = currentPage > 1 ? `${archiveUrl}${isCategoryPage ? '&' : '?'}page=${currentPage}` : archiveUrl;

  return {
    title: isSearchPage
      ? `Search results for "${q}" | Our Work | WrittenlyHub`
      : 'Our Work | WrittenlyHub',
    description:
      'Explore our portfolio of client success stories where we showcase strategic content execution and digital authority.',
    alternates: {
      canonical: isSearchPage ? undefined : canonicalUrl,
    },
    openGraph: {
      title: 'Our Work | WrittenlyHub',
      description:
        'Explore our portfolio of client success stories where we showcase strategic content execution and digital authority.',
      url: canonicalUrl,
      siteName: 'WrittenlyHub',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/images/og/default-og.jpg`,
          width: 1200,
          height: 630,
          alt: 'WrittenlyHub Our Work',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Our Work | WrittenlyHub',
      description:
        'Explore our portfolio of client success stories where we showcase strategic content execution and digital authority.',
      images: [`${SITE_URL}/images/og/default-og.jpg`],
    },
    ...(isSearchPage ? { robots: { index: false, follow: true } } : {}),
  };
}

interface PortfolioCaseStudyCard {
  id: string;
  slug: string;
  clientName: string;
  title: string;
  shortDescription: string;
  categoryName: string;
  categorySlug: string;
  imageUrl: string;
  imageAlt: string;
}

const FEATURED_CASE_STUDIES: PortfolioCaseStudyCard[] = [
  {
    id: 'everhope-oncology',
    slug: 'everhope-oncology',
    clientName: 'Everhope Oncology',
    title: 'How we took a new cancer care brand from 0 to 423K+ Google clicks',
    shortDescription:
      'Doctor-approved content in English and Hindi, SEO, and AI search that grew a brand-new healthcare name from 0 to 423K+ organic clicks and 4K+ AI citations.',
    categoryName: 'Healthcare',
    categorySlug: 'healthcare',
    imageUrl: '/images/case-studies/everhope-oncology/thumbnail.jpg',
    imageAlt: 'Everhope Oncology Google Search results case study',
  },
  {
    id: 'zeffy',
    slug: 'zeffy',
    clientName: 'Zeffy',
    title: "How we grew Zeffy's organic traffic 25x and got it recommended by AI",
    shortDescription:
      'A research-led content system, 50+ comparison pages, and LLM optimization that grew organic traffic 25x, earned 3,600+ daily AI mentions, and lifted sign-ups 35%.',
    categoryName: 'SaaS & Nonprofit Tech',
    categorySlug: 'saas-nonprofit',
    imageUrl: '/images/case-studies/zeffy/thumbnail.jpg',
    imageAlt: 'Zeffy organic growth and AI search case study',
  },
  {
    id: 'fi-money',
    slug: 'fi-money',
    clientName: 'Fi Money',
    title: "How we taught money to speak Gen Z and grew Fi's organic traffic 41% in 120 days",
    shortDescription:
      'A compliance-approved finance content engine publishing 20 guides a month that grew organic traffic 41%, organic keywords 70%, and search traffic share 4.6x.',
    categoryName: 'Fintech',
    categorySlug: 'fintech',
    imageUrl: '/images/case-studies/fi-money/thumbnail.jpg',
    imageAlt: 'Fi Money organic traffic growth case study',
  },
  {
    id: 'upgrad-study-abroad',
    slug: 'upgrad-study-abroad',
    clientName: 'upGrad Study Abroad',
    title: 'How we grew upGrad Study Abroad to 1.2M+ organic visits a month',
    shortDescription:
      'A student search map and 774 research-led articles in two years that grew organic traffic from 843K to 1.2M+ monthly visits and won 10,261 SERP features.',
    categoryName: 'EdTech',
    categorySlug: 'edtech',
    imageUrl: '/images/case-studies/upgrad-study-abroad/thumbnail.jpg',
    imageAlt: 'upGrad Study Abroad organic growth case study',
  },
];

export default async function SuccessStoriesArchivePage({ searchParams }: SuccessStoriesArchivePageProps) {
  const { category, q } = await searchParams;
  const categorySlug = category || 'all';
  const searchQuery = q || '';

  let filteredStories = FEATURED_CASE_STUDIES;
  if (categorySlug && categorySlug !== 'all') {
    filteredStories = filteredStories.filter((story) => story.categorySlug === categorySlug);
  }
  if (searchQuery) {
    const queryLower = searchQuery.toLowerCase();
    filteredStories = filteredStories.filter(
      (story) =>
        story.title.toLowerCase().includes(queryLower) ||
        story.clientName.toLowerCase().includes(queryLower) ||
        story.shortDescription.toLowerCase().includes(queryLower),
    );
  }

  return (
    <main className="w-full px-gutter max-w-container-max mx-auto pb-section-gap">
      {/* Two-Column Hero Section with Premium Polish */}
      <section className="pt-20 pb-16 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24 relative overflow-hidden">
        {/* Subtle Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          {/* Top-left ambient glow */}
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-writtenly-orange/[0.03] blur-[100px]" />
          {/* Subtle grid/dot pattern or abstract shape */}
          <div className="absolute top-[25%] right-[45%] w-1.5 h-1.5 rounded-full bg-writtenly-orange/40" />
          <div className="absolute bottom-[20%] left-[30%] w-1 h-1 rounded-full bg-writtenly-navy/20" />
          {/* Abstract line accent */}
          <svg className="absolute top-[15%] left-[5%] w-24 h-24 text-writtenly-orange/10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16 max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
          {/* Left Column */}
          <div className="flex-1 relative lg:w-[35%] lg:flex-none flex justify-start lg:justify-start animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <h1 className="font-display text-6xl sm:text-7xl md:text-[90px] lg:text-[108px] font-extrabold tracking-tight leading-[0.9] flex flex-col gap-1">
              <span className="bg-clip-text text-transparent bg-gradient-to-br from-writtenly-orange to-[#cc4604] pb-2 -mb-2">Our</span>
              <span className="text-writtenly-navy">Work</span>
            </h1>
          </div>
          
          {/* Right Column */}
          <div className="flex-1 lg:w-[65%] flex flex-col justify-start max-w-[750px] pt-2">
            <h2 className="font-headline-md text-xl md:text-2xl lg:text-[24px] font-bold text-writtenly-navy leading-[1.45] mb-8 pr-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              Crafting high-impact content ecosystems, we deliver measurable growth in organic traffic, engagement, and conversions.
            </h2>
            
            <p className="font-body-md text-base md:text-lg lg:text-[17px] text-on-surface-variant/90 leading-relaxed mb-12 max-w-[600px] animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              Explore our portfolio of client success stories where we showcase strategic content execution and digital authority. We act as a growth catalyst for companies looking to establish uncontested category leadership and drive sustainable revenue.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 relative animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <Link 
                href="/contact" 
                className="relative flex items-center justify-between pl-6 pr-1.5 py-1.5 bg-gradient-to-br from-[#f8651c] to-[#e65005] shadow-[0_8px_20px_-6px_rgba(230,80,5,0.4)] hover:shadow-[0_12px_24px_-8px_rgba(230,80,5,0.6)] border border-white/20 rounded-full group transition-all duration-300 w-full max-w-[210px] transform hover:-translate-y-0.5"
              >
                <span className="font-label-md text-[11px] sm:text-xs uppercase tracking-[0.15em] font-bold text-white ml-2">LET&apos;S TALK</span>
                
                <div className="flex -space-x-2.5 ml-3 bg-white/15 rounded-full p-1 backdrop-blur-sm shadow-inner">
                  <img src="/images/authors/alex.webp" alt="Client" className="w-7 h-7 rounded-full border border-white/60 object-cover shadow-sm" />
                  <img src="/images/authors/elena.webp" alt="Client" className="w-7 h-7 rounded-full border border-white/60 object-cover shadow-sm" />
                  <img src="/images/authors/marcus.webp" alt="Client" className="w-7 h-7 rounded-full border border-white/60 object-cover shadow-sm" />
                </div>
              </Link>

              <span className="hidden sm:inline-block font-['Caveat',_cursive] font-semibold text-xl sm:text-2xl text-[#0B1B36] whitespace-nowrap ml-2">
                ← We get booked fast
              </span>
            </div>
        </div>
        </div>
      </section>

      {/* Filter Pills */}
      <section className="py-8">
        <div className="flex flex-wrap items-center gap-3">
          {[
            { name: 'All', slug: 'all' },
            { name: 'Healthcare', slug: 'healthcare' },
            { name: 'SaaS & Nonprofit Tech', slug: 'saas-nonprofit' },
            { name: 'Fintech', slug: 'fintech' },
            { name: 'EdTech', slug: 'edtech' },
          ].map((cat) => {
            const active = categorySlug === cat.slug;
            return (
              <Link
                key={cat.slug}
                href={cat.slug === 'all' ? '/our-work' : `/our-work?category=${cat.slug}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? 'bg-writtenly-navy text-white'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Success Story Portfolio Grid */}
      <section className="pb-16 py-12 min-h-[40vh]">
        {filteredStories.length > 0 ? (
          <FadeIn direction="up">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20 lg:px-12 xl:px-16">
              {filteredStories.map((story, index) => (
                <React.Fragment key={story.id}>
                  <FadeIn delay={index * 0.1} direction="up" className="h-full">
                    <Link
                      href={`/our-work/${story.slug}`}
                      className="group flex flex-col cursor-pointer h-full"
                    >
                      <div className="relative aspect-[16/9] w-full rounded-[24px] overflow-hidden bg-surface-container-low border border-[#E8EAF0] shadow-[0_2px_8px_rgba(0,0,0,0.04)] mb-4 transition-all duration-300 group-hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] group-hover:border-[#D9DCE5]">
                        <ImageWithFallback
                          src={story.imageUrl}
                          alt={story.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex flex-col flex-1 px-1 mt-1">
                        <div className="font-body-sm text-[12px] text-on-surface-variant/70 mb-2">
                          {story.categoryName}
                        </div>
                        <h3 className="font-headline-md text-[17px] md:text-[19px] leading-[1.35] font-bold text-writtenly-navy tracking-tight group-hover:text-writtenly-orange transition-colors">
                          {story.clientName} — {story.title}
                        </h3>
                      </div>
                    </Link>
                  </FadeIn>
                </React.Fragment>
              ))}
            </div>

            {/* CTA Banner Section below the grid */}
            <div className="pt-16 pb-8">
              <div className="bg-writtenly-navy rounded-[32px] border border-border-subtle ambient-shadow p-8 md:p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
                {/* Subtle background glow for the banner */}
                <div className="absolute inset-0 bg-gradient-to-b from-writtenly-orange/10 to-transparent pointer-events-none"></div>

                <div className="max-w-2xl relative z-10 flex flex-col items-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight tracking-tight">
                    Ready to achieve similar results for your brand?
                  </h3>
                  <p className="font-body-md text-white/80 text-base mb-8 max-w-xl mx-auto">
                    Let&apos;s build an authoritative content ecosystem that drives qualified traffic, buyer trust, and measurable revenue.
                  </p>
                  
                  {/* Ultra Premium Button with Avatars */}
                  <Link 
                    href="/contact" 
                    className="relative flex items-center justify-between pl-6 pr-1.5 py-1.5 bg-gradient-to-br from-[#f8651c] to-[#e65005] shadow-[0_8px_20px_-6px_rgba(230,80,5,0.4)] hover:shadow-[0_15px_30px_-10px_rgba(230,80,5,0.7)] border border-white/20 rounded-full group transition-all duration-300 transform hover:-translate-y-1 w-max"
                  >
                    <span className="font-label-md text-[12px] uppercase tracking-[0.15em] font-bold text-white ml-2 mr-5 whitespace-nowrap">LET&apos;S TALK</span>
                    
                    <div className="flex -space-x-2.5 bg-white/15 rounded-full p-1 backdrop-blur-sm shadow-inner transition-transform group-hover:scale-105">
                      <img src="/images/authors/alex.webp" alt="Client" className="w-7 h-7 rounded-full border border-white/60 object-cover shadow-sm relative z-30" />
                      <img src="/images/authors/elena.webp" alt="Client" className="w-7 h-7 rounded-full border border-white/60 object-cover shadow-sm relative z-20" />
                      <img src="/images/authors/david.webp" alt="Client" className="w-7 h-7 rounded-full border border-white/60 object-cover shadow-sm relative z-10" />
                      <div className="w-7 h-7 rounded-full border border-white/60 bg-white/20 flex items-center justify-center backdrop-blur-md shadow-sm relative z-0 group-hover:bg-white group-hover:text-[#e65005] transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 text-white group-hover:text-[#e65005] transition-colors" />
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        ) : (
          <FadeIn direction="up" className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-surface-container-low rounded-full flex items-center justify-center mb-6">
              <SearchX className="text-[32px] text-writtenly-orange" />
            </div>
            <h3 className="font-headline-lg text-writtenly-navy font-bold mb-3">No stories found</h3>
            <p className="text-on-surface-variant max-w-md mx-auto mb-8">
              We couldn&apos;t find any stories matching your criteria. Try adjusting your search or filters.
            </p>
            <Link href="/our-work" className="px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors">
              Clear Search & Filters
            </Link>
          </FadeIn>
        )}
      </section>
    </main>
  );
}
