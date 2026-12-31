'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AnimatedThumbnailFrameProps {
  src: string;
  title: string;
  className?: string;
}

export function AnimatedThumbnailFrame({
  src,
  title,
  className = '',
}: AnimatedThumbnailFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0.25);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        setScale(Math.max(w / 1600, h / 900));
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const setHovered = (hovered: boolean) => {
    try {
      const cover = iframeRef.current?.contentDocument?.querySelector('.cover');
      if (cover) {
        cover.classList.toggle('is-hovered', hovered);
      }
    } catch {
      // ignore if not ready
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative w-full h-full overflow-hidden ${className}`}
    >
      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        className="border-0 pointer-events-none select-none block"
        style={{
          width: '1600px',
          height: '900px',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      />
    </div>
  );
}
