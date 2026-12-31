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


/* ─────────────────────────────────────────────────────────────────────────────
 * GROWTHJOCKEY VISUALS
 * ───────────────────────────────────────────────────────────────────────────── */

export function GrowthJockeyHeroVisual() {
  return (
    <div className="rounded-2xl sm:rounded-[26px] bg-[#0B1B36] p-5 sm:p-7 text-white shadow-lg">
      {/* Laptop frame */}
      <div className="rounded-xl bg-white text-[#0B1B36] p-4 sm:p-6 shadow-md border border-slate-200/80">
        <div className="flex items-center gap-1.5 pb-3 mb-4 border-b border-slate-100">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-[11px] font-medium text-[#6B7280] truncate">
            Monthly visitors from organic search, growthjockey.com
          </span>
        </div>

        <div className="grid grid-cols-3 items-end gap-3 sm:gap-6 pt-4 pb-2">
          <div className="flex flex-col items-center">
            <span className="text-xs sm:text-sm font-bold text-[#6B7280] mb-2">254</span>
            <div className="w-16 sm:w-24 h-6 rounded-t-lg bg-[#CBD5E1]" />
            <span className="text-[11px] sm:text-xs font-medium text-[#6B7280] mt-2">
              <span className="sm:hidden">Jun 2023</span>
              <span className="hidden sm:inline">June 2023</span>
            </span>
          </div>

          <div className="flex flex-col items-center justify-center pb-8">
            <span className="inline-flex items-center rounded-full bg-[#FFF4EC] border border-[#FED7AA] px-3 py-1 font-display font-extrabold text-sm sm:text-base text-[#EA580C]">
              120x
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-xs sm:text-sm font-bold text-[#EA580C] mb-2">30,521</span>
            <div className="w-16 sm:w-24 h-36 sm:h-44 rounded-t-lg bg-[#EA580C]" />
            <span className="text-[11px] sm:text-xs font-semibold text-[#0B1B36] mt-2">
              <span className="sm:hidden">Oct 2025</span>
              <span className="hidden sm:inline">October 2025</span>
            </span>
          </div>
        </div>
      </div>

      {/* Pills */}
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {[
          '120x organic visitors',
          '490 leads from search in 2025',
          '#1 for "venture capital india"',
        ].map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-white text-[#0B1B36] px-3 py-1 text-[11px] font-semibold"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function GrowthJockeyAnnualVisitorsChart() {
  const bars = [
    { year: '2023', label: '4.5K', h: '14%', bg: 'bg-[#CBD5E1]', text: 'text-[#6B7280]' },
    { year: '2024', label: '40.7K', h: '42%', bg: 'bg-[#F4A36C]', text: 'text-[#C2410C]' },
    { year: '2025*', label: '120.6K', h: '92%', bg: 'bg-[#EA580C]', text: 'text-[#EA580C]' },
  ];
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-white rounded-xl border border-slate-100">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-3">
        Organic search visitors a year
      </p>
      <div className="grid grid-cols-3 items-end gap-4 h-36 pt-4">
        {bars.map((b) => (
          <div key={b.year} className="flex flex-col items-center justify-end h-full">
            <span className={`text-xs font-extrabold mb-1.5 ${b.text}`}>{b.label}</span>
            <div className={`w-12 sm:w-14 rounded-t-md ${b.bg}`} style={{ height: b.h }} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 text-center pt-2 border-t border-slate-100 mt-2">
        {bars.map((b) => (
          <span key={b.year} className="text-[11px] font-semibold text-[#4B5563]">
            {b.year}
          </span>
        ))}
      </div>
    </div>
  );
}

export function GrowthJockeyLeadsByChannelChart() {
  const rows = [
    { label: 'Organic search', val: 490, pct: '100%', highlight: true },
    { label: 'Referral', val: 221, pct: '45%', highlight: false },
    { label: 'Direct', val: 188, pct: '38%', highlight: false },
    { label: 'Unassigned', val: 24, pct: '6%', highlight: false },
    { label: 'Organic social', val: 22, pct: '5%', highlight: false },
  ];
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-white rounded-xl border border-slate-100">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-3">
        Leads by channel, 2025*
      </p>
      <div className="space-y-2.5 my-auto">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[95px_1fr_34px] items-center gap-2 text-xs">
            <span className={r.highlight ? 'font-bold text-[#0B1B36]' : 'text-[#4B5563]'}>
              {r.label}
            </span>
            <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${r.highlight ? 'bg-[#EA580C]' : 'bg-[#CBD5E1]'}`}
                style={{ width: r.pct }}
              />
            </div>
            <span
              className={`text-right font-bold tabular-nums ${
                r.highlight ? 'text-[#EA580C]' : 'text-[#4B5563]'
              }`}
            >
              {r.val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GrowthJockeyTopKeywordsTable() {
  const keywords = [
    { kw: 'venture capital india', vol: '6,600' },
    { kw: 'venture capital firms in india', vol: '5,400' },
    { kw: 'indian venture capital firms', vol: '5,400' },
    { kw: 'production system in ai', vol: '1,900' },
    { kw: 'meta marketing', vol: '1,300' },
  ];
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-white rounded-xl border border-slate-100">
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#6B7280] pb-2 border-b border-slate-100">
        <span>RANKED #1 ON GOOGLE, OCT 2025</span>
        <span>SEARCHES/MO</span>
      </div>
      <div className="divide-y divide-slate-100 my-auto">
        {keywords.map((k) => (
          <div key={k.kw} className="py-1.5 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="shrink-0 rounded bg-[#FFF4EC] text-[#C2410C] font-bold text-[10px] px-1.5 py-0.5">
                #1
              </span>
              <span className="truncate font-medium text-[#0B1B36]">{k.kw}</span>
            </div>
            <span className="shrink-0 font-bold text-[#4B5563] tabular-nums">{k.vol}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GrowthJockeyOrganicShareVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-white rounded-xl border border-slate-100">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
        Share of all visitors from organic search
      </p>
      <div className="space-y-4 my-auto">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-[#6B7280]">Jun 2023</span>
            <span className="text-[#6B7280]">5.8%</span>
          </div>
          <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full rounded-full bg-[#CBD5E1]" style={{ width: '9%' }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-[#0B1B36]">Oct 2025</span>
            <span className="text-[#EA580C] font-bold">63.3%</span>
          </div>
          <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full rounded-full bg-[#EA580C]" style={{ width: '63.3%' }} />
          </div>
        </div>
      </div>
      <p className="text-[11px] text-[#6B7280]">
        Share of all visitors to growthjockey.com who came from organic search.
      </p>
    </div>
  );
}

export function GrowthJockeyD2CSection() {
  const cards = [
    {
      brand: 'SleepyHug',
      category: 'Mattresses and sleep products',
      wrote: 'blogs on choosing a mattress, back pain, firmness and materials.',
      bigNum: '80–90%',
      bigLabel: 'OF SALES FROM ORGANIC',
      before: '50%',
      beforeNote: 'After a paid push',
      after: '80%',
      afterNote: 'After the refresh',
      line: 'A ₹100 Cr run rate in 13 months. After a paid push, refreshed SEO content helped take organic back to 80% of sales.',
    },
    {
      brand: 'Livguard',
      category: 'Inverters and batteries',
      wrote: 'blogs that help buyers size and choose inverters and batteries.',
      bigNum: '7.6x',
      bigLabel: 'DAILY PAGE VIEWS',
      before: '2,982',
      beforeNote: 'Before relaunch',
      after: '24,885',
      afterNote: 'First week after',
      line: 'Page views went from 2,982 to 24,885 a day when the rebuilt site and its Hindi version went live.',
    },
    {
      brand: 'Femica',
      category: 'Clean beauty and wellness marketplace',
      wrote: 'blogs on clean beauty, skincare and wellness.',
      bigNum: '10x',
      bigLabel: 'REVENUE',
      before: '1x',
      beforeNote: 'Before GrowthJockey',
      after: '10x',
      afterNote: 'After',
      line: 'GrowthJockey grew Femica organically, with our blogs doing the work in search. The brand went on to unlock 10x revenue.',
    },
  ];

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#C2410C] mb-2.5">
            THE D2C BRANDS
          </p>
          <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] md:text-[42px] leading-[1.15] tracking-tight text-[#0B1B36]">
            We also wrote for{' '}
            <span className="text-[#EA580C]">three of GrowthJockey&apos;s D2C brands</span>
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.7] text-[#4B5563] mt-4">
            GrowthJockey sells software and venture building to enterprises. The brands it builds
            and scales sell to shoppers. We wrote for both, so the same team earns a founder&apos;s
            trust and a mattress buyer&apos;s.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((c) => (
            <div
              key={c.brand}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 flex flex-col justify-between gap-5 shadow-2xs"
            >
              <div>
                <p className="font-display font-bold text-lg text-[#0B1B36]">{c.brand}</p>
                <p className="text-xs font-medium text-[#6B7280] mt-0.5">{c.category}</p>
                <p className="text-xs text-[#4B5563] mt-3 leading-relaxed">
                  <strong className="text-[#0B1B36]">We wrote:</strong> {c.wrote}
                </p>
              </div>

              <div className="rounded-xl bg-[#FFF4EC] border border-[#FED7AA]/70 p-4">
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#EA580C] leading-none">
                  {c.bigNum}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9A3412] mt-1">
                  {c.bigLabel}
                </p>
                <div className="mt-3 pt-2.5 border-t border-[#FED7AA]/60 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#6B7280]">{c.before}</span>
                    <span className="block text-[10px] text-[#6B7280]">{c.beforeNote}</span>
                  </div>
                  <span className="text-[#EA580C] font-bold">→</span>
                  <div className="text-right">
                    <span className="font-bold text-[#0B1B36]">{c.after}</span>
                    <span className="block text-[10px] text-[#6B7280]">{c.afterNote}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#4B5563]">{c.line}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-[#F3F4F6] p-6 border border-slate-200/70 space-y-2.5 text-xs sm:text-[13px] text-[#374151]">
            <p className="font-display font-bold text-sm text-[#0B1B36]">B2B · GrowthJockey</p>
            <p>
              <strong className="text-[#0B1B36]">THE READER:</strong> Founders and enterprise
              leaders.
            </p>
            <p>
              <strong className="text-[#0B1B36]">WHAT THE BLOG SELLS:</strong> Intellsys and
              venture building, through leads.
            </p>
            <p>
              <strong className="text-[#0B1B36]">WHAT WE WROTE ABOUT:</strong> Marketing software,
              AI and VC funding.
            </p>
            <p className="font-semibold text-[#0B1B36] pt-1">
              THE RESULT: 490 leads from search in 2025
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFF4EC] p-6 border border-[#FED7AA]/70 space-y-2.5 text-xs sm:text-[13px] text-[#374151]">
            <p className="font-display font-bold text-sm text-[#0B1B36]">
              D2C · SleepyHug, Livguard, Femica
            </p>
            <p>
              <strong className="text-[#0B1B36]">THE READER:</strong> Shoppers comparing
              mattresses, inverters and skincare.
            </p>
            <p>
              <strong className="text-[#0B1B36]">WHAT THE BLOG SELLS:</strong> Products, through
              orders.
            </p>
            <p>
              <strong className="text-[#0B1B36]">WHAT WE WROTE ABOUT:</strong> Back pain, inverter
              sizing and clean ingredients.
            </p>
            <p className="font-semibold text-[#C2410C] pt-1">
              THE RESULT: Up to 90% of SleepyHug sales from organic
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export const GrowthJockeyExecutionVisuals = {
  step01: (
    <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2.5 text-xs">
      <div className="rounded-full bg-[#F8F7F4] border border-slate-200 px-3.5 py-2 font-medium text-[#0B1B36]">
        venture capital india
      </div>
      <div className="rounded-lg bg-[#FFF4EC] border border-[#FED7AA] px-3 py-2 flex items-center justify-between">
        <span className="font-bold text-[#0B1B36]">growthjockey.com</span>
        <span className="rounded bg-[#EA580C] text-white text-[10px] font-bold px-2 py-0.5">
          #1
        </span>
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2 text-[#6B7280] flex justify-between">
        <span>Competitor directory</span>
        <span>#2</span>
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2 text-[#6B7280] flex justify-between">
        <span>Industry listing</span>
        <span>#3</span>
      </div>
    </div>
  ),
  step02: (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
      {[
        { tag: 'VC', cap: 'Written by a funding specialist' },
        { tag: 'AI', cap: 'Written by a tech writer' },
        { tag: 'D2C', cap: 'Written by a retail writer' },
      ].map((c) => (
        <div
          key={c.tag}
          className="rounded-xl bg-white border border-slate-200 p-3 flex flex-col gap-1.5"
        >
          <span className="w-fit rounded-full bg-[#FFF4EC] text-[#C2410C] font-bold text-[10px] px-2.5 py-0.5">
            {c.tag}
          </span>
          <p className="font-medium text-[#0B1B36] leading-snug">{c.cap}</p>
        </div>
      ))}
    </div>
  ),
  step03: (
    <div className="rounded-xl bg-white border border-slate-200 p-4">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-3">
        ChatGPT visitors a month, growthjockey.com
      </p>
      <div className="grid grid-cols-2 items-end gap-6 h-24 pt-2">
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-xs font-bold text-[#6B7280] mb-1">108</span>
          <div className="w-14 h-6 rounded-t-md bg-[#CBD5E1]" />
          <span className="text-[10px] text-[#6B7280] mt-1">April 2025</span>
        </div>
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-xs font-bold text-[#EA580C] mb-1">374</span>
          <div className="w-14 h-16 rounded-t-md bg-[#EA580C]" />
          <span className="text-[10px] font-semibold text-[#0B1B36] mt-1">October 2025</span>
        </div>
      </div>
    </div>
  ),
  step04: (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
      {[
        { brand: 'SleepyHug', cat: 'SLEEP' },
        { brand: 'Livguard', cat: 'POWER BACKUP' },
        { brand: 'Femica', cat: 'CLEAN BEAUTY' },
      ].map((b) => (
        <div key={b.brand} className="rounded-xl bg-white border border-slate-200 p-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#C2410C]">
            {b.cat}
          </span>
          <p className="font-display font-bold text-sm text-[#0B1B36] mt-1">{b.brand}</p>
        </div>
      ))}
    </div>
  ),
};

export function GrowthJockeyMeetClientVisual() {
  return (
    <div className="mt-8 rounded-2xl bg-[#F8F7F4] p-6 sm:p-8 flex flex-col items-center border border-slate-200/70">
      <div className="rounded-xl bg-[#0B1B36] text-white px-6 py-4 text-center shadow-sm">
        <p className="font-display font-bold text-base">GrowthJockey</p>
        <p className="text-xs text-white/75 mt-0.5">B2B · venture builder</p>
      </div>
      <div className="w-px h-6 bg-slate-300" />
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C2410C] mb-3">
        D2C BRANDS WE ALSO WROTE FOR
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
        {[
          { name: 'SleepyHug', desc: 'Mattresses and sleep' },
          { name: 'Livguard', desc: 'Inverters and batteries' },
          { name: 'Femica', desc: 'Clean beauty and wellness' },
        ].map((b) => (
          <div
            key={b.name}
            className="rounded-xl bg-white border border-slate-200/80 px-4 py-3.5 text-center shadow-2xs"
          >
            <p className="font-display font-bold text-sm text-[#0B1B36]">{b.name}</p>
            <p className="text-xs text-[#6B7280] mt-0.5">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * KREATR VISUALS
 * ───────────────────────────────────────────────────────────────────────────── */

export function KreatrHeroVisual() {
  const cards = [
    {
      step: '1 · GET SEEN',
      title: 'Instagram and LinkedIn',
      bullets: ['21x Instagram views', '+133% LinkedIn page impressions'],
      cream: false,
    },
    {
      step: '2 · EARN TRUST',
      title: 'Website and blogs',
      bullets: ['Positioning and service pages', 'Blogs built on buyer searches'],
      cream: false,
    },
    {
      step: '3 · START TALKS',
      title: 'Founder LinkedIn',
      bullets: ['Posts written for the founder', '50+ decision-maker conversations'],
      cream: false,
    },
    {
      step: '4 · CLOSE',
      title: 'Sales pipeline',
      bullets: ['50+ sales-qualified leads every quarter'],
      cream: true,
    },
  ];

  return (
    <div className="rounded-2xl sm:rounded-[26px] bg-[#0B1B36] p-5 sm:p-7 text-white shadow-lg">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FDBA74] text-center mb-4">
        THE FUNNEL WE BUILT FROM ZERO
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {cards.map((c) => (
          <div
            key={c.step}
            className={`rounded-xl p-4 flex flex-col gap-2 ${
              c.cream
                ? 'bg-[#FFF4EC] border border-[#FED7AA] text-[#0B1B36]'
                : 'bg-white text-[#0B1B36]'
            }`}
          >
            <span
              className={`text-[10px] font-bold uppercase tracking-wider ${
                c.cream ? 'text-[#EA580C]' : 'text-[#C2410C]'
              }`}
            >
              {c.step}
            </span>
            <p className="font-display font-bold text-sm">{c.title}</p>
            <ul className="space-y-1 text-xs text-[#4B5563]">
              {c.bullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {[
          '50+ SQLs a quarter',
          '116x social interactions',
          'No in-house marketing hire',
        ].map((pill) => (
          <span
            key={pill}
            className="rounded-full bg-white text-[#0B1B36] px-3 py-1 text-[11px] font-semibold"
          >
            {pill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function KreatrLinkedInImpressionsChart() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-white rounded-xl border border-slate-100">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-3">
        LinkedIn page impressions
      </p>
      <div className="grid grid-cols-2 items-end gap-6 h-32 pt-3">
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-xs font-bold text-[#6B7280] mb-1.5">2,551</span>
          <div className="w-14 h-12 rounded-t-md bg-[#CBD5E1]" />
          <span className="text-[11px] text-[#6B7280] mt-2">Before</span>
        </div>
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-xs font-bold text-[#EA580C] mb-1.5">5,960</span>
          <div className="w-14 h-24 rounded-t-md bg-[#EA580C]" />
          <span className="text-[11px] font-semibold text-[#0B1B36] mt-2">After</span>
        </div>
      </div>
    </div>
  );
}

export function KreatrLinkedInEngagementChart() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-white rounded-xl border border-slate-100">
      <div className="flex items-center justify-between text-[11px] text-[#6B7280] mb-2">
        <span className="font-bold uppercase tracking-wider">LinkedIn engagement</span>
        <span className="flex items-center gap-2 text-[10px]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-xs bg-[#CBD5E1]" /> Before
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-xs bg-[#EA580C]" /> After
          </span>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-6 items-end h-32 pt-2">
        <div className="flex flex-col items-center justify-end h-full">
          <div className="flex items-end gap-2 h-24">
            <div className="flex flex-col items-center justify-end h-full">
              <span className="text-[10px] font-bold text-[#6B7280] mb-1">76</span>
              <div className="w-7 h-10 rounded-t bg-[#CBD5E1]" />
            </div>
            <div className="flex flex-col items-center justify-end h-full">
              <span className="text-[10px] font-bold text-[#EA580C] mb-1">154</span>
              <div className="w-7 h-20 rounded-t bg-[#EA580C]" />
            </div>
          </div>
          <span className="text-[11px] font-semibold text-[#0B1B36] mt-2">Reactions +103%</span>
        </div>
        <div className="flex flex-col items-center justify-end h-full">
          <div className="flex items-end gap-2 h-24">
            <div className="flex flex-col items-center justify-end h-full">
              <span className="text-[10px] font-bold text-[#6B7280] mb-1">2</span>
              <div className="w-7 h-3 rounded-t bg-[#CBD5E1]" />
            </div>
            <div className="flex flex-col items-center justify-end h-full">
              <span className="text-[10px] font-bold text-[#EA580C] mb-1">12</span>
              <div className="w-7 h-16 rounded-t bg-[#EA580C]" />
            </div>
          </div>
          <span className="text-[11px] font-semibold text-[#0B1B36] mt-2">Comments +500%</span>
        </div>
      </div>
    </div>
  );
}

export function KreatrInstagramViewsChart() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-white rounded-xl border border-slate-100">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-3">
        Instagram views (indexed)
      </p>
      <div className="grid grid-cols-2 items-end gap-6 h-32 pt-3">
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-xs font-bold text-[#6B7280] mb-1.5">1x</span>
          <div className="w-14 h-4 rounded-t-md bg-[#CBD5E1]" />
          <span className="text-[11px] text-[#6B7280] mt-2">When we started</span>
        </div>
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-xs font-bold text-[#EA580C] mb-1.5">21x</span>
          <div className="w-14 h-24 rounded-t-md bg-[#EA580C]" />
          <span className="text-[11px] font-semibold text-[#0B1B36] mt-2">After one year</span>
        </div>
      </div>
    </div>
  );
}

export function KreatrLeadsByChannelChart() {
  const rows = [
    { label: "Founder's LinkedIn", val: '40%', pct: '40%', highlight: true },
    { label: 'Website and search', val: '35%', pct: '35%', highlight: false },
    { label: 'Instagram', val: '25%', pct: '25%', highlight: false },
  ];
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 bg-white rounded-xl border border-slate-100">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-3">
        Where the sales-qualified leads came from
      </p>
      <div className="space-y-3 my-auto">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[120px_1fr_36px] items-center gap-2 text-xs">
            <span className={r.highlight ? 'font-bold text-[#0B1B36]' : 'text-[#4B5563]'}>
              {r.label}
            </span>
            <div className="h-3.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${r.highlight ? 'bg-[#EA580C]' : 'bg-[#CBD5E1]'}`}
                style={{ width: r.pct }}
              />
            </div>
            <span
              className={`text-right font-bold tabular-nums ${
                r.highlight ? 'text-[#EA580C]' : 'text-[#4B5563]'
              }`}
            >
              {r.val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const KreatrExecutionVisuals = {
  step01: (
    <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2 text-xs">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
        THE BRIEF WE WROTE FOR KREATR
      </p>
      <p>
        <strong className="text-[#0B1B36]">Who buys:</strong> Founders and brand heads
      </p>
      <p>
        <strong className="text-[#0B1B36]">Industries:</strong> Hospitality, F&amp;B, luxury
      </p>
      <p>
        <strong className="text-[#0B1B36]">Why Kreatr:</strong> Every touchpoint, one studio
      </p>
      <p className="font-semibold text-[#EA580C]">Measured by: SQLs each quarter</p>
    </div>
  ),
  step02: (
    <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1.5 text-xs">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280] mb-1">
        SEARCHES WHERE KREATR RANKED
      </p>
      {[
        { kw: 'luxury branding agency bangalore', rank: '#3', orange: true },
        { kw: 'hotel branding agency india', rank: '#5', orange: false },
        { kw: 'restaurant branding ideas', rank: '#4', orange: false },
        { kw: 'premium packaging design', rank: '#7', orange: false },
      ].map((r) => (
        <div key={r.kw} className="flex items-center justify-between gap-2">
          <span className="text-[#0B1B36]">{r.kw}</span>
          <span
            className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
              r.orange ? 'bg-[#FFF4EC] text-[#EA580C]' : 'bg-slate-100 text-[#4B5563]'
            }`}
          >
            {r.rank}
          </span>
        </div>
      ))}
    </div>
  ),
  step03: (
    <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2 text-xs">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
        POSTS WE WROTE FOR THE FOUNDER
      </p>
      <p className="text-[#0B1B36]">&ldquo;What a hotel&apos;s brand says before check-in&rdquo;</p>
      <p className="text-[#0B1B36]">&ldquo;Packaging that earns a premium price&rdquo;</p>
      <p className="text-[#0B1B36]">&ldquo;Why we turned down a logo-only brief&rdquo;</p>
      <p className="font-semibold text-[#EA580C] pt-1">Decision-maker conversations · 50+</p>
    </div>
  ),
  step04: (
    <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3 text-xs">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
        WHAT WENT ON INSTAGRAM
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {[
          { tag: 'PROJECT', body: 'A hotel identity, start to finish' },
          { tag: 'PROCESS', body: 'How the packaging got made' },
          { tag: 'MOMENT', body: 'A post for a trending day' },
        ].map((t) => (
          <div key={t.tag} className="rounded-lg bg-[#F8F7F4] p-2.5 border border-slate-200/70">
            <span className="text-[9px] font-bold text-[#C2410C]">{t.tag}</span>
            <p className="text-[11px] text-[#0B1B36] mt-0.5 leading-snug">{t.body}</p>
          </div>
        ))}
      </div>
      <span className="inline-block rounded-full bg-[#FFF4EC] text-[#EA580C] font-bold text-[11px] px-3 py-1">
        21x views in one year
      </span>
    </div>
  ),
  step05: (
    <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2 text-xs">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
        HOW WE KEPT IT ON TRACK
      </p>
      <p className="text-[#0B1B36]">1. Weekly sync with the founders</p>
      <p className="text-[#0B1B36]">2. Monthly review of every channel</p>
      <p className="font-semibold text-[#EA580C]">3. Effort moved to what brought leads</p>
    </div>
  ),
};
