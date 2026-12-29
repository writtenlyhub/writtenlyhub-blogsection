import type { ReactNode } from 'react';

export default function CompareLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="font-sans antialiased"
      style={
        {
          '--font-jakarta': 'var(--font-inter)',
          '--font-display': 'var(--font-inter)',
          '--font-heading': 'var(--font-inter)',
          '--font-display-lg': 'var(--font-inter)',
          '--font-display-md': 'var(--font-inter)',
          '--font-headline-xl': 'var(--font-inter)',
          '--font-headline-lg': 'var(--font-inter)',
          '--font-headline-md': 'var(--font-inter)',
          '--font-headline-sm': 'var(--font-inter)',
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
