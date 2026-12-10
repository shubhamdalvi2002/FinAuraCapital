export type ChatCategoryKey = 'investment' | 'planning';

export interface ChatbotTopic {
  id: string;
  category: ChatCategoryKey;
  label: string;
  title: string;
  tag: string;
  content: string;
  highlights: string[];
  keywords: string[];
  abbreviations: string[];
  suggestedQuestions: string[];
}

export interface ChatbotCategoryMeta {
  key: ChatCategoryKey;
  title: string;
  prompt: string;
}

export const CHATBOT_CATEGORIES: Record<ChatCategoryKey, ChatbotCategoryMeta> = {
  investment: {
    key: 'investment',
    title: 'Investments & Mutual Funds',
    prompt: 'Which investment concept would you like to learn about?',
  },
  planning: {
    key: 'planning',
    title: 'Goal Planning & Client Support',
    prompt: 'Which planning or onboarding topic would you like to explore?',
  },
};

export const CHATBOT_TOPICS: ChatbotTopic[] = [
  {
    id: 'mutual_funds',
    category: 'investment',
    label: 'Mutual Funds',
    title: 'Mutual Funds',
    tag: 'Pooled Investment',
    content:
      'A mutual fund pools money from multiple investors and invests it in a diversified portfolio of securities such as equities, bonds, or money market instruments. Mutual funds are managed by professional fund managers and are available across varying risk profiles and objectives. Mutual Fund investments are subject to market risks.',
    highlights: [
      'Diversified exposure across multiple securities',
      'Professionally managed under SEBI regulations',
      'Options across Equity, Debt, Hybrid, and Index categories',
    ],
    keywords: [
      'mutual fund',
      'mutual funds',
      'amfi',
      'nav',
      'elss',
      'flexi cap',
      'large cap',
      'mid cap',
      'small cap',
      'hybrid fund',
      'debt fund',
      'equity fund',
      'scheme',
      'pooled fund',
    ],
    abbreviations: ['mf', 'mfs', 'nav', 'elss', 'amc'],
    suggestedQuestions: [
      'What is a Mutual Fund?',
      'How does SIP work in mutual funds?',
      'What is NAV and expense ratio?',
    ],
  },
  {
    id: 'sip',
    category: 'investment',
    label: 'SIP (Systematic Investment Plan)',
    title: 'Systematic Investment Plan (SIP)',
    tag: 'Regular Investing',
    content:
      'SIP allows you to invest a fixed amount at regular intervals, typically monthly, into a chosen mutual fund scheme. It supports disciplined investing and spreads purchases across market ups and downs (rupee cost averaging) rather than committing a large sum at one time.',
    highlights: [
      'Invest periodically with small or moderate amounts',
      'Helps build investing discipline across market cycles',
      'Rupee cost averaging reduces timing dependency',
    ],
    keywords: [
      'sip',
      'systematic investment',
      'monthly investment',
      'rupee cost averaging',
      'recurring mutual fund',
      'installment',
      'step up sip',
    ],
    abbreviations: ['sip'],
    suggestedQuestions: [
      'What is SIP?',
      'Difference between SIP and Lumpsum',
      'Can I pause or modify a SIP?',
    ],
  },
  {
    id: 'lumpsum',
    category: 'investment',
    label: 'Lumpsum Investment',
    title: 'Lumpsum Investment',
    tag: 'Single Allocation',
    content:
      'Lumpsum investment means investing a larger sum in a mutual fund or financial instrument in a single transaction instead of staggered installments. It is typically considered when deploying surplus funds, bonuses, or maturity proceeds with an appropriate time horizon and risk assessment.',
    highlights: [
      'One-time deployment of idle or surplus capital',
      'Immediate exposure to the selected scheme',
      'Often paired with STP to stagger equity market entry',
    ],
    keywords: [
      'lumpsum',
      'lump sum',
      'one time investment',
      'bulk investment',
      'surplus cash',
      'single transaction',
    ],
    abbreviations: ['ls'],
    suggestedQuestions: [
      'What is Lumpsum investment?',
      'Should I use STP for a large lumpsum?',
    ],
  },
  {
    id: 'swp',
    category: 'investment',
    label: 'SWP (Systematic Withdrawal Plan)',
    title: 'Systematic Withdrawal Plan (SWP)',
    tag: 'Periodic Cash Flow',
    content:
      'SWP allows an investor to withdraw a fixed amount from an existing mutual fund investment at regular intervals. It can help structure periodic cash flows during retirement or income-need phases while the remaining units stay invested, subject to market fluctuations and exhaustion risk if withdrawals exceed returns.',
    highlights: [
      'Customizable monthly or quarterly payout amounts',
      'Remaining balance stays invested in the scheme',
      'Capital sustainability depends on market returns and withdrawal rate',
    ],
    keywords: [
      'swp',
      'systematic withdrawal',
      'monthly income',
      'regular payout',
      'withdrawal plan',
      'pension cashflow',
    ],
    abbreviations: ['swp'],
    suggestedQuestions: [
      'How does SWP work?',
      'Is SWP capital guaranteed?',
    ],
  },
  {
    id: 'stp',
    category: 'investment',
    label: 'STP (Systematic Transfer Plan)',
    title: 'Systematic Transfer Plan (STP)',
    tag: 'Phased Transfer',
    content:
      'STP allows an investor to transfer a fixed amount at regular intervals from one mutual fund scheme to another within the same fund house—commonly from a lower-volatility liquid or debt fund into an equity fund to stagger market entry or rebalance asset allocation.',
    highlights: [
      'Phased movement between two schemes of the same AMC',
      'Commonly used from liquid/debt funds to equity funds',
      'Helps manage entry timing volatility',
    ],
    keywords: [
      'stp',
      'systematic transfer',
      'transfer plan',
      'liquid to equity',
      'rebalance',
      'switch fund',
    ],
    abbreviations: ['stp'],
    suggestedQuestions: [
      'What is STP in mutual funds?',
      'When is STP commonly used?',
    ],
  },
  {
    id: 'etf',
    category: 'investment',
    label: 'ETFs (Exchange Traded Funds)',
    title: 'Exchange Traded Funds (ETFs)',
    tag: 'Exchange Traded',
    content:
      'An ETF is an investment fund traded on stock exchanges like an equity share. ETFs typically track a market index (such as Nifty 50), sector, debt basket, or commodity like gold, offering transparent holdings and intraday exchange liquidity through a Demat account.',
    highlights: [
      'Bought and sold on stock exchanges via Demat account',
      'Typically tracks an index or underlying benchmark',
      'Generally lower expense ratios than actively managed funds',
    ],
    keywords: [
      'etf',
      'etfs',
      'exchange traded fund',
      'index tracking',
      'niftybees',
      'gold etf',
      'passive fund',
      'demat',
    ],
    abbreviations: ['etf', 'etfs'],
    suggestedQuestions: [
      'What is an ETF?',
      'Do I need a Demat account for ETFs?',
    ],
  },
  {
    id: 'stocks',
    category: 'investment',
    label: 'Stocks (Direct Equity)',
    title: 'Stocks & Direct Equity',
    tag: 'Equity Ownership',
    content:
      'Stocks (shares) represent fractional ownership in a publicly listed company. Shareholders participate in the company’s long-term business growth or decline through share price movements and potential dividends. Direct equities carry higher company-specific and market volatility risk and require ongoing research.',
    highlights: [
      'Represents direct ownership in listed businesses',
      'Returns depend on market price and dividends (not guaranteed)',
      'Higher volatility compared to diversified funds',
    ],
    keywords: [
      'stock',
      'stocks',
      'share',
      'shares',
      'equity',
      'stock market',
      'nse',
      'bse',
      'sensex',
      'nifty',
      'dividend',
      'ipo',
    ],
    abbreviations: ['nse', 'bse', 'ipo', 'pe'],
    suggestedQuestions: [
      'What are stocks?',
      'How do stocks differ from mutual funds?',
    ],
  },
  {
    id: 'bonds',
    category: 'investment',
    label: 'Bonds & Fixed Income',
    title: 'Bonds & Debt Securities',
    tag: 'Fixed Income Basics',
    content:
      'Bonds are debt instruments issued by governments, public sector undertakings, or corporations to raise capital. Bondholders lend money for a defined tenure in exchange for periodic interest (coupon) payments and principal repayment at maturity, subject to credit risk and interest-rate fluctuations.',
    highlights: [
      'Includes Government Securities (G-Secs), PSU, and corporate bonds',
      'Subject to credit/default risk and interest-rate changes',
      'Can be accessed directly or via debt mutual funds',
    ],
    keywords: [
      'bond',
      'bonds',
      'debenture',
      'ncd',
      'gsec',
      'government security',
      'fixed income',
      'coupon',
      'yield',
      'treasury',
      'sovereign',
    ],
    abbreviations: ['ncd', 'gsec', 'g-sec', 'psu', 'ytm'],
    suggestedQuestions: [
      'How do bonds work?',
      'What risks exist in bonds?',
    ],
  },
  {
    id: 'reits_invits',
    category: 'investment',
    label: 'REITs & InvITs',
    title: 'REITs & InvITs',
    tag: 'Real Estate & Infrastructure',
    content:
      'Real Estate Investment Trusts (REITs) own and operate income-generating commercial real estate, while Infrastructure Investment Trusts (InvITs) hold infrastructure assets such as highways, power transmission lines, or pipelines. Both are regulated by SEBI and listed on exchanges, distributing a large share of net cash flows while carrying market and sector risks.',
    highlights: [
      'Exposure to commercial real estate or infrastructure assets',
      'Listed on stock exchanges and regulated under SEBI frameworks',
      'Distributions and unit prices fluctuate with asset occupancy and rates',
    ],
    keywords: [
      'reit',
      'reits',
      'invit',
      'invits',
      'real estate investment trust',
      'infrastructure trust',
      'commercial property',
    ],
    abbreviations: ['reit', 'reits', 'invit', 'invits'],
    suggestedQuestions: [
      'What is a REIT or InvIT?',
      'Are REIT distributions fixed?',
    ],
  },
  {
    id: 'digital_gold',
    category: 'investment',
    label: 'Digital Gold & Gold Funds',
    title: 'Digital Gold & Gold Investments',
    tag: 'Precious Metals',
    content:
      'Gold exposure in India can be held in electronic formats such as Gold ETFs, Gold Mutual Funds, or Digital Gold platforms. Regulated instruments like Gold ETFs and Gold Mutual Funds track domestic gold prices without physical storage concerns, whereas non-exchange digital gold offerings carry platform counterparty considerations.',
    highlights: [
      'Gold ETFs & Gold Mutual Funds are SEBI-regulated market instruments',
      'Eliminates physical storage and purity concerns',
      'Gold prices fluctuate based on global rates and currency movements',
    ],
    keywords: [
      'digital gold',
      'gold',
      'gold etf',
      'gold fund',
      'sovereign gold bond',
      'sgb',
      'precious metal',
    ],
    abbreviations: ['sgb'],
    suggestedQuestions: [
      'What are ways to invest in gold digitally?',
      'How do Gold ETFs differ from physical gold?',
    ],
  },
  {
    id: 'financial_planning',
    category: 'planning',
    label: 'Financial Planning',
    title: 'Financial Planning Overview',
    tag: 'Goal Framework',
    content:
      'Financial planning is the structured process of organizing cash flows, emergency savings, debt management, and long-term mutual fund investments around personal life milestones. Building a 3–6 month emergency reserve usually precedes market-linked investing.',
    highlights: [
      'Aligns savings and timelines with specific life goals',
      'Prioritizes emergency reserves and disciplined asset allocation',
      'Helps balance liquidity, tax efficiency, and long-term growth needs',
    ],
    keywords: [
      'financial planning',
      'goal planning',
      'emergency fund',
      'budget',
      'cash flow',
      'milestone',
      'wealth management',
      'emi',
      'loan planning',
    ],
    abbreviations: ['fp', 'emi'],
    suggestedQuestions: [
      'How should I structure a financial plan?',
      'Why is an emergency fund important?',
    ],
  },
  {
    id: 'retirement_planning',
    category: 'planning',
    label: 'Retirement Planning',
    title: 'Retirement Planning',
    tag: 'Long-Term Horizon',
    content:
      'Retirement planning estimates how much corpus will be needed to sustain living expenses after active employment ends, factoring in inflation and life expectancy. Starting early allows compounding more time, while transitioning gradually toward lower-volatility instruments helps manage sequence-of-returns risk.',
    highlights: [
      'Accounts for inflation eroding purchasing power over decades',
      'Distinguishes accumulation phase (SIP) from payout phase (SWP)',
      'You can explore scenarios in our Retirement Planner calculator',
    ],
    keywords: [
      'retirement',
      'retirement plan',
      'retirement planning',
      'retire',
      'pension',
      'nest egg',
      'old age',
      'post retirement',
      'corpus',
      'inflation',
    ],
    abbreviations: ['nps'],
    suggestedQuestions: [
      'How does inflation affect retirement?',
      'How do SIP and SWP work together for retirement?',
    ],
  },
  {
    id: 'risk_diversification',
    category: 'planning',
    label: 'Risk & Diversification',
    title: 'Risk & Diversification',
    tag: 'Portfolio Principles',
    content:
      'Every investment involves trade-offs between risk, liquidity, and potential return. Diversification spreads capital across distinct asset classes (equity, debt, gold) and sectors so that downturns in a single company or sector do not disproportionately impact the entire portfolio, though diversification cannot eliminate overall market risk.',
    highlights: [
      'Spreading across asset classes reduces single-asset concentration risk',
      'Asset allocation should reflect time horizon and risk tolerance',
      'Higher potential returns generally come with higher volatility',
    ],
    keywords: [
      'risk',
      'diversification',
      'diversify',
      'volatility',
      'asset allocation',
      'market risk',
      'credit risk',
      'drawdown',
      'safe',
      'guarantee',
    ],
    abbreviations: [],
    suggestedQuestions: [
      'What does diversification mean?',
      'Are mutual fund returns guaranteed?',
    ],
  },
  {
    id: 'investment_basics',
    category: 'planning',
    label: 'Investment Basics & KYC',
    title: 'Investment Basics & Getting Started',
    tag: 'Starter Guide',
    content:
      'Before starting any market-linked investment in India, investors complete KYC (Know Your Customer) verification using PAN, Aadhaar, and bank details. Understanding compounding, time horizon, expense ratios, exit loads, and taxation helps make informed choices before committing funds.',
    highlights: [
      'KYC verification is mandatory for mutual funds and Demat accounts',
      'Define time horizon (short, medium, long) before choosing products',
      'Read Scheme Information Documents (SID) carefully before investing',
    ],
    keywords: [
      'investment basics',
      'beginner',
      'how to start',
      'get started',
      'kyc',
      'pan',
      'compounding',
      'expense ratio',
      'exit load',
      'account open',
      'onboarding',
    ],
    abbreviations: ['kyc', 'sid', 'kim', 'pan', 'cagr'],
    suggestedQuestions: [
      'What is KYC and how do I start investing?',
      'What is compounding?',
    ],
  },
  {
    id: 'nj_account_support',
    category: 'planning',
    label: 'NJ Wealth Account & Client Login',
    title: 'NJ Wealth Account Opening & Client Support',
    tag: 'Account & Tools',
    content:
      'New investors can begin paperless mutual fund onboarding online via our NJ Wealth Partner link (Partner Code 103924), while existing clients can sign in directly to the NJ E-Wealth Client Login portal to track holdings, download statements, or manage SIPs. You can also explore our interactive SIP, SWP, STP, Retirement, Goal, and EMI calculators on the Calculators page.',
    highlights: [
      'Paperless KYC & onboarding through NJ Wealth Partner Code 103924',
      'Existing Investor Portal via NJ E-Wealth Client Login',
      'Interactive investment calculators available on /calculators',
    ],
    keywords: [
      'nj wealth',
      'account opening',
      'open account',
      'client login',
      'existing client',
      'ewealth',
      'calculators',
      'calculator',
      'support',
      'customer support',
      'partner code',
    ],
    abbreviations: ['nj', 'ewa'],
    suggestedQuestions: [
      'How do I open an NJ Wealth account?',
      'Where is the existing client login?',
    ],
  },
];

export const DEFAULT_SUGGESTED_TOPICS = [
  'sip',
  'mutual_funds',
  'swp',
  'stp',
  'retirement_planning',
  'nj_account_support',
] as const;
