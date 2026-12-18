import { SITE_CONFIG, OFFICIAL_PORTALS } from '../../../config/site';
import { KnowledgeArticle } from '../types';
import { KNOWLEDGE_LAST_REVIEWED } from '../categories';

const INV_DISC = SITE_CONFIG.serviceAuthorizations.investments.notice;

export const INVESTMENTS_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-inv-mf-fundamentals',
    slug: 'mutual-fund-fundamentals',
    categorySlug: 'investments',
    title: 'Mutual Fund Fundamentals in India: Pooling, Units & Regulation',
    summary:
      'Learn how Indian mutual funds pool investor capital across Asset Management Companies, issue NAV-priced units, and operate under SEBI and AMFI rules.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['mutual fund', 'sebi', 'amc', 'amfi', 'nav', 'regular plan', 'direct plan'],
    sections: [
      {
        id: 'what-is-a-mutual-fund',
        heading: 'How a Mutual Fund Pool Works',
        paragraphs: [
          'A mutual fund pools money from many individual and institutional investors who share a stated investment objective, such as long-term equity growth, short-term debt liquidity, or hybrid balance. Professional fund managers at a SEBI-registered Asset Management Company (AMC) allocate this combined pool across eligible securities—stocks, government securities, corporate bonds, or money-market instruments—as disclosed in the Scheme Information Document (SID).',
          'Instead of buying individual shares in exact lots, an investor receives mutual fund units proportional to the amount invested divided by the day’s applicable Net Asset Value (NAV). All unit holders share gains, dividends, and losses strictly in proportion to their unit count.',
        ],
        bullets: [
          'Sponsor & Trustees: Oversee governance and protect unit-holder interests under SEBI (Mutual Funds) Regulations, 1996.',
          'Custodian & RTA: Independent entities hold securities in custody and maintain unit-holder folio records (such as CAMS and KFintech).',
          'Riskometer & SID: Every scheme carries a standardized SEBI Riskometer rating and mandate document.',
        ],
      },
      {
        id: 'broad-scheme-categories',
        heading: 'Equity, Debt & Hybrid Categories',
        paragraphs: [
          'SEBI’s scheme categorization framework classifies open-ended mutual funds so investors can compare like-for-like mandates across fund houses. Equity schemes allocate predominantly to stocks for long-term wealth creation and carry higher short-term volatility. Debt schemes invest in fixed-income instruments with varying interest-rate and credit risks.',
          'Hybrid schemes combine equity, debt, or gold in defined bands to balance growth potential and drawdown moderation, while Solution-Oriented schemes carry statutory lock-ins designed for retirement or child milestones.',
        ],
      },
      {
        id: 'regular-vs-direct-plans',
        heading: 'Regular Plans vs. Direct Plans',
        paragraphs: [
          'Every mutual fund scheme offers both a Direct Plan (for investors transacting without a distributor) and a Regular Plan (for investors onboarding through an AMFI-registered Mutual Fund Distributor such as ARN-353581). Both plans hold the exact same underlying portfolio and fund manager.',
          'Because trail commission to a distributor is paid from the Regular Plan’s Total Expense Ratio (TER), its expense ratio is higher than the Direct Plan’s TER, resulting in a slightly lower NAV over time in exchange for distributor service and operational support.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Unit Allotment Illustration at ₹50 NAV',
      scenario:
        'Suppose an investor allocates ₹25,000 into an equity mutual fund scheme whose applicable end-of-day NAV is ₹50.00 (excluding stamp duty of 0.005%).',
      outcome:
        'After ₹1.25 stamp duty deduction, ₹24,998.75 buys approximately 499.975 units. If the portfolio appreciates and the NAV later reaches ₹65.00, those units are valued at ₹32,498.38 before taxes or exit loads.',
      caveat:
        'NAV fluctuates daily with market prices; mutual funds do not assure capital protection or fixed yields.',
    },
    keyTakeaways: [
      'Mutual funds provide instant diversification, regulated custody, and daily transparency via SEBI rules.',
      'Always verify the scheme’s Riskometer, investment horizon, and SID before investing.',
      'Regular Plans carry distributor trail commissions inside the expense ratio; Direct Plans omit distributor commissions.',
    ],
    relatedCalculatorIds: ['sip', 'lumpsum', 'cagr'],
    relatedServiceIds: ['inv-mutual-funds', 'inv-sip', 'inv-lumpsum'],
    relatedArticleIds: [
      'art-inv-sip-explained',
      'art-inv-compounding-nav-ter',
      'art-inv-risk-diversification',
    ],
    officialReferences: [
      { label: 'AMFI Mutual Fund Knowledge Center', url: OFFICIAL_PORTALS.amfiIndia.url, authority: 'AMFI' },
      { label: 'SEBI Investor Education Portal', url: 'https://investor.sebi.gov.in/', authority: 'SEBI' },
    ],
    regulatoryDisclosure: INV_DISC,
  },
  {
    id: 'art-inv-sip-explained',
    slug: 'sip-systematic-investment-plan',
    categorySlug: 'investments',
    title: 'Systematic Investment Plan (SIP): Rupee Cost Averaging & Discipline',
    summary:
      'Understand how monthly SIP installments automate investing, utilize rupee cost averaging across market cycles, and build long-term discipline.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['sip', 'rupee cost averaging', 'mandate', 'monthly investing', 'volatility'],
    sections: [
      {
        id: 'how-sip-operates',
        heading: 'How a Systematic Investment Plan Operates',
        paragraphs: [
          'A Systematic Investment Plan (SIP) is a payment method—not a separate asset class—that allows an investor to contribute a fixed rupee amount at regular intervals (monthly, weekly, or quarterly) into a selected mutual fund scheme via an automated bank mandate (e-NACH or UPI AutoPay).',
          'Because SIPs align naturally with monthly salary cash flows, investors do not need to wait for a large cash lump sum or guess market highs and lows before starting.',
        ],
      },
      {
        id: 'rupee-cost-averaging',
        heading: 'Rupee Cost Averaging Across Market Cycles',
        paragraphs: [
          'When equity markets decline, a fixed ₹10,000 SIP automatically purchases more mutual fund units because the NAV is lower. Conversely, when markets rally, the same ₹10,000 buys fewer units. Over full market cycles, this averages out the acquisition cost per unit compared with buying only at peaks.',
        ],
        bullets: [
          'Continuing SIPs during volatile phases helps accumulate units at lower prices.',
          'Pausing or stopping SIPs out of panic during downturns disrupts rupee cost averaging.',
          'SIPs work best over 5+ year horizons when matched with equity-oriented funds.',
        ],
      },
    ],
    illustrativeExample: {
      title: '3-Month Rupee Cost Averaging Comparison',
      scenario:
        'An investor contributes ₹10,000 per month for three months while a scheme’s NAV moves from ₹100 (Month 1) down to ₹80 (Month 2) and recovers to ₹100 (Month 3).',
      outcome:
        'Total invested is ₹30,000 for 100 + 125 + 100 = 325 units (average cost ₹92.31/unit). At Month 3 NAV of ₹100, the 325 units are worth ₹32,500—showing positive gains even though the ending NAV equals the starting NAV.',
      caveat:
        'In continuously falling markets, SIPs still show paper losses; rupee cost averaging reduces timing risk but cannot eliminate equity market risk.',
    },
    keyTakeaways: [
      'SIP is an execution discipline for mutual funds, not a guarantee against loss.',
      'Align SIP debit dates closely after monthly income credits to avoid mandate bounce charges.',
      'Review underlying scheme suitability annually rather than reacting to weekly market headlines.',
    ],
    relatedCalculatorIds: ['sip', 'step-up-sip', 'goal'],
    relatedServiceIds: ['inv-sip', 'inv-step-up-sip', 'inv-mutual-funds'],
    relatedArticleIds: [
      'art-inv-mf-fundamentals',
      'art-inv-stepup-swp-stp',
      'art-plan-goal-planning',
    ],
    officialReferences: [
      { label: 'AMFI SIP Overview', url: OFFICIAL_PORTALS.amfiIndia.url, authority: 'AMFI' },
      { label: 'SEBI SCORES Grievance Portal', url: OFFICIAL_PORTALS.sebiScores.url, authority: 'SEBI' },
    ],
    regulatoryDisclosure: INV_DISC,
  },
  {
    id: 'art-inv-stepup-swp-stp',
    slug: 'step-up-sip-lumpsum-swp-stp',
    categorySlug: 'investments',
    title: 'Step-up SIP, Lumpsum, SWP & STP: Choosing the Right Cash-Flow Mode',
    summary:
      'Compare how Step-up SIP accelerates wealth with income growth, when Lumpsum or STP suits windfalls, and how SWP structures systematic payouts.',
    readingTimeMinutes: 7,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['step-up sip', 'lumpsum', 'swp', 'stp', 'withdrawal', 'transfer'],
    sections: [
      {
        id: 'step-up-and-lumpsum',
        heading: 'Accumulation Modes: Step-up SIP & Lumpsum',
        paragraphs: [
          'A Step-up (Top-Up) SIP increases your monthly SIP contribution automatically by a fixed percentage (e.g., 10%) or fixed rupee amount every year, keeping savings growth aligned with salary increments and offsetting inflation.',
          'A Lumpsum investment deploys a larger available amount (such as a bonus or property sale proceeds) at once. While lumpsums gain longer compounding exposure in rising markets, deploying all at once exposes the capital to immediate drawdown if markets correct shortly after entry.',
        ],
      },
      {
        id: 'stp-and-swp-mechanics',
        heading: 'Phased Deployment (STP) & Cash-Flow Drawdown (SWP)',
        paragraphs: [
          'A Systematic Transfer Plan (STP) moves a fixed amount periodically from a source fund (commonly a liquid or ultra-short debt fund within the same AMC) into a target equity fund, reducing single-day market timing risk for lumpsum capital.',
          'A Systematic Withdrawal Plan (SWP) lets investors redeem a fixed amount or fixed number of units at regular intervals for monthly household cash flows. Unlike dividends (IDCW), SWP payouts remain predictable in rupee terms—though unit depletion accelerates if market returns fall below the withdrawal rate.',
        ],
        bullets: [
          'Tax note: Every STP and SWP installment is treated as a unit redemption subject to Short-Term or Long-Term Capital Gains tax and applicable exit loads.',
          'Ensure withdrawal rates stay prudent so capital is not exhausted ahead of schedule.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Standard ₹10,000 SIP vs. 10% Annual Step-Up Over 15 Years',
      scenario:
        'Assume two 15-year SIPs earning an illustrative 12% p.a. return: Plan A keeps ₹10,000/month flat; Plan B steps up ₹10,000/month by 10% annually.',
      outcome:
        'Flat SIP invests ₹18.00 Lakh and illustrates ~₹50.46 Lakh. Adding a 10% annual step-up invests ~₹38.13 Lakh total and illustrates ~₹93.08 Lakh—illustrating how escalating contributions reshape long-term accumulation.',
      caveat:
        'Assumes constant illustrative compounding without exit loads, taxes, or market volatility.',
    },
    keyTakeaways: [
      'Use Step-up SIPs to prevent lifestyle inflation from eroding your long-term savings rate.',
      'Consider STP when staggering large windfalls from liquid funds into equity schemes.',
      'Every STP transfer and SWP payout triggers capital gains calculations on redeemed units.',
    ],
    relatedCalculatorIds: ['step-up-sip', 'lumpsum', 'stp', 'swp'],
    relatedServiceIds: ['inv-step-up-sip', 'inv-lumpsum', 'inv-stp', 'inv-swp'],
    relatedArticleIds: [
      'art-inv-sip-explained',
      'art-tax-capital-gains',
      'art-plan-retirement',
    ],
    officialReferences: [
      { label: 'AMFI Systematic Plans Guide', url: OFFICIAL_PORTALS.amfiIndia.url, authority: 'AMFI' },
      { label: 'Income Tax Capital Gains Portal', url: OFFICIAL_PORTALS.incomeTaxPortal.url, authority: 'Income Tax Dept' },
    ],
    regulatoryDisclosure: INV_DISC,
  },
  {
    id: 'art-inv-elss-etfs-index',
    slug: 'elss-tax-saving-funds-guide',
    categorySlug: 'investments',
    title: 'ELSS Tax-Saving Mutual Funds: 3-Year Lock-In & Old Regime Rules',
    summary:
      'Examine how Equity Linked Savings Schemes qualify under Section 80C in the Old Tax Regime, how per-installment lock-ins work, and equity risks involved.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['elss', 'section 80c', 'tax saving', 'lock-in', 'old regime'],
    sections: [
      {
        id: 'section-80c-and-lock-in',
        heading: 'How ELSS Combines Equity Growth & Section 80C',
        paragraphs: [
          'Equity Linked Savings Schemes (ELSS) are diversified equity mutual funds investing at least 80% in equity and equity-related instruments. Under the Old Tax Regime, qualifying investments up to ₹1,50,000 per financial year (shared across PPF, EPF, life insurance premiums, NSC, and ELSS) are eligible for deduction under Section 80C.',
          'Under the New Tax Regime (default under Section 115BAC), Section 80C deductions are not available—so investors choosing the New Regime do not receive upfront 80C tax relief on fresh ELSS purchases.',
        ],
      },
      {
        id: 'sip-installment-lock-in',
        heading: 'The 3-Year Per-Installment Lock-In Rule',
        paragraphs: [
          'ELSS has the shortest statutory lock-in (3 years) among traditional Section 80C options. Importantly, if you invest via monthly SIP, each individual monthly installment is locked for 3 years from its specific allotment date—not from the first SIP date.',
        ],
        bullets: [
          'Units purchased in April 2026 unlock in April 2029; units purchased in March 2027 unlock in March 2030.',
          'After 3 years, units remain invested automatically unless redeemed; you do not have to sell at year 3.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Old Regime Section 80C Headroom Check',
      scenario:
        'A salaried individual opting for the Old Regime contributes ₹72,000 annually to EPF and ₹18,000 toward eligible term cover.',
      outcome:
        'Existing 80C usage is ₹90,000, leaving ₹60,000 headroom inside the ₹1,50,000 statutory cap. Adding ₹5,000/month in ELSS fills the remaining ₹60,000 deduction capacity while participating in equity markets.',
      caveat:
        'Always verify whether the Old or New Tax Regime yields lower overall tax before committing to lock-in instruments solely for deductions.',
    },
    keyTakeaways: [
      'Section 80C deduction for ELSS applies only under the Old Tax Regime (up to ₹1.5L total cap).',
      'Each SIP installment carries an independent 3-year lock-in period from unit allotment.',
      'Being 80%+ equity, ELSS carries high market volatility and suits 5+ year investment horizons.',
    ],
    relatedCalculatorIds: ['elss', 'tax', 'ppf'],
    relatedServiceIds: ['inv-elss', 'tax-itr-filing', 'inv-sip'],
    relatedArticleIds: [
      'art-tax-old-vs-new-regime',
      'art-inv-mf-fundamentals',
      'art-bank-ppf-rules',
    ],
    officialReferences: [
      { label: 'Income Tax India — Deductions', url: OFFICIAL_PORTALS.incomeTaxPortal.url, authority: 'Income Tax Dept' },
      { label: 'AMFI Tax Corner', url: OFFICIAL_PORTALS.amfiIndia.url, authority: 'AMFI' },
    ],
    regulatoryDisclosure: INV_DISC,
  },
  {
    id: 'art-inv-index-etfs',
    slug: 'index-funds-and-etfs-basics',
    categorySlug: 'investments',
    title: 'Index Funds & ETFs: Passive Market Tracking, Tracking Error & Liquidity',
    summary:
      'Compare Index Mutual Funds and Exchange Traded Funds (ETFs), how they replicate benchmarks like Nifty 50 or Sensex, and key operational differences.',
    readingTimeMinutes: 5,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['index fund', 'etf', 'passive investing', 'tracking error', 'demat', 'nifty 50'],
    sections: [
      {
        id: 'passive-indexing-concept',
        heading: 'How Passive Index Replication Works',
        paragraphs: [
          'Instead of trying to outperform a market benchmark through active stock picking, passive funds replicate a target index (such as Nifty 50, BSE Sensex, or Nifty Next 50) by holding the same constituent securities in matching weights.',
          'Because research and portfolio turnover costs are lower, passive funds generally carry lower Total Expense Ratios than actively managed equity funds, though they cannot outperform their underlying benchmark before fees.',
        ],
      },
      {
        id: 'index-fund-vs-etf',
        heading: 'Operational Differences: Index Fund vs. ETF',
        paragraphs: [
          'An Index Mutual Fund operates like a standard open-ended mutual fund—bought and redeemed directly with the AMC at end-of-day NAV without requiring a demat or trading account. Automated SIPs work seamlessly.',
          'An Exchange Traded Fund (ETF) trades continuously on NSE/BSE during market hours, requiring a demat and broking account. ETF market prices may trade slightly above or below real-time iNAV depending on order-book liquidity and bid-ask spreads.',
        ],
        bullets: [
          'Tracking Error: Measures the standard deviation of return difference between the fund and its benchmark index.',
          'ETF Liquidity Risk: Thinly traded ETFs can exhibit wide bid-ask spreads during volatile sessions.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Impact of Tracking Error & Bid-Ask Spread',
      scenario:
        'Suppose a Nifty 50 index delivers 11.40% over a year while an Index Fund tracks it with a 0.25% expense ratio and 0.08% tracking difference.',
      outcome:
        'The fund approximates ~11.07% net of tracking drag, whereas an investor buying an illiquid ETF at a 0.60% market premium over iNAV suffers immediate entry slippage.',
      caveat:
        'FinAura Capital shares ETF concepts strictly for educational literacy and does not offer equity broking or demat execution.',
    },
    keyTakeaways: [
      'Index Funds do not need a demat account and settle at end-of-day NAV; ETFs trade live on stock exchanges.',
      'Check both expense ratio and historical tracking difference before evaluating passive schemes.',
      'For ETFs, check average daily traded volume and use limit orders near iNAV rather than market orders.',
    ],
    relatedCalculatorIds: ['sip', 'cagr', 'lumpsum'],
    relatedServiceIds: ['inv-etfs-index-funds', 'inv-stocks-equity', 'inv-mutual-funds'],
    relatedArticleIds: [
      'art-inv-compounding-nav-ter',
      'art-inv-mf-fundamentals',
      'art-inv-risk-diversification',
    ],
    officialReferences: [
      { label: 'SEBI Passive Mutual Funds Circulars', url: 'https://www.sebi.gov.in/', authority: 'SEBI' },
      { label: 'AMFI Index & ETF Education', url: OFFICIAL_PORTALS.amfiIndia.url, authority: 'AMFI' },
    ],
    regulatoryDisclosure: INV_DISC,
  },
  {
    id: 'art-inv-risk-diversification',
    slug: 'risk-diversification-asset-allocation',
    categorySlug: 'investments',
    title: 'Risk, Diversification & Asset Allocation Across Time Horizons',
    summary:
      'Explore systematic vs. unsystematic risk, why blending uncorrelated asset classes reduces volatility, and how time horizon guides allocation.',
    readingTimeMinutes: 6,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['asset allocation', 'diversification', 'riskometer', 'volatility', 'rebalancing'],
    sections: [
      {
        id: 'diversification-limits',
        heading: 'What Diversification Can and Cannot Eliminate',
        paragraphs: [
          'Concentrating all wealth in one company, sector, or fixed-income issuer exposes a household to idiosyncratic risk—if that single entity defaults or collapses, recovery can be permanently impaired. Diversifying across dozens of issuers reduces single-company risk.',
          'However, market-wide (systematic) risk—such as broad recessions, global interest-rate shocks, or liquidity crunches—affects nearly all equities simultaneously. Holding uncorrelated or low-correlation assets such as high-grade debt, sovereign fixed income, or gold helps cushion portfolio drawdowns.',
        ],
      },
      {
        id: 'horizon-based-allocation',
        heading: 'Matching Asset Classes to Goal Horizons',
        paragraphs: [
          'Short-term needs (0–3 years) generally require capital preservation and instant liquidity, because an equity drawdown right before a deadline leaves insufficient time to recover. Medium-term horizons (3–5 years) often use balanced debt or conservative hybrid exposure.',
          'Long-term wealth goals (5–15+ years) can better absorb interim equity volatility in pursuit of inflation-beating real returns, supported by periodic rebalancing.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Sequence Risk Near a 2-Year Goal',
      scenario:
        'Suppose ₹10 Lakh earmarked for a home down payment due in 18 months sits 100% in small-cap equities, and markets fall 30% six months before purchase.',
      outcome:
        'The corpus drops to ₹7 Lakh, forcing either a delayed purchase or expensive borrowing—demonstrating why short-dated liabilities should stay isolated from volatile equity exposure.',
      caveat:
        'Asset allocation discussions here are educational principles, not personalized investment advice; FinAura Capital is an AMFI MFD (not a SEBI RIA).',
    },
    keyTakeaways: [
      'Asset allocation typically drives long-term portfolio stability far more than short-term fund picking.',
      'Avoid mixing emergency cash or 1–2 year goals with high-volatility equity schemes.',
      'Annual rebalancing restores target weights by trimming over-grown assets and adding to under-weighted ones.',
    ],
    relatedCalculatorIds: ['goal', 'retirement', 'emergency-fund'],
    relatedServiceIds: ['inv-mutual-funds', 'inv-bonds-fixed-income', 'inv-digital-gold'],
    relatedArticleIds: [
      'art-plan-goal-planning',
      'art-plan-risk-awareness',
      'art-inv-mf-fundamentals',
    ],
    officialReferences: [
      { label: 'SEBI Investor Awareness Resources', url: 'https://investor.sebi.gov.in/', authority: 'SEBI' },
      { label: 'AMFI Riskometer Guide', url: OFFICIAL_PORTALS.amfiIndia.url, authority: 'AMFI' },
    ],
    regulatoryDisclosure: INV_DISC,
  },
  {
    id: 'art-inv-compounding-nav-ter',
    slug: 'compounding-nav-expense-ratios',
    categorySlug: 'investments',
    title: 'Power of Compounding, NAV Myths & Expense Ratio Arithmetic',
    summary:
      'Debunk low-NAV NFO myths, understand why compounding rewards early time-in-market, and calculate how Total Expense Ratios affect net outcomes.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['compounding', 'nav', 'expense ratio', 'ter', 'nfo myth', 'cagr'],
    sections: [
      {
        id: 'time-over-amount',
        heading: 'Why Time in Market Beats Waiting to Start Big',
        paragraphs: [
          'Compounding occurs when returns generated in earlier years begin generating returns of their own. Because growth is exponential rather than linear, the final 5 years of a 20-year horizon typically generate more rupee growth than the first 10 years combined.',
          'Starting earlier—even with modest monthly amounts—gives compounding extra years to work compared with delaying until a larger income arrives.',
        ],
      },
      {
        id: 'nav-myth-and-ter',
        heading: 'Why a ₹10 NFO Is Not "Cheaper" Than a ₹100 Fund',
        paragraphs: [
          'A persistent misconception is that buying a New Fund Offer (NFO) at ₹10 NAV is cheaper than buying an established fund at ₹100 NAV. In reality, if two schemes hold identical portfolios and rise 15%, ₹10 becomes ₹11.50 (+15%) and ₹100 becomes ₹115.00 (+15%)—an investor’s ₹1,00,000 investment grows to ₹1,15,000 in both cases.',
          'What actually alters net investor returns over decades is portfolio performance, asset allocation, exit loads, taxes, and the Total Expense Ratio (TER)—the annual fee deducted daily from scheme assets before publishing NAV.',
        ],
      },
    ],
    illustrativeExample: {
      title: '₹10 NAV vs. ₹100 NAV Return Parity',
      scenario:
        'Investor A places ₹1,00,000 into Fund X at ₹10 NAV (10,000 units). Investor B places ₹1,00,000 into Fund Y at ₹100 NAV (1,000 units). Both underlying portfolios gain 12% over one year.',
      outcome:
        'Fund X NAV becomes ₹11.20 (10,000 × 11.20 = ₹1,12,000). Fund Y NAV becomes ₹112.00 (1,000 × 112.00 = ₹1,12,000). Unit count differs, rupee wealth is identical.',
      caveat:
        'All mutual fund NAVs already reflect daily deduction of Total Expense Ratio; evaluate scheme mandates and track records rather than unit price.',
    },
    keyTakeaways: [
      'Start early—time horizon magnifies compounding exponentially more than small yield differences.',
      'NAV reflects unit valuation, not "cheapness" or "expensiveness" of a mutual fund.',
      'Always compare CAGR over multi-year rolling periods rather than trailing 1-year spikes.',
    ],
    relatedCalculatorIds: ['cagr', 'sip', 'lumpsum'],
    relatedServiceIds: ['inv-mutual-funds', 'inv-sip', 'inv-etfs-index-funds'],
    relatedArticleIds: [
      'art-inv-mf-fundamentals',
      'art-inv-sip-explained',
      'art-inv-index-etfs',
    ],
    officialReferences: [
      { label: 'AMFI NAV & Expense Ratio FAQs', url: OFFICIAL_PORTALS.amfiIndia.url, authority: 'AMFI' },
      { label: 'SEBI Mutual Fund Regulations', url: 'https://www.sebi.gov.in/', authority: 'SEBI' },
    ],
    regulatoryDisclosure: INV_DISC,
  },
];
