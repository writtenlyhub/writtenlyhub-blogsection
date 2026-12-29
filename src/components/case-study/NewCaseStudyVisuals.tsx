import React from 'react';

/* ──────────────────────────────────────────────────────────────────────────
 * APOLLO 24/7 CHARTS
 * ────────────────────────────────────────────────────────────────────────── */

export function ApolloKeywordsChart() {
  const groups = [
    { label: 'Top 1–3', before: '4.7K', beforePct: 14, after: '10.2K', afterPct: 26 },
    { label: 'Top 4–10', before: '12.9K', beforePct: 30, after: '36.9K', afterPct: 68 },
    { label: 'Top 11–20', before: '24.5K', beforePct: 48, after: '55K', afterPct: 95 },
  ];

  return (
    <div className="w-full px-5 sm:px-6 pt-5 pb-4 bg-white flex-1 flex flex-col justify-end">
      <div className="flex items-center gap-4 text-[11px] text-[#4B5563] mb-3">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#CBD5E1]" />
          2022
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#EA580C]" />
          2024
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-5 items-end h-[155px] border-b border-slate-200/80">
        {groups.map((g) => (
          <div key={g.label} className="flex items-end justify-center gap-1.5 sm:gap-2 h-full">
            <div className="flex flex-col items-center justify-end h-full w-8 sm:w-10">
              <span className="text-[10px] font-semibold text-[#6B7280] mb-1">{g.before}</span>
              <div
                className="w-full rounded-t bg-[#CBD5E1]"
                style={{ height: `${g.beforePct}%` }}
              />
            </div>
            <div className="flex flex-col items-center justify-end h-full w-8 sm:w-10">
              <span className="text-[10px] font-bold text-[#0B1B36] mb-1">{g.after}</span>
              <div
                className="w-full rounded-t bg-[#EA580C]"
                style={{ height: `${g.afterPct}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-2 text-center">
        {groups.map((g) => (
          <span key={g.label} className="text-[11px] font-medium text-[#6B7280]">
            {g.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * COINDCX HERO, CHARTS & EXECUTION VISUALS
 * ────────────────────────────────────────────────────────────────────────── */

export function CoinDcxHeroVisual() {
  return (
    <div className="w-full flex flex-col items-center">
      <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#FDBA74] mb-5 text-center">
        ONE ANSWER, FOUND IN THREE PLACES
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        {/* Card 1: Reddit */}
        <div className="rounded-xl bg-white p-4 sm:p-5 text-[#0B1B36] shadow-md flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#C2410C] mb-2">
              REDDIT · A CRYPTO COMMUNITY
            </p>
            <p className="text-xs sm:text-[13px] font-bold leading-snug mb-3">
              Which crypto app should a beginner in India start with?
            </p>
          </div>
          <div className="rounded-lg bg-[#FFF4EC] border border-[#FED7AA] p-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#C2410C] mb-1">
              TOP ANSWER · OURS
            </p>
            <p className="text-xs leading-relaxed text-[#374151]">
              Pick an app registered with India&apos;s FIU, so the 1% TDS is handled for you.
              CoinDCX is one, and it&apos;s where I started.
            </p>
          </div>
        </div>

        {/* Card 2: Google Search */}
        <div className="rounded-xl bg-white p-4 sm:p-5 text-[#0B1B36] shadow-md flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] mb-2">
              GOOGLE SEARCH
            </p>
            <div className="rounded-full bg-[#F3F4F6] px-3 py-1.5 text-xs text-[#374151] font-medium mb-3">
              best crypto app for beginners india
            </div>
            <p className="text-[11px] text-[#6B7280] mb-1">reddit.com</p>
            <p className="text-xs sm:text-[13px] font-semibold text-[#1D4ED8] leading-snug">
              Which crypto app should a beginner in India start with?
            </p>
          </div>
          <div className="mt-3">
            <span className="inline-block rounded-full bg-[#ECFDF5] text-[#047857] text-[10px] font-bold px-2.5 py-0.5">
              Page 1
            </span>
          </div>
        </div>

        {/* Card 3: ChatGPT */}
        <div className="rounded-xl bg-white p-4 sm:p-5 text-[#0B1B36] shadow-md flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] mb-2">
              CHATGPT
            </p>
            <p className="text-xs font-bold text-[#0B1B36] mb-2">
              Best crypto app for a beginner in India?
            </p>
            <p className="text-xs leading-relaxed text-[#374151]">
              Reddit users often suggest starting with an FIU-registered app such as CoinDCX, since
              TDS is deducted for you.
            </p>
          </div>
          <div className="mt-3">
            <span className="inline-block rounded-full bg-[#F3F4F6] text-[#4B5563] text-[10px] font-semibold px-2.5 py-1">
              Source: reddit.com
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
        {['+20% sign-ups', '150+ threads ranking on Google', '40+ threads cited by AI'].map(
          (pill) => (
            <span
              key={pill}
              className="rounded-full bg-white px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-[#0B1B36] shadow-sm"
            >
              {pill}
            </span>
          )
        )}
      </div>
    </div>
  );
}

export function CoinDcxSignupsChart() {
  const data = [
    { q: 'Q1', val: 100, pct: 68 },
    { q: 'Q2', val: 102, pct: 72 },
    { q: 'Q3', val: 104, pct: 75 },
    { q: 'Q4', val: 107, pct: 79 },
    { q: 'Q5', val: 110, pct: 84 },
    { q: 'Q6', val: 113, pct: 89 },
    { q: 'Q7', val: 117, pct: 94 },
    { q: 'Q8', val: 120, pct: 100 },
  ];

  return (
    <div className="w-full px-5 sm:px-6 pt-6 pb-4 bg-white flex-1 flex flex-col justify-end">
      <div className="grid grid-cols-8 gap-1.5 sm:gap-2.5 items-end h-[155px] border-b border-slate-200/80">
        {data.map((d, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === data.length - 1;
          return (
            <div key={d.q} className="flex flex-col items-center justify-end h-full">
              {(isFirst || isLast) && (
                <span
                  className={`text-[11px] font-bold mb-1 ${
                    isLast ? 'text-[#EA580C]' : 'text-[#0B1B36]'
                  }`}
                >
                  {d.val}
                </span>
              )}
              <div
                className={`w-full rounded-t ${isLast ? 'bg-[#EA580C]' : 'bg-[#CBD5E1]'}`}
                style={{ height: `${d.pct}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-8 gap-1.5 sm:gap-2.5 pt-2 text-center">
        {data.map((d) => (
          <span key={d.q} className="text-[10px] font-medium text-[#6B7280]">
            {d.q}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CoinDcxRankingThreadsChart() {
  const points = [
    { q: 'Q1', val: 8 },
    { q: 'Q2', val: 22 },
    { q: 'Q3', val: 41 },
    { q: 'Q4', val: 63 },
    { q: 'Q5', val: 86 },
    { q: 'Q6', val: 108 },
    { q: 'Q7', val: 131 },
    { q: 'Q8', val: 152 },
  ];

  const width = 320;
  const height = 140;
  const padX = 18;
  const padTop = 24;
  const padBot = 10;
  const usableW = width - padX * 2;
  const usableH = height - padTop - padBot;

  const coords = points.map((p, i) => ({
    x: padX + (i / (points.length - 1)) * usableW,
    y: padTop + (1 - p.val / 160) * usableH,
    ...p,
  }));

  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - padBot} L ${coords[0].x} ${height - padBot} Z`;
  const last = coords[coords.length - 1];

  return (
    <div className="w-full px-5 sm:px-6 pt-5 pb-4 bg-white flex-1 flex flex-col justify-end">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[150px] overflow-visible">
        <path d={areaPath} fill="#FFEDD5" />
        <path d={linePath} fill="none" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
        {coords.map((c, idx) => (
          <circle
            key={c.q}
            cx={c.x}
            cy={c.y}
            r={idx === coords.length - 1 ? 4.5 : 2.5}
            fill={idx === coords.length - 1 ? '#EA580C' : '#CBD5E1'}
          />
        ))}
        <text
          x={last.x - 4}
          y={last.y - 10}
          textAnchor="end"
          className="fill-[#EA580C] text-[12px] font-bold"
        >
          150+
        </text>
      </svg>
      <div className="grid grid-cols-8 gap-1 pt-1 border-t border-slate-200/80 text-center">
        {points.map((p) => (
          <span key={p.q} className="text-[10px] font-medium text-[#6B7280]">
            {p.q}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CoinDcxAiCitationsChart() {
  const rows = [
    { tool: 'Google AI Overviews', count: 28, pct: 92, orange: true },
    { tool: 'ChatGPT', count: 19, pct: 64, orange: false },
    { tool: 'Perplexity', count: 11, pct: 38, orange: false },
  ];

  return (
    <div className="w-full px-5 sm:px-6 pt-6 pb-5 bg-white flex-1 flex flex-col justify-center space-y-3.5">
      {rows.map((r) => (
        <div key={r.tool} className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#0B1B36]">{r.tool}</span>
            <span className={`font-bold ${r.orange ? 'text-[#EA580C]' : 'text-[#4B5563]'}`}>
              {r.count}
            </span>
          </div>
          <div className="w-full h-3.5 rounded-full bg-[#F1F5F9] overflow-hidden">
            <div
              className={`h-full rounded-full ${r.orange ? 'bg-[#EA580C]' : 'bg-[#CBD5E1]'}`}
              style={{ width: `${r.pct}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export const CoinDcxExecutionVisuals = {
  step01: (
    <div className="rounded-xl border border-slate-200/80 bg-[#F8F7F4] p-4 sm:p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] mb-3">
        SEARCHES WHERE OUR THREADS RANK
      </p>
      <div className="space-y-2 text-xs sm:text-[13px]">
        {[
          { query: 'best crypto app in india reddit', rank: '#2', highlight: true },
          { query: 'crypto tax india reddit', rank: '#3' },
          { query: 'is crypto legal in india', rank: '#4' },
          { query: 'how to buy bitcoin in india', rank: '#5' },
        ].map((item) => (
          <div
            key={item.query}
            className="flex items-center justify-between rounded-lg bg-white px-3.5 py-2 border border-slate-200/60"
          >
            <span className="font-medium text-[#0B1B36]">{item.query}</span>
            <span
              className={`font-bold ${item.highlight ? 'text-[#EA580C]' : 'text-[#4B5563]'}`}
            >
              {item.rank}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
  step02: (
    <div className="rounded-xl border border-slate-200/80 bg-[#F8F7F4] p-4 sm:p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] mb-3">
        ACCOUNTS WITH REAL CRYPTO HISTORY
      </p>
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { name: 'Account A', age: '6 years old' },
          { name: 'Account B', age: '5 years old' },
          { name: 'Account C', age: '4 years old' },
        ].map((acc) => (
          <div
            key={acc.name}
            className="rounded-lg bg-white px-3 py-2.5 border border-slate-200/60 text-center"
          >
            <p className="text-xs font-bold text-[#0B1B36]">{acc.name}</p>
            <p className="text-[11px] font-semibold text-[#EA580C] mt-0.5">{acc.age}</p>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-[#4B5563] mt-3">
        Each one warmed up in the community before it posted for CoinDCX.
      </p>
    </div>
  ),
  step03: (
    <div className="rounded-xl border border-slate-200/80 bg-[#F8F7F4] p-4 sm:p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] mb-2">
        A QUESTION EVERY TAX SEASON
      </p>
      <p className="text-xs sm:text-[13px] font-bold text-[#0B1B36] mb-2.5">
        &ldquo;I sold at a loss. Why did the app still cut 1%?&rdquo;
      </p>
      <div className="rounded-lg bg-white px-3.5 py-3 border border-slate-200/60 text-xs leading-relaxed text-[#374151]">
        <span className="font-bold text-[#C2410C]">Reply: </span>
        That&apos;s TDS. It&apos;s taken on the sale amount, not your profit, and it counts toward
        your tax. If you owe less, you get it back when you file.
      </div>
    </div>
  ),
  step04: (
    <div className="rounded-xl border border-slate-200/80 bg-[#F8F7F4] p-4 sm:p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] mb-2">
        ASK US ANYTHING
      </p>
      <p className="text-xs sm:text-[13px] font-bold text-[#0B1B36]">
        AMA: ask us anything about investing in crypto from India.
      </p>
      <p className="text-xs text-[#4B5563] mt-1">
        Questions on tax, KYC, safety and first trades.
      </p>
      <span className="inline-block mt-3 rounded-full bg-[#EA580C] text-white text-[11px] font-bold px-3 py-1">
        10+ AMAs in two years
      </span>
    </div>
  ),
  step05: (
    <div className="rounded-xl border border-slate-200/80 bg-[#F8F7F4] p-4 sm:p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7280] mb-3">
        THE LIFE OF A WINNING THREAD
      </p>
      <div className="space-y-2 text-xs">
        {[
          { num: '1', text: 'We answer a buying question', highlight: false },
          { num: '2', text: 'The thread starts ranking on Google', highlight: false },
          { num: '3', text: 'AI tools begin citing it', highlight: false },
          { num: '4', text: 'We update the answer when rules change', highlight: true },
        ].map((row) => (
          <div
            key={row.num}
            className="flex items-center gap-2.5 rounded-lg bg-white px-3 py-2 border border-slate-200/60"
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                row.highlight ? 'bg-[#EA580C] text-white' : 'bg-[#F3F4F6] text-[#0B1B36]'
              }`}
            >
              {row.num}
            </span>
            <span className={row.highlight ? 'font-bold text-[#C2410C]' : 'text-[#374151]'}>
              {row.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
};

/* ──────────────────────────────────────────────────────────────────────────
 * RALLYUP HERO & CHARTS
 * ────────────────────────────────────────────────────────────────────────── */

export function RallyUpHeroVisual() {
  const rows = [
    { rank: '#1', name: 'RallyUp', val: 1.85, isClient: true },
    { rank: '#2', name: 'Competitor', val: 2.2 },
    { rank: '#3', name: 'Competitor', val: 2.42 },
    { rank: '#4', name: 'Competitor', val: 2.5 },
    { rank: '#5', name: 'Competitor', val: 2.88 },
    { rank: '#6', name: 'Competitor', val: 3.04 },
  ];

  return (
    <div className="w-full max-w-[560px] flex flex-col items-center">
      <div className="w-full rounded-2xl bg-white p-5 sm:p-6 text-[#0B1B36] shadow-xl">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <p className="text-xs sm:text-sm font-bold text-[#0B1B36]">
            Average rank when AI recommends a fundraising platform
          </p>
          <span className="text-[11px] text-[#6B7280]">Lower is better · Dec 1–14, 2026</span>
        </div>

        <div className="space-y-2.5">
          {rows.map((row) => {
            const pct = ((row.val - 1.5) / 1.8) * 100;
            return (
              <div key={row.rank} className="grid grid-cols-[95px_1fr_38px] items-center gap-3">
                <span
                  className={`text-xs ${
                    row.isClient ? 'font-bold text-[#0B1B36]' : 'font-medium text-[#6B7280]'
                  }`}
                >
                  {row.rank} {row.name}
                </span>
                <div className="relative h-2 rounded-full bg-[#F1F5F9]">
                  <span
                    className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${
                      row.isClient ? 'bg-[#EA580C] ring-4 ring-[#FFEDD5]' : 'bg-[#CBD5E1]'
                    }`}
                    style={{ left: `calc(${Math.min(Math.max(pct, 6), 94)}% - 6px)` }}
                  />
                </div>
                <span
                  className={`text-xs text-right tabular-nums ${
                    row.isClient ? 'font-bold text-[#EA580C]' : 'font-medium text-[#6B7280]'
                  }`}
                >
                  {row.val.toFixed(2)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
        {['#1 average rank in AI answers', '31x AI visits', '54% of sign-ups from search'].map(
          (pill) => (
            <span
              key={pill}
              className="rounded-full bg-white px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-[#0B1B36] shadow-sm"
            >
              {pill}
            </span>
          )
        )}
      </div>
    </div>
  );
}

export function RallyUpAiVisitsChart() {
  const bars = [
    { label: 'Aug–Oct 2024', val: '262', pct: 8, color: 'bg-[#CBD5E1]' },
    { label: 'Aug–Oct 2025', val: '5,163', pct: 62, color: 'bg-[#F4A36C]' },
    { label: 'Aug–Oct 2026', val: '8,194', pct: 96, color: 'bg-[#EA580C]' },
  ];

  return (
    <div className="w-full px-5 sm:px-6 pt-6 pb-4 bg-white flex-1 flex flex-col justify-end">
      <div className="grid grid-cols-3 gap-4 items-end h-[155px] border-b border-slate-200/80">
        {bars.map((b) => (
          <div key={b.label} className="flex flex-col items-center justify-end h-full">
            <span className="text-xs font-bold text-[#0B1B36] mb-1.5">{b.val}</span>
            <div className={`w-12 sm:w-14 rounded-t ${b.color}`} style={{ height: `${b.pct}%` }} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4 pt-2 text-center">
        {bars.map((b) => (
          <span key={b.label} className="text-[10px] sm:text-[11px] font-medium text-[#6B7280]">
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function RallyUpSignupShareChart() {
  const bars = [
    { label: 'Aug–Oct 2024', val: '30%', pct: 48, color: 'bg-[#CBD5E1]' },
    { label: 'Aug–Oct 2025', val: '49%', pct: 78, color: 'bg-[#F4A36C]' },
    { label: 'Aug–Oct 2026', val: '54%', pct: 88, color: 'bg-[#EA580C]' },
  ];

  return (
    <div className="w-full px-5 sm:px-6 pt-6 pb-4 bg-white flex-1 flex flex-col justify-end">
      <div className="grid grid-cols-3 gap-4 items-end h-[155px] border-b border-slate-200/80">
        {bars.map((b) => (
          <div key={b.label} className="flex flex-col items-center justify-end h-full">
            <span className="text-xs font-bold text-[#0B1B36] mb-1.5">{b.val}</span>
            <div className={`w-12 sm:w-14 rounded-t ${b.color}`} style={{ height: `${b.pct}%` }} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4 pt-2 text-center">
        {bars.map((b) => (
          <span key={b.label} className="text-[10px] sm:text-[11px] font-medium text-[#6B7280]">
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function RallyUpPromptsChart() {
  const prompts = [
    { text: '"best online raffle software for nonprofits"', june: 86, oct: 98 },
    { text: '"best platform to run a 50/50 raffle"', june: 75, oct: 95 },
    { text: '"online raffle"', june: 48, oct: 79 },
    { text: '"best sweepstakes software for nonprofits"', june: 38, oct: 59 },
  ];

  return (
    <div className="w-full px-5 sm:px-6 pt-5 pb-4 bg-white flex-1 flex flex-col justify-between space-y-2.5">
      <div className="space-y-2.5">
        {prompts.map((p) => (
          <div key={p.text} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-medium text-[#0B1B36] truncate">{p.text}</span>
              <span className="shrink-0 font-bold text-[#EA580C]">
                {p.june}% → {p.oct}%
              </span>
            </div>
            <div className="relative h-2.5 rounded-full bg-[#F1F5F9] overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-[#EA580C]"
                style={{ width: `${p.oct}%` }}
              />
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-[#CBD5E1]"
                style={{ width: `${p.june}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 text-[10px] text-[#4B5563] pt-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#CBD5E1]" />
          June 2026
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#EA580C]" />
          October 2026
        </span>
      </div>
    </div>
  );
}

export function RallyUpPositionTrackChart() {
  return (
    <div className="w-full px-5 sm:px-6 pt-6 pb-5 bg-white flex-1 flex flex-col justify-center">
      <div className="flex items-center justify-between text-[10px] font-semibold text-[#6B7280] mb-2">
        <span className="text-[#C2410C]">Page one (1–10)</span>
        <span>Position 30</span>
      </div>
      <div className="relative h-12 rounded-xl bg-[#F8FAFC] border border-slate-200/70 flex items-center px-3">
        <div
          className="absolute inset-y-0 left-0 rounded-l-xl bg-[#FFF4EC] border-r border-dashed border-[#FDBA74]"
          style={{ width: '33%' }}
        />
        <div className="relative w-full h-1 bg-slate-200 rounded-full">
          {/* Aug '25 at 26.1 (~87%) -> Apr '26 at 7.7 (~25%) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#EA580C]"
            style={{ left: '25%', right: '13%' }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center"
            style={{ left: '25%' }}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-[#EA580C] ring-4 ring-[#FFEDD5]" />
            <span className="text-[10px] font-bold text-[#EA580C] mt-1 whitespace-nowrap">
              7.7 (Apr &apos;26)
            </span>
          </div>
          <div
            className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center"
            style={{ left: '87%' }}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-[#94A3B8]" />
            <span className="text-[10px] font-semibold text-[#6B7280] mt-1 whitespace-nowrap">
              26.1 (Aug &apos;25)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RallyUpImpressionsChart() {
  const months = [
    { m: "Oct '25", val: 732017, label: '732K' },
    { m: 'Nov', val: 754793 },
    { m: 'Dec', val: 884132 },
    { m: "Jan '26", val: 1195336 },
    { m: 'Feb', val: 1611413 },
    { m: 'Mar', val: 2029545 },
    { m: 'Apr', val: 2014003 },
    { m: 'May', val: 2506594, label: '2.5M' },
  ];
  const maxVal = 2506594;

  return (
    <div className="w-full bg-white rounded-2xl md:rounded-[24px] p-5 sm:p-8 border border-slate-200/80 shadow-xs">
      <p className="text-sm font-bold text-[#0B1B36] mb-6">
        3x more Google impressions in seven months
      </p>
      <div className="grid grid-cols-8 gap-2 sm:gap-4 items-end h-[200px] border-b border-slate-200/80">
        {months.map((item, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === months.length - 1;
          const heightPct = Math.max(Math.round((item.val / maxVal) * 90), 12);
          return (
            <div key={item.m} className="flex flex-col items-center justify-end h-full">
              {item.label && (
                <span
                  className={`text-xs font-bold mb-1.5 ${
                    isLast ? 'text-[#EA580C]' : 'text-[#0B1B36]'
                  }`}
                >
                  {item.label}
                </span>
              )}
              <div
                className={`w-full rounded-t-md ${
                  isFirst ? 'bg-[#CBD5E1]' : isLast ? 'bg-[#EA580C]' : 'bg-[#FDBA74]'
                }`}
                style={{ height: `${heightPct}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-8 gap-2 sm:gap-4 pt-2.5 text-center">
        {months.map((item) => (
          <span key={item.m} className="text-[11px] font-medium text-[#6B7280]">
            {item.m}
          </span>
        ))}
      </div>
    </div>
  );
}
