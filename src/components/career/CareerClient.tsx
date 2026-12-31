'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  Check,
} from 'lucide-react';
import { TeamCharacterIllustration, type TeamKey } from './CareerIllustrations';
import { AnimatedHeroTitle } from '@/components/contact/AnimatedHeroTitle';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CommonCtaStrip } from '@/components/ui/CommonCtaStrip';

const WHO_WE_HIRE = [
  {
    code: '01 · Craft',
    title: '…care more about the reader than the word count.',
    body: "You'd cut your favourite paragraph if it made the piece better.",
  },
  {
    code: '02 · Curiosity',
    title: '…would rather ask a sharp question than nod along.',
    body: '"Why?" is a compliment here, especially when it\'s aimed at a founder.',
  },
  {
    code: '03 · Ownership',
    title: "…finish what you start, and say so when you can't.",
    body: 'You get problems, not task lists. Scope follows impact, not tenure.',
  },
  {
    code: '04 · Human + AI',
    title: '…use AI as a power tool, not a crutch.',
    body: 'The tools do the busywork. Your taste and judgement do the rest.',
  },
];

const TEAMS: Array<{
  key: TeamKey;
  title: string;
  description: string;
  cardBg: string;
}> = [
  {
    key: 'content-editorial',
    title: 'Content',
    description:
      "The content department is a small team, with a defined quantum of work assigned for both daily and weekly goals. It handles end-to-end writing requirements for WH and its associated brands, from research and ideation to creating blogs, articles and other written content. We also conduct 1:1 training session based on individual writers' needs, along with content-specific and soft-skill sessions to support the overall growth and development of the team.",
    cardBg: 'bg-[#E3E7F5]',
  },
  {
    key: 'strategy-clients',
    title: 'Client Relations',
    description:
      'The CR department manages client communication, relationship building and coordination to ensure client requirements are understood and addressed effectively. It acts as a key point of contact for clients, understanding their expectations and maintaining long-term professional relationships.',
    cardBg: 'bg-[#E2EEE8]',
  },
  {
    key: 'seo-search',
    title: 'Project Management',
    description:
      'The Project Management Department acts as the central coordination and execution function across the agency, overseeing the entire project lifecycle from the initial client brief to final delivery. It is responsible for ensuring that the right work gets done, by the right people, at the right time, with the right information, while maintaining accountability, transparency and consistency across the agency.',
    cardBg: 'bg-[#EDE7DF]',
  },
  {
    key: 'growth-operations',
    title: 'HR',
    description:
      'The Human Resources department manages end-to-end people operations, covering recruitment, onboarding, employee lifecycle management, HR policies and administration, performance management, employee engagement and organisational processes to support a structured and positive work environment.',
    cardBg: 'bg-[#FFF3CC]',
  },
  {
    key: 'ai-search',
    title: 'Marketing',
    description:
      'The Marketing department handles end to end marketing activities, including social media management, campaign planning, brand positioning for WH and its clients. It plans, develops and executes organic marketing strategies for multiple brands, covering SEO, digital presence, brand positioning, social media marketing and LLM optimisation to improve how brands are discovered, recognised and recommended online.',
    cardBg: 'bg-[#ECE6F5]',
  },
];

const VIBE_TAGS = [
  { label: 'Demo Fridays', cls: 'bg-[#FFF3CC] text-writtenly-navy -rotate-2' },
  { label: 'Offsites by the sea', cls: 'bg-[#E3E7F5] text-writtenly-navy rotate-[1.5deg]' },
  { label: 'Meme of the month', cls: 'bg-[#F8E3D6] text-writtenly-navy -rotate-1' },
  { label: 'Cake, constantly', cls: 'bg-[#E2EEE8] text-writtenly-navy rotate-2' },
  { label: 'Learning budget', cls: 'bg-[#ECE6F5] text-writtenly-navy -rotate-[1.5deg]' },
  { label: 'Pets on video calls', cls: 'bg-[#FFF3CC] text-writtenly-navy rotate-1' },
];

const POLAROID_CARDS = [
  {
    id: 'offsite',
    prompt: 'Photo: offsite group shot, everyone mid-laugh',
    caption: 'Offsite, Goa ’25',
    bg: 'bg-[#E3E7F5]',
  },
  {
    id: 'meme',
    prompt: 'Photo: the meme-of-the-month trophy',
    caption: 'Meme of the month',
    bg: 'bg-[#FFF3CC]',
  },
  {
    id: 'cake',
    prompt: 'Photo: cake + candles + confetti',
    caption: 'Cake #14 this year',
    bg: 'bg-[#F8E3D6]',
  },
  {
    id: 'demo',
    prompt: 'Photo: Demo Friday, someone presenting with props',
    caption: 'Demo Friday',
    bg: 'bg-[#E2EEE8]',
  },
];

const POLAROID_LAYOUTS = [
  [
    { x: 2, y: 20, r: -6, z: 2 },
    { x: 50, y: 0, r: 5, z: 3 },
    { x: 8, y: 270, r: 4, z: 4 },
    { x: 52, y: 250, r: -4, z: 5 },
  ],
  [
    { x: 50, y: 24, r: 7, z: 4 },
    { x: 4, y: 6, r: -3, z: 2 },
    { x: 46, y: 268, r: -6, z: 5 },
    { x: 6, y: 250, r: 5, z: 3 },
  ],
  [
    { x: 26, y: 0, r: -2, z: 2 },
    { x: 2, y: 220, r: 6, z: 4 },
    { x: 52, y: 200, r: -5, z: 5 },
    { x: 54, y: 14, r: 8, z: 3 },
  ],
];

const WHAT_HAPPENS_NEXT = [
  'A real person reads it. Yes, every one.',
  'A 30-minute chat with your future team lead.',
  'A small, paid task. Real work, not a quiz.',
  'A decision within two weeks, either way.',
];

export function CareerClient() {
  const [shuffleIdx, setShuffleIdx] = useState(0);
  const [vibeOpen, setVibeOpen] = useState(false);

  // Application form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [pitch, setPitch] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const currentLayout = POLAROID_LAYOUTS[shuffleIdx % POLAROID_LAYOUTS.length];
  const firstName = fullName.trim().split(' ')[0] || 'friend';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          portfolioUrl,
          pitch,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Please check your application details and try again.');
        return;
      }
      setSubmitted(true);
    } catch {
      setError('Unable to submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-writtenly-navy antialiased">
      {/* ── 01 HERO ── */}
      <section className="pt-12 pb-16 md:pt-18 md:pb-22 bg-white">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-wrap items-center gap-10 lg:gap-14">
            {/* Left Copy */}
            <div className="flex-[1_1_520px] min-w-0 flex flex-col gap-7">
              <div
                className="animate-fade-in-up flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#55554F] uppercase"
                style={{ animationDelay: '100ms' }}
              >
                <span className="w-2 h-2 bg-writtenly-orange inline-block" />
                <span>CAREERS</span>
              </div>

              <AnimatedHeroTitle
                parts={[
                  { text: 'Be creative.', className: 'text-writtenly-navy block', noSpaceAfter: true },
                  { text: 'Be useful.', className: 'text-writtenly-navy block', noSpaceAfter: true },
                  { text: 'Ideally, both.', className: 'text-writtenly-orange block' },
                ]}
                className="font-display font-semibold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.03em]"
                baseDelay={0.15}
                letterDelay={0.025}
              />

              <div className="animate-fade-in-up" style={{ animationDelay: '550ms' }}>
                <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#44443F] max-w-[540px]">
                  We&apos;re a marketing team that makes brands hard to miss and easy to choose. Bring big ideas, care about how they land, and you&apos;ll fit right in.
                </p>
              </div>

              <div
                className="animate-fade-in-up flex flex-wrap items-center gap-6 mt-2"
                style={{ animationDelay: '650ms' }}
              >
                <a
                  href="#apply"
                  className="bg-writtenly-orange hover:bg-[#e24e06] text-white text-base font-semibold px-7 py-4 rounded-full shadow-[0_10px_24px_-6px_rgba(234,88,12,0.45)] transition-all hover:-translate-y-0.5"
                >
                  Apply now
                </a>
                <a
                  href="#teams"
                  className="inline-flex items-center gap-1.5 text-base font-medium text-writtenly-navy underline underline-offset-4 hover:text-writtenly-orange transition-colors"
                >
                  <span>Meet the teams</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 WHO WE HIRE ── */}
      <section className="border-t border-[#ECECE8] bg-white">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12 py-24 flex flex-col gap-12">
          <ScrollReveal className="flex flex-wrap justify-between items-end gap-5">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#55554F]">
                <span className="w-2 h-2 bg-writtenly-orange inline-block" />
                <span>WHO WE HIRE</span>
              </div>
              <h2 className="font-display font-semibold text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.06] tracking-[-0.03em] text-writtenly-navy">
                You&apos;ll fit right in if{' '}
                <span className="text-writtenly-orange">you…</span>
              </h2>
            </div>
            <p className="text-base leading-[1.6] text-[#44443F] max-w-[340px]">
              No culture-fit buzzwords. Just the four things every good hire here has in common.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WHO_WE_HIRE.map((item, idx) => (
              <ScrollReveal key={item.code} delay={idx * 0.06}>
              <div
                className="group bg-[#F6F6F3] hover:bg-[#FFF4EC] border border-transparent hover:border-writtenly-orange/60 rounded-[20px] p-8 flex flex-col gap-3.5 h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(234,88,12,0.22)]"
              >
                <span className="font-display text-sm font-semibold text-writtenly-orange">
                  {item.code}
                </span>
                <p className="font-display text-2xl sm:text-[28px] leading-[1.2] tracking-[-0.02em] font-medium text-writtenly-navy group-hover:text-[#022150] transition-colors">
                  {item.title}
                </p>
                <p className="text-[15px] leading-[1.6] text-[#44443F]">{item.body}</p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 DEPARTMENTS ── */}
      <section id="teams" className="bg-[#F3F3F0]">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-16 flex flex-col gap-8">
          <ScrollReveal className="flex flex-wrap justify-between items-end gap-5">
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#55554F]">
                <span className="w-2 h-2 bg-writtenly-orange inline-block" />
                <span>DEPARTMENTS</span>
              </div>
              <h2 className="font-display font-semibold text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.06] tracking-[-0.03em] text-writtenly-navy">
                Which one <span className="text-writtenly-orange">are you?</span>
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.55] text-[#44443F] max-w-[520px]">
                Five departments, one team. Find your people and apply below.
              </p>
            </div>
            <Link
              href="/services#process"
              className="shrink-0 bg-writtenly-orange hover:bg-[#e24e06] text-white text-[15px] font-bold px-7 py-3.5 rounded-full shadow-[0_10px_24px_-6px_rgba(234,88,12,0.45)] transition-all hover:-translate-y-0.5"
            >
              See how we work →
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEAMS.map((team, idx) => (
              <ScrollReveal key={team.key} delay={Math.min(idx * 0.06, 0.3)}>
              <div
                className={`${team.cardBg} rounded-[20px] p-4 pb-5 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-1 h-full`}
              >
                <div className="h-[120px] bg-white rounded-[14px] px-4 pt-2 flex items-end justify-center overflow-hidden">
                  <div className="scale-[0.68] origin-bottom">
                    <TeamCharacterIllustration team={team.key} />
                  </div>
                </div>

                <div className="px-1.5 flex flex-col gap-2 flex-1">
                  <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-writtenly-navy">
                    {team.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.55] text-[#33332F]">{team.description}</p>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 LIFE AT WH (Vibe Check Polaroid Wall) ── */}
      <section className="bg-white overflow-hidden">
        <ScrollReveal className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12 py-24 flex flex-wrap items-center gap-10 lg:gap-14">
          {/* Left Copy */}
          <div className="flex-[1_1_380px] flex flex-col gap-5">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              <span>LIFE AT WH</span>
            </div>
            <h2 className="font-display font-semibold text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.06] tracking-[-0.03em] text-writtenly-navy">
              Before you apply,{' '}
              <span className="text-writtenly-orange">do a vibe check.</span>
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#44443F]">
              Demo Fridays, offsites by the sea, a meme-of-the-month award with a very real trophy, and an unreasonable amount of birthday cake.
            </p>

            <div className="flex flex-wrap gap-2.5 py-1.5">
              {VIBE_TAGS.map((tag) => (
                <span
                  key={tag.label}
                  className={`px-3.5 py-2 rounded-full text-sm font-semibold transform ${tag.cls}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5 mt-1.5">
              <button
                type="button"
                onClick={() => setVibeOpen((prev) => !prev)}
                className="bg-writtenly-orange hover:bg-[#e24e06] text-white text-base font-semibold px-7 py-4 rounded-full shadow-[0_10px_24px_-6px_rgba(234,88,12,0.4)] transition-all cursor-pointer"
              >
                Take the full vibe check
              </button>
              <button
                type="button"
                onClick={() => setShuffleIdx((prev) => (prev + 1) % POLAROID_LAYOUTS.length)}
                className="min-h-[44px] text-[15px] font-semibold text-writtenly-navy underline underline-offset-4 hover:text-writtenly-orange transition-colors cursor-pointer"
              >
                Shuffle the photos
              </button>
            </div>

            {vibeOpen && (
              <div className="rounded-2xl bg-[#F6F6F3] border border-slate-200/80 p-4 text-sm text-[#44443F] leading-relaxed">
                We work remotely and in-person from Indiranagar, Bengaluru, celebrate great writing every Friday, and value sharp thinking over endless meetings.
              </div>
            )}
          </div>

          {/* Right: Overlapping Shufflable Polaroid Wall (matching wireframe coordinates) */}
          <div className="flex-[1_1_500px] min-w-0 relative h-[520px] sm:h-[560px]">
            {/* Decorative SVG Doodles */}
            <svg aria-hidden="true" viewBox="0 0 40 40" width="46" height="46" className="absolute left-[2%] top-[6px] z-10">
              <path d="M20 3 L24.5 14.5 L37 15.5 L27.5 23.5 L30.5 36 L20 29 L9.5 36 L12.5 23.5 L3 15.5 L15.5 14.5 Z" fill="#FFD25A" stroke="#0B1B36" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 40 36" width="44" height="40" className="absolute right-[4%] top-[250px] z-10">
              <path d="M20 34 C6 24 2 16 2 10 C2 4.5 6.5 2 10.5 2 C14.5 2 18 4.5 20 8 C22 4.5 25.5 2 29.5 2 C33.5 2 38 4.5 38 10 C38 16 34 24 20 34 Z" fill="#F28B8B" stroke="#0B1B36" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 80 24" width="90" height="28" className="hidden sm:block absolute -left-[4%] top-[236px] z-10">
              <path d="M3 14 Q13 2 23 12 T43 12 T63 12 T77 10" fill="none" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 30 30" width="30" height="30" className="absolute right-[18%] top-[8px] z-10">
              <path d="M15 2 L17 13 L28 15 L17 17 L15 28 L13 17 L2 15 L13 13 Z" fill="#EA580C" />
            </svg>

            {POLAROID_CARDS.map((card, idx) => {
              const pos = currentLayout[idx];
              return (
                <div
                  key={card.id}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}px`,
                    transform: `rotate(${pos.r}deg)`,
                    zIndex: pos.z,
                  }}
                  className="absolute w-[46%] bg-white p-3 pb-3.5 rounded-[6px] shadow-[0_16px_36px_rgba(11,27,54,0.14)] transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                >
                  <div
                    className={`w-full aspect-square ${card.bg} rounded-[3px] flex items-center justify-center text-center px-3 text-xs text-[#55554F]`}
                  >
                    {card.prompt}
                  </div>
                  <div className="font-doodle text-[19px] leading-[1.15] text-center pt-2.5 text-[#222220]">
                    {card.caption}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </section>

      {/* ── 05 APPLY ── */}
      <section id="apply" className="bg-[#F3F3F0]">
        <div className="max-w-[1040px] mx-auto px-6 sm:px-10 lg:px-12 py-24 sm:py-28 flex flex-wrap gap-12 lg:gap-16 items-start">
          {/* Left: Heading + What Happens Next */}
          <div className="flex-[1_1_320px] flex flex-col gap-5">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#55554F]">
              <span className="w-2 h-2 bg-writtenly-orange inline-block" />
              <span>APPLY</span>
            </div>
            <h2 className="font-display font-semibold text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.06] tracking-[-0.03em] text-writtenly-navy">
              Pitch yourself{' '}
              <span className="text-writtenly-orange">in five minutes.</span>
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#44443F]">
              One form for every team. No cover letter, no portal, no twelve-step login.
            </p>

            <div className="flex flex-col gap-1 mt-2.5">
              <div className="text-xs font-semibold tracking-[0.14em] text-[#55554F] pb-2">
                WHAT HAPPENS NEXT
              </div>
              {WHAT_HAPPENS_NEXT.map((step, idx) => (
                <div
                  key={step}
                  className={`flex gap-4 py-3 border-t border-[#DCDCD7] ${
                    idx === WHAT_HAPPENS_NEXT.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span className="font-display font-semibold text-writtenly-orange">
                    {idx + 1}
                  </span>
                  <span className="text-[15px] leading-[1.5] text-writtenly-navy">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form Card */}
          <div className="flex-[1.4_1_520px] min-w-0">
            <div className="w-full bg-white rounded-[24px] p-7 sm:p-9 shadow-[0_24px_60px_-15px_rgba(11,27,54,0.08)]">
              {submitted ? (
                <div role="status" className="flex flex-col gap-4 py-6">
                  <div className="w-14 h-14 rounded-full bg-orange-50 flex items-center justify-center text-writtenly-orange">
                    <Check className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[34px] leading-[1.1] font-semibold tracking-[-0.03em] text-writtenly-navy">
                    Done, {firstName}. It&apos;s with a human now.
                  </h3>
                  <p className="text-[17px] leading-[1.6] text-[#44443F] max-w-[520px]">
                    We&apos;ll be reading your &ldquo;why should we hire you&rdquo; very closely. If it makes us lean in, you&apos;ll hear from us within 10 working days.
                  </p>
                  <div className="flex flex-wrap gap-5 items-center mt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setEmail('');
                        setPhone('');
                        setPortfolioUrl('');
                        setPitch('');
                      }}
                      className="bg-writtenly-navy text-white text-[15px] font-semibold px-6 py-3.5 rounded-full cursor-pointer"
                    >
                      Send another application
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="car-name" className="text-sm font-semibold text-writtenly-navy">
                      Full name
                    </label>
                    <input
                      id="car-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="The one on your CV"
                      className="w-full h-[52px] border border-[#CFCFC9] rounded-xl px-4 text-base text-writtenly-navy bg-white focus:outline-none focus:border-writtenly-orange focus:ring-2 focus:ring-writtenly-orange/25"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="car-phone" className="text-sm font-semibold text-writtenly-navy">
                        Contact number
                      </label>
                      <input
                        id="car-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full h-[52px] border border-[#CFCFC9] rounded-xl px-4 text-base text-writtenly-navy bg-white focus:outline-none focus:border-writtenly-orange focus:ring-2 focus:ring-writtenly-orange/25"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="car-email" className="text-sm font-semibold text-writtenly-navy">
                        Email
                      </label>
                      <input
                        id="car-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@somewhere.com"
                        className="w-full h-[52px] border border-[#CFCFC9] rounded-xl px-4 text-base text-writtenly-navy bg-white focus:outline-none focus:border-writtenly-orange focus:ring-2 focus:ring-writtenly-orange/25"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="car-cv" className="text-sm font-semibold text-writtenly-navy">
                      Portfolio / Resume
                    </label>
                    <input
                      id="car-cv"
                      type="url"
                      required
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://drive.google.com/… or yoursite.com"
                      className="w-full h-[52px] border border-[#CFCFC9] rounded-xl px-4 text-base text-writtenly-navy bg-white focus:outline-none focus:border-writtenly-orange focus:ring-2 focus:ring-writtenly-orange/25"
                    />
                    <div className="flex gap-2.5 items-start bg-[#F6F6F3] rounded-xl px-3.5 py-3 text-[13px] leading-[1.55] text-[#33332F]">
                      <span aria-hidden="true" className="font-display font-bold text-writtenly-orange">
                        !
                      </span>
                      <span>
                        Drive, Notion, Dropbox, your own site: anything works, as long as it&apos;s set to{' '}
                        <strong>&ldquo;anyone with the link&rdquo;</strong>. If we hit a &ldquo;Request access&rdquo; screen, your CV goes on a very long journey and doesn&apos;t come back.
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-baseline gap-3">
                      <label htmlFor="car-why" className="text-sm font-semibold text-writtenly-navy">
                        Which role are you applying for and why do you think you&apos;d be a good fit?
                      </label>
                      <span
                        className={`text-xs tabular-nums shrink-0 ${
                          pitch.length > 560 ? 'text-[#B42318]' : 'text-[#55554F]'
                        }`}
                      >
                        {pitch.length} / 600
                      </span>
                    </div>
                    <p className="text-sm leading-[1.55] text-[#44443F]">
                      Your response will be one of the primary factors we consider when reviewing your application. So, take your time and give us an honest and thoughtful answer.
                    </p>
                    <textarea
                      id="car-why"
                      required
                      maxLength={600}
                      value={pitch}
                      onChange={(e) => setPitch(e.target.value)}
                      placeholder="Tell us the role you're applying for and why you'd be a great fit."
                      className="w-full min-h-[150px] border border-[#CFCFC9] rounded-xl p-4 text-base leading-relaxed text-writtenly-navy bg-white resize-y focus:outline-none focus:border-writtenly-orange focus:ring-2 focus:ring-writtenly-orange/25"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-semibold text-[#B42318]">{error}</p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1.5">
                    <span className="text-xs leading-[1.5] text-[#55554F] max-w-[320px]">
                      We keep applications for 12 months in case the right role opens up. Ask us to delete yours any time.
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="min-h-[54px] px-7 rounded-full bg-writtenly-orange hover:bg-[#e24e06] disabled:opacity-60 text-white text-base font-semibold cursor-pointer shadow-[0_10px_24px_-6px_rgba(234,88,12,0.4)] transition-all"
                    >
                      {submitting ? 'Sending...' : 'Send my application →'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <CommonCtaStrip />
    </div>
  );
}
