import { SITE_CONFIG, OFFICIAL_PORTALS } from '../../../config/site';
import { KnowledgeArticle } from '../types';
import { KNOWLEDGE_LAST_REVIEWED } from '../categories';

const PLAN_DISC =
  'Educational literacy only: FinAura Capital is an AMFI Registered Mutual Fund Distributor (ARN-353581) and is not a SEBI Registered Investment Adviser (RIA). Planning frameworks shared here are general concepts, not personalized financial advice.';

export const PLANNING_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-plan-budgeting',
    slug: 'building-a-monthly-household-budget',
    categorySlug: 'personal-finance',
    title: 'Building a Practical Monthly Budget: The 50 / 30 / 20 Baseline & Cash-Flow Clarity',
    summary:
      'Turn monthly salary or variable business receipts into an intentional spending, debt-servicing, and savings routine using realistic tracking.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['budgeting', '50 30 20', 'cash flow', 'savings rate', 'expenses'],
    sections: [
      {
        id: 'pay-yourself-first',
        heading: 'Reverse Budgeting: Pay Savings & Goals First',
        paragraphs: [
          'Traditional budgeting tries to save "whatever is left over" at month-end—which often shrinks to zero. Effective household cash-flow management reverses the sequence: automate goal SIPs, RDs, and insurance reserves within 3–5 days of income credit, then spend comfortably within the remaining balance.',
          'The popular 50 / 30 / 20 guideline (50% essential needs and EMIs, 30% discretionary wants, 20%+ savings and debt prepayment) serves as a practical starting anchor—though metro housing costs or aggressive early-retirement goals often warrant tailoring ratios deliberately.',
        ],
      },
      {
        id: 'handling-lumpy-expenses',
        heading: 'Accounting for Irregular Annual Expenses',
        paragraphs: [
          'Budgets frequently break because of predictable annual spikes—school fees, motor/health insurance renewals, festival gifts, or vehicle servicing. Dividing total annual non-monthly bills by 12 and parking that monthly slice into a dedicated recurring account smooths cash flow year-round.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Converting Annual Bills Into Monthly Sinking Funds',
      scenario:
        'A household earning ₹1,00,000/month faces ₹72,000/year in annual school fees, car insurance, and medical premiums.',
      outcome:
        'Setting aside ₹6,000/month automatically into a separate savings/RD pocket prevents raiding credit cards or pausing SIPs when annual renewal bills arrive.',
      caveat:
        'Adjust ratios realistically for local rent, dependent care, and variable self-employed income months.',
    },
    keyTakeaways: [
      'Automate goal savings shortly after salary receipt rather than saving leftovers.',
      'Convert predictable annual expenses into monthly sinking-fund allocations.',
      'Review 90 days of bank/UPI statements to uncover unnoticed recurring subscription leaks.',
    ],
    relatedCalculatorIds: ['sip', 'emergency-fund', 'goal'],
    relatedServiceIds: ['inv-sip', 'bank-savings-account', 'bank-rd'],
    relatedArticleIds: [
      'art-plan-emergency-fund',
      'art-plan-goal-planning',
      'art-inv-sip-explained',
    ],
    officialReferences: [
      { label: 'SEBI Financial Education Workbooks', url: 'https://investor.sebi.gov.in/', authority: 'SEBI' },
    ],
    regulatoryDisclosure: PLAN_DISC,
  },
  {
    id: 'art-plan-emergency-fund',
    slug: 'emergency-fund-sizing-and-liquidity',
    categorySlug: 'personal-finance',
    title: 'Sizing & Holding an Emergency Fund: Separating Safety From Equity Risk',
    summary:
      'Calculate how many months of essential expenses and EMIs belong in instant-access cash reserves before taking equity market risk.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['emergency fund', 'contingency', 'liquidity', '6 months', 'savings'],
    sections: [
      {
        id: 'sizing-months-of-cover',
        heading: 'How Many Months of Runway Does Your Household Need?',
        paragraphs: [
          'An emergency fund shields a household from job transitions, temporary business slowdowns, or unexpected non-covered family expenses—preventing forced equity selling at market lows or high-interest personal borrowing.',
          'Dual-income households with stable salaried roles commonly size 3–6 months of core essentials (rent, groceries, utilities, EMIs, school fees, insurance premiums—excluding discretionary lifestyle spending). Single-earner families, consultants, or business owners typically target 6–12 months.',
        ],
      },
      {
        id: 'where-to-park-it',
        heading: 'Prioritizing Liquidity Over Return',
        paragraphs: [
          'Because emergencies strike unpredictably, emergency reserves belong strictly in instant-liquidity, low-volatility avenues (such as sweep-ready bank savings accounts, breakable FDs, or conservative ultra-liquid instruments)—never inside equity funds, ELSS (3-year lock-in), or real estate.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Separating Core Essentials From Lifestyle Wants',
      scenario:
        'A family spends ₹85,000/month total, of which ₹55,000 covers housing, groceries, utilities, and EMIs while ₹30,000 covers dining out and travel.',
      outcome:
        'A 6-month essential emergency target is 6 × ₹55,000 = ₹3,30,000 (not ₹5,10,000), making the goal faster to complete without over-hoarding idle cash.',
      caveat:
        'Verify DICGC ₹5L per-bank deposit limits and instant redemption T+0/T+1 bank settlement windows.',
    },
    keyTakeaways: [
      'Build at least a starter 3-month emergency cushion alongside term/health cover before aggressive equity investing.',
      'Size reserves strictly around essential monthly living expenses plus mandatory EMIs.',
      'Keep emergency cash separate from daily UPI spend accounts so it is not accidentally eroded.',
    ],
    relatedCalculatorIds: ['emergency-fund', 'fd', 'rd'],
    relatedServiceIds: ['bank-savings-account', 'bank-fd', 'ins-health'],
    relatedArticleIds: [
      'art-plan-budgeting',
      'art-bank-dicgc-safety',
      'art-ins-health-basics',
    ],
    officialReferences: [
      { label: 'SEBI Pocket Money / Household Education', url: 'https://investor.sebi.gov.in/', authority: 'SEBI' },
    ],
    regulatoryDisclosure: PLAN_DISC,
  },
  {
    id: 'art-plan-inflation',
    slug: 'inflation-purchasing-power-erosion',
    categorySlug: 'personal-finance',
    title: 'Inflation & Purchasing-Power Erosion: Nominal vs. Real Returns',
    summary:
      'Discover why 6%–8% inflation quietly halves purchasing power over a decade and why evaluating post-tax, inflation-adjusted returns matters.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['inflation', 'purchasing power', 'real return', 'cpi', 'education inflation'],
    sections: [
      {
        id: 'silent-erosion',
        heading: 'How Compounding Works Against Idle Cash',
        paragraphs: [
          'Inflation means each rupee buys slightly fewer goods and services next year than today. While headline CPI tracks general consumer baskets, household categories like college tuition, specialist healthcare, and urban housing frequently inflate faster than headline averages.',
          'Crucially, inflation compounds just like investments: at 7% annual inflation, an expense costing ₹10,00,000 today rises to roughly ₹19,67,000 in 10 years and ₹38,70,000 in 20 years.',
        ],
      },
      {
        id: 'real-return-formula',
        heading: 'Measuring Real Return After Tax & Inflation',
        paragraphs: [
          'If a taxable deposit yields 7.0% nominal interest, a 30% slab taxpayer nets ~4.82% post-tax (including cess). Against 6.0% inflation, real purchasing power actually shrinks by roughly -1.1% per year—even though nominal rupee balance grew!',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Education Cost Over a 12-Year Horizon',
      scenario:
        'A professional undergraduate program costing ₹12,00,000 today experiences an illustrative 8% annual education inflation.',
      outcome:
        'Twelve years later, the same degree is projected to cost ₹12,00,000 × (1.08)^12 ≈ ₹30,21,800—showing why Goal SIP planning must target inflated future cost rather than today’s sticker price.',
      caveat:
        'Category inflation rates fluctuate over cycles; revisit long-term goal estimates every 2–3 years.',
    },
    keyTakeaways: [
      'Always inflate multi-year education, marriage, and retirement targets before computing SIP amounts.',
      'Evaluate savings instruments on post-tax real returns (return minus taxes and inflation).',
      'Keeping 15-year wealth goals exclusively in low-yield cash carries severe purchasing-power risk.',
    ],
    relatedCalculatorIds: ['inflation', 'goal', 'retirement'],
    relatedServiceIds: ['inv-mutual-funds', 'inv-sip', 'bank-fd'],
    relatedArticleIds: [
      'art-plan-goal-planning',
      'art-plan-retirement',
      'art-inv-compounding-nav-ter',
    ],
    officialReferences: [
      { label: 'RBI Inflation & Monetary Policy Literacy', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: PLAN_DISC,
  },
  {
    id: 'art-plan-goal-planning',
    slug: 'goal-based-financial-planning-guide',
    categorySlug: 'personal-finance',
    title: 'Goal-Based Planning: Tagging Investments to Milestones & Time Horizons',
    summary:
      'Structure short-, medium-, and long-term household milestones using our Goal SIP calculator and Life Milestone Roadmap workflow.',
    readingTimeMinutes: 6,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['goal planning', 'milestone roadmap', 'horizon', 'goal sip', 'priority'],
    sections: [
      {
        id: 'why-goal-tagging-works',
        heading: 'Replacing Ad-Hoc Purchases With Clear Life Milestones',
        paragraphs: [
          'Collecting random mutual funds or insurance policies without attaching them to defined household objectives leads to portfolio overlap and panic exits during market dips. Goal-based organization assigns every rupee of monthly SIP to a concrete horizon: Home Down Payment (5 yrs), Higher Education (10 yrs), or Retirement (25 yrs).',
        ],
      },
      {
        id: 'gliding-toward-near-goals',
        heading: 'De-Risking As a Milestone Approaches',
        paragraphs: [
          'Even if a 10-year milestone begins predominantly in growth-oriented assets, shifting accumulated capital progressively toward lower-volatility debt or liquid options 12–24 months ahead of the actual payment date shields the milestone against sudden market corrections.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Prioritizing Competing Milestones Within One Budget',
      scenario:
        'A family faces three goals: Car Upgrade (Yr 3, ₹10k/mo needed), Home Down Payment (Yr 6, ₹22k/mo needed), and Education (Yr 12, ₹18k/mo needed) on a ₹40,000/mo SIP budget.',
      outcome:
        'Using Earliest-First prioritization in our Goal Milestone Roadmap funds Yr 3 and Yr 6 fully while flagging the exact ₹10,000/mo gap on Yr 12 to close with future salary Step-ups.',
      caveat:
        'FinAura Capital facilitates mutual fund execution under ARN-353581; goal tools provide mathematical illustrations, not RIA financial plans.',
    },
    keyTakeaways: [
      'Inflation-adjust future costs and subtract compounded existing savings before sizing SIPs.',
      'Derisk equity-funded milestones progressively 1–2 years before the spend date.',
      'Use Step-up SIPs to close shortfalls on distant milestones as earnings grow.',
    ],
    relatedCalculatorIds: ['goal', 'step-up-sip', 'inflation'],
    relatedServiceIds: ['inv-sip', 'inv-step-up-sip', 'inv-stp'],
    relatedArticleIds: [
      'art-plan-inflation',
      'art-inv-risk-diversification',
      'art-plan-retirement',
    ],
    officialReferences: [
      { label: 'SEBI Investor Goal Education', url: 'https://investor.sebi.gov.in/', authority: 'SEBI' },
    ],
    regulatoryDisclosure: PLAN_DISC,
  },
  {
    id: 'art-plan-retirement',
    slug: 'retirement-planning-accumulation-drawdown',
    categorySlug: 'personal-finance',
    title: 'Retirement Planning: Coordinating EPF, PPF & Mutual Funds Across Two Phases',
    summary:
      'Examine how the Retirement Accumulation phase differs from the Post-Retirement Drawdown phase, sequence risk, and inflation-indexed SWPs.',
    readingTimeMinutes: 7,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['retirement planning', 'corpus', 'sequence risk', 'swp', 'epf', 'ppf'],
    sections: [
      {
        id: 'two-phases-of-retirement',
        heading: 'Phase 1 (Accumulation) vs. Phase 2 (Drawdown)',
        paragraphs: [
          'During working decades (Accumulation), volatility works in favor of steady savers because regular monthly contributions (EPF, PPF, SIPs) purchase more units during market dips. Upon retirement (Drawdown), the direction reverses: households withdraw monthly expenses while inflation keeps rising over a 25–30 year retired lifespan.',
        ],
      },
      {
        id: 'sequence-of-returns-risk',
        heading: 'Guarding Against Sequence-of-Returns Risk',
        paragraphs: [
          'Experiencing a sharp equity market decline in the first 2–3 years of retirement while withdrawing fixed monthly cash flows depletes units permanently ("sequence risk"). Maintaining a multi-bucket cash/debt runway for near-term retired expenses alongside healthcare insurance helps prevent forced equity redemptions during downturns.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Why Monthly Expenses Triple Over 20 Years',
      scenario:
        'A 38-year-old spending ₹60,000/month today plans to retire at age 60 (22 years ahead) assuming 6% annual inflation.',
      outcome:
        'At age 60, ₹60,000/month escalates to roughly ₹2,16,000/month just to maintain identical lifestyle purchasing power—illustrating why combining EPF/PPF stability with disciplined equity SIPs is evaluated early.',
      caveat:
        'Healthcare inflation and personal longevity assumptions differ sharply; review projections every 2 years.',
    },
    keyTakeaways: [
      'No bank loan funds retirement—start compounding early alongside mandatory EPF.',
      'Separate healthcare protection from retirement drawdown reserves.',
      'Avoid withdrawing the entire retirement corpus in Year 1 without managing withdrawal-rate sustainability.',
    ],
    relatedCalculatorIds: ['retirement', 'swp', 'epf', 'ppf'],
    relatedServiceIds: ['inv-sip', 'inv-swp', 'pf-eps-pension'],
    relatedArticleIds: [
      'art-plan-inflation',
      'art-pf-eps-edli-nomination',
      'art-inv-stepup-swp-stp',
    ],
    officialReferences: [
      { label: 'SEBI Retirement Literacy Materials', url: 'https://investor.sebi.gov.in/', authority: 'SEBI' },
      { label: 'PFRDA / NPS Educational Info', url: 'https://www.pfrda.org.in/', authority: 'PFRDA' },
    ],
    regulatoryDisclosure: PLAN_DISC,
  },
  {
    id: 'art-plan-risk-awareness',
    slug: 'financial-risk-awareness-framework',
    categorySlug: 'personal-finance',
    title: 'Financial Risk Awareness: Market, Credit, Liquidity & Concentration Risks',
    summary:
      'Move beyond seeing "risk" solely as stock-market dips—evaluate credit default, illiquidity lock-ins, single-asset concentration, and inflation drag.',
    readingTimeMinutes: 5,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['financial risk', 'liquidity risk', 'credit risk', 'concentration risk', 'market risk'],
    sections: [
      {
        id: 'four-dimensions-of-risk',
        heading: 'Four Overlooked Dimensions of Financial Risk',
        paragraphs: [
          'Every financial product exchanges one risk for another. Understanding the trade-offs protects households from unexpected surprises:',
        ],
        bullets: [
          'Market / Volatility Risk: Daily price fluctuations in equities, equity mutual funds, and long-duration bonds during interest-rate swings.',
          'Credit / Default Risk: Risk that an issuer (corporate FD, unregulated chit, or low-rated debt paper) delays or defaults on interest or principal.',
          'Liquidity Risk: Inability to exit quickly near fair value without steep penalties or distress discounts (common in real estate, thinly traded bonds, or locked-in products).',
          'Concentration Risk: Over-weighting employer stock, a single sector fund, or one real-estate property.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Why High-Yield Unsecured Corporate Paper Carries Credit Risk',
      scenario:
        'An investor moves ₹5 Lakh from a scheduled bank FD yielding 7% into an unrated private fixed-income scheme promising 14% "guaranteed".',
      outcome:
        'If the issuer faces liquidity distress, DICGC insurance does not apply—putting 100% of principal at default risk in exchange for an extra 7% promise.',
      caveat:
        'Always verify regulatory oversight (SEBI, RBI, IRDAI) before committing funds to any financial product.',
    },
    keyTakeaways: [
      'Zero-volatility options often carry hidden inflation or lock-in liquidity risks.',
      'Higher promised fixed yields almost always embed higher underlying credit default risk.',
      'Verify SEBI/RBI registration directly on official regulator portals before investing.',
    ],
    relatedCalculatorIds: ['cagr', 'inflation', 'emergency-fund'],
    relatedServiceIds: ['inv-mutual-funds', 'inv-bonds-fixed-income', 'bank-fd'],
    relatedArticleIds: [
      'art-inv-risk-diversification',
      'art-plan-fraud-safety',
      'art-bank-dicgc-safety',
    ],
    officialReferences: [
      { label: 'RBI Sachet Portal', url: 'https://sachet.rbi.org.in/', authority: 'RBI' },
      { label: 'SEBI Investor Caution Notices', url: 'https://www.sebi.gov.in/', authority: 'SEBI' },
    ],
    regulatoryDisclosure: PLAN_DISC,
  },
  {
    id: 'art-plan-fraud-safety',
    slug: 'financial-fraud-and-phishing-awareness',
    categorySlug: 'personal-finance',
    title: 'Recognizing Financial Frauds, Assured-Return Scams & Credential Phishing',
    summary:
      'Spot red flags of unregistered "guaranteed return" schemes, social-media stock tip scams, KYC phishing SMS links, and OTP/UAN fraud.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['fraud safety', 'phishing', 'rbi sachet', 'cybercrime', 'guaranteed return scam'],
    sections: [
      {
        id: 'red-flags-of-scams',
        heading: 'Immediate Red Flags in Financial Solicitations',
        paragraphs: [
          'Regulated financial institutions NEVER promise assured double-digit monthly returns in equities, crypto, or forex, NEVER force you to transfer money into personal bank/UPI IDs of "relationship managers", and NEVER demand OTPs, ATM PINs, CVVs, or UAN passwords to "unlock KYC" or "prevent account suspension".',
        ],
        bullets: [
          'Clone & Deepfake Apps: Always install investment, banking, and EPFO apps strictly from official Google Play / Apple App Store listings linked from official websites.',
          'Payment Destination Check: Mutual fund purchases via AMFI distributors credit Indian Clearing Corporation (ICCL) / BSE Star MF / NSE NMF II / AMC escrow accounts—never an individual’s personal bank account.',
        ],
      },
      {
        id: 'reporting-channels',
        heading: 'Official Indian Reporting Channels',
        paragraphs: [
          'Report unauthorized banking/UPI fraud immediately via National Cyber Crime Helpline 1930 and cybercrime.gov.in, unauthorized deposit-taking entities via RBI Sachet, and securities market complaints via SEBI SCORES.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Verifying a Genuine Mutual Fund Mandate',
      scenario:
        'A caller asks an investor to approve a ₹50,000 UPI "verification collect request" or share an Aadhaar OTP to fix a mutual fund KYC.',
      outcome:
        'Legitimate KYC portals never require paying money to "verify KYC" or reading OTPs over phone calls—disconnecting immediately and checking official RTA/regulator status prevents irreversible loss.',
      caveat:
        'FinAura Capital strictly collects zero passwords, zero OTPs, and zero bank PINs via forms, WhatsApp, or phone calls.',
    },
    keyTakeaways: [
      'Never share OTPs, UPI PINs, banking passwords, CVVs, or EPFO UAN passwords with anyone.',
      'Mutual fund investments are market-linked; treat any "guaranteed 2–5% monthly profit" pitch as fraudulent.',
      'Verify ARN/RIA numbers directly on amfiindia.com or sebi.gov.in.',
    ],
    relatedCalculatorIds: ['emergency-fund'],
    relatedServiceIds: ['pf-uan-activation', 'bank-savings-account', 'inv-mutual-funds'],
    relatedArticleIds: ['art-bank-dicgc-safety', 'art-plan-risk-awareness', 'art-pf-uan-activation'],
    officialReferences: [
      { label: 'RBI Sachet (Report Unauthorized Entities)', url: 'https://sachet.rbi.org.in/', authority: 'RBI' },
      { label: 'SEBI SCORES Portal', url: OFFICIAL_PORTALS.sebiScores.url, authority: 'SEBI' },
    ],
    regulatoryDisclosure: PLAN_DISC,
  },
];
