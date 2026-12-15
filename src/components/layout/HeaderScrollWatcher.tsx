'use client';

import { useEffect } from 'react';

export function HeaderScrollWatcher() {
  useEffect(() => {
    const handleScroll = () => {
      const header = document.getElementById('main-header');
      if (header) {
        header.setAttribute('data-scrolled', window.scrollY > 20 ? 'true' : 'false');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return null;
}
