import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Play, Search } from 'lucide-react';
import AnimatedMetric from '@/components/ui/AnimatedMetric';
import { CaseStudyBeforeAfter } from './CaseStudyBeforeAfter';
import { CaseStudyImpactChart } from './CaseStudyImpactChart';
import {
  GroupedIntentChart,
  HeroLaptopChart,
  ProofBarChart,
} from './CaseStudyProofCharts';
import { ClientLogoRibbon } from '@/components/ui/ClientLogoRibbon';
import type { CaseStudyData, CaseStudyHighlightedSegment } from './types';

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
      <section className="pt-10 sm:pt-14 pb-12 sm:pb-16">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] mb-10 sm:mb-12">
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

          {/* Eyebrow + H1 + Intro */}
          <div className="max-w-[780px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B7280] mb-3">
              {data.eyebrow}
            </p>
            <h1 className="font-display font-extrabold text-[32px] sm:text-[42px] md:text-[48px] leading-[1.12] tracking-tight text-[#0B1B36] mb-5">
              <HighlightedText segments={data.h1Segments} />
            </h1>
            <p className="text-[15px] sm:text-[17px] leading-[1.65] text-[#4B5563] max-w-[620px]">
              {data.intro}
            </p>
          </div>

          {/* ── Headline Statistics (just below hero intro) ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 py-8 sm:py-10 mt-6 border-y border-slate-200/70 text-center items-start">
            {data.headlineStats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`font-display font-extrabold text-[24px] sm:text-[30px] md:text-[34px] leading-none tracking-tight whitespace-nowrap ${
                    stat.highlightOrange ? 'text-[#EA580C]' : 'text-[#0B1B36]'
                  }`}
                >
                  {stat.prefix && <span>{stat.prefix}</span>}
                  <AnimatedMetric value={stat.value} />
                </div>
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#4B5563] mt-3 max-w-[185px] leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* ── Section 2: Hero Visual (above the 6 fact boxes) ── */}
          <div className="mt-8 rounded-[20px] sm:rounded-[24px] bg-[#0B1B36] p-5 sm:p-7 md:p-8 flex flex-col items-center justify-center">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-8 mb-2">
            {data.factBoxes.map((box, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(11,27,54,0.03)]"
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
          <div className="mt-10 sm:mt-12 rounded-2xl sm:rounded-[22px] bg-white border border-slate-200/80 shadow-[0_10px_35px_rgba(11,27,54,0.06)] p-6 sm:p-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] mb-4">
              {data.tldr.label}
            </p>
            <ul className="space-y-3.5">
              {data.tldr.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[15px] sm:text-base leading-[1.65] text-[#4B5563]">
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#0B1B36] shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-bold text-[#0B1B36]">{point.lead}</strong>{' '}
                    {point.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {data.proof.footnote && (
            <p className="text-center text-[11px] text-[#6B7280] mt-5">
              {data.proof.footnote}
            </p>
          )}
        </div>
      </section>

      {/* ── Section 5: The Proof ── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] mb-2">
              {data.proof.eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] md:text-[42px] leading-[1.15] tracking-tight text-[#0B1B36]">
              <HighlightedText segments={data.proof.headingSegments} />
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] mt-2">
              {data.proof.subline}
            </p>
          </div>

          <div
            className={
              data.proof.layout === 'bento'
                ? 'grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6'
                : 'grid grid-cols-1 md:grid-cols-2 gap-6'
            }
          >
            {data.proof.tiles.map((tile, idx) => {
              const images = tile.images || [];
              const pendingSlots = showDevPreviewLayout && tile.pendingSlots ? tile.pendingSlots : [];
              const hasChart = Boolean(tile.chart);
              const totalVisuals = images.length + pendingSlots.length + (hasChart ? 1 : 0);
              const hasVisualArea = totalVisuals > 0;
              const isSingleFlushImage = !hasChart && images.length === 1 && pendingSlots.length === 0;
              const colSpanClass =
                data.proof.layout === 'bento'
                  ? tile.bentoSpan || 'md:col-span-6'
                  : tile.fullWidth
                    ? 'md:col-span-2'
                    : '';

              return (
                <div
                  key={idx}
                  className={`${colSpanClass} rounded-2xl border border-slate-200/70 bg-white overflow-hidden shadow-[0_4px_20px_rgba(11,27,54,0.04)] flex flex-col justify-between`}
                >
                  {hasChart && tile.chart ? (
                    <ProofBarChart chart={tile.chart} />
                  ) : hasVisualArea && isSingleFlushImage ? (
                    <div
                      className={`w-full flex-1 flex items-center justify-center ${
                        tile.darkTheme ? 'bg-[#0B1B36]' : 'bg-white'
                      }`}
                    >
                      <Image
                        src={images[0].src}
                        alt={images[0].alt}
                        width={images[0].width || 1024}
                        height={images[0].height || 682}
                        quality={95}
                        sizes={tile.fullWidth ? '(max-width: 768px) 100vw, 896px' : '(max-width: 768px) 100vw, 540px'}
                        loading="lazy"
                        className="w-full h-auto object-contain block"
                      />
                    </div>
                  ) : (
                    hasVisualArea && (
                      <div
                        className={`p-4 sm:p-5 bg-white grid gap-4 items-center ${
                          totalVisuals > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {images.map((img, imgIdx) => (
                          <div
                            key={`img-${imgIdx}`}
                            className="relative rounded-xl overflow-hidden border border-slate-200/70 bg-white"
                          >
                            <Image
                              src={img.src}
                              alt={img.alt}
                              width={img.width || 1024}
                              height={img.height || 341}
                              quality={95}
                              sizes="(max-width: 768px) 100vw, 430px"
                              loading="lazy"
                              className="w-full h-auto object-contain block"
                            />
                          </div>
                        ))}

                        {pendingSlots.map((slotLabel, sIdx) => (
                          <div
                            key={`slot-${sIdx}`}
                            className={`rounded-xl min-h-[160px] sm:min-h-[180px] flex items-center justify-center px-5 text-center ${
                              tile.darkTheme
                                ? 'bg-[#0B1B36] border border-dashed border-white/20 text-white/60'
                                : 'bg-[#F7F5F0] border border-dashed border-slate-300/80 text-[#6B7280]'
                            }`}
                          >
                            <span className="text-xs sm:text-sm">{slotLabel}</span>
                          </div>
                        ))}
                      </div>
                    )
                  )}

                  <div
                    className={`px-5 py-4 bg-white ${
                      hasVisualArea ? 'border-t border-slate-100' : ''
                    }`}
                  >
                    <p className="text-xs sm:text-sm leading-relaxed text-[#4B5563]">
                      <strong className="font-bold text-[#0B1B36]">{tile.boldPrefix}</strong>{' '}
                      {tile.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {data.proof.footnote && (
            <p className="text-center text-[11px] text-[#6B7280] mt-5">
              {data.proof.footnote}
            </p>
          )}
        </div>
      </section>

      {/* ── Section 6: The Problem + Section 7: Before & After Slider ── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] mb-2">
              {data.problem.eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] md:text-[42px] leading-[1.15] tracking-tight text-[#0B1B36]">
              <HighlightedText segments={data.problem.headingSegments} />
            </h2>
          </div>

          <div className="max-w-[640px] mx-auto mb-12 sm:mb-14">
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#4B5563] mb-6">
              {data.problem.paragraph}
            </p>
            <ul className="space-y-4">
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
          </div>

          {/* Section 7: Interactive Before & After Slider */}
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
        </div>
      </section>

      {/* ── Section 8: The Impact & Interactive Graph ── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] mb-2">
              {data.impact.eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] md:text-[42px] leading-[1.15] tracking-tight text-[#0B1B36]">
              <HighlightedText segments={data.impact.headingSegments} />
            </h2>
          </div>

          {/* Impact Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-10 text-center items-start">
            {data.impact.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="font-display font-extrabold text-[26px] sm:text-[32px] md:text-[36px] leading-none tracking-tight text-[#0B1B36] whitespace-nowrap">
                  {stat.prefix && <span>{stat.prefix}</span>}
                  <AnimatedMetric value={stat.value} />
                </div>
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#4B5563] mt-3 max-w-[185px] leading-snug">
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

      {/* ── Section 9: The Execution (4 Steps) ── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] mb-2">
              {data.execution.eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] md:text-[42px] leading-[1.15] tracking-tight text-[#0B1B36]">
              <HighlightedText segments={data.execution.headingSegments} />
            </h2>
          </div>

          <div className="space-y-10 sm:space-y-14">
            {data.execution.steps.map((step) => {
              const hasImage = Boolean(step.image?.src);
              const showRightColumn = hasImage || (showDevPreviewLayout && Boolean(step.pendingSlot));

              return (
                <div
                  key={step.number}
                  className={
                    showRightColumn
                      ? 'grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center'
                      : 'rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 max-w-2xl mx-auto shadow-xs'
                  }
                >
                  <div>
                    <p className="text-xs font-bold text-[#C2410C] tracking-wider mb-1.5">
                      {step.number}
                    </p>
                    <h3 className="font-display font-extrabold text-xl sm:text-[22px] leading-snug text-[#0B1B36] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-[1.65] text-[#4B5563]">
                      {step.body}
                    </p>
                  </div>

                  {hasImage && step.image ? (
                    <div className="rounded-2xl overflow-hidden border border-slate-200/70 bg-white shadow-[0_4px_20px_rgba(11,27,54,0.04)]">
                      <Image
                        src={step.image.src}
                        alt={step.image.alt}
                        width={step.image.width || 1000}
                        height={step.image.height || 660}
                        quality={95}
                        sizes="(max-width: 768px) 100vw, 440px"
                        loading="lazy"
                        className="w-full h-auto object-contain block"
                      />
                    </div>
                  ) : (
                    showDevPreviewLayout &&
                    step.pendingSlot && (
                      <div className="rounded-2xl border border-dashed border-slate-300/80 bg-[#F7F5F0] aspect-[16/10] flex items-center justify-center px-6 text-center">
                        <span className="text-xs sm:text-sm text-[#6B7280]">
                          {step.pendingSlot}
                        </span>
                      </div>
                    )
                  )}
                </div>
              );
            })}
          </div>

          {data.proof.footnote && (
            <p className="text-center text-[11px] text-[#6B7280] mt-5">
              {data.proof.footnote}
            </p>
          )}
        </div>
      </section>

      {/* ── Section 10: Meet the Client ── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] mb-2">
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

      {/* ── Section 11: Testimonial ── */}
      {(data.testimonial || showDevPreviewLayout) && (
        <section className="py-10 sm:py-14">
          <div className="max-w-[760px] mx-auto px-5 sm:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] mb-3">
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
          </div>
        </section>
      )}

      {/* ── Section 12: Our Clients ── */}
      <section className="py-10 sm:py-14">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] mb-2">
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
            <div className="mt-8">
              <ClientLogoRibbon />
            </div>
          )}
        </div>
      </section>

      {/* ── Section 13: Final CTA ── */}
      <section className="py-10 sm:py-16 pb-20">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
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
        </div>
      </section>
    </div>
  );
}
