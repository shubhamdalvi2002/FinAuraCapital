import { CalcType } from '../lib/calculatorMath';

export type ServiceVerticalSlug =
  | 'investments'
  | 'insurance'
  | 'banking'
  | 'loans'
  | 'taxation-gst-accounting'
  | 'pf-epfo';

export interface SubOffering {
  title: string;
  tag: string;
  desc: string;
  points: string[];
}

export interface AssistantTopicData {
  key: string;
  label: string;
  title: string;
  tag: string;
  content: string;
  highlights: string[];
}

export interface ServiceVertical {
  slug: ServiceVerticalSlug;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  badge: string;
  summary: string;
  highlights: string[];
  offerings: SubOffering[];
  checklistTitle: string;
  checklist: string[];
  disclosure: string;
  relatedCalculators: Array<{ tab: CalcType; label: string }>;
  contactServiceValue: string;
  hasNjWealthActions?: boolean;
  assistantPrompt: string;
  assistantTopics: AssistantTopicData[];
}

export const SERVICE_VERTICALS: ServiceVertical[] = [
  {
    slug: 'investments',
    number: '01',
    name: 'Investments',
    shortName: 'Investments',
    tagline: 'Mutual Funds, SIP, SWP, STP, ETFs & Goal Planning',
    badge: 'AMFI ARN-353581 • NJ Wealth',
    summary:
      'Guided mutual fund distribution and long-term portfolio structuring powered by NJ Wealth infrastructure — aligning equity, hybrid, and debt allocations to your life goals.',
    highlights: [
      'Paperless NJ Wealth onboarding',
      'SIP, SWP, STP & ETF guidance',
      'Goal & risk-horizon alignment',
    ],
    offerings: [
      {
        title: 'Mutual Funds Distribution',
        tag: 'Diversified Portfolios',
        desc: 'Access equity, hybrid, and debt mutual fund schemes aligned to your risk profile, liquidity needs, and holding horizon under AMFI ARN-353581.',
        points: [
          'Equity, Hybrid & Debt categories',
          'Scheme documentation & riskometer review',
          'Paperless digital onboarding via NJ Wealth',
        ],
      },
      {
        title: 'SIP (Systematic Investment Plan)',
        tag: 'Disciplined Accumulation',
        desc: 'Build wealth gradually through periodic monthly contributions, using rupee cost averaging across market cycles instead of lump-sum timing.',
        points: [
          'Flexible monthly installments starting ₹500',
          'Supports goal-based timelines',
          'Pause or step up as cash flows change',
        ],
      },
      {
        title: 'SWP (Systematic Withdrawal Plan)',
        tag: 'Structured Cash Flow',
        desc: 'Withdraw fixed amounts at chosen intervals from existing mutual fund holdings for retirement or regular cash-flow planning.',
        points: [
          'Customizable monthly payouts',
          'Remaining corpus stays invested',
          'Model sustainability in our SWP Calculator',
        ],
      },
      {
        title: 'STP (Systematic Transfer Plan)',
        tag: 'Phased Asset Allocation',
        desc: 'Deploy a lump sum systematically from a lower-volatility source scheme into a target scheme within the same fund house over time.',
        points: [
          'Staggers market entry risk',
          'Scheduled intra-AMC transfers',
          'Simulate migration in our STP tool',
        ],
      },
      {
        title: 'ETFs & Index Tracking',
        tag: 'Passive Exposure',
        desc: 'Understand how exchange-traded funds track indices like Nifty 50 or Gold benchmarks with exchange liquidity via Demat accounts.',
        points: [
          'Transparent index tracking',
          'Intraday exchange liquidity',
          'Cost-conscious passive structure',
        ],
      },
      {
        title: 'Goal & Direct Equity Orientation',
        tag: 'Financial Literacy',
        desc: 'Foundational education on asset allocation, emergency reserves, direct equities vs. mutual funds, and risk diversification before committing capital.',
        points: [
          'Risk & horizon alignment',
          'Emergency fund prioritization',
          'Educational support for new investors',
        ],
      },
    ],
    checklistTitle: 'Onboarding Readiness',
    checklist: [
      'PAN Card & Aadhaar (KYC verification)',
      'Active bank account & cancelled cheque / bank proof',
      'Nominee details & mobile/email linked to Aadhaar',
      'Clear goal horizon & risk comfort assessment',
    ],
    disclosure:
      'Mutual Fund investments are subject to market risks. Read all scheme-related documents carefully. Distributed under AMFI Registration ARN-353581 (NJ Wealth Partner Code 103924).',
    relatedCalculators: [
      { tab: 'sip', label: 'SIP Calculator' },
      { tab: 'lumpsum', label: 'Lumpsum Calculator' },
      { tab: 'elss', label: 'ELSS Tax-Saver' },
      { tab: 'swp', label: 'SWP Calculator' },
      { tab: 'stp', label: 'STP Calculator' },
      { tab: 'retirement', label: 'Retirement Planner' },
      { tab: 'goal', label: 'Goal Planner' },
    ],
    contactServiceValue: 'Investments — Mutual Funds / SIP / ETFs',
    hasNjWealthActions: true,
    assistantPrompt: 'Which investment option would you like to explore?',
    assistantTopics: [
      {
        key: 'mutual_funds',
        label: 'Mutual Funds',
        title: 'Mutual Funds Distribution',
        tag: 'Wealth Creation',
        content:
          'A mutual fund pools money from multiple investors and invests it in a diversified portfolio of equities, bonds, or hybrid assets managed by professional fund managers. We facilitate paperless NJ Wealth onboarding under AMFI ARN-353581.',
        highlights: [
          'Diversified across Equity, Debt & Hybrid categories',
          'Riskometer & scheme document review',
          'Seamless NJ Wealth EWA portfolio tracking',
        ],
      },
      {
        key: 'sip',
        label: 'SIP (Systematic Investment)',
        title: 'Systematic Investment Plan (SIP)',
        tag: 'Disciplined Growth',
        content:
          'SIP allows you to invest a fixed amount regularly, usually monthly, into a mutual fund. It helps build investing discipline and harnesses rupee cost averaging across market cycles.',
        highlights: [
          'Start with as little as ₹500/month',
          'Rupee cost averaging reduces timing risk',
          'Model future value in our SIP Calculator',
        ],
      },
      {
        key: 'lumpsum',
        label: 'Lumpsum Investment',
        title: 'Lumpsum Investment',
        tag: 'One-Time Allocation',
        content:
          'Lumpsum investment means deploying surplus capital or bonuses in a single transaction, or parking in liquid funds and staggering via STP based on market valuation and time horizon.',
        highlights: [
          'Ideal for deploying surplus cash or bonuses',
          'Can be paired with STP for phased equity entry',
          'Aligned to horizon and asset allocation',
        ],
      },
      {
        key: 'swp',
        label: 'SWP (Systematic Withdrawal)',
        title: 'Systematic Withdrawal Plan (SWP)',
        tag: 'Regular Cash Flow',
        content:
          'SWP allows an investor to withdraw a fixed amount from a mutual fund investment at regular intervals while the remaining corpus stays invested.',
        highlights: [
          'Predictable monthly retirement/income cash flow',
          'Remaining units continue participating in growth',
          'Check corpus longevity in our SWP Calculator',
        ],
      },
      {
        key: 'stp',
        label: 'STP (Systematic Transfer)',
        title: 'Systematic Transfer Plan (STP)',
        tag: 'Phased Allocation',
        content:
          'STP automates transferring a fixed amount from one mutual fund scheme (often a liquid/debt scheme) to another (often equity) within the same AMC at set intervals.',
        highlights: [
          'Gradual Debt-to-Equity transition',
          'Helps manage sudden market volatility',
          'Simulate transfers in our STP Calculator',
        ],
      },
      {
        key: 'etf',
        label: 'ETFs & Direct Equity Orientation',
        title: 'ETFs & Index Tracking',
        tag: 'Low Cost Indexing',
        content:
          'Exchange Traded Funds (ETFs) track indices like Nifty 50 or Gold benchmarks and trade on exchanges via a Demat account, offering transparent passive exposure.',
        highlights: [
          'Tracks major equity & commodity indices',
          'Intraday exchange liquidity',
          'Cost-conscious passive portfolio building block',
        ],
      },
    ],
  },
  {
    slug: 'insurance',
    number: '02',
    name: 'Insurance',
    shortName: 'Insurance',
    tagline: 'Life, Health, Motor & Family Risk Protection',
    badge: 'Protection & Risk Cover',
    summary:
      'Safeguard your family’s financial goals and emergency savings against unexpected medical, life, or asset shocks before aggressively compounding wealth.',
    highlights: [
      'Term Life & Family Health Plans',
      'Super Top-Up & Critical Illness',
      'Policy Audit & Claim Guidance',
    ],
    offerings: [
      {
        title: 'Term Life Insurance',
        tag: 'Income Replacement',
        desc: 'Pure protection cover designed to secure dependents’ living expenses, liabilities, and long-term milestones in the event of an unforeseen tragedy.',
        points: [
          'Coverage sizing based on income & liabilities',
          'Rider evaluation (accidental / critical illness)',
          'Nominee & MWP Act awareness',
        ],
      },
      {
        title: 'Health & Family Floater (Mediclaim)',
        tag: 'Medical Shield',
        desc: 'Comprehensive hospitalization cover and super top-up structuring so medical inflation does not force premature mutual fund redemptions.',
        points: [
          'Individual, family floater & senior citizen plans',
          'Waiting period, room-rent & co-pay review',
          'Base policy + Super Top-Up optimization',
        ],
      },
      {
        title: 'Critical Illness & Personal Accident',
        tag: 'Lump-Sum Support',
        desc: 'Fixed-benefit protection providing lump-sum payouts upon specified critical diagnoses or accidental disability to protect household cash flow.',
        points: [
          'Covers income disruption during recovery',
          'Complements employer group mediclaim',
          'Tailored sum-insured selection',
        ],
      },
      {
        title: 'Motor, Home & Commercial Insurance',
        tag: 'Asset Protection',
        desc: 'Essential coverage for personal vehicles, residential property, and small business assets with clear add-on comparison (zero-dep, engine protect, NCB).',
        points: [
          'Two-wheeler & four-wheeler comprehensive cover',
          'Zero-depreciation & roadside assistance review',
          'Timely renewal & claim process support',
        ],
      },
    ],
    checklistTitle: 'What We Review Together',
    checklist: [
      'Existing personal or employer-provided policy copies',
      'Dependent family members, ages & medical history disclosures',
      'Outstanding home/personal loans & annual household expenses',
      'Preferred hospital network & sum-insured adequacy',
    ],
    disclosure:
      'Insurance is a subject matter of solicitation. Coverage terms, waiting periods, exclusions, and claim settlements are governed strictly by the respective insurer’s policy wordings.',
    relatedCalculators: [
      { tab: 'goal', label: 'Emergency Reserve Goal' },
      { tab: 'retirement', label: 'Retirement Planner' },
    ],
    contactServiceValue: 'Insurance — Term Life / Health / Motor',
    assistantPrompt: 'Which insurance protection topic can I explain?',
    assistantTopics: [
      {
        key: 'term_life',
        label: 'Term Life Insurance',
        title: 'Term Life Insurance',
        tag: 'Family Protection',
        content:
          'Term insurance provides high life cover at an affordable premium to replace household income and clear liabilities if the earning member passes away unexpectedly.',
        highlights: [
          'Typically sized at 10x–15x annual income + loans',
          'Keeps protection separate from investment',
          'Review claim settlement & policy terms carefully',
        ],
      },
      {
        key: 'health_insurance',
        label: 'Health & Mediclaim Cover',
        title: 'Health Insurance & Super Top-Ups',
        tag: 'Medical Security',
        content:
          'Personal health insurance protects your investments from rising hospitalization bills, even if you already have corporate group insurance that ends when switching jobs.',
        highlights: [
          'Check room-rent limits, waiting periods & restoration',
          'Combine base cover with Super Top-Up for higher limits',
          'Tax deduction benefits under Section 80D (Old Regime)',
        ],
      },
      {
        key: 'motor_asset',
        label: 'Motor & Asset Cover',
        title: 'Motor, Accident & Asset Insurance',
        tag: 'Asset Protection',
        content:
          'Comprehensive motor, personal accident, and property policies defend against third-party liabilities, repair costs, and disability-related income loss.',
        highlights: [
          'Zero-depreciation & NCB protection options',
          'Personal accident disability coverage',
          'Annual policy renewal & gap review',
        ],
      },
    ],
  },
  {
    slug: 'banking',
    number: '03',
    name: 'Banking',
    shortName: 'Banking',
    tagline: 'Deposits, Liquidity Structuring & Banking Hygiene',
    badge: 'Liquidity & Fixed Income',
    summary:
      'Optimize idle cash, emergency reserves, fixed deposits, and recurring deposits alongside banking account hygiene so short-term liquidity works efficiently.',
    highlights: [
      'Emergency Fund & FD/RD Planning',
      'Bank vs. Liquid Fund Comparison',
      'Senior Citizen & NRI Desk Support',
    ],
    offerings: [
      {
        title: 'Fixed Deposits (FD) & Recurring Deposits (RD)',
        tag: 'Capital Stability',
        desc: 'Structure short- and medium-term fixed-income deposits across maturity buckets (laddering) to balance safety, predictable interest, and liquidity.',
        points: [
          'FD laddering for periodic liquidity',
          'Cumulative vs. quarterly interest payout options',
          'Tax-saver 5-year FD & TDS threshold awareness',
        ],
      },
      {
        title: 'Emergency Reserve & Savings Optimization',
        tag: 'Cash Flow Buffer',
        desc: 'Ring-fence 6–12 months of living expenses across sweep-in savings accounts, FDs, or liquid funds so long-term SIPs remain undisturbed.',
        points: [
          '3 / 6 / 12-month emergency sizing',
          'Comparing savings sweep vs. liquid mutual funds',
          'Instant-redemption liquidity planning',
        ],
      },
      {
        title: 'Senior Citizen & NRI Banking Support',
        tag: 'Specialized Needs',
        desc: 'Guidance on SCSS (Senior Citizens’ Savings Scheme), NRE/NRO account structures, Form 15G/15H awareness, and nomination best practices.',
        points: [
          'Regular post-retirement interest planning',
          'NRE vs. NRO repatriation clarity',
          'Joint-holder & nomination hygiene',
        ],
      },
      {
        title: 'Account & Mandate Hygiene',
        tag: 'Operational Clarity',
        desc: 'Assistance in organizing primary vs. investment bank accounts, e-Mandate / OTM registration for SIPs, and KYC consistency across banking records.',
        points: [
          'Dedicated investment cash-flow account setup',
          'NACH / UPI AutoPay mandate assistance',
          'PAN–Aadhaar–Bank seeding verification',
        ],
      },
    ],
    checklistTitle: 'Banking Planning Essentials',
    checklist: [
      'Monthly fixed expenses & near-term 1–3 year cash goals',
      'Current savings/FD interest rates & maturity dates',
      'Income tax slab (for FD interest vs. debt fund comparison)',
      'Primary bank KYC & active e-Mandate readiness',
    ],
    disclosure:
      'Banking products, deposit rates, and account rules are governed by the respective scheduled banks / RBI guidelines. We provide educational comparison and liquidity structuring.',
    relatedCalculators: [
      { tab: 'goal', label: 'Emergency Goal Planner' },
      { tab: 'swp', label: 'Income Cash-Flow (SWP)' },
    ],
    contactServiceValue: 'Banking — FD / RD / Liquidity Planning',
    assistantPrompt: 'What banking or liquidity topic would you like to review?',
    assistantTopics: [
      {
        key: 'fd_rd',
        label: 'Fixed & Recurring Deposits',
        title: 'FD Laddering & RD Structuring',
        tag: 'Fixed Income',
        content:
          'Splitting lump sums across staggered FD maturities (FD laddering) preserves liquidity while locking predictable returns for short-term goals under 3 years.',
        highlights: [
          'Predictable principal & interest schedule',
          'TDS applies above statutory interest thresholds',
          'Ideal for near-term (<3 yr) non-negotiable goals',
        ],
      },
      {
        key: 'emergency_buffer',
        label: 'Emergency Reserve & Savings',
        title: 'Emergency Fund Structuring',
        tag: 'Cash Cushion',
        content:
          'Maintaining 6–12 months of essential household expenses across high-liquidity savings/sweep accounts or liquid funds prevents forced asset sales during emergencies.',
        highlights: [
          'Separates emergency cash from equity investments',
          'Balances T+0 / T+1 accessibility with yield',
          'Supports uninterrupted SIP continuity',
        ],
      },
      {
        key: 'senior_nri_banking',
        label: 'Senior Citizen & NRI Banking',
        title: 'Senior Citizen & NRI Banking Guidance',
        tag: 'Specialized Desk',
        content:
          'Guidance on SCSS, Senior Citizen FD rates, Form 15G/15H compliance, and NRE/NRO account demarcation for NRIs investing in India.',
        highlights: [
          'Structured monthly/quarterly cash-flow options',
          'NRE vs. NRO tax & repatriation clarity',
          'Consistent KYC & nomination alignment',
        ],
      },
    ],
  },
  {
    slug: 'loans',
    number: '04',
    name: 'Loans',
    shortName: 'Loans',
    tagline: 'Home, Property, LAMF, Business & Education Credit',
    badge: 'Credit & EMI Advisory',
    summary:
      'Access structured financing guidance and compare interest costs, repayment tenures, and balance-transfer opportunities — including Loan Against Mutual Funds without liquidating long-term compounding.',
    highlights: [
      'Home Loans & Balance Transfers',
      'Loan Against Mutual Funds (LAMF)',
      'EMI, Tenure & Prepayment Modeling',
    ],
    offerings: [
      {
        title: 'Home Loans & Balance Transfer',
        tag: 'Housing Credit',
        desc: 'Compare fixed vs. repo-linked floating rates, processing fees, and balance transfer savings to reduce total lifetime interest outgo.',
        points: [
          'New home purchase & construction loans',
          'Interest rate & balance transfer evaluation',
          'Prepayment vs. SIP trade-off analysis',
        ],
      },
      {
        title: 'Loan Against Mutual Funds (LAMF)',
        tag: 'Liquidity Without Selling',
        desc: 'Unlock short-term liquidity by pledging eligible mutual fund units instead of redeeming long-term investments prematurely.',
        points: [
          'Keep long-term compounding intact',
          'Interest charged only on utilized overdraft amount',
          'Digital lien-marking guidance',
        ],
      },
      {
        title: 'Loan Against Property (LAP)',
        tag: 'Secured Financing',
        desc: 'Leverage residential or commercial property for business expansion, debt consolidation, or major capital requirements at competitive secured rates.',
        points: [
          'Higher ticket sizes with longer tenures',
          'Overdraft / drop-line OD structuring',
          'Collateral & cash-flow eligibility check',
        ],
      },
      {
        title: 'Personal, Business & Education Loans',
        tag: 'Unsecured & Career Credit',
        desc: 'Navigate documentation, CIBIL score readiness, moratorium terms, and realistic EMI-to-income ratios before committing to credit.',
        points: [
          'MSME working capital & term loans',
          'Domestic & overseas education loan guidance',
          'Debt-to-income & credit hygiene review',
        ],
      },
    ],
    checklistTitle: 'Loan Readiness Checklist',
    checklist: [
      'PAN, Aadhaar & current address proof',
      'Last 6 months bank statements & latest Form 16 / 2–3 yrs ITR',
      'Salary slips (salaried) or GST/financials (self-employed)',
      'Existing loan repayment schedule & CIBIL score check',
    ],
    disclosure:
      'Loan sanctions, interest rates, LTV ratios, and processing fees are subject to the lending bank or NBFC’s credit appraisal and terms.',
    relatedCalculators: [
      { tab: 'emi', label: 'Loan EMI Calculator' },
      { tab: 'sip', label: 'SIP vs. Prepayment Model' },
    ],
    contactServiceValue: 'Loans — Home / Business / Personal / LAMF',
    assistantPrompt: 'Which loan or credit solution would you like to explore?',
    assistantTopics: [
      {
        key: 'home_loan',
        label: 'Home Loan & Balance Transfer',
        title: 'Home Loans & Balance Transfers',
        tag: 'Housing Credit',
        content:
          'Even a 0.50%–1.00% interest rate reduction or an annual extra EMI prepayment can shave years off a 20-year home loan. Test scenarios using our Loan EMI Calculator.',
        highlights: [
          'Compare repo-linked floating rate spreads',
          'Evaluate balance transfer net savings after fees',
          'Model monthly EMIs & interest share instantly',
        ],
      },
      {
        key: 'lamf',
        label: 'Loan Against Mutual Funds',
        title: 'Loan Against Mutual Funds (LAMF)',
        tag: 'Smart Liquidity',
        content:
          'Instead of redeeming equity or debt mutual funds for a short-term cash need and triggering exit loads or capital gains tax, units can be pledged for an overdraft line.',
        highlights: [
          'Investments continue staying invested',
          'Flexible overdraft interest only on drawn balance',
          'Avoids premature goal disruption',
        ],
      },
      {
        key: 'business_personal_loan',
        label: 'Business, LAP & Personal Loans',
        title: 'Business, Property & Personal Credit',
        tag: 'Credit Advisory',
        content:
          'We help evaluate EMI affordability (keeping total EMIs prudent relative to monthly income) and prepare clean financial documentation for faster sanctioning.',
        highlights: [
          'Secured LAP vs. unsecured business/personal loans',
          'Documentation & CIBIL hygiene preparation',
          'Education loan moratorium & Section 80E context',
        ],
      },
    ],
  },
  {
    slug: 'taxation-gst-accounting',
    number: '05',
    name: 'Taxation, GST & Accounting',
    shortName: 'Tax, GST & Accounts',
    tagline: 'ITR Filing, Capital Gains, GST Compliance & Bookkeeping',
    badge: 'Tax & Compliance Desk',
    summary:
      'End-to-end support for individual income tax planning, capital gains reconciliation, GST registration & filings, TDS compliance, and clean accounting for professionals and MSMEs.',
    highlights: [
      'ITR Filing & Capital Gains Reports',
      'Old vs. New Tax Regime Comparison',
      'GST Returns, TDS & Bookkeeping',
    ],
    offerings: [
      {
        title: 'Income Tax Return (ITR) & Capital Gains',
        tag: 'Direct Tax',
        desc: 'Accurate ITR filing for salaried individuals, freelancers, traders, and investors — covering STCG/LTCG on mutual funds & stocks, AIS/TIS reconciliation, and advance tax.',
        points: [
          'ITR-1, ITR-2, ITR-3 & ITR-4 filing assistance',
          'AIS / 26AS & broker capital-gains matching',
          'Advance tax & tax-loss harvesting awareness',
        ],
      },
      {
        title: 'Old vs. New Tax Regime Optimization',
        tag: 'Tax Saving Strategy',
        desc: 'Evaluate whether Old Regime deductions (80C ELSS, 80D health, NPS 80CCD(1B), HRA, Home Loan 24(b)) outperform New Regime lower slab rates.',
        points: [
          'Side-by-side tax liability comparison',
          'ELSS mutual fund & NPS tax-saving alignment',
          'Compare instantly in our Tax Regime Calculator',
        ],
      },
      {
        title: 'GST Registration & Return Filings',
        tag: 'Indirect Tax',
        desc: 'Streamlined GST registration, monthly/quarterly GSTR-1 & GSTR-3B filings, ITC (Input Tax Credit) reconciliation with GSTR-2B, and annual GST compliance.',
        points: [
          'New GSTIN registration & amendments',
          'GSTR-1, GSTR-3B & CMP-08 timely filing',
          'GSTR-2B ITC mismatch review',
        ],
      },
      {
        title: 'Accounting, TDS & MSME Compliance',
        tag: 'Bookkeeping',
        desc: 'Structured monthly bookkeeping, P&L and balance sheet preparation, TDS deduction/return filing, and audit-ready ledgers for growing businesses.',
        points: [
          'Monthly ledger & bank reconciliation',
          'TDS computation & Form 26Q/24Q coordination',
          'Balance sheet & cash-flow statements for loans',
        ],
      },
    ],
    checklistTitle: 'Documents Typically Required',
    checklist: [
      'Form 16 / Salary Slips & Form 26AS / AIS download',
      'Mutual Fund & Stock Capital Gains statements (NJ Wealth / Broker)',
      'Bank interest certificates, 80C / 80D / home loan interest proofs',
      'Sales/Purchase invoices & bank statements (for GST & Accounting)',
    ],
    disclosure:
      'Tax computations and calculators are illustrative based on prevailing Indian Income Tax & GST frameworks. Statutory filings and audit opinions are subject to verification of underlying records and applicable laws.',
    relatedCalculators: [
      { tab: 'tax', label: 'Income Tax Estimator' },
      { tab: 'elss', label: 'ELSS Tax-Saver Calculator' },
    ],
    contactServiceValue: 'Taxation, GST & Accounting',
    assistantPrompt: 'Which Taxation, GST, or Accounting service do you need help with?',
    assistantTopics: [
      {
        key: 'itr_capital_gains',
        label: 'ITR Filing & Capital Gains',
        title: 'Income Tax & Capital Gains Filing',
        tag: 'Direct Tax',
        content:
          'Filing accurate ITRs requires reconciling Form 16, AIS/TIS, dividend income, and short-term/long-term capital gains from mutual funds and equities.',
        highlights: [
          'Salaried, capital-gains, business & presumptive ITRs',
          'AIS / 26AS reconciliation to avoid notices',
          'Advance tax scheduling for non-salary income',
        ],
      },
      {
        key: 'tax_regime',
        label: 'Old vs. New Tax Regime',
        title: 'Old vs. New Regime Comparison',
        tag: 'Tax Optimization',
        content:
          'The New Regime offers lower default slab rates and ₹75,000 standard deduction for salaried taxpayers, while the Old Regime rewards substantial 80C, 80D, HRA, and home loan claims.',
        highlights: [
          'Test your exact numbers in our Tax Estimator',
          'Align Section 80C with ELSS mutual funds',
          'Evaluate NPS Section 80CCD benefits',
        ],
      },
      {
        key: 'gst_accounting',
        label: 'GST & Business Accounting',
        title: 'GST Compliance, TDS & Bookkeeping',
        tag: 'Business Desk',
        content:
          'Keep your business compliant and loan-ready with timely GSTR-1 / GSTR-3B filings, Input Tax Credit checks, TDS filings, and clean financial statements.',
        highlights: [
          'GST registration & periodic returns',
          'GSTR-2B ITC reconciliation',
          'Monthly bookkeeping & P&L / Balance Sheet prep',
        ],
      },
    ],
  },
  {
    slug: 'pf-epfo',
    number: '06',
    name: 'PF & EPFO Services',
    shortName: 'PF & EPFO',
    tagline: 'UAN, KYC, PF Transfer, Claims & Pension Assistance',
    badge: 'Retiral & EPFO Desk',
    summary:
      'Resolve stuck PF claims, merge multiple employer member IDs, fix KYC/date mismatches, and plan your EPF + EPS retirement corpus with guided end-to-end assistance.',
    highlights: [
      'UAN Activation & KYC Seeding',
      'PF Transfer (Form 13) & Consolidation',
      'Withdrawal Claims & e-Nomination',
    ],
    offerings: [
      {
        title: 'UAN Activation & KYC Seeding',
        tag: 'Account Setup',
        desc: 'Activate your Universal Account Number (UAN), link PAN, Aadhaar, and active bank details, and resolve demographic or Date-of-Exit mismatches.',
        points: [
          'UAN activation & password recovery',
          'PAN, Aadhaar & Bank IFSC verification',
          'Joint Declaration guidance for name/DOB corrections',
        ],
      },
      {
        title: 'PF Transfer & Member ID Merger (Form 13)',
        tag: 'Job-Switch Consolidation',
        desc: 'Consolidate PF balances from previous employers into your current active member ID so tax-exempt continuity (5-year service rule) is preserved.',
        points: [
          'Online Form 13 transfer filing guidance',
          'Missing Date-of-Exit resolution',
          'Preserves continuous 5-year tax-free status',
        ],
      },
      {
        title: 'PF Withdrawal & Advance Claims',
        tag: 'Form 31 / 19 / 10C',
        desc: 'Guided assistance for partial EPF advances (medical, housing, marriage) via Form 31 or final PF & EPS withdrawal (Form 19 & Form 10C) with minimal rejection risk.',
        points: [
          'Check rejection causes before applying',
          'Form 31 advance vs. Form 19 final settlement',
          'EPS pension withdrawal / Scheme Certificate (10C)',
        ],
      },
      {
        title: 'e-Nomination & Passbook Reconciliation',
        tag: 'Family & Corpus Audit',
        desc: 'Complete mandatory EPFO e-Nomination for EDLI insurance & pension security, and reconcile employer/employee contributions and annual interest credits.',
        points: [
          'Mandatory EPFO e-Nomination via Aadhaar e-Sign',
          'EPF + EPS passbook contribution audit',
          'Project retirement value in our EPF Calculator',
        ],
      },
    ],
    checklistTitle: 'Keep Handy for EPFO Support',
    checklist: [
      '12-digit UAN & UAN-linked mobile number',
      'PAN, Aadhaar (name/DOB matching EPFO) & active Bank Passbook',
      'Previous & current employer Member IDs / Date of Joining & Exit',
      'Latest EPFO Passbook PDF or rejection reason screenshot (if any)',
    ],
    disclosure:
      'FinAura Capital provides private advisory and procedural assistance for EPFO workflows; all approvals, KYC verifications, and disbursements are processed solely on official EPFO portals.',
    relatedCalculators: [
      { tab: 'epf', label: 'EPF Corpus Calculator' },
      { tab: 'retirement', label: 'Retirement Planner' },
    ],
    contactServiceValue: 'PF & EPFO Services',
    assistantPrompt: 'Which PF or EPFO service can I assist you with?',
    assistantTopics: [
      {
        key: 'uan_kyc',
        label: 'UAN Activation & KYC Fixes',
        title: 'UAN Activation & KYC Verification',
        tag: 'EPFO Setup',
        content:
          'Smooth PF claims require your UAN to be active with Aadhaar, PAN, and current bank IFSC approved by your employer and verified via UIDAI.',
        highlights: [
          'UAN activation & mobile update help',
          'Name / DOB / Father-name Joint Declaration guidance',
          'Bank IFSC & Aadhaar seeding checks',
        ],
      },
      {
        key: 'pf_transfer',
        label: 'PF Transfer (Form 13)',
        title: 'PF Transfer Across Employers',
        tag: 'Consolidation',
        content:
          'When changing jobs, transferring your old PF Member ID into the new one via Form 13 ensures you earn interest properly and maintain 5-year continuous service for tax-free withdrawal.',
        highlights: [
          'Prevents inoperative old PF accounts',
          'Maintains 5-year continuous service period',
          'Fixes missing Date-of-Exit blockers',
        ],
      },
      {
        key: 'pf_claims',
        label: 'PF Withdrawal & e-Nomination',
        title: 'Form 31 / 19 / 10C Claims & e-Nomination',
        tag: 'Claims & Security',
        content:
          'Whether filing a partial advance (Form 31), full settlement (Form 19), EPS pension benefit (Form 10C), or mandatory e-Nomination, avoiding KYC mismatches prevents claim rejections.',
        highlights: [
          'Pre-submission rejection risk check',
          'EPS pension service eligibility check',
          'Project EPF maturity in our EPF Calculator',
        ],
      },
    ],
  },
];

export const getVerticalBySlug = (slug?: string | null): ServiceVertical | undefined =>
  SERVICE_VERTICALS.find((v) => v.slug === slug);
