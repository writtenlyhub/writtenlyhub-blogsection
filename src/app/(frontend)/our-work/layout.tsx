import type { ReactNode } from 'react';
import { Space_Grotesk } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export default function OurWorkLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${spaceGrotesk.variable} font-sans`}
      style={
        {
          '--font-jakarta': 'var(--font-space-grotesk)',
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
