export interface ComparisonRow {
  label: string;
  wh: string;
  comp: string;
}

export interface ComparisonCategoryGroup {
  id: string;
  title: string;
  rows: ComparisonRow[];
}

export interface ComparePageData {
  slug: string;
  name: string;
  shortName: string;
  badgeLetter: string;
  badgeColor: string;
  hubCategory: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroHighlight: string;
  heroContext: string;
  heroButtonLabel: string;
  handwrittenNote: string;
  comparingLabel: string;
  sideBySide: {
    eyebrow: string;
    title: string;
    subheadline: string;
    categories: ComparisonCategoryGroup[];
  };
  difference: {
    eyebrow: string;
    heading: string;
    context: string;
  };
  results: {
    eyebrow: string;
    heading: string;
    context: string;
    ctaLabel: string;
  };
  customerStory: {
    eyebrow: string;
    heading: string;
  };
  otherComparisons: {
    eyebrow: string;
    heading: string;
    context: string;
  };
  finalCta: {
    heading: string;
    context: string;
    ctaLabel: string;
  };
}

export const COMPARE_PAGES: ComparePageData[] = [
  {
    slug: 'in-house',
    name: 'In-House Team',
    shortName: 'In-house',
    badgeLetter: 'IH',
    badgeColor: 'bg-[#022150] text-white',
    hubCategory: 'In-House & Freelance',
    metaTitle: "WrittenlyHub vs. In-House Team: What's The Better Decision?",
    metaDescription:
      'Hiring in-house means a salary, tools and weeks of search for every channel. WrittenlyHub gives you the whole team with 7 years of experience. Compare both.',
    heroTitle: 'WrittenlyHub vs.',
    heroHighlight: 'In-house team',
    heroContext:
      'In-house, every channel needs its own hire, training, and management. WrittenlyHub gives you the whole team from day one, with results you can judge in 3 months.',
    heroButtonLabel: 'Talk to an expert',
    handwrittenNote: 'We get booked fast🔥',
    comparingLabel: 'In-house team',
    sideBySide: {
      eyebrow: 'SIDE BY SIDE',
      title: 'WrittenlyHub vs. In-house',
      subheadline:
        'What an in-house team costs you in pay, software, and time, set against one WrittenlyHub plan.',
      categories: [
        {
          id: 'fit',
          title: 'A. Fit',
          rows: [
            {
              label: 'Suited when',
              wh: 'Brands that want organic to drive sales: found on Google, recommended by AI, and trusted in the communities where buyers decide',
              comp: "You're still finding product-market fit, run one main channel, or already have specialists on payroll",
            },
            {
              label: 'Time to get started',
              wh: 'Your full team is in place from day one. No hiring',
              comp: 'About 5-8 weeks to fill and train each role, longer for senior hires, then ramp-up',
            },
          ],
        },
        {
          id: 'channels',
          title: 'B. Channels under one roof',
          rows: [
            {
              label: 'SEO',
              wh: '✓ Rank for the searches that bring buyers. Strategy, technical fixes, content and links, tracked to sign-ups',
              comp: '⛔ A dedicated SEO specialist, plus paid tools like Semrush or Ahrefs',
            },
            {
              label: 'AI Search (AEO/GEO)',
              wh: '✓ Get recommended in ChatGPT, Gemini, Perplexity and AI Overviews. Visibility audit, pages AI can quote, citations, tracked every month',
              comp: '❌ A newer skill few teams have yet: only 1 in 3 marketers feel confident in GEO',
            },
            {
              label: 'Reddit and communities',
              wh: '✓ Become the brand people recommend in communities. End-to-end Reddit and forum marketing, from first thread to follow-up',
              comp: "❌ Not usually staffed in-house, and needs someone who knows each community's rules",
            },
            {
              label: 'Social media',
              wh: '✓ Build brand, reputation and leads on social. End-to-end LinkedIn and Instagram, including founder-led posts',
              comp: '✓ Often handled in-house, though one person can rarely manage strategy, posting and community',
            },
            {
              label: 'Website copy and design',
              wh: '✓ Turn visits into sign-ups. Copy for every page that sells, from homepage to landing pages, plus page restructures',
              comp: '⛔ Means recruiting a conversion copywriter and a web designer, or managing freelancers for both',
            },
            {
              label: 'Blogs and long-form',
              wh: '✓ Content that ranks and converts. Blogs, guides, comparison and use-case pages, each tied to a search and a sale, with unlimited revisions',
              comp: "✓ Often your marketer's first job, squeezed in alongside everything else",
            },
          ],
        },
        {
          id: 'team',
          title: 'C. Who does the work',
          rows: [
            {
              label: 'Day-to-day team',
              wh: 'A dedicated team: project manager, client relations lead, content and marketing manager, and a specialist for each channel',
              comp: 'A hire per channel or stretched generalists, with about 1 in 4 to replace each year',
            },
            {
              label: 'Who writes',
              wh: 'In-house specialists who know your category',
              comp: 'Your own hired team, already familiar with the product and company',
            },
          ],
        },
        {
          id: 'results',
          title: 'D. Results',
          rows: [
            {
              label: 'Channels working together',
              wh: 'SEO, AI search, Reddit, social and your site run from one plan, so each channel feeds the next',
              comp: 'One campaign at a time, as bandwidth allows, so channels rarely connect',
            },
            {
              label: 'Time to first results',
              wh: 'Results you can judge within the 3-month pilot, built on playbooks already working for other brands',
              comp: 'Takes longer while your team learns the technical side of SEO, AI search and communities on the job',
            },
            {
              label: 'Proven AI search results',
              wh: "• 1.3M views in Google's AI answers\n• 100K+ daily AI mentions\n• 55K+ sign-ups from AI assistants\n• #1 average AI rank for 7 out of 10 brands\n• Organic brings 60%+ revenue for 2 out of 3 clients",
              comp: 'Depends entirely on the experience and skills of the people you hire',
            },
          ],
        },
        {
          id: 'reporting',
          title: 'E. Reporting',
          rows: [
            {
              label: 'What you see',
              wh: 'Sign-ups, leads and pipeline first, then the rankings, AI mentions and traffic behind them',
              comp: 'Depends on the tools you pay for and the time your team has to build reports',
            },
            {
              label: 'AI visibility tracked',
              wh: 'ChatGPT, Gemini, Perplexity and Google AI Overviews, every month',
              comp: 'Rarely tracked: only 29% of marketers measure AI visibility today',
            },
            {
              label: 'How often',
              wh: 'Live dashboards built for you in Looker Studio, a detailed monthly analysis and a weekly sync',
              comp: 'A set weekly or monthly report, which slips when other work piles up',
            },
          ],
        },
        {
          id: 'pricing',
          title: 'F. Pricing and contract',
          rows: [
            {
              label: 'Starting price',
              wh: 'From $1,000 a month for end-to-end management. Price grows with the channels you add and how fast you want to grow',
              comp: 'A salary for each specialist. An SEO specialist (or basic team) alone averages about $86,000 a year in base pay',
            },
            {
              label: 'What the price covers',
              wh: 'Strategy, execution and reporting across every channel you pick',
              comp: 'Salaries only. Benefits, tools, training and recruiting cost extra.',
            },
            {
              label: 'Commitment',
              wh: "3-month pilot, then a monthly retainer with 1 month's notice",
              comp: 'Permanent hires, so changing channels means hiring or letting people go',
            },
            {
              label: 'You own all content',
              wh: 'You own everything we create',
              comp: 'Yours by default, since your own employees create it',
            },
          ],
        },
      ],
    },
    difference: {
      eyebrow: 'THE DIFFERENCE',
      heading: 'Stop searching for the marketer who can do it all',
      context:
        'Ranking on Google, getting cited by ChatGPT, and earning trust on Reddit take different skills. WrittenlyHub gives you a specialist for each, with tools and training already paid for, in one full funnel organic plan.',
    },
    results: {
      eyebrow: 'CLIENT RESULTS',
      heading: 'What our clients have to show for it',
      context: 'B2B to D2C brands building organic authority, AI citations, and omnichannel presence.',
      ctaLabel: 'See all case studies',
    },
    customerStory: {
      eyebrow: 'GROWTH YOU CAN VERIFY',
      heading: 'Ask any client',
    },
    otherComparisons: {
      eyebrow: 'STILL COMPARING?',
      heading: "Compare us with any agency you're considering",
      context: 'Pick an agency/option to see it side by side with WrittenlyHub.',
    },
    finalCta: {
      heading: 'Make your next hire a team that knows every channel',
      context:
        "We'll check how you show up on Google, in AI answers, on social and in communities, then show you what's costing you buyers.",
      ctaLabel: 'Talk to an expert',
    },
  },

  {
    slug: 'traditional-seo-agencies',
    name: 'Traditional SEO Agencies',
    shortName: 'Traditional SEO agencies',
    badgeLetter: 'SEO',
    badgeColor: 'bg-[#0ea5e9] text-white',
    hubCategory: 'SEO & Content Agencies',
    metaTitle: 'WrittenlyHub vs Traditional SEO Agencies: Which Grows Sales?',
    metaDescription:
      'WrittenlyHub works where your buyers now compare brands: Google, ChatGPT and Reddit. A traditional SEO plan is built for Google. How the two compare.',
    heroTitle: 'WrittenlyHub vs.',
    heroHighlight: 'Traditional SEO agencies',
    heroContext:
      'Hire an SEO agency to move up Google. Hire WrittenlyHub to turn Google, AI answers, and communities into a channel that sells.',
    heroButtonLabel: 'Talk to an expert',
    handwrittenNote: 'We get booked fast🔥',
    comparingLabel: 'Traditional SEO agency',
    sideBySide: {
      eyebrow: 'SIDE BY SIDE',
      title: 'WrittenlyHub vs. Traditional SEO agencies',
      subheadline:
        'A keyword plan for Google against one uniform plan for Google, AI answers and communities. Compared on what drives sales.',
      categories: [
        {
          id: 'fit',
          title: 'A. Fit',
          rows: [
            {
              label: 'Built for',
              wh: 'Brands that want organic to drive sales: found on Google, recommended by AI and trusted in the communities where buyers decide',
              comp: 'Businesses that already know their keywords and want a team to move them up Google, month after month',
            },
            {
              label: 'Industries with proven results',
              wh: 'B2B, B2C and D2C brands across healthcare and healthtech, finance and fintech, SaaS and software, edtech, lifestyle and F&B',
              comp: 'Ecommerce, healthcare, finance, education and local businesses, but often on the same keyword plans',
            },
            {
              label: 'Regions served',
              wh: 'US, UK, India and the Middle East',
              comp: 'You have to find local SEO agencies generally',
            },
            {
              label: 'Best fit if you need',
              wh: 'Organic to become a sales channel, with sign-ups and pipeline you can count',
              comp: 'More keywords ranking, a technical cleanup or a Google penalty fixed',
            },
          ],
        },
        {
          id: 'channels',
          title: 'B. Channels under one roof',
          rows: [
            {
              label: 'SEO',
              wh: '✓ Rank for the searches that bring buyers. Strategy, technical fixes, content and links, tracked to sign-ups',
              comp: '✓ Strong on keywords, technical fixes and links, but sized by keyword count',
            },
            {
              label: 'AI search (AEO/GEO)',
              wh: '✓ Get recommended in ChatGPT, Gemini, Perplexity and AI Overviews. Visibility audit, pages AI can quote, citations, tracked every month',
              comp: '✓ Schema, FAQs and SEO-friendly content - often as one item in a plan',
            },
            {
              label: 'Social media',
              wh: '✓ Build brand, reputation and leads on social. End-to-end LinkedIn and Instagram, including founder-led posts',
              comp: 'Profile setup and bookmarking on some plans; account management is usually separate',
            },
            {
              label: 'Reddit and communities',
              wh: '✓ Become the brand people recommend in communities. End-to-end Reddit and forum marketing, from first thread to follow-up.',
              comp: 'Forum posts on some plans, counted as link building',
            },
            {
              label: 'Website copy and design',
              wh: '✓ Turn visits into sign-ups. Copy for every page that sells, from homepage to landing pages, plus page restructures.',
              comp: 'Titles, metas and headings for a set number of pages; landing pages often need a higher plan',
            },
            {
              label: 'Blogs and long-form',
              wh: '✓ Content that ranks and converts. Blogs, guides, comparison and use-case pages, each tied to a search and a sale, with unlimited revisions',
              comp: '✓ A set number of articles, often 1 to 4 a month on smaller plans',
            },
          ],
        },
        {
          id: 'team',
          title: 'C. Who does the work',
          rows: [
            {
              label: 'Day-to-day team',
              wh: 'A dedicated team: project manager, client relations lead, content and marketing manager, and a specialist for each channel',
              comp: 'An account manager, an SEO strategist and a writer',
            },
            {
              label: 'Who writes',
              wh: 'In-house specialists who know your category',
              comp: 'In-house or outsourced, depending on the agency',
            },
          ],
        },
        {
          id: 'results',
          title: 'D. Results',
          rows: [
            {
              label: 'Proven organic growth',
              wh: '• 3M+ organic visits a month at peak, across three brands\n• 100M+ Google impressions, across three brands\n• 2.5x to 25x organic traffic, across three brands',
              comp: '• Higher keyword rankings\n• Traffic growth, mostly from Google',
            },
            {
              label: 'Proven AI search results',
              wh: "• 1.3M views in Google's AI answers\n• 100K+ daily AI mentions\n• 55K+ sign-ups from AI assistants\n• #1 average AI rank for 7 out of 10 brands",
              comp: 'AI Overview and ChatGPT gains, shown by some larger agencies',
            },
            {
              label: 'Proven business results',
              wh: '• Organic brings 60%+ revenue for 2 out of 3 clients\n• +70% bookings (healthcare)\n• +35% sign-ups (nonprofit tech)\n• 490 leads (venture builder)',
              comp: 'Leads or sales in some case studies, usually reported after rankings and traffic',
            },
          ],
        },
        {
          id: 'reporting',
          title: 'E. Reporting',
          rows: [
            {
              label: 'What you see',
              wh: 'Sign-ups, leads and pipeline first, then the rankings, AI mentions and traffic behind them',
              comp: 'Keyword ranks and traffic first. Some add leads',
            },
            {
              label: 'AI visibility tracked',
              wh: 'ChatGPT, Gemini, Perplexity and Google AI Overviews, every month',
              comp: 'Offered by some, often on higher plans',
            },
            {
              label: 'How often',
              wh: 'Live dashboards built for you in Looker Studio, a detailed monthly analysis and a weekly sync',
              comp: 'A monthly report, dashboards and review calls can cost a higher plan',
            },
          ],
        },
        {
          id: 'pricing',
          title: 'F. Pricing and terms',
          rows: [
            {
              label: 'Starting price',
              wh: 'From $1,000 a month for end-to-end management. Price grows with the channels you add and how fast you want to grow',
              comp: 'Keyword packages from about $120 a month in India. Agency retainers average about $3,200 a month worldwide, for SEO alone',
            },
            {
              label: 'What the price covers',
              wh: 'Strategy, execution and reporting across every channel you pick',
              comp: 'A set number of keywords, pages, articles and links',
            },
            {
              label: 'Commitment',
              wh: "A 3-month pilot, then a monthly retainer with 1 month's notice",
              comp: 'Varies by agency',
            },
            {
              label: 'You own all content',
              wh: 'You own everything we create',
              comp: 'Depends on the contract',
            },
          ],
        },
      ],
    },
    difference: {
      eyebrow: 'THE DIFFERENCE',
      heading: 'The same brand on Google, ChatGPT and Reddit',
      context:
        'Traditional SEO agencies optimize your site for Google. WrittenlyHub runs SEO, AI search, Reddit and social as one plan, with one team, and reports every channel in sign-ups and leads.',
    },
    results: {
      eyebrow: 'CLIENT RESULTS',
      heading: 'What our clients have to show for it',
      context:
        'From healthcare to nonprofit tech, every result here is counted in bookings, sign-ups and leads.',
      ctaLabel: 'See all case studies',
    },
    customerStory: {
      eyebrow: 'GROWTH YOU CAN VERIFY',
      heading: 'Ask any client',
    },
    otherComparisons: {
      eyebrow: 'STILL COMPARING?',
      heading: "Compare us with any agency you're considering",
      context: 'Pick an agency/option to see it side by side with WrittenlyHub.',
    },
    finalCta: {
      heading: 'Your rankings look good. Does your pipeline?',
      context:
        "We'll show you where buyers find your competitors instead of you: in AI answers, search, Reddit threads, and LinkedIn feeds.",
      ctaLabel: 'Talk to an expert',
    },
  },

  {
    slug: 'upwork',
    name: 'Upwork',
    shortName: 'Upwork',
    badgeLetter: 'UP',
    badgeColor: 'bg-[#14a800] text-white',
    hubCategory: 'In-House & Freelance',
    metaTitle: 'WrittenlyHub vs Upwork: One Team or Many Freelancers?',
    metaDescription:
      'WrittenlyHub is a growth partner with one plan for every organic channel. On Upwork, you hire, brief and manage each freelancer yourself. Compare both options.',
    heroTitle: 'WrittenlyHub vs.',
    heroHighlight: 'Upwork',
    heroContext:
      'Upwork finds you people for single tasks. WrittenlyHub build full-funnel organic marketing strategies to grow your business and revenue.',
    heroButtonLabel: 'Talk to an expert',
    handwrittenNote: 'We get booked fast 🔥',
    comparingLabel: 'Upwork',
    sideBySide: {
      eyebrow: 'SIDE BY SIDE',
      title: 'WrittenlyHub vs. Upwork',
      subheadline:
        'Hiring freelancers or hiring a team? Compare speed, skills, strategy, reporting and actual costs.',
      categories: [
        {
          id: 'fit',
          title: 'A. Fit',
          rows: [
            {
              label: 'Built for',
              wh: 'Brands that want organic to drive sales: found on Google, recommended by AI and trusted in the communities where buyers decide',
              comp: 'Businesses and solopreneurs that want to find, hire and pay freelancers for set tasks',
            },
            {
              label: 'Industries with proven results',
              wh: 'B2B, B2C and D2C brands across healthcare and healthtech, finance and fintech, SaaS and software, edtech, lifestyle and F&B',
              comp: 'Freelancers across 10,000+ skills. Industry results depend on who you hire',
            },
            {
              label: 'Regions served',
              wh: 'US, UK, India and the Middle East',
              comp: 'Clients and freelancers worldwide; you can filter talent by location',
            },
            {
              label: 'Best fit if you need',
              wh: 'Organic to become a sales channel, with sign-ups and pipeline you can count',
              comp: 'A specific task done by a specialist you choose and manage',
            },
          ],
        },
        {
          id: 'channels',
          title: 'B. Channels under one roof',
          rows: [
            {
              label: 'SEO',
              wh: '✓ Rank for the searches that bring buyers. Strategy, technical fixes, content and links, tracked to sign-ups',
              comp: '✓ Hire help for audits, fixes or links, often as separate hires',
            },
            {
              label: 'AI search (AEO/GEO)',
              wh: '✓ Get recommended in ChatGPT, Gemini, Perplexity and AI Overviews. Visibility audit, pages AI can quote, citations, tracked every month',
              comp: 'Freelancers who list AEO or GEO skills; scope and tracking are set per contract',
            },
            {
              label: 'Social media',
              wh: '✓ Build brand, reputation and leads on social. End-to-end LinkedIn and Instagram, including founder-led posts',
              comp: 'A social media manager on its own contract, apart from SEO',
            },
            {
              label: 'Reddit and communities',
              wh: '✓ Become the brand people recommend in communities. End-to-end Reddit and forum marketing, from first thread to follow-up.',
              comp: "Freelancers post and comment for you; you handle the risk if a post breaks a subreddit's rules",
            },
            {
              label: 'Website copy and design',
              wh: '✓ Turn visits into sign-ups. Copy for every page that sells, from homepage to landing pages, plus page restructures.',
              comp: 'A copywriter and a designer on two contracts; you brief both and join up the work',
            },
            {
              label: 'Blogs and long-form',
              wh: '✓ Content that ranks and converts. Blogs, guides, comparison and use-case pages, each tied to a search and a sale, with unlimited revisions',
              comp: '✓ Blog writers at a median of $25 to $100 an hour; briefs, edits and publishing stay with you',
            },
            {
              label: 'Who ties the channel together',
              wh: 'Your strategist, in one monthly plan',
              comp: '❌ You do',
            },
          ],
        },
        {
          id: 'team',
          title: 'C. Who does the work',
          rows: [
            {
              label: 'Day-to-day team',
              wh: 'A dedicated team: project manager, client relations lead, content and marketing manager, and a specialist for each channel',
              comp: 'One freelancer or agency per contract; you coordinate them',
            },
            {
              label: 'Who writes',
              wh: 'In-house specialists who know your category',
              comp: 'The freelancer you pick; vetted talent needs the Business Plus plan',
            },
            {
              label: 'If someone leaves',
              wh: 'The pod covers it; your plan and history stay',
              comp: '❌ You start again: a new search, a new contract and, on the Basic plan, a new contract fee',
            },
          ],
        },
        {
          id: 'results',
          title: 'D. Results',
          rows: [
            {
              label: 'Client rating (Trustpilot)',
              wh: '4.3',
              comp: '4.2',
            },
            {
              label: 'Brands',
              wh: 'Apollo 24/7, upGrad, Fi Money, CoinDCX, GrowthJockey, RallyUp, Everhope',
              comp: 'Each freelancer shows their own portfolio and job history',
            },
            {
              label: 'Proven AI search results',
              wh: "• 1.3M views in Google's AI answers\n• 100K+ daily AI mentions\n• 55K+ sign-ups from AI assistants\n• #1 average AI rank for 7 out of 10 brands\n• Organic brings 60%+ revenue for 2 out of 3 clients",
              comp: 'Not published at platform level; depends on the freelancer',
            },
          ],
        },
        {
          id: 'reporting',
          title: 'E. Reporting',
          rows: [
            {
              label: 'What you see',
              wh: 'Sign-ups, leads and pipeline first, then the rankings, AI mentions and traffic behind them',
              comp: 'Hours, spend and work logs; marketing results only if each freelancer reports them',
            },
            {
              label: 'AI visibility tracked',
              wh: 'ChatGPT, Gemini, Perplexity and Google AI Overviews, every month',
              comp: 'Only if you hire someone to track it',
            },
            {
              label: 'How often',
              wh: 'Live dashboards built for you in Looker Studio, a detailed monthly analysis and a weekly sync',
              comp: 'As agreed with each freelancer',
            },
          ],
        },
        {
          id: 'pricing',
          title: 'F. Pricing and terms',
          rows: [
            {
              label: 'Starting price',
              wh: 'From $1,000 a month for end-to-end management. Price grows with the channels you add and how fast you want to grow',
              comp: 'Free to post a job. Each channel is a separate hire at its own rate, plus fees. Rates can range from $3,000 to 5,000 for all channels and end-to-end management.',
            },
            {
              label: 'Fees on top',
              wh: 'None',
              comp: 'Up to 7.99% on every payment, plus $0.99 to $14.99 for each new contract',
            },
            {
              label: 'Commitment',
              wh: "A 3-month pilot, then a monthly retainer with 1 month's notice",
              comp: 'None. You pay per contract',
            },
            {
              label: 'You own all content',
              wh: 'You own everything we create',
              comp: 'Yes, after full payment, unless agreed otherwise',
            },
          ],
        },
      ],
    },
    difference: {
      eyebrow: 'THE DIFFERENCE',
      heading: 'How the two work',
      context:
        'Upwork gives you access to freelancers and the tools to hire and pay them. WrittenlyHub gives you a strategy, the team to run it and a monthly report on sign-ups and leads.',
    },
    results: {
      eyebrow: 'CLIENT RESULTS',
      heading: 'What our clients have to show for it',
      context: 'B2B to D2C brands building organic authority, AI citations, and omnichannel presence.',
      ctaLabel: 'See all case studies',
    },
    customerStory: {
      eyebrow: 'GROWTH YOU CAN VERIFY',
      heading: 'Ask any client',
    },
    otherComparisons: {
      eyebrow: 'STILL COMPARING?',
      heading: "Compare us with any agency you're considering",
      context: 'Pick an agency/option to see it side by side with WrittenlyHub.',
    },
    finalCta: {
      heading: 'Ready to stop managing freelancers?',
      context:
        "We'll check how you show up on Google, in AI answers, on social and in communities, then show you what's costing you buyers.",
      ctaLabel: 'Talk to an expert',
    },
  },

  {
    slug: 'social-panga',
    name: 'Social Panga',
    shortName: 'Social Panga',
    badgeLetter: 'SP',
    badgeColor: 'bg-[#f59e0b] text-white',
    hubCategory: 'Creative & Digital Agencies',
    metaTitle: 'WrittenlyHub vs Social Panga: Which Agency Should You Pick?',
    metaDescription:
      'Social Panga reports impressions and engagement. WrittenlyHub runs full-funnel organic marketing measured in sign-ups and revenue. See the comparison.',
    heroTitle: 'WrittenlyHub vs.',
    heroHighlight: 'Social Panga',
    heroContext:
      'Social Panga gets your brand seen on social. WrittenlyHub targets an omnichannel approach focusing on search + LLMs + socials + communities.',
    heroButtonLabel: 'Talk to an expert',
    handwrittenNote: 'We get booked fast🔥',
    comparingLabel: 'Social Panga',
    sideBySide: {
      eyebrow: 'SIDE BY SIDE',
      title: 'WrittenlyHub vs. Social Panga',
      subheadline:
        'Where a social-first agency stops and full-funnel organic marketing starts, row by row.',
      categories: [
        {
          id: 'fit',
          title: 'A. Fit',
          rows: [
            {
              label: 'Built for',
              wh: 'Brands that want organic to drive sales: found on Google, recommended by AI and trusted in the communities where buyers decide',
              comp: 'Consumer brands that want big social campaigns, influencer pushes and ad films',
            },
            {
              label: 'Industries with proven results',
              wh: 'B2B, B2C and D2C brands across healthcare and healthtech, finance and fintech, SaaS and software, edtech, lifestyle and F&B',
              comp: 'Consumer goods and food, retail and e-commerce, healthcare, finance, real estate and travel',
            },
            {
              label: 'Regions served',
              wh: 'US, UK, India and the Middle East',
              comp: 'India and the UAE',
            },
          ],
        },
        {
          id: 'channels',
          title: 'B. Channels under one roof',
          rows: [
            {
              label: 'SEO',
              wh: '✓ Rank for the searches that bring buyers. Strategy, technical fixes, content and links, tracked to sign-ups',
              comp: '✓ Offered within its Analytics & SEO service',
            },
            {
              label: 'AI Search (AEO/GEO)',
              wh: '✓ Get recommended in ChatGPT, Gemini, Perplexity and AI Overviews. Visibility audit, pages AI can quote, citations, tracked every month',
              comp: '❌ Not offered',
            },
            {
              label: 'Reddit and communities',
              wh: '✓ Become the brand people recommend in communities. End-to-end Reddit and forum marketing, from first thread to follow-up',
              comp: '❌ Not offered',
            },
            {
              label: 'Social media',
              wh: '✓ Build brand, reputation and leads on social. End-to-end LinkedIn and Instagram, including founder-led posts',
              comp: '✓ Social campaigns, influencer management and in-house video production',
            },
            {
              label: 'Website copy and design',
              wh: '✓ Turn visits into sign-ups. Copy for every page that sells, from homepage to landing pages, plus page restructures',
              comp: '⛔ Website and app UI/UX design, with no conversion copy listed',
            },
            {
              label: 'Blogs and long-form',
              wh: '✓ Content that ranks and converts. Blogs, guides, comparison and use-case pages, each tied to a search and a sale, with unlimited revisions',
              comp: '❌ Not offered',
            },
          ],
        },
        {
          id: 'team',
          title: 'C. Who does the work',
          rows: [
            {
              label: 'Day-to-day team',
              wh: 'A dedicated team: project manager, client relations lead, content and marketing manager, and a specialist for each channel',
              comp: 'A brand solutions team, backed by copy, art, strategy and an in-house video studio',
            },
            {
              label: 'Who writes',
              wh: 'In-house specialists who know your category',
              comp: 'In-house copywriters within its creative team',
            },
          ],
        },
        {
          id: 'proof',
          title: 'D. Proof',
          rows: [
            {
              label: 'Brands',
              wh: 'Apollo 24/7, upGrad, Fi Money, CoinDCX, GrowthJockey, RallyUp, Everhope',
              comp: 'KitKat, Flipkart, Amazon, Myntra, Titan, Mamaearth, Manipal Hospitals',
            },
            {
              label: 'Client rating',
              wh: '4.3',
              comp: 'No reviews',
            },
            {
              label: 'Proven AI search results',
              wh: "• 1.3M views in Google's AI answers\n• 100K+ daily AI mentions\n• 55K+ sign-ups from AI assistants\n• #1 average AI rank for 7 out of 10 brands\n• Organic brings 60%+ revenue for 2 out of 3 clients",
              comp: '❌ None published',
            },
          ],
        },
        {
          id: 'reporting',
          title: 'E. Reporting',
          rows: [
            {
              label: 'What you see',
              wh: 'Sign-ups, leads and pipeline first, then the rankings, AI mentions and traffic behind them',
              comp: 'Not published',
            },
            {
              label: 'AI visibility tracked',
              wh: 'ChatGPT, Gemini, Perplexity and Google AI Overviews, every month',
              comp: '❌ Not mentioned in their services',
            },
            {
              label: 'How often',
              wh: 'Live dashboards built for you in Looker Studio, a detailed monthly analysis and a weekly sync',
              comp: 'Not published',
            },
          ],
        },
        {
          id: 'pricing',
          title: 'F. Pricing and contract',
          rows: [
            {
              label: 'Starting price',
              wh: 'From $1,000 a month for end-to-end management. Price grows with the channels you add and how fast you want to grow',
              comp: 'Not published. Proposal on request',
            },
            {
              label: 'Minimum commitment',
              wh: 'Strategy, execution and reporting across every channel you pick',
              comp: 'Not published',
            },
            {
              label: 'Notice to leave',
              wh: "3-month pilot, then a monthly retainer with 1 month's notice",
              comp: 'Not published',
            },
            {
              label: 'You own all content',
              wh: 'You own everything we create',
              comp: 'Not published',
            },
          ],
        },
      ],
    },
    difference: {
      eyebrow: 'THE DIFFERENCE',
      heading: 'Organic growth that shows up in your sales numbers',
      context:
        'Social Panga is for creative moments: campaigns, influencers and video. WrittenlyHub runs the channels buyers check before they buy, from Google and AI answers to Reddit and social - the focus is on revenue growth.',
    },
    results: {
      eyebrow: 'CLIENT RESULTS',
      heading: 'What our clients have to show for it',
      context: 'B2B to D2C brands building organic authority, AI citations, and omnichannel presence.',
      ctaLabel: 'See all case studies',
    },
    customerStory: {
      eyebrow: 'GROWTH YOU CAN VERIFY',
      heading: 'Ask any client',
    },
    otherComparisons: {
      eyebrow: 'STILL COMPARING?',
      heading: "Compare us with any agency you're considering",
      context: 'Pick an agency to see it side by side with WrittenlyHub.',
    },
    finalCta: {
      heading: 'Get a growth plan built around sales, not impressions',
      context:
        "We'll check how you show up on Google, in AI answers, on social and in communities, then show you what's costing you buyers.",
      ctaLabel: 'Talk to an expert',
    },
  },

  {
    slug: 'pepper-content',
    name: 'Pepper Content',
    shortName: 'Pepper',
    badgeLetter: 'P',
    badgeColor: 'bg-[#5a5ce6] text-white',
    hubCategory: 'Content Platforms',
    metaTitle: 'WrittenlyHub vs Pepper Content: Which Agency Should You Pick?',
    metaDescription:
      'WrittenlyHub is a full-funnel organic marketing agency with 7+ years of experience. Pepper sells 12-month AI growth contracts. See the full comparison.',
    heroTitle: 'WrittenlyHub vs.',
    heroHighlight: 'Pepper Content',
    heroContext:
      'Pepper signs enterprises up for 12 months. WrittenlyHub runs full-funnel organic marketing and lets you judge the results in 3.',
    heroButtonLabel: 'Talk to an expert',
    handwrittenNote: 'We get booked fast🔥',
    comparingLabel: 'Pepper Content',
    sideBySide: {
      eyebrow: 'SIDE BY SIDE',
      title: 'WrittenlyHub vs. Pepper',
      subheadline:
        'Fit, proof, channels, team, reporting and contract terms. Every aspect a marketing head checks before signing an agency.',
      categories: [
        {
          id: 'fit',
          title: 'A. Fit',
          rows: [
            {
              label: 'Built for',
              wh: 'Brands that want organic to drive sales: found on Google, recommended by AI and trusted in the communities where buyers decide',
              comp: 'Enterprise-led brands with in-house marketing teams looking for freelance writers',
            },
            {
              label: 'Industries with proven results',
              wh: 'B2B, B2C and D2C brands across healthcare and healthtech, finance and fintech, SaaS and software, edtech, lifestyle and F&B',
              comp: 'B2B software and services, banking and insurance, retail and consumer goods',
            },
            {
              label: 'Regions served',
              wh: 'US, UK, India and the Middle East',
              comp: 'Mainly the US and India',
            },
          ],
        },
        {
          id: 'channels',
          title: 'B. Channels under one roof',
          rows: [
            {
              label: 'SEO',
              wh: '✓ Rank for the searches that bring buyers. Strategy, technical fixes, content and links, tracked to sign-ups',
              comp: '✓ Technical SEO, content and link building',
            },
            {
              label: 'AI Search (AEO/GEO)',
              wh: '✓ Get recommended in ChatGPT, Gemini, Perplexity and AI Overviews. Visibility audit, pages AI can quote, citations, tracked every month',
              comp: '✓ Pages optimized for AI answers, tracked by its own software',
            },
            {
              label: 'Reddit and communities',
              wh: '✓ Become the brand people recommend in communities. End-to-end Reddit and forum marketing, from first thread to follow-up',
              comp: '✓ Reddit replies, thread research and moderator outreach',
            },
            {
              label: 'Social media',
              wh: '✓ Build brand, reputation and leads on social. End-to-end LinkedIn and Instagram, including founder-led posts',
              comp: '❌ LinkedIn and YouTube named as channels, with no service described',
            },
            {
              label: 'Website copy and design',
              wh: '✓ Turn visits into sign-ups. Copy for every page that sells, from homepage to landing pages, plus page restructures',
              comp: '⛔ Pages optimized for search and AI, with no conversion copy or design listed',
            },
            {
              label: 'Blogs and long-form',
              wh: '✓ Content that ranks and converts. Blogs, guides, comparison and use-case pages, each tied to a search and a sale, with unlimited revisions',
              comp: '✓ Content strategy and production, with writers from its marketplace',
            },
          ],
        },
        {
          id: 'team',
          title: 'C. Who does the work',
          rows: [
            {
              label: 'Day-to-day team',
              wh: 'A dedicated team: project manager, client relations lead, content and marketing manager, and a specialist for each channel',
              comp: 'A strategist who owns the KPIs, plus writers and editors',
            },
            {
              label: 'Who writes',
              wh: 'In-house specialists who know your category',
              comp: 'Writers and editors, a network of freelance writers and SEO folks',
            },
          ],
        },
        {
          id: 'results',
          title: 'D. Results',
          rows: [
            {
              label: 'Brands',
              wh: 'Apollo 24/7, upGrad, Fi Money, CoinDCX, GrowthJockey, RallyUp, Everhope',
              comp: 'Pepperfry, Talkspace, Acceldata, Algolia, RVshare, NPCI',
            },
            {
              label: 'Client rating',
              wh: '4.3',
              comp: '2.7',
            },
            {
              label: 'Proven AI search results',
              wh: "• 1.3M views in Google's AI answers\n• 100K+ daily AI mentions\n• 55K+ sign-ups from AI assistants\n• #1 average AI rank for 7 out of 10 brands\n• Organic brings 60%+ revenue for 2 out of 3 clients",
              comp: '• #1 most-cited furniture site in AI answers\n• 123% more AI citations in one week for a brand\n• 5X visibility in AI answers',
            },
          ],
        },
        {
          id: 'reporting',
          title: 'E. Reporting',
          rows: [
            {
              label: 'What you see',
              wh: 'Sign-ups, leads and pipeline first, then the rankings, AI mentions and traffic behind them',
              comp: 'AI citations, authority, branded search, organic growth and qualified leads, against a KPI in the contract',
            },
            {
              label: 'AI visibility tracked',
              wh: 'ChatGPT, Gemini, Perplexity and Google AI Overviews, every month',
              comp: 'Daily using your dashboard',
            },
            {
              label: 'How often',
              wh: 'Live dashboards built for you in Looker Studio, a detailed monthly analysis and a weekly sync',
              comp: 'Daily Slack updates and weekly reviews',
            },
          ],
        },
        {
          id: 'pricing',
          title: 'F. Pricing and contract',
          rows: [
            {
              label: 'Starting price',
              wh: 'From $1,000 a month for end-to-end management. Price grows with the channels you add and how fast you want to grow',
              comp: 'Not listed publicly',
            },
            {
              label: 'What the price covers',
              wh: 'Strategy, execution and reporting across every channel you pick',
              comp: 'Strategy, its software and a team',
            },
            {
              label: 'Commitment',
              wh: "3-month pilot, then a monthly retainer with 1 month's notice",
              comp: '12 months, with a 6-month out-clause',
            },
            {
              label: 'You own all content',
              wh: 'You own everything we create',
              comp: 'Not listed publicly',
            },
          ],
        },
      ],
    },
    difference: {
      eyebrow: 'THE DIFFERENCE',
      heading: 'Every channel run for you, not handed back to your team',
      context:
        'Pepper pairs its AI software with strategists who work beside your in-house team on search, AI answers and Reddit. WrittenlyHub runs all four offerings for you as full funnel organic marketing.',
    },
    results: {
      eyebrow: 'CLIENT RESULTS',
      heading: 'What our clients have to show for it',
      context: 'B2B to D2C brands building organic authority, AI citations, and omnichannel presence.',
      ctaLabel: 'See all case studies',
    },
    customerStory: {
      eyebrow: 'GROWTH YOU CAN VERIFY',
      heading: 'Ask any client',
    },
    otherComparisons: {
      eyebrow: 'STILL COMPARING?',
      heading: "Compare us with any agency you're considering",
      context: 'Pick an agency/option to see it side by side with WrittenlyHub.',
    },
    finalCta: {
      heading: 'See it working in 3 months, not 12',
      context:
        "We'll check how you show up on Google, in AI answers, on social and in communities, then show you what's costing you buyers.",
      ctaLabel: 'Talk to an expert',
    },
  },

  {
    slug: 'content-whale',
    name: 'Content Whale',
    shortName: 'Content Whale',
    badgeLetter: 'CW',
    badgeColor: 'bg-[#0ea5e9] text-white',
    hubCategory: 'Content Platforms',
    metaTitle: 'WrittenlyHub vs Content Whale: Which Agency Should You Pick?',
    metaDescription:
      'WrittenlyHub is a full-funnel organic marketing agency with 7+ years of experience. Content Whale prices content by the word. See the full comparison.',
    heroTitle: 'WrittenlyHub vs.',
    heroHighlight: 'Content Whale',
    heroContext:
      'One agency prices content by the word. WrittenlyHub runs full-funnel organic marketing and sets outcome-based targets.',
    heroButtonLabel: 'Talk to an expert',
    handwrittenNote: 'We get booked fast🔥',
    comparingLabel: 'Content Whale',
    sideBySide: {
      eyebrow: 'SIDE BY SIDE',
      title: 'WrittenlyHub vs. Content Whale',
      subheadline:
        'Fit, proof, channels, team, reporting and contract terms. Every aspect a marketing head checks before signing an agency.',
      categories: [
        {
          id: 'fit',
          title: 'A. Fit',
          rows: [
            {
              label: 'Built for',
              wh: 'Brands that want organic to drive sales: found on Google, recommended by AI and trusted in the communities where buyers decide',
              comp: 'Businesses and agencies that need content writing in volume',
            },
            {
              label: 'Industries with proven results',
              wh: 'B2B, B2C and D2C brands across healthcare and healthtech, finance and fintech, SaaS and software, edtech, lifestyle and F&B',
              comp: 'BFSI, healthcare, edtech, SaaS, automobile and travel',
            },
            {
              label: 'Regions served',
              wh: 'US, UK, India and the Middle East',
              comp: 'Mainly India and few other countries',
            },
            {
              label: 'Best fit if you need',
              wh: 'Organic to become a sales channel, with sign-ups and pipeline you can count',
              comp: 'A steady supply of articles at a fixed per-word rate',
            },
          ],
        },
        {
          id: 'channels',
          title: 'B. Channels under one roof',
          rows: [
            {
              label: 'SEO',
              wh: '✓ Rank for the searches that bring buyers. Strategy, technical fixes, content and links, tracked to sign-ups',
              comp: '✓ SEO plans: 15 articles and 20 backlinks a month',
            },
            {
              label: 'AI search (AEO/GEO)',
              wh: '✓ Get recommended in ChatGPT, Gemini, Perplexity and AI Overviews. Visibility audit, pages AI can quote, citations, tracked every month',
              comp: '✓ Content formatted for AI answers, with no tracking listed',
            },
            {
              label: 'Social media',
              wh: '✓ Build brand, reputation and leads on social. End-to-end LinkedIn and Instagram, including founder-led posts',
              comp: '❌ LinkedIn and Medium',
            },
            {
              label: 'Reddit and communities',
              wh: '✓ Become the brand people recommend in communities. End-to-end Reddit and forum marketing, from first thread to follow-up.',
              comp: '❌ Quora writing',
            },
            {
              label: 'Website copy and design',
              wh: '✓ Turn visits into sign-ups. Copy for every page that sells, from homepage to landing pages, plus page restructures.',
              comp: 'Website and landing page copy, priced by the word',
            },
            {
              label: 'Blogs and long-form',
              wh: '✓ Content that ranks and converts. Blogs, guides, comparison and use-case pages, each tied to a search and a sale, with unlimited revisions',
              comp: '✓ Blogs and articles priced by the word, with unlimited revisions',
            },
          ],
        },
        {
          id: 'team',
          title: 'C. Who does the work',
          rows: [
            {
              label: 'Day-to-day team',
              wh: 'A dedicated team: project manager, client relations lead, content and marketing manager, and a specialist for each channel',
              comp: 'An account manager and writers',
            },
            {
              label: 'Who writes',
              wh: 'In-house specialists who know your category',
              comp: 'In-house writers and a large freelance pool for English and Indian languages',
            },
          ],
        },
        {
          id: 'results',
          title: 'D. Results',
          rows: [
            {
              label: 'Brands',
              wh: 'Apollo 24/7, upGrad, Fi Money, CoinDCX, GrowthJockey, RallyUp, Everhope',
              comp: 'KhataBook, Heritage Hospital, KnowledgeHut',
            },
            {
              label: 'Client rating',
              wh: '4.3',
              comp: '4.7',
            },
            {
              label: 'Proven AI search results',
              wh: "• 1.3M views in Google's AI answers\n• 100K+ daily AI mentions\n• 55K+ sign-ups from AI assistants\n• #1 average AI rank for 7 out of 10 brands\n• Organic brings 60%+ revenue for 2 out of 3 clients",
              comp: '• 105 AI answer appearances\n• 261 cited pages\n• 141.6K Copilot citations in three months',
            },
          ],
        },
        {
          id: 'reporting',
          title: 'E. Reporting',
          rows: [
            {
              label: 'What you see',
              wh: 'Sign-ups, leads and pipeline first, then the rankings, AI mentions and traffic behind them',
              comp: 'Keywords ranked and traffic growth, as shown in its case studies',
            },
            {
              label: 'AI visibility tracked',
              wh: 'ChatGPT, Gemini, Perplexity and Google AI Overviews, every month',
              comp: 'Not published',
            },
            {
              label: 'How often',
              wh: 'Live dashboards built for you in Looker Studio, a detailed monthly analysis and a weekly sync',
              comp: 'Not published',
            },
          ],
        },
        {
          id: 'pricing',
          title: 'F. Pricing and terms',
          rows: [
            {
              label: 'Starting price',
              wh: 'From $1,000 a month for end-to-end management. Price grows with the channels you add and how fast you want to grow',
              comp: '₹2 a word for writing alone, or ₹60,000 a month for an SEO plan & pricing keeps increasing',
            },
            {
              label: 'What the price covers',
              wh: 'Strategy, execution and reporting across every channel you pick',
              comp: 'Words delivered, or a set number of articles and backlinks',
            },
            {
              label: 'Commitment',
              wh: "A 3-month pilot, then a monthly retainer with 1 month's notice",
              comp: 'No lock-in',
            },
            {
              label: 'You own all content',
              wh: 'You own everything we create',
              comp: 'Not listed publicly',
            },
          ],
        },
      ],
    },
    difference: {
      eyebrow: 'THE DIFFERENCE',
      heading: 'One team for every place buyers decide',
      context:
        'Content Whale writes content and runs SEO plans. WrittenlyHub runs four connected offerings, so the brand buyers find on Google is the one AI recommends and communities trust.',
    },
    results: {
      eyebrow: 'CLIENT RESULTS',
      heading: 'What our clients have to show for it',
      context: 'Three brands, what they needed, and the numbers they ended up with.',
      ctaLabel: 'See all case studies',
    },
    customerStory: {
      eyebrow: 'GROWTH YOU CAN VERIFY',
      heading: 'Ask any client',
    },
    otherComparisons: {
      eyebrow: 'STILL COMPARING?',
      heading: "Compare us with any agency you're considering",
      context: 'Pick an agency/option to see it side by side with WrittenlyHub.',
    },
    finalCta: {
      heading: 'Get a plan built around sales, not word counts',
      context:
        "We'll check how you show up on Google, in AI answers and in communities, then show you what's costing you buyers.",
      ctaLabel: 'Talk to an expert',
    },
  },
];

export function getComparePageBySlug(slug: string): ComparePageData | undefined {
  return COMPARE_PAGES.find((p) => p.slug === slug);
}
