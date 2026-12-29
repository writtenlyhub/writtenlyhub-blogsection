'use client';

import React, { useId, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  FileText,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CommonCtaStrip } from '@/components/ui/CommonCtaStrip';

interface AccordionItem {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  content: string[];
}

const ACCORDION_ITEMS: AccordionItem[] = [
  {
    id: 'topics',
    title: 'Topics We Cover',
    icon: Layers,
    content: [
      'We publish practical, practitioner-led guides on B2B & SaaS content strategy, technical and healthcare SEO, AI search optimization (GEO/AEO), editorial workflows, brand voice systems, and measurable organic growth case studies.',
      'We especially love real teardown pieces backed by first-hand experience, data, or reproducible frameworks rather than generic high-level overviews.',
    ],
  },
  {
    id: 'expectations',
    title: 'What We Expect from Your Submission',
    icon: FileText,
    content: [
      'Articles should be 100% original, unpublished elsewhere, and typically between 1,200 and 2,500 words with clear headings, real examples, and actionable takeaways.',
      'Please avoid generic AI-generated fluff, keyword stuffing, or promotional link-building. Every claim should be accurate and backed by credible sources.',
    ],
  },
  {
    id: 'how-it-works',
    title: 'How It Works',
    icon: Zap,
    content: [
      '1. Submit your topic and brief outline using the form above.',
      '2. Our editorial team reviews your angle and confirms fit with our upcoming calendar.',
      '3. Once approved, you share your Google Doc draft; our editors collaborate with you on structure, clarity, and SEO polish.',
      '4. Your piece goes live on WrittenlyHub with full author attribution, bio, and link to your site or LinkedIn.',
    ],
  },
  {
    id: 'timeline',
    title: 'Review Timeline',
    icon: Calendar,
    content: [
      'Our editorial team reviews new pitches weekly and typically responds within 3 to 5 business days if your proposed topic is a match.',
      'Once a draft is submitted, editing and scheduling usually take 1 to 2 weeks depending on our publishing queue.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms and Conditions',
    icon: ShieldCheck,
    content: [
      'All accepted submissions must remain exclusive to WrittenlyHub and must not be republished verbatim on other platforms.',
      'WrittenlyHub reserves the right to edit headlines, subheadings, formatting, and internal/external links for editorial quality, accuracy, and compliance.',
    ],
  },
];

const INPUT_CLASS =
  'w-full h-14 px-5 rounded-2xl text-writtenly-navy placeholder:text-slate-400 placeholder:font-normal text-[15px] bg-[#F3F4F8] border border-transparent hover:border-slate-300 focus:bg-white focus:border-writtenly-orange focus:outline-none focus:ring-4 focus:ring-writtenly-orange/15 transition-all duration-200 disabled:opacity-60';

export function WriteForUsClient() {
  const formId = useId();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [outline, setOutline] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/write-for-us', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, topic, outline }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Something went wrong. Please try again.');
        return;
      }
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setTopic('');
      setOutline('');
    } catch {
      setError('Unable to submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Pitch Form (matching ContactForm visual style & animation) */}
      <div className="animate-fade-in-up" style={{ animationDelay: '700ms' }}>
        {submitted ? (
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm text-center">
            <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="font-display font-extrabold text-2xl text-writtenly-navy mb-2">
              Pitch Received!
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-6">
              Thanks for pitching WrittenlyHub. Our editorial team will review your outline and get back to you within 3–5 business days.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center gap-2 rounded-full bg-writtenly-orange hover:bg-writtenly-orange/90 text-white text-sm font-bold px-7 py-3 shadow-lg transition-all duration-200 cursor-pointer"
            >
              Submit Another Pitch
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label
                  htmlFor={`${formId}-name`}
                  className="block text-xs sm:text-[13px] font-semibold text-slate-700 mb-2"
                >
                  Full Name *
                </label>
                <input
                  id={`${formId}-name`}
                  type="text"
                  required
                  disabled={submitting}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor={`${formId}-email`}
                  className="block text-xs sm:text-[13px] font-semibold text-slate-700 mb-2"
                >
                  Email Address *
                </label>
                <input
                  id={`${formId}-email`}
                  type="email"
                  required
                  disabled={submitting}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${formId}-topic`}
                className="block text-xs sm:text-[13px] font-semibold text-slate-700 mb-2"
              >
                Proposed Article Topic / Title *
              </label>
              <input
                id={`${formId}-topic`}
                type="text"
                required
                disabled={submitting}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. How to Build a Content Workflow for Startups"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor={`${formId}-outline`}
                className="block text-xs sm:text-[13px] font-semibold text-slate-700 mb-2"
              >
                Brief Pitch &amp; Outline *
              </label>
              <textarea
                id={`${formId}-outline`}
                rows={5}
                required
                disabled={submitting}
                value={outline}
                onChange={(e) => setOutline(e.target.value)}
                placeholder="Key points, angle, and what readers will learn..."
                className="w-full p-5 rounded-2xl text-writtenly-navy placeholder:text-slate-400 placeholder:font-normal text-[15px] resize-y min-h-[140px] bg-[#F3F4F8] border border-transparent hover:border-slate-300 focus:bg-white focus:border-writtenly-orange focus:outline-none focus:ring-4 focus:ring-writtenly-orange/15 transition-all duration-200 disabled:opacity-60"
              />
            </div>

            {error && (
              <div role="alert" className="p-4 rounded-2xl bg-red-50 border border-red-200 text-sm font-medium text-red-800">
                {error}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                <span className="text-slate-400 text-sm">ⓘ</span>
                <span>No account, no login — just a simple submission.</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-writtenly-orange hover:bg-writtenly-orange/90 disabled:opacity-60 text-white text-sm font-bold px-7 py-3.5 shadow-lg transition-all duration-200 cursor-pointer"
              >
                <span>{submitting ? 'Submitting...' : 'Submit Your Pitch'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}
      </div>

      {/* OR Divider (matching Contact page) */}
      <div className="animate-fade-in-up" style={{ animationDelay: '850ms' }}>
        <div className="relative my-14 flex items-center justify-center">
          <div className="border-t border-slate-200 w-full" />
          <span className="bg-surface-container-lowest px-4 text-xs font-semibold text-slate-400 uppercase tracking-widest absolute">
            or
          </span>
        </div>
      </div>

      {/* Guidelines Accordions */}
      <ScrollReveal className="space-y-3.5">
        {ACCORDION_ITEMS.map((item) => {
          const Icon = item.icon;
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-orange-50 text-writtenly-orange flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="font-display font-bold text-[15px] sm:text-base text-writtenly-navy">
                    {item.title}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-writtenly-orange' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 pt-1 pl-[68px] sm:pl-[76px] space-y-2.5 text-sm leading-relaxed text-slate-600">
                  {item.content.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </ScrollReveal>

      <CommonCtaStrip className="mt-10 rounded-2xl" />
    </>
  );
}
