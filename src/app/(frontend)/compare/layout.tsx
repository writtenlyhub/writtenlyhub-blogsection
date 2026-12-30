import type { ReactNode } from 'react';
import { Geist } from 'next/font/google';

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export default function CompareLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${geist.variable} compare-font-scope font-sans antialiased`}
      style={
        {
          '--font-sans': 'var(--font-geist), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          '--font-jakarta': 'var(--font-geist)',
          '--font-display': 'var(--font-geist)',
          '--font-heading': 'var(--font-geist)',
          '--font-display-lg': 'var(--font-geist)',
          '--font-display-md': 'var(--font-geist)',
          '--font-headline-xl': 'var(--font-geist)',
          '--font-headline-lg': 'var(--font-geist)',
          '--font-headline-md': 'var(--font-geist)',
          '--font-headline-sm': 'var(--font-geist)',
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
