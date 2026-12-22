'use client';

import React, { ReactNode, useEffect, useRef, useState } from 'react';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
  distance?: number;
  blur?: number;
}

/**
 * Subtle glassy blur-to-clear scroll reveal wrapper (drop-in upgrade for FadeIn).
 * Reveals once on viewport entry and respects `prefers-reduced-motion`.
 */
export function FadeIn({
  children,
  delay = 0,
  className = '',
  direction = 'up',
  duration = 0.85,
  distance = 26,
  blur = 9,
}: FadeInProps) {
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
      setPhase('visible');
      return;
    }

    setPhase('hidden');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setPhase('visible');
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getHiddenTransform = () => {
    switch (direction) {
      case 'up':
        return `translate3d(0, ${distance}px, 0)`;
      case 'down':
        return `translate3d(0, -${distance}px, 0)`;
      case 'left':
        return `translate3d(${distance}px, 0, 0)`;
      case 'right':
        return `translate3d(-${distance}px, 0, 0)`;
      default:
        return 'translate3d(0, 0, 0)';
    }
  };

  const isHidden = phase === 'hidden';
  const transitionValue = `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, filter ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;

  return (
    <div
      ref={ref}
      className={className}
      style={
        phase === 'ssr'
          ? undefined
          : {
              opacity: isHidden ? 0 : 1,
              transform: isHidden ? getHiddenTransform() : 'translate3d(0, 0, 0)',
              filter: isHidden ? `blur(${blur}px)` : 'blur(0px)',
              transition: transitionValue,
              willChange: isHidden ? 'opacity, transform, filter' : 'auto',
            }
      }
    >
      {children}
    </div>
  );
}
