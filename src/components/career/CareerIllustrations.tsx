import React from 'react';

export type TeamKey =
  | 'content-editorial'
  | 'seo-search'
  | 'ai-search'
  | 'strategy-clients'
  | 'design-creative'
  | 'growth-operations';

export function TeamCharacterIllustration({ team }: { team: TeamKey }) {
  switch (team) {
    case 'content-editorial':
      return (
        <svg
          role="img"
          aria-label="Illustration: the Wordsmith, a cheerful writer holding a giant pencil"
          viewBox="0 0 200 172"
          className="w-full h-full max-w-[200px]"
        >
          <path d="M50 172 C54 130 146 130 150 172 Z" fill="#FFFFFF" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="100" cy="40" r="13" fill="#3B2A20" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="100" cy="80" r="32" fill="#F1CFB3" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="89" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="111" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="81" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <circle cx="119" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <path d="M90 93 Q100 102 110 93" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M68 76 C64 46 136 46 132 76 C120 62 80 62 68 76 Z" fill="#3B2A20" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="89" cy="80" r="9" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="111" cy="80" r="9" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M98 80 L102 80" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="rotate(32 158 104)">
            <rect x="150" y="44" width="17" height="86" rx="3" fill="#FFD25A" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M150 130 L158.5 152 L167 130 Z" fill="#F6E3C8" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="150" y="36" width="17" height="12" rx="3" fill="#F28B8B" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <circle cx="146" cy="140" r="9" fill="#F1CFB3" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'seo-search':
      return (
        <svg
          role="img"
          aria-label="Illustration: the Detective, peering through a big magnifying glass"
          viewBox="0 0 200 172"
          className="w-full h-full max-w-[200px]"
        >
          <path d="M50 172 C54 130 146 130 150 172 Z" fill="#8C6A4A" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="100" cy="80" r="32" fill="#C98D63" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="89" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="111" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="81" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <circle cx="119" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <path d="M90 93 Q100 102 110 93" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M62 70 C62 34 138 34 138 70 Z" fill="#B88A5E" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M56 70 L144 70" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M100 36 L100 30" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M64 126 L44 104" stroke="#0B1B36" strokeWidth="7" strokeLinecap="round" />
          <circle cx="40" cy="84" r="24" fill="#FFFFFF" fillOpacity="0.85" stroke="#0B1B36" strokeWidth="5" />
          <circle cx="40" cy="84" r="8" fill="#0B1B36" />
          <circle cx="43" cy="81" r="2.5" fill="#FFFFFF" />
          <circle cx="66" cy="132" r="9" fill="#C98D63" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'ai-search':
      return (
        <svg
          role="img"
          aria-label="Illustration: the AI Whisperer, chatting with a small friendly robot"
          viewBox="0 0 200 172"
          className="w-full h-full max-w-[200px]"
        >
          <path d="M50 172 C54 130 146 130 150 172 Z" fill="#EA580C" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="88" cy="80" r="32" fill="#E8B48F" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="77" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="99" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="69" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <circle cx="107" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <path d="M78 93 Q88 102 98 93" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <g fill="#2E2A28" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="64" cy="62" r="11" />
            <circle cx="78" cy="50" r="12" />
            <circle cx="96" cy="46" r="12" />
            <circle cx="113" cy="52" r="11" />
            <circle cx="118" cy="66" r="9" />
          </g>
          <rect x="138" y="104" width="44" height="36" rx="10" fill="#FFFFFF" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M160 104 L160 92" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="160" cy="88" r="5" fill="#FFD25A" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="151" cy="121" r="4" fill="#EA580C" />
          <circle cx="169" cy="121" r="4" fill="#EA580C" />
          <path d="M152 131 Q160 136 168 131" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="144" y="140" width="32" height="26" rx="6" fill="#FFEDD5" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M122 40 C122 30 150 30 150 40 C150 48 140 50 134 50 L128 56 L129 49 C124 47 122 45 122 40 Z" fill="#FFFFFF" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="130" cy="40" r="2" fill="#0B1B36" />
          <circle cx="136" cy="40" r="2" fill="#0B1B36" />
          <circle cx="142" cy="40" r="2" fill="#0B1B36" />
        </svg>
      );

    case 'strategy-clients':
      return (
        <svg
          role="img"
          aria-label="Illustration: the Navigator, planting a flag with a big grin"
          viewBox="0 0 200 172"
          className="w-full h-full max-w-[200px]"
        >
          <path d="M50 172 C54 130 146 130 150 172 Z" fill="#2F8F6B" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="100" cy="80" r="32" fill="#9C6644" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="89" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="111" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="81" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <circle cx="119" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <path d="M90 93 Q100 102 110 93" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M68 72 C66 42 134 42 132 72 C130 60 118 54 100 56 C84 56 72 62 68 72 Z" fill="#1E1A18" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M152 170 L152 42" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M152 44 L186 56 L152 70 Z" fill="#EA580C" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="150" cy="120" r="9" fill="#9C6644" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 150 Q40 140 52 150" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 136 L30 136 M25 131 L25 141" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'design-creative':
      return (
        <svg
          role="img"
          aria-label="Illustration: the Visualist, in a beret, painting with a big brush"
          viewBox="0 0 200 172"
          className="w-full h-full max-w-[200px]"
        >
          <path d="M50 172 C54 130 146 130 150 172 Z" fill="#F6B8A8" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="100" cy="80" r="32" fill="#F6DCC6" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="89" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="111" cy="80" r="3.2" fill="#0B1B36" />
          <circle cx="81" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <circle cx="119" cy="90" r="5" fill="#F28B8B" opacity="0.55" />
          <path d="M90 93 Q100 102 110 93" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M68 70 C70 52 130 52 132 70" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M64 56 C70 34 134 30 140 54 C130 60 80 62 64 56 Z" fill="#0B1B36" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="104" cy="34" r="4" fill="#0B1B36" />
          <g transform="rotate(-28 150 110)">
            <rect x="146" y="52" width="10" height="70" rx="4" fill="#C08A5A" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M144 52 C144 36 158 36 158 52 Z" fill="#FFD25A" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <circle cx="150" cy="128" r="9" fill="#F6DCC6" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="34" cy="60" r="8" fill="#FFD25A" />
          <circle cx="24" cy="86" r="6" fill="#F28B8B" />
          <circle cx="40" cy="104" r="7" fill="#EA580C" />
        </svg>
      );

    case 'growth-operations':
      return (
        <svg
          role="img"
          aria-label="Illustration: the Engine, cheering into a megaphone"
          viewBox="0 0 200 172"
          className="w-full h-full max-w-[200px]"
        >
          <path d="M50 172 C54 130 146 130 150 172 Z" fill="#FFD25A" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="92" cy="82" r="32" fill="#B97A56" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="81" cy="82" r="3.2" fill="#0B1B36" />
          <circle cx="103" cy="82" r="3.2" fill="#0B1B36" />
          <circle cx="73" cy="92" r="5" fill="#F28B8B" opacity="0.55" />
          <circle cx="111" cy="92" r="5" fill="#F28B8B" opacity="0.55" />
          <path d="M82 95 Q92 104 102 95" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M60 70 C60 44 124 40 126 66 Z" fill="#F28B8B" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M60 68 L44 72" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M118 92 L150 74 L150 118 L118 102 Z" fill="#FFFFFF" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="110" y="90" width="10" height="14" rx="3" fill="#EA580C" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M160 80 Q168 96 160 112" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M172 72 Q184 96 172 120" fill="none" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="126" cy="120" r="9" fill="#B97A56" stroke="#0B1B36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
