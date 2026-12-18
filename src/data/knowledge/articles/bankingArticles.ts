import { SITE_CONFIG, OFFICIAL_PORTALS } from '../../../config/site';
import { KnowledgeArticle } from '../types';
import { KNOWLEDGE_LAST_REVIEWED } from '../categories';

const BANK_DISC = SITE_CONFIG.serviceAuthorizations.banking.notice;

export const BANKING_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-bank-savings-current',
    slug: 'savings-vs-current-accounts-sweep',
    categorySlug: 'banking',
    title: 'Savings Accounts, Current Accounts & Auto-Sweep Facilities Explained',
    summary:
      'Compare household Savings Accounts, business Current Accounts, salary accounts, and sweep-in FD structures for liquidity management.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['savings account', 'current account', 'auto sweep', 'mab', 'salary account'],
    sections: [
      {
        id: 'savings-vs-current',
        heading: 'Core Purpose: Personal Savings vs. Business Current',
        paragraphs: [
          'Savings accounts serve individuals and households for daily expenses, salary receipts, and liquidity reserves, earning variable interest calculated on daily end-of-day balances and credited quarterly. Many savings accounts enforce Monthly Average Balance (MAB) thresholds unless maintained as zero-balance BSBDA or corporate salary accounts.',
          'Current accounts are designed for businesses, traders, and professionals requiring high daily transaction volumes, overdraft facilities, and multi-party vendor payments; under RBI guidelines, current accounts generally earn zero interest.',
        ],
      },
      {
        id: 'auto-sweep-fd',
        heading: 'How Auto-Sweep (MOD) Accounts Bridge Liquidity & Yield',
        paragraphs: [
          'An auto-sweep or Multi-Option Deposit facility automatically transfers balances exceeding a set threshold in a savings account into linked short-term Fixed Deposits. If a cheque, UPI, or SIP debit exceeds the savings balance, linked units sweep back automatically.',
        ],
        bullets: [
          'Review premature-sweep penalty rules and LIFO/FIFO order used by your bank.',
          'Avoid mixing personal savings with high-volume proprietorship business cash flows for cleaner tax accounting.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Separating Operating Cash vs. Emergency Buffer',
      scenario:
        'A household keeps ₹60,000 in its primary UPI/SIP checking account and places ₹3,00,000 emergency reserve in an auto-sweep or dedicated sweep-ready bank account.',
      outcome:
        'Daily UPI spending stays clear of large idle balances while emergency reserves stay ring-fenced yet reachable during urgent hospital or job-transition needs.',
      caveat:
        'FinAura Capital is not a bank or NBFC; verify MAB charges and sweep terms directly with your RBI-regulated bank.',
    },
    keyTakeaways: [
      'Maintain separate Current Accounts for business operations rather than routing business sales through personal savings.',
      'Check if corporate salary accounts revert to standard MAB requirements after job changes.',
      'Savings interest qualifies for limited deduction up to ₹10,000 under Section 80TTA in the Old Tax Regime only.',
    ],
    relatedCalculatorIds: ['emergency-fund', 'fd'],
    relatedServiceIds: ['bank-savings-account', 'bank-current-account', 'bank-salary-account'],
    relatedArticleIds: [
      'art-bank-fd-rules',
      'art-bank-dicgc-safety',
      'art-plan-emergency-fund',
    ],
    officialReferences: [
      { label: 'RBI Consumer Banking Education', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: BANK_DISC,
  },
  {
    id: 'art-bank-fd-rules',
    slug: 'fixed-deposits-compounding-rules',
    categorySlug: 'banking',
    title: 'Fixed Deposits (FD): Compounding Frequency, Laddering, TDS & Yield',
    summary:
      'Examine how bank FD compounding frequency alters effective annual yield, how FD laddering improves liquidity, and Section 194A TDS rules.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['fixed deposit', 'fd', 'quarterly compounding', 'tds 194a', 'fd laddering'],
    sections: [
      {
        id: 'fd-compounding-and-yield',
        heading: 'Nominal Rate vs. Effective Annualized Yield',
        paragraphs: [
          'Banks quote an annual Fixed Deposit interest rate, yet most cumulative Indian retail FDs compound interest quarterly rather than once a year. Because each quarter’s earned interest earns interest in subsequent quarters, a 7.00% nominal rate compounded quarterly produces an effective annual yield of ~7.186%.',
          'Non-cumulative FDs pay interest out monthly or quarterly instead of reinvesting it inside the deposit.',
        ],
      },
      {
        id: 'laddering-and-taxation',
        heading: 'FD Laddering & Tax Rules (TDS Section 194A)',
        paragraphs: [
          'Splitting a ₹6 Lakh deposit across 1-year, 2-year, and 3-year FDs (FD Laddering) preserves periodic liquidity and reduces premature break penalties if partial cash is needed early.',
          'FD interest is fully taxable at the depositor’s slab rate regardless of payout or cumulative reinvestment. Banks deduct TDS under Section 194A if aggregate annual FD/RD interest across branches of a bank exceeds statutory thresholds (unless eligible Form 15G/15H is validly submitted).',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Impact of Quarterly Compounding on ₹5,00,000',
      scenario:
        'Suppose ₹5,00,000 is placed in a 3-year cumulative FD at 7.00% p.a. compounded quarterly versus annual compounding.',
      outcome:
        'Quarterly compounding grows to ₹6,15,720 (+₹1,15,720 interest), compared with ₹6,12,522 under annual compounding—highlighting why frequency selection matters in our FD calculator.',
      caveat:
        'Pre-tax illustration; check bank premature penalty schedules (often 0.5%–1% rate reduction) and Form 26AS/AIS TDS reporting.',
    },
    keyTakeaways: [
      'Quarterly compounding produces higher maturity values than annual compounding at the same nominal rate.',
      'TDS is not an extra tax—it is pre-paid tax reconciled against your slab rate during ITR filing.',
      'Use FD laddering for 1–3 year staggered cash needs rather than locking everything into one maturity date.',
    ],
    relatedCalculatorIds: ['fd', 'rd', 'inflation'],
    relatedServiceIds: ['bank-fd', 'bank-savings-account', 'tax-tds-compliance'],
    relatedArticleIds: ['art-bank-rd-saving', 'art-bank-dicgc-safety', 'art-tax-tds-26as-ais'],
    officialReferences: [
      { label: 'RBI Master Direction on Interest Rate on Deposits', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
      { label: 'DICGC Official Deposit Insurance Rules', url: OFFICIAL_PORTALS.dicgc.url, authority: 'DICGC' },
    ],
    regulatoryDisclosure: BANK_DISC,
  },
  {
    id: 'art-bank-rd-saving',
    slug: 'recurring-deposits-short-term-saving',
    categorySlug: 'banking',
    title: 'Recurring Deposits (RD): Predictable Monthly Saving for Near-Term Goals',
    summary:
      'Learn how Indian bank RDs calculate quarterly compounded interest on monthly installments and when RDs suit predictable 1–3 year goals.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['recurring deposit', 'rd', 'quarterly compounding', 'short term goal'],
    sections: [
      {
        id: 'rd-math-convention',
        heading: 'How Bank RDs Compound Monthly Installments',
        paragraphs: [
          'A Recurring Deposit lets savers commit a fixed monthly amount for 6 months to 10 years at a locked interest rate agreed at opening. Unlike equity SIPs, RDs carry zero market volatility and fixed maturity amounts when paid on schedule.',
          'Under the standard Indian Banks’ Association (IBA) convention, RD interest compounds quarterly on each monthly deposit over its remaining quarters.',
        ],
      },
      {
        id: 'rd-penalties-tax',
        heading: 'Delayed Installment Penalties & Slab Taxation',
        paragraphs: [
          'Missing monthly RD due dates can trigger per-month penalty fees or closure deductions, and RD interest is taxed under "Income from Other Sources" at your marginal income-tax slab.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Building a ₹2 Lakh 24-Month Target via RD',
      scenario:
        'Saving ₹8,000/month for 24 months in an RD at 6.75% p.a. compounded quarterly.',
      outcome:
        'Total deposited principal is ₹1,92,000 and pre-tax maturity is approximately ₹2,06,120—matching a fixed 2-year expense milestone without market fluctuation.',
      caveat:
        'Interest earned remains taxable at applicable slab rates and subject to TDS thresholds.',
    },
    keyTakeaways: [
      'RDs work well for fixed 1–3 year cash needs like insurance renewals, gadgets, or travel funds.',
      'Enable auto-debit from your primary savings account to prevent missed-installment charges.',
      'Compare post-tax RD yield against your marginal tax bracket.',
    ],
    relatedCalculatorIds: ['rd', 'fd', 'goal'],
    relatedServiceIds: ['bank-rd', 'bank-fd', 'bank-savings-account'],
    relatedArticleIds: ['art-bank-fd-rules', 'art-bank-savings-current', 'art-plan-goal-planning'],
    officialReferences: [
      { label: 'RBI Bank Deposit Guidelines', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: BANK_DISC,
  },
  {
    id: 'art-bank-ppf-rules',
    slug: 'public-provident-fund-ppf-rules',
    categorySlug: 'banking',
    title: 'Public Provident Fund (PPF): Opening FY + 15-Year Rule, Limits & Extensions',
    summary:
      'Review Public Provident Fund Scheme 2019 rules covering ₹500–₹1.5L annual limits, 5th-day interest calculation, maturity timing, and 5-year blocks.',
    readingTimeMinutes: 7,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['ppf', 'public provident fund', 'scheme 2019', '7.1%', '5th rule', 'eee'],
    sections: [
      {
        id: 'statutory-limits-and-dates',
        heading: 'Minimum, Maximum Limits & The Opening-FY Maturity Rule',
        paragraphs: [
          'Under the Public Provident Fund Scheme, 2019 notified by the Ministry of Finance, a resident Indian individual can hold one active PPF account (plus guardian accounts for minors, subject to combined limits where applicable). Annual deposits must be at least ₹500 and cannot exceed ₹1,50,000 per financial year.',
          'A PPF account matures after 15 complete financial years excluding the financial year of opening—meaning an account opened on any date between April 1, 2026 and March 31, 2027 matures on April 1, 2042.',
        ],
      },
      {
        id: 'fifth-day-rule-and-extensions',
        heading: 'The 5th-of-Month Balance Rule & 5-Year Extensions',
        paragraphs: [
          'PPF interest is calculated monthly on the lowest balance between the close of the 5th day and the last day of each month, and credited once at the end of the financial year (March 31). Depositing on or before the 5th allows that deposit to earn interest for the full month.',
          'At maturity after Year 15, holders may withdraw the full balance tax-free, retain the account without fresh deposits, or submit Form 4 within one year to extend in blocks of 5 financial years with fresh contributions.',
        ],
        bullets: [
          'Interest rate reference: 7.1% p.a. for Q3 FY 2026–27 (Oct–Dec 2026), reviewed quarterly by the Ministry of Finance.',
          'Zero deposit in any FY renders an account discontinued; reactivation requires ₹500 minimum arrears plus ₹50/year default fee.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Depositing on April 4 vs. April 15 in a Financial Year',
      scenario:
        'Suppose a subscriber deposits ₹1,50,000 once a year into PPF earning 7.1% p.a.',
      outcome:
        'Depositing on April 4 (on or before the 5th) earns interest for all 12 months of the FY (₹10,650), whereas depositing on April 15 skips April’s lowest-balance window and earns only 11 months of interest (₹9,763).',
      caveat:
        'PPF interest rates are reset quarterly by the Government of India; future extensions earn prevailing notified rates.',
    },
    keyTakeaways: [
      'Maturity runs from the end of the opening FY + 15 complete financial years (matures April 1).',
      'Always deposit monthly or annual lump sums on or before the 5th day of the month to maximize monthly minimum balance.',
      'Section 80C deduction applies under the Old Tax Regime only; PPF interest and maturity remain exempt under current rules.',
    ],
    relatedCalculatorIds: ['ppf', 'epf', 'elss'],
    relatedServiceIds: ['tax-itr-filing', 'inv-elss', 'bank-savings-account'],
    relatedArticleIds: ['art-inv-elss-etfs-index', 'art-pf-uan-activation', 'art-tax-old-vs-new-regime'],
    officialReferences: [
      { label: 'National Savings Institute (MoF Small Savings)', url: 'https://www.nsiindia.gov.in/', authority: 'Ministry of Finance' },
      { label: 'RBI PPF & Small Savings Notifications', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: BANK_DISC,
  },
  {
    id: 'art-bank-kyc-docs',
    slug: 'bank-account-kyc-nominee-documentation',
    categorySlug: 'banking',
    title: 'Bank Account Opening, Re-KYC & Nomination Rules Explained',
    summary:
      'Checklist of RBI-accepted Officially Valid Documents (OVDs), periodic Re-KYC compliance, and why active bank nomination protects families.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['kyc', 'ovd', 'bank documentation', 'nominee', 're-kyc', 'pan'],
    sections: [
      {
        id: 'ovd-kyc-framework',
        heading: 'Officially Valid Documents & Video KYC',
        paragraphs: [
          'Under RBI Master Directions on KYC, scheduled banks verify customer identity and address using Officially Valid Documents (OVDs)—such as Passport, Driving Licence, Voter ID, Aadhaar (with OTP/offline/QR authentication per consent norms), or NREGA job card—alongside PAN or Form 60.',
          'Video-based Customer Identification Process (V-CIP) allows remote verification for individual account onboarding subject to live interaction and geotagged verification within India.',
        ],
      },
      {
        id: 'nomination-and-rekyc',
        heading: 'Periodic Re-KYC & Nominee Hygiene',
        paragraphs: [
          'Banks periodically prompt depositors to update Re-KYC details depending on account risk profiles; failing to respond after notices can trigger temporary debit freezes. Ensuring an updated nominee simplifies claim settlement for legal heirs and reduces dormant/unclaimed deposit risks (RBI UDGAM portal).',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Preventing Account Freeze During Address Moves',
      scenario:
        'An account holder relocates cities, updates their Aadhaar address, and responds to their bank’s Re-KYC SMS through netbanking rather than visiting a branch.',
      outcome:
        'Timely digital Re-KYC keeps UPI, ATM, and SIP auto-debit mandates uninterrupted without freezing outward transactions.',
      caveat:
        'Always perform Re-KYC only inside your bank’s official app or verified website—never via third-party shortened links.',
    },
    keyTakeaways: [
      'Complete nomination on every Savings, FD, RD, and Locker account.',
      'Re-KYC requests never ask for ATM PINs, CVVs, or netbanking OTPs over phone calls.',
      'Verify old forgotten accounts via RBI’s official UDGAM portal.',
    ],
    relatedCalculatorIds: ['emergency-fund', 'fd'],
    relatedServiceIds: ['bank-savings-account', 'bank-current-account', 'bank-salary-account'],
    relatedArticleIds: ['art-bank-dicgc-safety', 'art-bank-savings-current', 'art-plan-fraud-safety'],
    officialReferences: [
      { label: 'RBI KYC Master Directions', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: BANK_DISC,
  },
  {
    id: 'art-bank-dicgc-safety',
    slug: 'dicgc-deposit-insurance-banking-safety',
    categorySlug: 'banking',
    title: 'DICGC Deposit Insurance (₹5 Lakh Rule) & Digital Banking Safety',
    summary:
      'Understand how DICGC insures deposits up to ₹5 Lakh per depositor per bank, how right-and-capacity aggregation works, and digital banking hygiene.',
    readingTimeMinutes: 5,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['dicgc', '5 lakh', 'deposit insurance', 'bank safety', 'rbi'],
    sections: [
      {
        id: 'how-dicgc-works',
        heading: 'How the ₹5,00,000 DICGC Insurance Ceiling Applies',
        paragraphs: [
          'The Deposit Insurance and Credit Guarantee Corporation (DICGC), a wholly owned subsidiary of the RBI, insures deposits in insured commercial and cooperative banks up to ₹5,00,000 per depositor per bank—covering BOTH principal and accrued interest combined across Savings, Current, Fixed, and Recurring Deposits held in the same right and capacity.',
          'For example, holding a ₹3.5 Lakh FD and ₹2.0 Lakh savings balance across two branches of the same bank totals ₹5.5 Lakh, meaning ₹5.0 Lakh falls under the insured limit and ₹0.5 Lakh sits above it.',
        ],
        bullets: [
          'Separate Banks: The ₹5,00,000 ceiling applies separately to each distinct insured bank.',
          'Different Capacities: Deposits held individually vs. jointly with a different first holder or in a distinct capacity are assessed under DICGC capacity rules.',
        ],
      },
      {
        id: 'digital-hygiene',
        heading: 'Digital Banking Security Guardrails',
        paragraphs: [
          'Enable transaction limits on UPI, debit cards, and netbanking; restrict international/online card toggles when unused; and review alerts immediately for unrecognized activity under RBI’s zero/limited liability reporting rules.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Aggregating Principal + Interest Across Branches',
      scenario:
        'A depositor holds ₹4,00,000 FD + ₹40,000 accrued interest in Branch A and ₹1,10,000 in Savings at Branch B of the same bank.',
      outcome:
        'Because DICGC aggregates across all branches of a single bank, total combined claim is ₹5,50,000—making insured coverage ₹5,00,000.',
      caveat:
        'Confirm your bank’s active DICGC registration directly on dicgc.org.in; NBFC fixed deposits are NOT insured by DICGC.',
    },
    keyTakeaways: [
      'DICGC insures up to ₹5,00,000 (principal + interest combined) per depositor per insured bank.',
      'Deposits with NBFCs or corporate bond issuers do NOT carry DICGC insurance cover.',
      'Spread large emergency or retired cash reserves across separate insured banks if exceeding ₹5L.',
    ],
    relatedCalculatorIds: ['fd', 'emergency-fund'],
    relatedServiceIds: ['bank-fd', 'bank-savings-account', 'bank-rd'],
    relatedArticleIds: ['art-bank-fd-rules', 'art-bank-kyc-docs', 'art-plan-fraud-safety'],
    officialReferences: [
      { label: 'DICGC Official Guide (dicgc.org.in)', url: OFFICIAL_PORTALS.dicgc.url, authority: 'DICGC' },
      { label: 'RBI Citizen Alerts', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: BANK_DISC,
  },
  {
    id: 'art-bank-nri-accounts',
    slug: 'nri-banking-nre-nro-fcnr-basics',
    categorySlug: 'banking',
    title: 'NRI Banking Basics: NRE, NRO & FCNR(B) Accounts Under FEMA Rules',
    summary:
      'Compare repatriation, currency denomination, and Indian taxability across NRE, NRO, and FCNR(B) accounts upon becoming an NRI.',
    readingTimeMinutes: 6,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['nri', 'nre', 'nro', 'fcnr', 'fema', 'repatriation'],
    sections: [
      {
        id: 'converting-resident-accounts',
        heading: 'Updating Resident Status Under FEMA',
        paragraphs: [
          'Under the Foreign Exchange Management Act (FEMA), once an Indian citizen moves abroad for employment, business, or long-term stay (becoming an NRI under FEMA), existing resident savings accounts cannot continue unchanged—they must be re-designated as Non-Resident Ordinary (NRO) accounts, while foreign earnings can be remitted into NRE or FCNR(B) accounts.',
        ],
      },
      {
        id: 'comparing-nre-nro-fcnr',
        heading: 'NRE vs. NRO vs. FCNR(B) Key Differences',
        paragraphs: [
          'Non-Resident External (NRE) accounts hold foreign earnings converted into Indian Rupees; both principal and interest are freely repatriable abroad, and NRE interest is generally exempt from Indian income tax for FEMA NRIs (check residential-status eligibility carefully).',
          'Non-Resident Ordinary (NRO) accounts hold India-sourced income (rent, Indian dividends, local pensions); NRO interest is taxable in India with TDS (typically 30% + surcharge/cess unless DTAA relief applies), and repatriation is subject to RBI annual limits and CA documentation.',
          'FCNR(B) term deposits hold funds directly in permitted foreign currencies (such as USD, GBP, EUR), eliminating INR currency depreciation risk during the deposit tenure.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Routing Rental Income vs. Foreign Salary',
      scenario:
        'An engineer working in Singapore earns salary in SGD while collecting ₹35,000/month rent from a flat in Pune.',
      outcome:
        'Foreign SGD remittances go into an NRE or FCNR(B) account (freely repatriable), while Indian INR rental receipts go into an NRO account (taxable in India).',
      caveat:
        'FATCA/CRS declarations and AMC NRI mutual fund restrictions (for certain jurisdictions like US/Canada) vary by institution; consult your bank and tax advisor.',
    },
    keyTakeaways: [
      'Convert resident bank accounts to NRO promptly upon changing FEMA residential status.',
      'NRE accounts receive foreign earnings in INR; NRO accounts handle India-sourced income.',
      'FCNR(B) keeps deposits in designated foreign currency to avoid INR conversion risk.',
    ],
    relatedCalculatorIds: ['fd', 'tax'],
    relatedServiceIds: ['bank-nri-banking', 'bank-fd', 'tax-itr-filing'],
    relatedArticleIds: ['art-bank-fd-rules', 'art-bank-kyc-docs', 'art-tax-itr-basics'],
    officialReferences: [
      { label: 'RBI FEMA NRI Account Guidelines', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: BANK_DISC,
  },
];
