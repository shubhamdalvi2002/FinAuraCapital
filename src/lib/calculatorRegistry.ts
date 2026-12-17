import { CalcType } from './calculatorMath';

export type CalculatorCategory =
  | 'Investments'
  | 'Banking and Savings'
  | 'Insurance'
  | 'Loans'
  | 'Taxation'
  | 'Financial Planning Tools'
  | 'PF and EPFO';

export const CALCULATOR_CATEGORIES: ReadonlyArray<CalculatorCategory> = [
  'Investments',
  'Banking and Savings',
  'Insurance',
  'Loans',
  'Taxation',
  'Financial Planning Tools',
  'PF and EPFO',
];

export interface CalculatorRegistryEntry {
  id: CalcType;
  name: string;
  shortLabel: string;
  category: CalculatorCategory;
  description: string;
  keywords: string[];
  relatedCalculatorIds: CalcType[];
  relatedServiceIds: string[];
  seo: {
    title: string;
    description: string;
  };
  disclosure: string;
  hasSummarySheet: boolean;
  hasPdfExport: boolean;
  badgeText?: string;
}

export const CALCULATOR_REGISTRY: ReadonlyArray<CalculatorRegistryEntry> = [
  {
    id: 'sip',
    name: 'SIP Calculator',
    shortLabel: 'SIP',
    category: 'Investments',
    description:
      'Project monthly mutual fund SIP growth with start/end-of-month timing and optional annual percentage or rupee step-up.',
    keywords: ['sip', 'systematic investment plan', 'monthly sip', 'mutual fund', 'compounding'],
    relatedCalculatorIds: ['step-up-sip', 'lumpsum', 'goal', 'cagr'],
    relatedServiceIds: ['inv-sip', 'inv-mutual-funds', 'inv-step-up-sip'],
    seo: {
      title: 'SIP Calculator (with Step-Up & PDF Export) | FinAura Capital',
      description:
        'Estimate monthly Mutual Fund SIP compounding with start/end-of-month timing, annual step-up options, charts, and branded PDF summary sheet exports.',
    },
    disclosure:
      'Mutual fund investments are subject to market risks, read all scheme-related documents carefully. Figures are mathematical illustrations assuming constant compounding rates and do not guarantee future returns.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'step-up-sip',
    name: 'Step-up SIP Calculator',
    shortLabel: 'Step-up SIP',
    category: 'Investments',
    description:
      'Dedicated annual top-up SIP planner comparing Standard Flat SIP vs. Stepped-up SIP side by side.',
    keywords: ['step up sip', 'top up sip', 'annual increment', 'salary hike sip', 'sip comparison'],
    relatedCalculatorIds: ['sip', 'goal', 'retirement'],
    relatedServiceIds: ['inv-step-up-sip', 'inv-sip', 'inv-mutual-funds'],
    seo: {
      title: 'Step-up SIP Calculator — Flat vs. Top-Up Comparison | FinAura Capital',
      description:
        'Compare Standard Flat SIP vs. Annual Step-up SIP (% or fixed ₹ increment) with year-wise schedule and branded PDF / HTML summary sheet exports.',
    },
    disclosure:
      'Mutual fund investments are subject to market risks, read all scheme-related documents carefully. Step-up SIP figures illustrate mathematical compounding under assumed constant returns and ignore taxes and exit loads.',
    hasSummarySheet: true,
    hasPdfExport: true,
    badgeText: 'Comparison',
  },
  {
    id: 'lumpsum',
    name: 'Lumpsum Calculator',
    shortLabel: 'Lumpsum',
    category: 'Investments',
    description:
      'Model one-time mutual fund or capital deployment compounding with monthly or yearly schedules.',
    keywords: ['lumpsum', 'one time investment', 'compound growth', 'bonus deployment'],
    relatedCalculatorIds: ['sip', 'stp', 'cagr', 'fd'],
    relatedServiceIds: ['inv-lumpsum', 'inv-mutual-funds', 'inv-bonds-fixed-income'],
    seo: {
      title: 'Lumpsum Investment Calculator & PDF Report | FinAura Capital',
      description:
        'Project one-time Lumpsum investment compounding across 1 to 40 years with interactive charts and branded PDF / summary sheet downloads.',
    },
    disclosure:
      'Mutual fund investments are subject to market risks. Lumpsum projections are illustrative mathematical estimates excluding market volatility, exit loads, and capital gains taxes.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'elss',
    name: 'ELSS Tax-Saver Calculator',
    shortLabel: 'ELSS',
    category: 'Investments',
    description:
      'Estimate ELSS wealth creation, Old Regime Section 80C ₹1.5L headroom tax savings, and 3-year lock-in timelines.',
    keywords: ['elss', '80c', 'tax saver mutual fund', '3 year lock in', 'old tax regime'],
    relatedCalculatorIds: ['tax', 'sip', 'ppf'],
    relatedServiceIds: ['inv-elss', 'tax-itr-filing', 'inv-sip'],
    seo: {
      title: 'ELSS Section 80C Tax-Saver Calculator | FinAura Capital',
      description:
        'Calculate ELSS Mutual Fund SIP or Lumpsum growth alongside Old Regime Section 80C tax savings (capped at ₹1.5L) and 3-year per-installment lock-in.',
    },
    disclosure:
      'Section 80C deduction applies exclusively under the Old Tax Regime up to a combined ₹1,50,000 cap. Each ELSS SIP/lumpsum installment carries a 3-year statutory lock-in. Mutual funds carry market risks.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'swp',
    name: 'SWP Calculator',
    shortLabel: 'SWP',
    category: 'Investments',
    description:
      'Simulate Systematic Withdrawal Plan corpus longevity, monthly payout sustainability, and remaining balance.',
    keywords: ['swp', 'systematic withdrawal plan', 'monthly income', 'corpus depletion'],
    relatedCalculatorIds: ['retirement', 'stp', 'fd'],
    relatedServiceIds: ['inv-swp', 'inv-mutual-funds', 'tax-capital-gains'],
    seo: {
      title: 'SWP Calculator — Corpus Sustainability & PDF Sheet | FinAura Capital',
      description:
        'Simulate mutual fund Systematic Withdrawal Plan (SWP) monthly payouts, remaining balance, and depletion horizon up to 50 years.',
    },
    disclosure:
      'SWP payouts are not guaranteed fixed income; corpus may deplete early during adverse market phases. Excludes exit loads, capital gains tax, and sequence-of-returns risk.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'stp',
    name: 'STP Calculator',
    shortLabel: 'STP',
    category: 'Investments',
    description:
      'Model phased intra-AMC monthly transfers from a source liquid/debt fund into a target equity scheme.',
    keywords: ['stp', 'systematic transfer plan', 'intra amc', 'liquid to equity'],
    relatedCalculatorIds: ['lumpsum', 'sip', 'swp'],
    relatedServiceIds: ['inv-stp', 'inv-lumpsum', 'tax-capital-gains'],
    seo: {
      title: 'STP Calculator — Phased Fund Transfer | FinAura Capital',
      description:
        'Estimate source fund depletion and target fund compounding during a Systematic Transfer Plan (STP) across asset classes.',
    },
    disclosure:
      'Each STP transfer constitutes a taxable redemption from the source scheme. Return figures are illustrative assumptions excluding exit loads and capital gains taxation.',
    hasSummarySheet: false,
    hasPdfExport: false,
  },
  {
    id: 'cagr',
    name: 'CAGR Calculator',
    shortLabel: 'CAGR',
    category: 'Investments',
    description:
      'Measure Compound Annual Growth Rate between initial and final portfolio values without intermediate cash flows.',
    keywords: ['cagr', 'annualized return', 'growth rate', 'portfolio return', 'compounding'],
    relatedCalculatorIds: ['lumpsum', 'inflation', 'fd'],
    relatedServiceIds: ['inv-mutual-funds', 'inv-stocks-equity', 'inv-etfs-index-funds'],
    seo: {
      title: 'CAGR Calculator — Compound Annual Growth Rate | FinAura Capital',
      description:
        'Compute exact Compound Annual Growth Rate (CAGR), total percentage growth, and annualized growth curve with branded PDF export.',
    },
    disclosure:
      'CAGR reflects smoothed point-to-point annualized growth assuming no interim additions or withdrawals (for irregular cash flows, use XIRR). Past performance does not assure future outcomes.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'fd',
    name: 'Fixed Deposit (FD) Calculator',
    shortLabel: 'FD',
    category: 'Banking and Savings',
    description:
      'Calculate bank FD maturity, total interest, and effective annual yield across monthly, quarterly, half-yearly, or annual compounding.',
    keywords: ['fixed deposit', 'fd calculator', 'quarterly compounding', 'maturity value', 'bank deposit'],
    relatedCalculatorIds: ['rd', 'ppf', 'lumpsum', 'inflation'],
    relatedServiceIds: ['bank-fd', 'bank-savings-account', 'inv-bonds-fixed-income'],
    seo: {
      title: 'Fixed Deposit (FD) Calculator — Compounding & PDF Export | FinAura Capital',
      description:
        'Calculate Fixed Deposit maturity and interest across monthly, quarterly, half-yearly, or annual compounding in months or years with PDF and summary sheets.',
    },
    disclosure:
      'Educational deposit illustration only (FinAura Capital is not a bank). Excludes TDS under Section 194A, income-tax slab liabilities, Form 15G/15H rules, and premature closure penalties.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'rd',
    name: 'Recurring Deposit (RD) Calculator',
    shortLabel: 'RD',
    category: 'Banking and Savings',
    description:
      'Estimate monthly Recurring Deposit maturity under the standard Indian bank quarterly compounding convention.',
    keywords: ['recurring deposit', 'rd calculator', 'monthly deposit', 'bank rd', 'short term saving'],
    relatedCalculatorIds: ['fd', 'sip', 'ppf'],
    relatedServiceIds: ['bank-rd', 'bank-fd', 'bank-savings-account'],
    seo: {
      title: 'Recurring Deposit (RD) Calculator — Quarterly Compounding | FinAura Capital',
      description:
        'Compute monthly Recurring Deposit maturity value, total deposits, and interest schedule under Indian bank quarterly compounding with PDF and summary sheet exports.',
    },
    disclosure:
      'Models Indian scheduled bank RD quarterly compounding assuming timely start-of-month deposits. Excludes TDS, marginal slab taxation, delayed installment fees, and premature withdrawal penalties.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'ppf',
    name: 'Public Provident Fund (PPF) Calculator',
    shortLabel: 'PPF',
    category: 'Banking and Savings',
    description:
      'Project PPF maturity across opening FY + 15 complete FYs and 5-year extension blocks with ₹500–₹1.5L statutory limits and by-5th timing.',
    keywords: ['ppf', 'public provident fund', '7.1%', '1.5 lakh limit', '5th rule', 'tax free', 'scheme 2019'],
    relatedCalculatorIds: ['epf', 'elss', 'retirement'],
    relatedServiceIds: ['inv-elss', 'tax-itr-filing', 'bank-savings-account'],
    seo: {
      title: 'PPF Calculator (Opening FY + 15 Complete FYs & 5-Yr Blocks) | FinAura Capital',
      description:
        'Calculate Public Provident Fund (PPF) maturity at 7.1% p.a. (Q3 FY 2026-27 GoI rate), modeling opening FY + 15 complete FY maturity, ₹500–₹1.5L statutory limits, 5th-day timing, and 5-year extension blocks.',
    },
    disclosure:
      'Default 7.1% p.a. reflects Ministry of Finance notified Q3 FY 2026–27 (Oct–Dec 2026) PPF rate, verified 2026-12-16 (subject to quarterly GoI review). Enforces ₹500 min and ₹1,50,000/FY ceiling; models opening FY + 15 complete post-opening FYs (matures April 1 after Year 15) and optional 5-year Form 4 blocks.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'hlv',
    name: 'Human Life Value (HLV) Calculator',
    shortLabel: 'HLV',
    category: 'Insurance',
    description:
      'Estimate pure income-replacement protection need and term-cover gap after subtracting existing assets & life cover.',
    keywords: ['hlv', 'human life value', 'term cover calculator', 'life insurance gap', 'protection'],
    relatedCalculatorIds: ['emergency-fund', 'retirement', 'inflation'],
    relatedServiceIds: ['ins-term-life', 'ins-health', 'ins-personal-accident'],
    seo: {
      title: 'Human Life Value (HLV) Protection Gap Calculator | FinAura Capital',
      description:
        'Estimate family income-replacement protection requirements and life insurance cover gaps using present-value economic discounting without double-counting.',
    },
    disclosure:
      'Educational protection illustration only — FinAura Capital is NOT an IRDAI-licensed insurance broker/agent and makes no insurer or policy recommendations. Excludes taxes and underwriting eligibility.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'emi',
    name: 'Loan EMI Calculator',
    shortLabel: 'Loan EMI',
    category: 'Loans',
    description:
      'Compute monthly reducing-balance Loan EMI, total interest outflow, and principal vs. balance amortization.',
    keywords: ['emi', 'home loan', 'car loan', 'personal loan', 'loan amortization', 'interest'],
    relatedCalculatorIds: ['emergency-fund', 'sip', 'fd'],
    relatedServiceIds: ['loan-home', 'loan-personal', 'loan-car', 'loan-lap'],
    seo: {
      title: 'Loan EMI Calculator — Reducing Balance Amortization | FinAura Capital',
      description:
        'Calculate monthly EMI, total interest payable, and year-by-year principal reduction across Home, Car, Personal, or Business Loans.',
    },
    disclosure:
      'Standard fixed-rate reducing-balance EMI illustration. Excludes bank processing charges, GST on fees, floating rate resets, moratorium periods, and foreclosure penalties. FinAura Capital is not a bank or NBFC.',
    hasSummarySheet: false,
    hasPdfExport: false,
  },
  {
    id: 'tax',
    name: 'Income Tax Regime Estimator',
    shortLabel: 'Income Tax',
    category: 'Taxation',
    description:
      'Compare Old vs. New Regime tax for FY 2026–27 & FY 2025–26 including Sec 87A/156 rebate, marginal relief, surcharge & cess.',
    keywords: ['income tax', 'old vs new regime', 'fy 2026-27', '87a rebate', '80c', '80d'],
    relatedCalculatorIds: ['elss', 'gst', 'ppf'],
    relatedServiceIds: ['tax-itr-filing', 'tax-tds-compliance', 'inv-elss'],
    seo: {
      title: 'Income Tax Calculator (FY 2026–27 & 2025–26 Old vs New) | FinAura Capital',
      description:
        'Compare Indian Income Tax under Old vs. New Regime for FY 2026–27 and FY 2025–26 with standard deduction, 87A/156 rebate & marginal relief, surcharge, and PDF report.',
    },
    disclosure:
      'Covers resident individuals <60 yrs with normal slab-rate income. Excludes senior citizen 60+/80+ slabs, HUF/NRI rules, special-rate capital gains (Sec 111A/112A), and 80CCD(2). Consult a qualified CA before filing.',
    hasSummarySheet: false,
    hasPdfExport: true,
  },
  {
    id: 'gst',
    name: 'GST Calculator',
    shortLabel: 'GST',
    category: 'Taxation',
    description:
      'Compute GST-exclusive or GST-inclusive invoice totals in exact 2-decimal INR with reconciled CGST + SGST (Intra-State) or IGST (Inter-State).',
    keywords: ['gst calculator', 'cgst sgst', 'igst', 'gst inclusive', 'gst exclusive', 'gst 2.0'],
    relatedCalculatorIds: ['tax', 'cagr'],
    relatedServiceIds: ['tax-gst-registration', 'tax-gst-return-filing', 'tax-accounting-bookkeeping'],
    seo: {
      title: 'GST Calculator — GST 2.0 Slabs, Exact Paisa & PDF Sheet | FinAura Capital',
      description:
        'Calculate GST-inclusive and GST-exclusive invoice amounts across 0%, 0.25%, 3%, 5%, 18%, 40% & custom slabs with Intra-State (CGST+SGST) or Inter-State (IGST) split and exact 2-decimal INR PDF export.',
    },
    disclosure:
      'Presets reflect GST 2.0 slabs (0%, 0.25%, 3%, 5%, 18%, 40% effective Sept 22, 2025 per 56th GST Council; 12%/28% phased out, supported via custom rate). Illustrative arithmetic tool only — verify HSN/SAC rates and ITC rules on gst.gov.in or with a GSTP/CA.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'retirement',
    name: 'Retirement Corpus Estimator',
    shortLabel: 'Retirement',
    category: 'Financial Planning Tools',
    description:
      'Estimate inflation-adjusted retirement expenses, target nest egg, and monthly SIP gap accounting for existing savings.',
    keywords: ['retirement', 'retirement corpus', 'pension planning', 'inflation adjusted', 'nest egg'],
    relatedCalculatorIds: ['swp', 'epf', 'ppf', 'inflation'],
    relatedServiceIds: ['inv-sip', 'inv-swp', 'pf-eps-pension'],
    seo: {
      title: 'Retirement Corpus & Monthly SIP Estimator | FinAura Capital',
      description:
        'Calculate inflation-adjusted retirement corpus targets, post-retirement real drawdown annuity, and required monthly SIP with detailed PDF export.',
    },
    disclosure:
      'Pre-tax mathematical retirement illustration assuming constant inflation and return rates. Actual corpus needs vary with healthcare inflation, sequence risk, and taxation.',
    hasSummarySheet: false,
    hasPdfExport: true,
  },
  {
    id: 'goal',
    name: 'Goal SIP Estimator',
    shortLabel: 'Goal SIP',
    category: 'Financial Planning Tools',
    description:
      'Compute inflation-adjusted future milestone costs and monthly SIP needed after offsetting existing goal savings.',
    keywords: ['goal planning', 'education goal', 'marriage goal', 'inflation goal sip'],
    relatedCalculatorIds: ['inflation', 'sip', 'step-up-sip', 'emergency-fund'],
    relatedServiceIds: ['inv-sip', 'inv-step-up-sip', 'loan-education'],
    seo: {
      title: 'Financial Goal SIP Estimator (with Inflation) | FinAura Capital',
      description:
        'Estimate inflation-adjusted future goal costs and required monthly mutual fund SIPs after compounding existing dedicated goal savings.',
    },
    disclosure:
      'Illustrative milestone estimate excluding income/capital gains taxes and scheme exit loads. Equity-oriented goals generally suit 5+ year horizons.',
    hasSummarySheet: false,
    hasPdfExport: false,
  },
  {
    id: 'inflation',
    name: 'Inflation Calculator',
    shortLabel: 'Inflation',
    category: 'Financial Planning Tools',
    description:
      'Calculate future cost of today’s expenses or the present purchasing power of a future rupee amount.',
    keywords: ['inflation', 'purchasing power', 'future cost', 'cpi', 'real value'],
    relatedCalculatorIds: ['goal', 'retirement', 'cagr', 'fd'],
    relatedServiceIds: ['inv-mutual-funds', 'inv-sip', 'bank-fd'],
    seo: {
      title: 'Inflation & Purchasing Power Calculator | FinAura Capital',
      description:
        'Measure future inflation-adjusted costs and purchasing-power erosion over time with year-by-year charts and branded PDF export.',
    },
    disclosure:
      'Assumes constant annual compounding inflation over the chosen horizon; actual CPI, education, and medical inflation vary across categories and years.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'emergency-fund',
    name: 'Emergency Fund Calculator',
    shortLabel: 'Emergency Fund',
    category: 'Financial Planning Tools',
    description:
      'Size a 3–12 month household liquidity buffer separating living expenses, EMIs, and obligations without double-counting.',
    keywords: ['emergency fund', 'contingency reserve', 'rainy day fund', 'liquidity buffer'],
    relatedCalculatorIds: ['hlv', 'fd', 'rd', 'emi'],
    relatedServiceIds: ['bank-savings-account', 'bank-fd', 'ins-health'],
    seo: {
      title: 'Emergency Fund & Contingency Reserve Calculator | FinAura Capital',
      description:
        'Determine your ideal 3–12 month emergency liquidity reserve, remaining funding gap, and monthly buildup timeline with PDF and summary sheet exports.',
    },
    disclosure:
      'Emergency funds are best held in instant-liquidity, capital-preserving instruments (savings accounts, sweep FDs, or low-risk liquid options) rather than volatile equity investments.',
    hasSummarySheet: true,
    hasPdfExport: true,
  },
  {
    id: 'epf',
    name: 'EPF / PF Corpus Calculator',
    shortLabel: 'EPF / PF',
    category: 'PF and EPFO',
    description:
      'Project Employees’ Provident Fund retirement balance with monthly running-balance interest, salary growth, and existing PF balance.',
    keywords: ['epf', 'pf calculator', 'epfo', 'provident fund', '8.25%', 'basic da'],
    relatedCalculatorIds: ['ppf', 'retirement', 'tax'],
    relatedServiceIds: ['pf-passbook-balance', 'pf-online-withdrawal', 'pf-account-transfer'],
    seo: {
      title: 'EPF / PF Retirement Corpus Calculator | FinAura Capital',
      description:
        'Estimate your EPF balance using monthly running-balance compounding, annual interest crediting, salary escalation, and existing EPF balance.',
    },
    disclosure:
      'Independent educational calculation (not affiliated with EPFO). Default 8.25% reflects notified FY 2025–26 EPFO interest rate; excludes EPF interest taxation beyond statutory ₹2.5L employee annual cap.',
    hasSummarySheet: false,
    hasPdfExport: false,
  },
];

export const CALCULATOR_BY_ID: Record<CalcType, CalculatorRegistryEntry> =
  CALCULATOR_REGISTRY.reduce(
    (acc, entry) => {
      acc[entry.id] = entry;
      return acc;
    },
    {} as Record<CalcType, CalculatorRegistryEntry>
  );

export const ALL_CALC_TABS: CalcType[] = CALCULATOR_REGISTRY.map((c) => c.id);

export function getCalculatorEntry(id: CalcType): CalculatorRegistryEntry {
  return CALCULATOR_BY_ID[id];
}

export function getCalculatorsByCategory(
  category: CalculatorCategory | 'All'
): ReadonlyArray<CalculatorRegistryEntry> {
  if (category === 'All') return CALCULATOR_REGISTRY;
  return CALCULATOR_REGISTRY.filter((entry) => entry.category === category);
}

export function searchCalculators(
  query: string,
  category: CalculatorCategory | 'All' = 'All'
): ReadonlyArray<CalculatorRegistryEntry> {
  const base = getCalculatorsByCategory(category);
  const q = query.trim().toLowerCase();
  if (!q) return base;
  return base.filter((entry) => {
    const haystack = [
      entry.name,
      entry.shortLabel,
      entry.category,
      entry.description,
      ...entry.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
