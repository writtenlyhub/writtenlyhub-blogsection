import React from 'react';
import Link from 'next/link';

interface SponsoredDisclosureProps {
  isSponsored?: boolean;
  sponsorName?: string | null;
}

export function SponsoredDisclosure({ isSponsored, sponsorName }: SponsoredDisclosureProps) {
  if (!isSponsored) return null;

  return (
    <div
      role="note"
      aria-label="Sponsored content disclosure"
      className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 px-4 py-2.5 text-xs text-amber-900 dark:text-amber-200"
    >
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center rounded-md bg-amber-500/15 px-2 py-0.5 font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          Sponsored
        </span>
        <span>
          {sponsorName?.trim()
            ? `This article is sponsored by ${sponsorName.trim()}.`
            : 'This article is sponsored content.'}
        </span>
      </div>
      <Link
        href="/editorial-policy"
        className="font-medium underline underline-offset-2 hover:opacity-80"
      >
        Editorial Policy
      </Link>
    </div>
  );
}
