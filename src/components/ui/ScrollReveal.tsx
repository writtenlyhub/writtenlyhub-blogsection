'use client';

import React, { ReactNode, useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  blur?: number;
  className?: string;
}

/**
 * Reusable glassy blur-to-clear scroll reveal powered by IntersectionObserver + GPU CSS transitions.
 * - Starts with subtle blur (9px), reduced opacity (0), and upward travel (26px).
 * - Reveals once when entering the viewport; never restarts on scroll up/down.
 * - Respects `prefers-reduced-motion` and stays visible on SSR / no-JS.
 */
export function ScrollReveal({
  children,
  delay = 0,
  duration = 0.85,
  distance = 26,
  blur = 9,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'ssr' | 'hidden' | 'visible'>('ssr');

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      setPhase('visible');
      return;
    }

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setPhase('visible');
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setPhase('hidden');
      const raf = requestAnimationFrame(() => setPhase('visible'));
      return () => cancelAnimationFrame(raf);
    }

    setPhase('hidden');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase('visible');
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isHidden = phase === 'hidden';
  const transitionValue = `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, filter ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;

  return (
    <div
      ref={ref}
      data-scroll-reveal="true"
      className={className}
      style={
        phase === 'ssr'
          ? undefined
          : {
              opacity: isHidden ? 0 : 1,
              transform: isHidden ? `translate3d(0, ${distance}px, 0)` : 'translate3d(0, 0, 0)',
              filter: isHidden ? `blur(${blur}px)` : 'blur(0px)',
              transition: transitionValue,
            }
      }
    >
      {children}
    </div>
  );
}
