'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Lightweight, GPU-friendly glassy blur-to-clear morph reveal across pages.
 * - Deduplicates nested elements so a card and its inner text never create stacked blur layers.
 * - Applies `will-change` only during active reveal (never on idle/pending elements) to keep scrolling 60fps.
 * - Triggers at `threshold: 0.08` with `-10%` bottom rootMargin so the morph is clearly visible as you scroll.
 */
export function GlobalGlassyMorph() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const mainEl = document.querySelector('main');
    if (!mainEl) return;

    const rawCandidates = Array.from(
      mainEl.querySelectorAll<HTMLElement>(
        'h1, h2, h3, blockquote, form, [data-proof-tile], [class*="rounded-2xl"], [class*="rounded-3xl"], [class*="rounded-[20px]"], [class*="rounded-[24px]"], section p'
      )
    );

    const targetSet = new Set<HTMLElement>();
    const targets: HTMLElement[] = [];

    for (const el of rawCandidates) {
      if (
        el.closest('.sticky, [class*="sticky"], nav, header, [data-no-morph], [data-scroll-reveal]') ||
        el.classList.contains('animate-fade-in-up') ||
        el.classList.contains('animate-letter') ||
        el.querySelector('.animate-letter')
      ) {
        continue;
      }

      // Skip if an ancestor is already selected as a morph target (avoids stacked GPU blur layers)
      let parent = el.parentElement;
      let hasSelectedAncestor = false;
      while (parent && parent !== mainEl) {
        if (targetSet.has(parent)) {
          hasSelectedAncestor = true;
          break;
        }
        parent = parent.parentElement;
      }
      if (hasSelectedAncestor) continue;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      targetSet.add(el);
      targets.push(el);
    }

    if (targets.length === 0) return;

    const revealElement = (el: HTMLElement, delayMs: number) => {
      el.dataset.morphState = 'revealing';
      el.style.willChange = 'opacity, transform, filter';
      el.style.transition = `opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, filter 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`;
      el.style.opacity = '1';
      el.style.transform = 'translate3d(0, 0, 0)';
      el.style.filter = 'blur(0px)';

      const cleanup = () => {
        el.style.transition = '';
        el.style.transform = '';
        el.style.filter = '';
        el.style.willChange = '';
        el.dataset.morphState = 'done';
      };

      const fallbackTimer = window.setTimeout(cleanup, 1050 + delayMs);
      el.addEventListener(
        'transitionend',
        () => {
          window.clearTimeout(fallbackTimer);
          cleanup();
        },
        { once: true }
      );
    };

    const aboveFold: HTMLElement[] = [];
    const belowFold: HTMLElement[] = [];

    for (const el of targets) {
      if (el.dataset.morphState === 'done' || el.dataset.morphState === 'revealing') continue;

      const rect = el.getBoundingClientRect();
      el.dataset.morphState = 'pending';
      el.style.opacity = '0';
      el.style.transform = 'translate3d(0, 24px, 0)';
      el.style.filter = 'blur(10px)';

      if (rect.top < window.innerHeight * 0.88) {
        aboveFold.push(el);
      } else {
        belowFold.push(el);
      }
    }

    const rafId = requestAnimationFrame(() => {
      aboveFold.forEach((el, idx) => {
        revealElement(el, Math.min(idx * 65, 390));
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            if (target.dataset.morphState === 'pending') {
              revealElement(target, Math.min(batchIdx * 65, 260));
              batchIdx += 1;
            }
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -10% 0px' }
    );

    belowFold.forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      for (const el of targets) {
        if (el.dataset.morphState === 'pending') {
          el.style.opacity = '';
          el.style.transform = '';
          el.style.filter = '';
          el.style.willChange = '';
          el.style.transition = '';
          delete el.dataset.morphState;
        }
      }
    };
  }, [pathname]);

  return null;
}
