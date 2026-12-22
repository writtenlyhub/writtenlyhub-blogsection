import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, Search } from 'lucide-react';
import AnimatedMetric from '@/components/ui/AnimatedMetric';
import { CaseStudyBeforeAfter } from './CaseStudyBeforeAfter';
import { CaseStudyImpactChart } from './CaseStudyImpactChart';
import {
  GroupedIntentChart,
  HeroLaptopChart,
} from './CaseStudyProofCharts';
import { CaseStudyClientGrid } from './CaseStudyClientGrid';
import { CaseStudyTldrCard } from './CaseStudyTldrCard';
import { CaseStudyProofTileCard } from './CaseStudyProofTileCard';
import { CaseStudyExecutionSection } from './CaseStudyExecutionSection';
import { AnimatedHeroTitle } from '@/components/contact/AnimatedHeroTitle';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import type { CaseStudyData, CaseStudyHighlightedSegment } from './types';

function StatPrefix({ prefix }: { prefix?: string }) {
  if (!prefix) return null;
  if (!prefix.includes('→')) return <span>{prefix}</span>;
  const parts = prefix.split('→').map((p) => p.trim());
  return (
    <>
      {parts.map((part, idx) => (
        <React.Fragment key={idx}>
          {part && <span>{part}</span>}
          {idx < parts.length - 1 && (
            <ArrowRight
              className="w-[0.55em] h-[0.55em] text-[#4B5563] shrink-0"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          )}
        </React.Fragment>
      ))}
    </>
  );
}

function HighlightedText({ segments }: { segments: CaseStudyHighlightedSegment[] }) {
  return (
    <>
      {segments.map((seg, idx) =>
        seg.orange ? (
          <span key={idx} className="text-[#EA580C]">
            {seg.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
}

interface CaseStudyTemplateProps {
  data: CaseStudyData;
  /**
   * Renders structural dashed/framed asset layout previews strictly during local
   * development (NODE_ENV === 'development') so stakeholders can review full 13-section
   * layout proportions before real assets arrive. Never enabled in production builds.
   */
  showDevPreviewLayout?: boolean;
}

export function CaseStudyTemplate({
  data,
  showDevPreviewLayout = false,
}: CaseStudyTemplateProps) {
  return (
    <div className="bg-white text-[#0B1B36] font-sans">
      {/* ── Section 1: Header & Hero + Section 2: Hero Visual + Section 3: Headline Stats + Section 4: TL;DR ── */}
      <section className="pt-9 sm:pt-12 pb-10 sm:pb-14">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="animate-fade-in-up flex flex-wrap items-center gap-2 text-xs sm:text-[13px] mb-8 sm:mb-10"
            style={{ animationDelay: '80ms' }}
          >
            <Link href="/" className="text-[#6B7280] hover:text-[#EA580C] transition-colors">
              Home
            </Link>
            <span className="text-[#9CA3AF]">/</span>
            <Link href="/our-work" className="text-[#6B7280] hover:text-[#EA580C] transition-colors">
              Our Work
            </Link>
            <span className="text-[#9CA3AF]">/</span>
            <span className="text-[#0B1B36] font-medium">{data.breadcrumbClient}</span>
          </nav>

          {/* Clean Single-Column Hero: Eyebrow + H1 + Intro */}
          <div className="max-w-[780px]">
            <p
              className="animate-fade-in-up text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280] mb-3"
              style={{ animationDelay: '120ms' }}
            >
              {data.eyebrow}
            </p>
            <AnimatedHeroTitle
              parts={data.h1Segments.map((seg) => ({
                text: seg.text,
                className: seg.orange ? 'text-[#EA580C]' : 'text-[#0B1B36]',
                noSpaceAfter: true,
              }))}
              className="font-display font-extrabold text-[32px] sm:text-[42px] md:text-[48px] leading-[1.12] tracking-tight mb-5"
              baseDelay={0.15}
              letterDelay={0.02}
            />
            <div className="animate-fade-in-up" style={{ animationDelay: '550ms' }}>
              <p className="text-[15px] sm:text-[17px] leading-[1.65] text-[#4B5563] max-w-[660px]">
                {data.intro}
              </p>
            </div>
          </div>

          {/* Headline Statistics (below hero intro) */}
          <div
            className="animate-fade-in-up grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 py-7 sm:py-9 mt-7 border-y border-slate-200/70 text-center items-start"
            style={{ animationDelay: '650ms' }}
          >
            {data.headlineStats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`font-display font-extrabold text-[24px] sm:text-[28px] md:text-[32px] leading-none tracking-tight whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
                    stat.highlightOrange ? 'text-[#EA580C]' : 'text-[#0B1B36]'
                  }`}
                >
                  <StatPrefix prefix={stat.prefix} />
                  <AnimatedMetric value={stat.value} />
                </div>
                <p className="text-xs sm:text-[13px] font-semibold text-[#374151] mt-2.5 max-w-[195px] leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* ── Section 2: Hero Visual (above the 6 fact boxes) ── */}
          <div className="mt-8 sm:mt-10 rounded-[20px] sm:rounded-[24px] bg-[#0B1B36] p-5 sm:p-7 md:p-8 flex flex-col items-center justify-center">
            {data.heroVisual.searchQuery && (
              <div className="w-full max-w-[440px] bg-white rounded-full px-4 py-2.5 flex items-center gap-3 shadow-md">
                <Search className="w-4 h-4 text-[#6B7280] shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm text-[#0B1B36] font-medium truncate">
                  {data.heroVisual.searchQuery}
                </span>
              </div>
            )}

            {data.heroVisual.laptopChart ? (
              <HeroLaptopChart data={data.heroVisual.laptopChart} />
            ) : data.heroVisual.phoneMockupPendingSlot ? (
              showDevPreviewLayout ? (
                <div className="w-[210px] sm:w-[230px] h-[300px] sm:h-[330px] rounded-[28px] border border-dashed border-white/25 flex items-center justify-center px-5 text-center">
                  <span className="text-xs sm:text-sm text-white/65">
                    {data.heroVisual.phoneMockupPendingSlot}
                  </span>
                </div>
              ) : null
            ) : data.heroVisual.video ? (
              <div className="relative w-full max-w-[560px] mt-5 aspect-video rounded-xl overflow-hidden bg-[#061022] border border-white/15 shadow-2xl">
                {data.heroVisual.video.src ? (
                  <video
                    src={data.heroVisual.video.src}
                    poster={data.heroVisual.video.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center">
                    {data.heroVisual.video.poster && (
                      <Image
                        src={data.heroVisual.video.poster}
                        alt={data.heroVisual.video.title || 'Case study walkthrough video'}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        priority
                        className="object-cover opacity-55"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061022]/90 via-[#0B1B36]/40 to-transparent" />
                    <div className="relative z-10 flex flex-col items-center text-center px-5">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#EA580C] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(234,88,12,0.45)] mb-3">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" aria-hidden="true" />
                      </div>
                      {data.heroVisual.video.title && (
                        <p className="text-xs sm:text-sm font-semibold text-white">
                          {data.heroVisual.video.title}
                        </p>
                      )}
                      {showDevPreviewLayout && data.heroVisual.pendingSlot && (
                        <p className="text-[11px] text-white/70 mt-1">
                          {data.heroVisual.pendingSlot}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : data.heroVisual.screenshot?.src ? (
              <div className="w-full max-w-[560px] mt-5 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={data.heroVisual.screenshot.src}
                  alt={data.heroVisual.screenshot.alt}
                  width={data.heroVisual.screenshot.width || 1024}
                  height={data.heroVisual.screenshot.height || 341}
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 560px"
                  priority
                  className="w-full h-auto object-contain"
                />
              </div>
            ) : (
              showDevPreviewLayout &&
              data.heroVisual.pendingSlot && (
                <div className="w-full max-w-[560px] mt-5 rounded-2xl border border-dashed border-white/25 min-h-[160px] sm:min-h-[190px] flex items-center justify-center px-6 text-center">
                  <span className="text-xs sm:text-sm text-white/60">
                    {data.heroVisual.pendingSlot}
                  </span>
                </div>
              )
            )}
          </div>

          {/* 6 Fact Boxes (3 x 2 on desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-7 mb-2">
            {data.factBoxes.map((box, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-[0_10px_24px_-6px_rgba(11,27,54,0.12),0_4px_10px_-4px_rgba(11,27,54,0.08)] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-6px_rgba(11,27,54,0.16)] transition-all duration-200"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] mb-1">
                  {box.label}
                </p>
                <p
                  className={`text-sm leading-snug text-[#0B1B36] ${
                    box.boldValue ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {box.value}
                </p>
              </div>
            ))}
          </div>

          {/* ── Section 4: TL;DR ── */}
          <ScrollReveal>
            <CaseStudyTldrCard label={data.tldr.label} points={data.tldr.points} />
          </ScrollReveal>

          {data.proof.footnote && (
            <p className="text-center text-[11px] text-[#6B7280] mt-5">
              {data.proof.footnote}
            </p>
          )}
        </div>
      </section>

      {/* ── Section 5: The Proof ── */}
      <section className="py-10 sm:py-14">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <ScrollReveal>
              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#C2410C] mb-2.5">
                {data.proof.eyebrow}
              </p>
              <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] md:text-[42px] leading-[1.15] tracking-tight text-[#0B1B36]">
                <HighlightedText segments={data.proof.headingSegments} />
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <p className="text-[15px] sm:text-lg font-medium text-[#4B5563] mt-3">
                {data.proof.subline}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.12}>

          {data.proof.layout === 'bento' && data.proof.tiles.length === 6 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              {/* Column 1: Tall + Short */}
              <div className="flex flex-col gap-4">
                <CaseStudyProofTileCard
                  tile={data.proof.tiles[0]}
                  colSpanClass="md:flex-[1.3] md:min-h-[245px]"
                  showDevPreviewLayout={showDevPreviewLayout}
                />
                <CaseStudyProofTileCard
                  tile={data.proof.tiles[3]}
                  colSpanClass="md:flex-1 md:min-h-[185px]"
                  showDevPreviewLayout={showDevPreviewLayout}
                />
              </div>

              {/* Column 2: Short + Tall */}
              <div className="flex flex-col gap-4">
                <CaseStudyProofTileCard
                  tile={data.proof.tiles[1]}
                  colSpanClass="md:flex-1 md:min-h-[185px]"
                  showDevPreviewLayout={showDevPreviewLayout}
                />
                <CaseStudyProofTileCard
                  tile={data.proof.tiles[4]}
                  colSpanClass="md:flex-[1.3] md:min-h-[245px]"
                  showDevPreviewLayout={showDevPreviewLayout}
                />
              </div>

              {/* Column 3: Tall + Short */}
              <div className="flex flex-col gap-4">
                <CaseStudyProofTileCard
                  tile={data.proof.tiles[2]}
                  colSpanClass="md:flex-[1.3] md:min-h-[245px]"
                  showDevPreviewLayout={showDevPreviewLayout}
                />
                <CaseStudyProofTileCard
                  tile={data.proof.tiles[5]}
                  colSpanClass="md:flex-1 md:min-h-[185px]"
                  showDevPreviewLayout={showDevPreviewLayout}
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.proof.tiles.map((tile, idx) => (
                <CaseStudyProofTileCard
                  key={idx}
                  tile={tile}
                  colSpanClass={tile.fullWidth ? 'md:col-span-2' : ''}
                  showDevPreviewLayout={showDevPreviewLayout}
                />
              ))}
            </div>
          )}
          </ScrollReveal>

          {data.proof.footnote && (
            <p className="text-center text-[11px] text-[#6B7280] mt-5">
              {data.proof.footnote}
            </p>
          )}
        </div>
      </section>

      {/* ── Section 6: The Problem + Section 7: Before & After Slider ── */}
      <section className="py-8 sm:py-11">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-6">
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#C2410C] mb-2.5">
              {data.problem.eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] md:text-[42px] leading-[1.15] tracking-tight text-[#0B1B36]">
              <HighlightedText segments={data.problem.headingSegments} />
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="max-w-[640px] mx-auto mb-8 sm:mb-10">
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#4B5563] mb-5">
              {data.problem.paragraph}
            </p>
            <ul className="space-y-3.5">
              {data.problem.points.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[15px] sm:text-base leading-[1.65] text-[#4B5563]">
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#0B1B36] shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-bold text-[#0B1B36]">{pt.lead}</strong>{' '}
                    {pt.text}
                  </span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Section 7: Interactive Before & After Slider */}
          <ScrollReveal delay={0.12}>
            <CaseStudyBeforeAfter
              beforeLabel={data.beforeAfter.beforeLabel}
              afterLabel={data.beforeAfter.afterLabel}
              beforeCaption={data.beforeAfter.beforeCaption}
              afterCaption={data.beforeAfter.afterCaption}
              beforeImage={data.beforeAfter.beforeImage}
              afterImage={data.beforeAfter.afterImage}
              beforeTable={data.beforeAfter.beforeTable}
              afterTable={data.beforeAfter.afterTable}
              tableCaption={data.beforeAfter.tableCaption}
              showDevPreviewLayout={showDevPreviewLayout}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* ── Section 8: The Impact & Interactive Graph ── */}
      <section className="py-10 sm:py-14">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#C2410C] mb-2.5">
              {data.impact.eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] md:text-[42px] leading-[1.15] tracking-tight text-[#0B1B36]">
              <HighlightedText segments={data.impact.headingSegments} />
            </h2>
          </div>

          {/* Impact Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-9 text-center items-start">
            {data.impact.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="font-display font-extrabold text-[26px] sm:text-[32px] md:text-[36px] leading-none tracking-tight text-[#0B1B36] whitespace-nowrap inline-flex items-center justify-center gap-1.5">
                  <StatPrefix prefix={stat.prefix} />
                  <AnimatedMetric value={stat.value} />
                </div>
                <p className="text-xs sm:text-[13px] font-semibold text-[#374151] mt-2.5 max-w-[195px] leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Toggle Graph or Grouped Intent Chart */}
          {data.impact.groupedBarChart ? (
            <GroupedIntentChart data={data.impact.groupedBarChart} />
          ) : !data.impact.hideChart ? (
            <CaseStudyImpactChart
              primaryLabel={data.impact.primaryMetricLabel}
              secondaryLabel={data.impact.secondaryMetricLabel}
              monthlyData={data.impact.monthlyData}
              summaryFallback={data.impact.summaryFallback}
              showDevPreviewLayout={showDevPreviewLayout}
            />
          ) : null}

          {/* Summary Copy & CTA */}
          <div className="text-center max-w-[620px] mx-auto mt-10">
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#4B5563]">
              {data.impact.paragraph}
            </p>
            <p className="text-sm font-semibold text-[#0B1B36] mt-6 mb-4">
              {data.impact.ctaLine}
            </p>
            <a
              href={data.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold uppercase tracking-[0.12em] px-8 py-3.5 shadow-[0_8px_20px_rgba(194,65,12,0.28)] transition-all hover:-translate-y-0.5"
            >
              {data.impact.ctaButtonLabel}
            </a>
          </div>

          {data.proof.footnote && (
            <p className="text-center text-[11px] text-[#6B7280] mt-5">
              {data.proof.footnote}
            </p>
          )}
        </div>
      </section>

      {/* ── Section 9: Testimonial (immediately after Results / Impact) ── */}
      {(data.testimonial || showDevPreviewLayout) && (
        <section className="py-9 sm:py-12">
          <ScrollReveal className="max-w-[760px] mx-auto px-5 sm:px-8">
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#C2410C] mb-3">
              WORD ON THE STREET
            </p>
            {data.testimonial ? (
              <>
                <blockquote className="font-display font-semibold text-xl sm:text-2xl leading-relaxed text-[#0B1B36] mb-6">
                  {data.testimonial.quote}
                </blockquote>
                <div className="flex items-center gap-3.5">
                  {data.testimonial.photo?.src ? (
                    <Image
                      src={data.testimonial.photo.src}
                      alt={data.testimonial.photo.alt}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="w-11 h-11 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-[#0B1B36]">
                      {data.testimonial.initials}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-bold text-[#0B1B36]">{data.testimonial.name}</p>
                    <p className="text-xs text-[#4B5563]">{data.testimonial.role}</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300/80 bg-[#F7F5F0]/70 p-6">
                <p className="font-display font-semibold text-lg sm:text-xl text-[#6B7280] mb-5">
                  Asset #15 pending: Client testimonial quote from Saksham
                </p>
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-[#0B1B36]">
                    EO
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0B1B36]">Client Name Pending</p>
                    <p className="text-xs text-[#6B7280]">Role Pending, Everhope Oncology</p>
                  </div>
                </div>
              </div>
            )}
          </ScrollReveal>
        </section>
      )}

      {/* ── Section 10: The Execution (2-Column Stacked Layout) ── */}
      <CaseStudyExecutionSection
        eyebrow={data.execution.eyebrow}
        headingSegments={data.execution.headingSegments}
        steps={data.execution.steps}
        footnote={data.proof.footnote}
        showDevPreviewLayout={showDevPreviewLayout}
      />

      {/* ── Section 11: Meet the Client ── */}
      <section className="py-10 sm:py-14">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#C2410C] mb-2.5">
              {data.meetClient.eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] md:text-[42px] leading-[1.15] tracking-tight text-[#0B1B36]">
              <HighlightedText segments={data.meetClient.headingSegments} />
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#4B5563] mt-4">
              {data.meetClient.paragraph}
            </p>
            {data.meetClient.note && (
              <p className="text-xs text-[#6B7280] mt-2.5">{data.meetClient.note}</p>
            )}
          </div>

          {(data.meetClient.photo?.src || showDevPreviewLayout) && (
            <div className="relative mt-10">
              {data.meetClient.photo?.src ? (
                <div className="relative rounded-2xl sm:rounded-[24px] overflow-hidden border border-slate-200/80 shadow-sm aspect-video sm:aspect-[21/9]">
                  <Image
                    src={data.meetClient.photo.src}
                    alt={data.meetClient.photo.alt}
                    fill
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-2xl sm:rounded-[24px] border border-dashed border-slate-300/80 bg-[#F7F5F0] aspect-video sm:aspect-[21/9] flex items-center justify-center px-6 text-center">
                  <span className="text-xs sm:text-sm text-[#6B7280]">
                    {data.meetClient.pendingSlot}
                  </span>
                </div>
              )}

              <div className="absolute -top-4 left-4 sm:-top-5 sm:left-8 bg-white rounded-xl px-4 py-2.5 shadow-md border border-slate-200/70 flex items-center justify-center">
                {data.meetClient.badgeLogo?.src ? (
                  <Image
                    src={data.meetClient.badgeLogo.src}
                    alt={data.meetClient.badgeLogo.alt}
                    width={data.meetClient.badgeLogo.width || 120}
                    height={data.meetClient.badgeLogo.height || 36}
                    loading="lazy"
                    className="h-6 sm:h-7 w-auto object-contain"
                  />
                ) : (
                  <span className="text-sm font-bold text-[#0B1B36]">{data.meetClient.badgeName}</span>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Section 12: Our Clients ── */}
      <section className="py-9 sm:py-12">
        <ScrollReveal className="max-w-[960px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#C2410C] mb-2.5">
            {data.clients.eyebrow}
          </p>
          <h2 className="font-display font-extrabold text-[26px] sm:text-[34px] md:text-[38px] leading-[1.15] tracking-tight text-[#0B1B36]">
            <HighlightedText segments={data.clients.headingSegments} />
          </h2>

          {data.clients.logos && data.clients.logos.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center">
              {data.clients.logos.map((client, idx) => (
                <div
                  key={idx}
                  className="h-14 rounded-xl bg-[#F4F6F9] px-4 flex items-center justify-center"
                >
                  {client.image?.src ? (
                    <Image
                      src={client.image.src}
                      alt={client.image.alt}
                      width={client.image.width || 120}
                      height={client.image.height || 40}
                      loading="lazy"
                      className="max-h-8 w-auto object-contain"
                    />
                  ) : (
                    <span className="text-sm font-bold text-[#4B5563]">{client.name}</span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <CaseStudyClientGrid />
          )}
        </ScrollReveal>
      </section>

      {/* ── Section 13: Final CTA ── */}
      <section className="py-9 sm:py-14 pb-16">
        <ScrollReveal className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="rounded-[24px] sm:rounded-[32px] bg-[#FFF4EC] px-6 sm:px-12 py-12 sm:py-16 text-center">
            <h2 className="font-display font-extrabold text-[26px] sm:text-[34px] md:text-[40px] leading-[1.15] tracking-tight text-[#0B1B36] max-w-xl mx-auto">
              {data.finalCta.heading}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#4B5563] max-w-lg mx-auto mt-4">
              {data.finalCta.paragraph}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={data.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 rounded-full bg-white pl-6 pr-2.5 py-2 shadow-[0_12px_30px_rgba(234,88,12,0.16)] hover:shadow-[0_16px_34px_rgba(234,88,12,0.24)] transition-all hover:-translate-y-0.5"
              >
                <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B1B36]">
                  {data.finalCta.buttonLabel}
                </span>
                <div className="flex items-center -space-x-2">
                  {data.finalCta.teamAvatars.map((avatar, idx) => (
                    <Image
                      key={idx}
                      src={avatar.src}
                      alt={avatar.alt}
                      width={32}
                      height={32}
                      loading="lazy"
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
              </a>

              <span className="font-['Caveat',_cursive] font-semibold text-xl sm:text-2xl text-[#0B1B36] whitespace-nowrap">
                {data.finalCta.handwrittenNote}
              </span>
            </div>
          </div>

          {data.proof.footnote && (
            <p className="text-center text-[11px] text-[#6B7280] mt-5">
              {data.proof.footnote}
            </p>
          )}
        </ScrollReveal>
      </section>
    </div>
  );
}
