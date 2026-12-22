'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { AnimatedHeroTitle } from '@/components/contact/AnimatedHeroTitle';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const WHY_ITEMS = [
  {
    num: '01',
    title: 'Everyone went online.',
    description:
      "In 2020, every brand moved its story online almost overnight. Content multiplied. Attention didn't.",
  },
  {
    num: '02',
    title: 'Noise became the strategy.',
    description:
      'Brands chased volume: more posts, more keywords, more clicks. Very little of it was worth finding.',
  },
  {
    num: '03',
    title: 'So we bet on trust.',
    description:
      'We built WrittenlyHub on one idea: content people trust wins. On Google, in a feed, and now in AI answers too.',
  },
];

const PHILOSOPHY_ITEMS = [
  {
    num: '01',
    prefix: "We'd rather",
    highlight: 'be useful than loud.',
    detail: "Every piece should help someone do something, or it doesn't ship.",
  },
  {
    num: '02',
    prefix: "We'd rather",
    highlight: 'build systems than chase spikes.',
    detail: 'Viral is luck. Compounding is a plan.',
  },
  {
    num: '03',
    prefix: "We'd rather",
    highlight: 'say no than overpromise.',
    detail: "We'd rather lose a pitch than miss a promise.",
  },
  {
    num: '04',
    prefix: "We'd rather",
    highlight: 'show the work than the deck.',
    detail: 'Drafts, data and decisions, all out in the open.',
  },
  {
    num: '05',
    prefix: "We'd rather",
    highlight: 'be a team than a vendor.',
    detail: 'We sit in your stand-ups, not just your inbox.',
  },
];

interface ChapterItem {
  n: string;
  year: string;
  title: string;
  text: string;
}

const CHAPTERS: ChapterItem[] = [
  {
    n: '01',
    year: '2020',
    title: 'First draft',
    text: 'Two friends, one laptop and a shared doc called "maybe this works", started mid-lockdown.',
  },
  {
    n: '02',
    year: '2021',
    title: 'The first reader',
    text: 'Our first client said yes on a Tuesday. We celebrated with chai and a very long to-do list.',
  },
  {
    n: '03',
    year: '2022',
    title: 'Rewrites',
    text: 'We grew to 12 people, broke a few processes and rebuilt them better.',
  },
  {
    n: '04',
    year: '2023–24',
    title: 'Going to print',
    text: '200+ brands, three new markets and a seat at the table with enterprise teams.',
  },
  {
    n: '05',
    year: '2025',
    title: 'The second edition',
    text: 'Search changed again. We rebuilt how we work for a world where people ask AI.',
  },
  {
    n: '06',
    year: 'Next',
    title: 'To be continued…',
    text: 'The best chapters are still being written. Maybe with you.',
  },
];

const CLEAN_DRAFTS = [
  "We're a two-person content studio for startups.",
  "We're a small content studio for startups with real clients.",
  "We're a content team for growing brands.",
  "We're a content team for enterprise brands in three markets.",
  "We're the organic growth partner for brands that want to be found by people and AI.",
];

type SegType = 't' | 'k' | 'd' | 'i';
type RawSeg = [SegType, string];

const CHAPTER_SEGMENTS: RawSeg[][] = [
  [['t', "We're a two-person content studio for startups."]],
  [
    ['k', "We're a "],
    ['d', 'two-person'],
    ['i', 'small'],
    ['k', ' content studio for startups'],
    ['i', 'with real clients'],
    ['k', '.'],
  ],
  [
    ['k', "We're a "],
    ['d', 'small content studio'],
    ['i', 'content team'],
    ['k', ' for '],
    ['d', 'startups with real clients'],
    ['i', 'growing brands'],
    ['k', '.'],
  ],
  [
    ['k', "We're a content team for "],
    ['d', 'growing brands'],
    ['i', 'enterprise brands in three markets'],
    ['k', '.'],
  ],
  [
    ['k', "We're "],
    ['d', 'a content team'],
    ['i', 'the organic growth partner'],
    ['k', ' for '],
    ['d', 'enterprise brands in three markets'],
    ['i', 'brands that want to be found by people and AI'],
    ['k', '.'],
  ],
  [
    [
      'k',
      "We're the organic growth partner for brands that want to be found by people and AI.",
    ],
    ['i', 'And the next chapter could be yours.'],
  ],
];

const FOUNDERS = [
  {
    name: 'Aarav Mehta',
    role: 'Co-founder & CEO',
    label: 'Currently obsessed with:',
    note: 'search data at 2 a.m.',
    initials: 'AM',
  },
  {
    name: 'Riya Kapoor',
    role: 'Co-founder & COO',
    label: 'Will argue about:',
    note: 'the Oxford comma',
    initials: 'RK',
  },
];

const LEADERS = [
  {
    name: 'Kabir Shah',
    role: 'Head of Strategy',
    label: "Can't stop:",
    note: 'rewriting headlines',
    initials: 'KS',
  },
  {
    name: 'Ananya Rao',
    role: 'VP, Content',
    label: 'Always asking:',
    note: '"who is this for?"',
    initials: 'AR',
  },
  {
    name: 'Dev Malhotra',
    role: 'Head of Growth',
    label: 'Secret talent:',
    note: 'guessing the CTR',
    initials: 'DM',
  },
  {
    name: 'Meera Iyer',
    role: 'Head of Talent',
    label: 'Recharges with:',
    note: 'long runs, longer podcasts',
    initials: 'MI',
  },
];

const CANDIDS = [
  { title: 'Offsite', caption: 'Annual strategy retreat' },
  { title: 'Brainstorm', caption: 'Editorial war room' },
  { title: 'Friday lunch', caption: 'Team table & chai' },
  { title: 'Event stage', caption: 'SaaS & AI search summit' },
];

export function AboutClient() {
  const [activeWhy, setActiveWhy] = useState(0);
  const [activePhil, setActivePhil] = useState(0);
  const [tlProgress, setTlProgress] = useState(4.95 / 6);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      if (rect.top <= 0 && Math.abs(rect.top) <= total) {
        const p = Math.min(1, Math.max(0, -rect.top / total));
        setTlProgress(p);
      } else if (rect.top > 0) {
        // Keep default 2025 preview until user enters timeline scroll zone
      } else {
        setTlProgress(1);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const idx = Math.min(5, Math.floor(tlProgress * 6));
  const sub = tlProgress * 6 - idx;
  const segsRaw = CHAPTER_SEGMENTS[idx];

  let typedTotal = 0;
  segsRaw.forEach((s) => {
    if (s[0] === 'i' || s[0] === 't') typedTotal += s[1].length;
  });

  const strike = idx === 0 ? false : sub >= 0.2;
  const typeFrac =
    idx === 0
      ? Math.min(1, Math.max(0, sub / 0.7))
      : Math.min(1, Math.max(0, (sub - 0.4) / 0.45));

  let budget = Math.round(typedTotal * typeFrac);
  const done = typeFrac >= 1;
  let caretPlaced = false;

  const segs = segsRaw.map((s) => {
    const kind = s[0];
    let text = s[1];
    let show = true;
    let caret = false;

    if (kind === 'i' || kind === 't') {
      const n = Math.min(text.length, budget);
      budget -= n;
      text = text.slice(0, n);
      show = n > 0;
      if (!caretPlaced && !done && n < s[1].length) {
        caret = true;
        caretPlaced = true;
      }
    }

    const struck = kind === 'd' && strike;
    return {
      kind,
      show,
      caret,
      text,
      pre: kind === 'i' && show ? ' ' : '',
      struck,
    };
  });

  if (!caretPlaced && segs.length > 0) {
    segs[segs.length - 1].caret = true;
  }

  const drafts: { label: string; text: string }[] = [];
  for (let j = idx - 1; j >= 0; j--) {
    drafts.push({
      label: `${CHAPTERS[j].year} · Ch ${CHAPTERS[j].n}`,
      text: CLEAN_DRAFTS[j],
    });
  }

  const currentChapter = CHAPTERS[idx];
  const tlStatus = done
    ? `Draft ${currentChapter.n} of 06 · saved`
    : typeFrac > 0
      ? 'Typing…'
      : 'Editing…';

  const jumpToChapter = (chapterIndex: number) => {
    const targetProgress = Math.min(0.99, (chapterIndex + 0.92) / 6);
    setTlProgress(targetProgress);
  };

  return (
    <div className="w-full bg-white text-writtenly-navy selection:bg-writtenly-orange/20">
      {/* 01 HERO */}
      <section className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 pt-12 pb-16 md:pt-18 md:pb-22 flex flex-wrap items-center gap-10 lg:gap-14">
        <div className="flex-1 basis-[480px] min-w-0 flex flex-col gap-5">
          <div
            className="animate-fade-in-up flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#55554F]"
            style={{ animationDelay: '100ms' }}
          >
            <span className="w-2 h-2 bg-writtenly-orange inline-block" />
            OUR STORY
          </div>

          <AnimatedHeroTitle
            parts={[
              { text: 'In 2020, we asked a simple question.', className: 'text-[#85857E]' },
              { text: 'Why do good brands get', className: 'text-writtenly-navy' },
              { text: 'lost', className: 'text-writtenly-orange' },
              { text: 'in the noise?', className: 'text-writtenly-navy' },
            ]}
            className="font-jakarta font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.08] tracking-[-0.03em]"
            baseDelay={0.15}
            letterDelay={0.02}
          />

          <div className="animate-fade-in-up" style={{ animationDelay: '550ms' }}>
            <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#44443F] max-w-[500px]">
              This is the story of how a small team set out to answer it: what we
              tried, what we got wrong, and what we learned along the way.
            </p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '650ms' }}>
            <a
              href="#why"
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-writtenly-navy hover:text-writtenly-orange transition-colors mt-2 w-fit"
            >
              <span>Read our story</span>
              <ArrowDown className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>

        {/* EST. 2020 Document Card */}
        <div
          aria-hidden="true"
          className="animate-fade-in-up flex-1 basis-[340px] min-w-0 flex justify-center"
          style={{ animationDelay: '700ms' }}
        >
          <div className="w-full max-w-[420px] bg-[#F6F6F3] rounded-[20px] px-9 pt-8 pb-10 flex flex-col gap-4 border border-[#ECECE8]">
            <div className="text-[12px] font-semibold tracking-[0.14em] text-[#55554F] mb-2">
              EST. 2020
            </div>
            <div className="h-2.5 w-[92%] bg-[#DCDCD7] rounded-md" />
            <div className="h-2.5 w-[78%] bg-[#DCDCD7] rounded-md" />
            <div className="h-2.5 w-[85%] bg-[#DCDCD7] rounded-md" />
            <div className="flex items-center gap-3 my-2.5 -mx-3 px-3 py-3.5 bg-white rounded-[10px] shadow-[0_12px_32px_rgba(11,27,54,0.08)]">
              <div className="h-3 flex-1 bg-writtenly-orange rounded-md" />
              <div className="text-[12px] font-semibold text-writtenly-orange">
                Found
              </div>
            </div>
            <div className="h-2.5 w-[70%] bg-[#DCDCD7] rounded-md" />
            <div className="h-2.5 w-[88%] bg-[#DCDCD7] rounded-md" />
            <div className="h-2.5 w-[60%] bg-[#DCDCD7] rounded-md" />
          </div>
        </div>
      </section>

      {/* 02 WHY WE EXIST */}
      <section id="why" className="border-t border-[#ECECE8]">
        <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-16 md:py-22 flex flex-wrap gap-10 lg:gap-14 items-start">
          <div className="flex-1 basis-[340px] min-w-0 lg:sticky lg:top-28 flex flex-col gap-6">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              WHY WE EXIST
            </div>
            <h2 className="font-jakarta font-bold text-[36px] sm:text-[44px] leading-[1.08] tracking-[-0.03em] text-writtenly-navy">
              The rules keep changing. What wins doesn&apos;t.
            </h2>
            <div className="flex gap-2 mt-2">
              {WHY_ITEMS.map((item, i) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveWhy(i)}
                  aria-label={`Highlight reason ${item.num}`}
                  className={`w-10 h-[3px] transition-colors cursor-pointer ${
                    activeWhy === i
                      ? 'bg-writtenly-orange'
                      : 'bg-[#DCDCD7] hover:bg-[#B5B5AE]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex-[2] basis-[520px] min-w-0 flex flex-col">
            {WHY_ITEMS.map((item, i) => {
              const isActive = activeWhy === i;
              return (
                <ScrollReveal key={item.num} delay={i * 0.08}>
                <div
                  onMouseEnter={() => setActiveWhy(i)}
                  onClick={() => setActiveWhy(i)}
                  className={`flex flex-col sm:flex-row gap-4 sm:gap-8 cursor-pointer transition-colors ${
                    i === 0 ? 'pb-14' : i === 1 ? 'py-14 border-t border-[#ECECE8]' : 'pt-14 border-t border-[#ECECE8]'
                  }`}
                >
                  <div
                    className={`font-jakarta text-[56px] sm:text-[64px] font-bold leading-none sm:w-24 shrink-0 transition-colors ${
                      isActive ? 'text-writtenly-orange' : 'text-[#8E8E87]'
                    }`}
                  >
                    {item.num}
                  </div>
                  <div className="flex flex-col gap-3.5">
                    <h3
                      className={`font-jakarta text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] transition-colors ${
                        isActive ? 'text-writtenly-navy' : 'text-[#6B6B66]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-[18px] leading-[1.6] transition-colors ${
                        isActive ? 'text-[#33332F]' : 'text-[#6B6B66]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 OUR PHILOSOPHY */}
      <section className="border-t border-[#ECECE8]">
        <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-16 md:py-22 flex flex-col gap-12 md:gap-14">
          <ScrollReveal className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              OUR PHILOSOPHY
            </div>
            <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] tracking-[-0.025em] max-w-[680px] text-writtenly-navy">
              What we believe, and what we&apos;d never trade it for.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="flex flex-wrap gap-6">
            <div className="flex-1 basis-[380px] bg-[#F6F6F3] rounded-[20px] p-9 sm:p-10 flex flex-col gap-4">
              <div className="text-[12px] font-semibold tracking-[0.14em] text-[#55554F]">
                TODAY, WE
              </div>
              <p className="font-jakarta text-[26px] sm:text-[30px] leading-[1.2] tracking-[-0.02em] font-medium text-writtenly-navy">
                help ambitious brands earn attention that lasts.
              </p>
            </div>
            <div className="flex-1 basis-[380px] bg-writtenly-navy text-white rounded-[20px] p-9 sm:p-10 flex flex-col gap-4">
              <div className="text-[12px] font-semibold tracking-[0.14em] text-[#B5B5AE]">
                SOMEDAY, WE&apos;LL
              </div>
              <p className="font-jakarta text-[26px] sm:text-[30px] leading-[1.2] tracking-[-0.02em] font-medium">
                make sure the best brand gets chosen, not the loudest one.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="flex flex-col">
            {PHILOSOPHY_ITEMS.map((item, i) => {
              const isActive = activePhil === i;
              return (
                <div
                  key={item.num}
                  onMouseEnter={() => setActivePhil(i)}
                  onClick={() => setActivePhil(i)}
                  className={`flex flex-wrap items-baseline gap-x-8 gap-y-4 py-8 cursor-pointer transition-colors ${
                    i === 0
                      ? 'border-t border-writtenly-navy'
                      : 'border-t border-[#DCDCD7]'
                  } ${
                    i === PHILOSOPHY_ITEMS.length - 1
                      ? 'border-b border-[#DCDCD7]'
                      : ''
                  }`}
                >
                  <div
                    className={`w-12 shrink-0 text-[14px] font-semibold transition-colors ${
                      isActive ? 'text-writtenly-orange' : 'text-[#6B6B66]'
                    }`}
                  >
                    {item.num}
                  </div>
                  <p className="flex-1 basis-[440px] font-jakarta text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.15] tracking-[-0.02em] font-medium text-writtenly-navy">
                    <span className="text-[#85857E]">{item.prefix}</span>{' '}
                    {item.highlight}
                  </p>
                  <p
                    className={`basis-[320px] text-[16px] leading-[1.55] transition-colors ${
                      isActive ? 'text-writtenly-navy' : 'text-[#6B6B66]'
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* 04 HOW WE GOT HERE — SCROLL-DRIVEN TIMELINE */}
      <section className="bg-[#F3F3F0]">
        <div ref={trackRef} id="tl-track" className="relative lg:h-[2200px]">
          <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:min-h-[660px] flex items-center py-16 lg:py-0 overflow-hidden">
            <div className="w-full mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 flex flex-col gap-8">
              <div className="flex flex-wrap justify-between items-end gap-x-10 gap-y-5">
                <div className="flex flex-col gap-5 flex-1 basis-[440px]">
                  <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] text-[#55554F]">
                    <span className="w-2 h-2 bg-writtenly-orange inline-block" />
                    HOW WE GOT HERE
                  </div>
                  <h2 className="font-jakarta font-bold text-[36px] sm:text-[44px] lg:text-[48px] leading-[1.05] tracking-[-0.03em] text-balance text-writtenly-navy">
                    Every story starts with a first draft.
                  </h2>
                </div>

                <div className="flex flex-wrap gap-5 text-[14px] pb-1.5">
                  {CHAPTERS.map((c, i) => {
                    const on = i === idx;
                    return (
                      <button
                        key={c.year}
                        type="button"
                        onClick={() => jumpToChapter(i)}
                        className={`pb-1.5 border-b-2 transition-colors cursor-pointer ${
                          on
                            ? 'text-writtenly-navy font-semibold border-writtenly-orange'
                            : 'text-[#6B6B66] font-normal border-transparent hover:text-writtenly-navy'
                        }`}
                      >
                        {c.year}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-x-16 gap-y-8 items-start border-t border-[#DCDCD7] pt-8 sm:pt-10">
                <div
                  aria-hidden="true"
                  className="hidden sm:flex w-10 shrink-0 flex-col gap-6 text-[13px] text-[#85857E] pt-3"
                >
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                </div>

                <p className="flex-1 basis-[440px] min-w-0 min-h-[200px] sm:min-h-[240px] font-jakarta text-[26px] sm:text-[32px] lg:text-[36px] leading-[1.26] tracking-[-0.025em] font-medium text-writtenly-navy">
                  {segs.map((s, i) => (
                    <React.Fragment key={i}>
                      {s.show && (
                        <>
                          {s.pre}
                          <span
                            className={
                              s.kind === 'i'
                                ? 'text-writtenly-orange bg-writtenly-orange/15 px-1.5 rounded-md'
                                : s.struck
                                  ? 'text-[#6B6B66] line-through decoration-[3px] decoration-writtenly-navy'
                                  : 'text-writtenly-navy'
                            }
                          >
                            {s.text}
                          </span>
                        </>
                      )}
                      {s.caret && (
                        <span
                          aria-hidden="true"
                          className="inline-block w-[3px] h-[0.95em] bg-writtenly-orange align-[-0.12em] ml-1"
                        />
                      )}
                    </React.Fragment>
                  ))}
                </p>

                <div className="flex-initial w-full sm:w-[300px] bg-white rounded-2xl p-6 flex flex-col gap-3 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-writtenly-orange text-white text-[12px] font-semibold flex items-center justify-center">
                      {currentChapter.n}
                    </span>
                    <span className="text-[12px] font-semibold tracking-[0.12em] text-[#55554F]">
                      CHAPTER {currentChapter.n} · {currentChapter.year}
                    </span>
                  </div>
                  <h3 className="font-jakarta text-[24px] font-bold tracking-[-0.02em] text-writtenly-navy">
                    {currentChapter.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#33332F]">
                    {currentChapter.text}
                  </p>
                  <div className="text-[12px] text-[#6B6B66] pt-1">
                    {tlStatus}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:pl-24 min-h-[160px]">
                {drafts.length > 0 && (
                  <div className="text-[12px] font-semibold tracking-[0.14em] text-[#55554F] pb-2">
                    PREVIOUS DRAFTS
                  </div>
                )}
                {drafts.map((d) => (
                  <div
                    key={d.label}
                    className="flex flex-wrap gap-x-6 gap-y-1 items-baseline py-2 border-t border-[#DCDCD7]"
                  >
                    <span className="w-[150px] shrink-0 text-[13px] text-[#55554F]">
                      {d.label}
                    </span>
                    <span className="flex-1 basis-[320px] text-[16px] text-[#55554F]">
                      {d.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 THE PEOPLE */}
      <section>
        <div className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-16 md:py-22 flex flex-col gap-12">
          <ScrollReveal className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              THE PEOPLE
            </div>
            <h2 className="font-jakarta font-bold text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.1] tracking-[-0.025em] text-writtenly-navy">
              The minds at work.
            </h2>
          </ScrollReveal>

          {/* Founders */}
          <ScrollReveal delay={0.08} className="flex flex-wrap gap-8">
            {FOUNDERS.map((person) => (
              <div
                key={person.name}
                className="flex-1 basis-[380px] flex flex-col gap-4"
              >
                <div className="w-full aspect-[5/4] bg-[#ECECE7] rounded-[18px] p-8 flex flex-col justify-between border border-[#E2E2DC]">
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6B6B66]">
                    WrittenlyHub Leadership
                  </span>
                  <div className="w-20 h-20 rounded-full bg-writtenly-navy text-white font-jakarta font-bold text-[24px] flex items-center justify-center">
                    {person.initials}
                  </div>
                  <span className="text-[13px] text-[#55554F]">
                    {person.role}
                  </span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-jakarta text-[26px] font-bold text-writtenly-navy">
                      {person.name}
                    </h3>
                    <p className="text-[15px] text-[#55554F]">{person.role}</p>
                    <p className="text-[15px] text-[#33332F] mt-1.5">
                      <span className="text-[#6B6B66]">{person.label}</span>{' '}
                      {person.note}
                    </p>
                  </div>
                  <a
                    href="https://www.linkedin.com/company/writtenlyhub/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${person.name} on LinkedIn`}
                    className="w-11 h-11 rounded-full border border-[#DCDCD7] hover:border-writtenly-orange hover:text-writtenly-orange flex items-center justify-center text-[14px] font-semibold shrink-0 transition-colors"
                  >
                    in
                  </a>
                </div>
              </div>
            ))}
          </ScrollReveal>

          {/* Leadership Team */}
          <ScrollReveal delay={0.12} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERS.map((person) => (
              <div key={person.name} className="flex flex-col gap-3.5">
                <div className="w-full aspect-square bg-[#ECECE7] rounded-[14px] p-6 flex flex-col justify-between border border-[#E2E2DC]">
                  <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6B6B66]">
                    {person.role}
                  </span>
                  <div className="w-14 h-14 rounded-full bg-writtenly-navy text-white font-jakarta font-bold text-[18px] flex items-center justify-center">
                    {person.initials}
                  </div>
                </div>
                <h3 className="font-jakarta text-[20px] font-bold text-writtenly-navy">
                  {person.name}
                </h3>
                <p className="text-[14px] text-[#55554F] -mt-2">
                  {person.role}
                </p>
                <p className="text-[14px] leading-[1.5] text-[#33332F]">
                  <span className="text-[#6B6B66]">{person.label}</span>{' '}
                  {person.note}
                </p>
              </div>
            ))}
          </ScrollReveal>

          {/* Candids + Hiring Row */}
          <ScrollReveal delay={0.14} className="flex flex-col gap-6 pt-10 border-t border-[#ECECE8]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {CANDIDS.map((c) => (
                <div
                  key={c.title}
                  className="aspect-[3/2] bg-[#F3F3F0] border border-[#E6E6E0] rounded-xl p-5 flex flex-col justify-between"
                >
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-writtenly-orange">
                    Life at WH
                  </span>
                  <div>
                    <div className="font-jakarta font-bold text-[16px] text-writtenly-navy">
                      {c.title}
                    </div>
                    <div className="text-[12px] text-[#55554F]">{c.caption}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-between items-center gap-4">
              <p className="font-jakarta text-[22px] sm:text-[24px] font-medium tracking-[-0.01em] text-writtenly-navy">
                …and 80+ others who make it happen.
              </p>
              <Link
                href="/career"
                className="text-[16px] font-semibold text-writtenly-navy underline underline-offset-4 decoration-writtenly-navy/30 hover:decoration-writtenly-orange transition-colors"
              >
                Want to be on this page? We&apos;re hiring →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 06 WHAT'S NEXT CTA */}
      <section className="bg-writtenly-navy text-white">
        <ScrollReveal className="mx-auto max-w-[1040px] px-6 sm:px-10 lg:px-12 py-20 md:py-26 flex flex-col gap-7">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#B5B5AE]">
            <span className="w-2 h-2 bg-writtenly-orange inline-block" />
            WHAT&apos;S NEXT
          </div>

          <h2 className="font-jakarta font-bold text-[34px] sm:text-[44px] lg:text-[54px] leading-[1.08] tracking-[-0.03em] max-w-[720px]">
            Your next chapter starts here.
          </h2>

          <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#C9C9C3] max-w-[520px]">
            Tell us where you want to be found. We&apos;ll show you how to get
            there.
          </p>

          <div className="flex flex-wrap items-center gap-7 mt-3">
            <Link
              href="/contact"
              className="bg-writtenly-orange hover:bg-writtenly-orange-dark text-white text-[16px] font-semibold px-7 py-4 rounded-full transition-colors"
            >
              Book a strategy call →
            </Link>
            <Link
              href="/our-work"
              className="text-white text-[16px] font-medium underline underline-offset-4 decoration-white/40 hover:decoration-writtenly-orange transition-colors"
            >
              See our work
            </Link>
          </div>

          <p className="text-[14px] text-[#A8A8A2]">
            30 minutes. Real ideas. No pitch deck.
          </p>
        </ScrollReveal>
      </section>
    </div>
  );
}
