'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  Download,
  GitCompare,
  HeartHandshake,
  Mail,
  Newspaper,
  PenLine,
  Workflow,
  Wrench,
} from 'lucide-react';

const ABOUT_ITEMS = [
  {
    title: 'Our Story',
    description: 'How WrittenlyHub started and the editorial standards we run on.',
    href: '/about',
    icon: Compass,
  },
  {
    title: 'Life at WH',
    description: 'Our culture, people, and what it feels like to build with us.',
    href: '/career',
    icon: HeartHandshake,
  },
  {
    title: 'How We Work',
    description: 'Our 4-step editorial workflow from search audit to live growth.',
    href: '/services#process',
    icon: Workflow,
  },
];

const RESOURCES_ITEMS = [
  {
    title: 'Blog',
    description: 'Expert guides, SEO & content marketing strategies.',
    href: '/blog',
    icon: BookOpen,
  },
  {
    title: 'News',
    description: 'Latest updates, milestones, and announcements.',
    href: '/news',
    icon: Newspaper,
  },
  {
    title: 'Downloads',
    description: 'Templates, playbooks, and editorial checklists.',
    href: '/blog',
    icon: Download,
  },
  {
    title: 'Tools',
    description: 'Pricing estimator and content planning utilities.',
    href: '/services#pricing',
    icon: Wrench,
  },
  {
    title: 'Newsletter at WH',
    description: 'Curated content and SEO insights in your inbox.',
    href: '/blog#newsletter',
    icon: Mail,
  },
  {
    title: 'Compare',
    description: 'See how WrittenlyHub stacks up against alternatives.',
    href: '/compare',
    icon: GitCompare,
  },
  {
    title: 'Career',
    description: 'Open roles for writers, editors, and strategists.',
    href: '/career',
    icon: Briefcase,
  },
  {
    title: 'Write for Us',
    description: 'Pitch an original article to our editorial team.',
    href: '/write-for-us',
    icon: PenLine,
  },
  {
    title: 'Industries',
    description: 'Healthcare, FinTech, EdTech, SaaS, and more.',
    href: '/services#industries',
    icon: Building2,
  },
];

export function ClientHeader({ contactEmail: _contactEmail }: { contactEmail?: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 w-full z-50 transition-all duration-300 flex justify-center ${
        scrolled ? 'pt-4 px-4' : ''
      }`}
    >
      <nav
        className={`bg-writtenly-navy transition-all duration-300 flex items-center shadow-sm w-full ${
          scrolled
            ? 'min-h-[70px] lg:min-h-[80px] rounded-[24px] max-w-[1400px] shadow-lg'
            : 'min-h-[80px] lg:min-h-[90px] max-w-full'
        }`}
      >
        <div className="flex justify-between items-center w-full px-6 lg:px-12 xl:px-16 mx-auto gap-4">
          {/* Left: Logo */}
          <div className="font-display-lg text-headline-md font-bold text-white flex items-center shrink-0">
            <Link href="/">
              <Image
                alt="WrittenlyHub Logo"
                src="/images/logos/logo.svg"
                width={220}
                height={73}
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? 'h-8 lg:h-9' : 'h-9 lg:h-11'
                }`}
                priority
              />
            </Link>
          </div>

          {/* Center: 4 Main Navigation Aspects */}
          <div className="hidden lg:flex items-center gap-7 lg:gap-10">
            {/* 1. About Us Dropdown */}
            <div className="relative group/about">
              <button
                type="button"
                className="text-white group-hover/about:text-writtenly-orange transition-colors font-medium text-[14px] lg:text-[15px] flex items-center gap-1 py-4 cursor-pointer"
              >
                About Us
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover/about:-scale-y-100"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 invisible group-hover/about:opacity-100 group-hover/about:visible transition-all duration-200 z-50">
                <div className="w-[680px] bg-writtenly-navy rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] border border-white/10 flex overflow-hidden">
                  <div className="w-2/3 p-8 flex flex-col bg-writtenly-navy">
                    <span className="font-bold text-[11px] text-white/50 uppercase tracking-widest mb-6">
                      About WrittenlyHub
                    </span>
                    <div className="grid grid-cols-1 gap-y-6">
                      {ABOUT_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            className="group/item flex items-start gap-4"
                          >
                            <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center text-white/80 group-hover/item:bg-white group-hover/item:text-writtenly-navy transition-colors shrink-0">
                              <Icon size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-headline-md text-[15px] font-bold text-white mb-0.5 group-hover/item:text-writtenly-orange transition-colors">
                                {item.title}
                              </h4>
                              <p className="font-body-sm text-[13px] text-white/70 leading-snug">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="w-1/3 bg-white/5 p-8 flex flex-col justify-between border-l border-white/10 group/feat relative overflow-hidden text-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-writtenly-orange/5 to-transparent opacity-0 group-hover/feat:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="flex-1 relative z-10 mb-6 flex items-center justify-center">
                      <img
                        src="/images/logos/bird-accent.svg"
                        alt="WrittenlyHub Accent"
                        className="w-24 h-auto object-contain group-hover/feat:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="relative z-10 flex flex-col items-center">
                      <h4 className="font-headline-md text-[16px] leading-tight font-bold text-white mb-3">
                        Meet the editorial team behind the growth
                      </h4>
                      <Link
                        href="/our-work"
                        className="font-label-md text-[13px] font-bold text-writtenly-orange flex items-center gap-1.5 hover:gap-2.5 transition-all w-max"
                      >
                        Our Work <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Our Work (Individual Link) */}
            <Link
              className="text-white hover:text-writtenly-orange transition-colors font-medium text-[14px] lg:text-[15px]"
              href="/our-work"
            >
              Our Work
            </Link>

            {/* 3. Services (As It Is) */}
            <Link
              className="text-white hover:text-writtenly-orange transition-colors font-medium text-[14px] lg:text-[15px]"
              href="/services"
            >
              Services
            </Link>

            {/* 4. Resources Dropdown */}
            <div className="relative group/resources">
              <button
                type="button"
                className="text-white group-hover/resources:text-writtenly-orange transition-colors font-medium text-[14px] lg:text-[15px] flex items-center gap-1 py-4 cursor-pointer"
              >
                Resources
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover/resources:-scale-y-100"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 invisible group-hover/resources:opacity-100 group-hover/resources:visible transition-all duration-200 z-50">
                <div className="w-[880px] bg-writtenly-navy rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] border border-white/10 flex overflow-hidden">
                  <div className="w-3/4 p-7 flex flex-col bg-writtenly-navy">
                    <span className="font-bold text-[11px] text-white/50 uppercase tracking-widest mb-5">
                      Resources
                    </span>
                    <div className="grid grid-cols-3 gap-x-6 gap-y-6">
                      {RESOURCES_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            className="group/item flex items-start gap-3"
                          >
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/80 group-hover/item:bg-white group-hover/item:text-writtenly-navy transition-colors shrink-0">
                              <Icon size={18} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-headline-md text-[14px] font-bold text-white mb-0.5 group-hover/item:text-writtenly-orange transition-colors">
                                {item.title}
                              </h4>
                              <p className="font-body-sm text-[12px] text-white/70 leading-snug">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="w-1/4 bg-white/5 p-7 flex flex-col justify-between border-l border-white/10 group/feat relative overflow-hidden text-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-writtenly-orange/5 to-transparent opacity-0 group-hover/feat:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="flex-1 relative z-10 mb-5 flex items-center justify-center">
                      <img
                        src="/images/logos/bird-accent.svg"
                        alt="WrittenlyHub Accent"
                        className="w-24 h-auto object-contain group-hover/feat:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="relative z-10 flex flex-col items-center">
                      <h4 className="font-headline-md text-[15px] leading-tight font-bold text-white mb-3">
                        Ready to scale your content?
                      </h4>
                      <Link
                        href="/contact"
                        className="font-label-md text-[13px] font-bold text-writtenly-orange flex items-center gap-1.5 hover:gap-2.5 transition-all w-max"
                      >
                        Let&apos;s Talk <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Corner: Contact Button */}
          <div className="flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-writtenly-orange hover:bg-[#e24e06] text-white font-bold text-[13px] lg:text-[14px] px-5 py-2.5 shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
