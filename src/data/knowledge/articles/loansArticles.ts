import { SITE_CONFIG, OFFICIAL_PORTALS } from '../../../config/site';
import { KnowledgeArticle } from '../types';
import { KNOWLEDGE_LAST_REVIEWED } from '../categories';

const LOAN_DISC = SITE_CONFIG.serviceAuthorizations.loans.notice;

export const LOANS_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-loan-home-lap',
    slug: 'home-loans-and-lap-fundamentals',
    categorySlug: 'loans',
    title: 'Home Loans & Loan Against Property (LAP): LTV, Benchmarks & Tenure',
    summary:
      'Compare secured residential Home Loans against multi-purpose Loan Against Property (LAP), external benchmark floating rates (EBLR/Repo), and LTV norms.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['home loan', 'lap', 'loan against property', 'eblr', 'ltv', 'floating rate'],
    sections: [
      {
        id: 'secured-property-borrowing',
        heading: 'Home Loan vs. Loan Against Property',
        paragraphs: [
          'A Home Loan funds the purchase or construction of a residential house, typically offering longer tenures (up to 20–30 years) and relatively lower interest spreads compared with unsecured borrowing because the property serves as primary collateral.',
          'A Loan Against Property (LAP) unlocks liquidity against an already-owned residential or commercial property for business expansion, education, or family needs. LAP usually carries lower Loan-to-Value (LTV) ceilings and higher interest spreads than primary home acquisition loans.',
        ],
      },
      {
        id: 'eblr-and-foreclosure',
        heading: 'External Benchmark Rates & Prepayment Rights',
        paragraphs: [
          'Under RBI guidelines, floating-rate retail loans extended by scheduled commercial banks are linked to an External Benchmark (such as the RBI Policy Repo Rate). When benchmark rates rise or fall, lenders reset interest spreads per contract terms—adjusting either monthly EMI or remaining tenure.',
          'For floating-rate individual loans extended for non-business purposes, RBI norms prohibit foreclosure penalties on early partial or full prepayments.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Impact of Rate Hike on 20-Year Floating Tenure',
      scenario:
        'A ₹40,00,000 home loan at 8.50% p.a. over 20 years starts with an EMI of ₹34,713.',
      outcome:
        'If floating benchmark rates rise by 0.75% to 9.25% and EMI remains unchanged, remaining tenure stretches significantly—highlighting why checking annual interest reset notices and making voluntary principal prepayments matters.',
      caveat:
        'FinAura Capital is not a bank or NBFC; final LTV, legal title checks, and APR depend solely on the lending Regulated Entity.',
    },
    keyTakeaways: [
      'Factor stamp duty, registration, and interiors outside the loan since LTV caps apply to property value.',
      'Floating-rate individual non-business loans do not incur foreclosure penalties under RBI guidelines.',
      'Verify lender KFS and reset clauses before choosing fixed vs. floating rates.',
    ],
    relatedCalculatorIds: ['emi', 'sip'],
    relatedServiceIds: ['loan-home', 'loan-lap', 'loan-business'],
    relatedArticleIds: ['art-loan-emi-math', 'art-loan-prepayment-vs-invest', 'art-loan-kfs-docs'],
    officialReferences: [
      { label: 'RBI Floating Rate Reset & Fair Practices', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: LOAN_DISC,
  },
  {
    id: 'art-loan-auto-personal-edu',
    slug: 'personal-vehicle-education-loans-compared',
    categorySlug: 'loans',
    title: 'Personal, Vehicle & Education Loans Compared: Cost, Collateral & Moratorium',
    summary:
      'Compare unsecured Personal Loans, depreciating-asset Auto Loans, and Education Loans with study-period moratoriums.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['personal loan', 'car loan', 'bike loan', 'education loan', 'moratorium'],
    sections: [
      {
        id: 'unsecured-vs-asset-backed',
        heading: 'Why Borrowing Costs Differ Across Loan Types',
        paragraphs: [
          'Personal Loans are unsecured credit based strictly on borrower income stability and credit history, resulting in higher interest rates and stricter prepayment clauses compared with collateralized loans. They should be used cautiously for essential needs rather than discretionary lifestyle upgrades.',
          'Car and Two-Wheeler Loans are backed by vehicle hypothecation. Because vehicles depreciate rapidly, lengthy auto loan tenures can create "negative equity" where remaining loan balance exceeds resale value.',
        ],
      },
      {
        id: 'education-loan-mechanics',
        heading: 'Education Loan Moratoriums & Tax Relief Note',
        paragraphs: [
          'Education loans cover tuition and living costs for recognized domestic or overseas programs, often featuring a study-period moratorium plus grace months before EMIs start. Remember that simple interest usually accrues during the moratorium unless serviced voluntarily during study years.',
          'Under Section 80E (Old Tax Regime only), interest paid on eligible education loans qualifies for deduction within statutory rules—check regime suitability before relying on tax deductions.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Cost Difference Over 4 Years on ₹6,00,000',
      scenario:
        'Comparing a ₹6,00,000 4-year Car Loan at 9.25% vs. an unsecured Personal Loan at 14.50%.',
      outcome:
        'Car Loan EMI is ~₹15,002 (total interest ~₹1.20 Lakh), whereas Personal Loan EMI is ~₹16,547 (total interest ~₹1.94 Lakh)—₹74,000+ extra interest cost before processing fees.',
      caveat:
        'Interest rates are illustrative; verify exact lender APR and processing charges in the Key Fact Statement.',
    },
    keyTakeaways: [
      'Avoid stretched 7-year loans on rapidly depreciating vehicles.',
      'Servicing simple interest during an education loan moratorium prevents large capitalization at repayment start.',
      'Reserve high-cost unsecured Personal Loans strictly for short-term unavoidable obligations.',
    ],
    relatedCalculatorIds: ['emi', 'tax'],
    relatedServiceIds: ['loan-personal', 'loan-car', 'loan-bike', 'loan-education'],
    relatedArticleIds: ['art-loan-emi-math', 'art-loan-credit-scores', 'art-loan-kfs-docs'],
    officialReferences: [
      { label: 'RBI Retail Credit Fair Practices', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: LOAN_DISC,
  },
  {
    id: 'art-loan-gold-lamf',
    slug: 'gold-loans-and-lamf-risks',
    categorySlug: 'loans',
    title: 'Gold Loans & Loan Against Mutual Funds (LAMF): Pledge Rules & Margin Risks',
    summary:
      'Examine how pledging physical gold or mutual fund units unlocks temporary liquidity without selling assets—and the margin-call risks to watch.',
    readingTimeMinutes: 5,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['gold loan', 'lamf', 'loan against mutual funds', 'lien', 'margin call', 'ltv'],
    sections: [
      {
        id: 'pledge-mechanics',
        heading: 'How Asset-Pledged Liquidity Works',
        paragraphs: [
          'Gold Loans pledge hallmarked household jewellery with a bank or NBFC under RBI Loan-to-Value ceilings (evaluated strictly on pure gold weight excluding stones) for short-term liquidity.',
          'Loan Against Mutual Funds (LAMF) places a digital lien on approved equity or debt mutual fund units held with RTAs (CAMS/KFintech). Borrowers typically receive an overdraft facility where interest accrues only on the amount drawn and days used—allowing underlying mutual funds to stay invested.',
        ],
      },
      {
        id: 'margin-call-and-auction-risk',
        heading: 'Managing Market Fall & Margin-Call Risk',
        paragraphs: [
          'Because pledged mutual funds—especially equity funds—fluctuate daily, a sharp market decline reduces collateral value. If LTV breaches lender thresholds, the borrower receives a margin-call notice to either pledge additional units or repay principal within days; failure empowers the lender to invoke the lien and liquidate units at market lows.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Overdraft Utilization vs. Equity Drawdown',
      scenario:
        'A borrower marks a digital lien on ₹10,00,000 of equity mutual funds (eligible limit ₹4,50,000 at 45% LTV) and draws ₹2,00,000 for 60 days while awaiting client receivables.',
      outcome:
        'Interest is charged only on ₹2,00,000 for 60 days rather than on ₹4,50,000. However, keeping utilized debt conservatively at 20% of collateral provides a buffer if markets correct 25%.',
      caveat:
        'Never max out permitted equity LAMF limits during market peaks; forced lien liquidation locks in market-bottom losses.',
    },
    keyTakeaways: [
      'Pledging avoids immediate capital gains realization, but adds interest cost and collateral risk.',
      'Draw conservatively well below maximum equity LAMF LTV caps to withstand market corrections.',
      'Confirm gold ornament purity assay transparency and auction-notice terms before pledging.',
    ],
    relatedCalculatorIds: ['emi', 'cagr'],
    relatedServiceIds: ['loan-gold', 'loan-lamf', 'inv-mutual-funds'],
    relatedArticleIds: ['art-loan-kfs-docs', 'art-inv-risk-diversification', 'art-loan-emi-math'],
    officialReferences: [
      { label: 'RBI Guidelines on Lending Against Gold Collateral', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: LOAN_DISC,
  },
  {
    id: 'art-loan-emi-math',
    slug: 'reducing-balance-emi-amortization-math',
    categorySlug: 'loans',
    title: 'How Reducing-Balance EMI & Loan Amortization Schedules Work',
    summary:
      'See why early EMIs are interest-heavy, how reducing-balance differs dramatically from deceptive flat-rate quotes, and how tenure multiplies total interest.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['emi', 'reducing balance', 'flat rate', 'amortization', 'principal', 'interest'],
    sections: [
      {
        id: 'reducing-vs-flat',
        heading: 'Reducing-Balance vs. Flat-Rate Interest',
        paragraphs: [
          'In standard reducing-balance amortization, interest each month is calculated strictly on the remaining unpaid principal balance. Even though your monthly EMI stays constant, the interest share shrinks every month while principal repayment accelerates.',
          'Some consumer/auto sellers quote a "flat interest rate" calculated on the original loan principal for the full tenure—meaning even after repaying 80% of the loan, you are still charged interest on 100% of the original amount. A 10% flat rate over 3 years equals roughly ~17.9% effective reducing APR!',
        ],
      },
      {
        id: 'tenure-sensitivity',
        heading: 'Why Longer Tenures Multiply Total Interest',
        paragraphs: [
          'Extending a loan from 15 years to 25 years lowers monthly EMI modestly while dramatically increasing cumulative interest paid—because principal declines slowly during the opening decade.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'First EMI vs. Mid-Tenure EMI Split',
      scenario:
        'Take a ₹30,00,000 loan at 9.00% p.a. over 20 years (monthly EMI = ₹26,992).',
      outcome:
        'In Month 1, interest is ₹30,00,000 × (9%/12) = ₹22,500 (83% of EMI!) and only ₹4,492 reduces principal. By Month 180 (Year 15), interest drops to ~₹10,000 while principal payoff climbs past ₹16,900/month.',
      caveat:
        'Always compare loans using Annual Percentage Rate (APR) on your lender’s Key Fact Statement, never flat-rate marketing headlines.',
    },
    keyTakeaways: [
      'A 10% flat rate costs nearly double a 10% reducing-balance rate in true APR.',
      'Early principal prepayments save disproportionately large interest because opening EMIs carry heavy interest.',
      'Match loan tenure to comfortable cash flow without stretching unnecessarily.',
    ],
    relatedCalculatorIds: ['emi', 'emergency-fund'],
    relatedServiceIds: ['loan-home', 'loan-personal', 'loan-car'],
    relatedArticleIds: ['art-loan-home-lap', 'art-loan-prepayment-vs-invest', 'art-loan-kfs-docs'],
    officialReferences: [
      { label: 'RBI Financial Literacy Guides', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: LOAN_DISC,
  },
  {
    id: 'art-loan-credit-scores',
    slug: 'credit-scores-utilization-repayment-habits',
    categorySlug: 'loans',
    title: 'Credit Scores, Credit Utilization & Borrowing Hygiene in India',
    summary:
      'Learn what drives 300–900 CIC credit scores (TransUnion CIBIL, Experian, Equifax, CRIF High Mark) and how to build resilient credit health.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['credit score', 'cibil', 'utilization', 'repayment', 'hard inquiry'],
    sections: [
      {
        id: 'factors-driving-score',
        heading: 'Core Pillars of Your Credit Report',
        paragraphs: [
          'RBI-licensed Credit Information Companies (CICs)—TransUnion CIBIL, Experian, Equifax, and CRIF High Mark—track repayment records submitted by banks and NBFCs on a 300–900 score scale. On-time EMI and credit card bill repayment carries the single highest weight.',
          'Credit utilization (how much of your available credit card limit you consume each billing cycle) is the second major driver—consistently keeping card utilization low (commonly under 30%) signals disciplined liquidity rather than credit stress.',
        ],
        bullets: [
          'Minimum Due Trap: Paying only "Minimum Amount Due" on credit cards prevents late-payment default markers, yet triggers steep monthly finance charges (36%–48% annualized) on the revolving balance.',
          'Hard Inquiries: Applying simultaneously across 5–6 lenders creates multiple hard credit pulls that temporarily weigh down scores.',
          'Free Annual Check: RBI mandates one free full credit report every calendar year from each licensed CIC.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Credit Card Utilization Across Two Cards',
      scenario:
        'A borrower has ₹1,00,000 limit on Card A, spends ₹75,000 before statement generation, and pays in full after the statement prints.',
      outcome:
        'Even with zero late payments, reported statement utilization hits 75%, potentially nudging scores downward—paying down part of the bill before the statement closing date keeps reported utilization low.',
      caveat:
        'Beware of "settled" or "written-off" status tags; paying partial settlement amounts leaves long-term negative remarks compared with full closure.',
    },
    keyTakeaways: [
      'Always pay Total Amount Due—not Minimum Due—before credit card due dates.',
      'Check free annual CIC reports for unauthorized loans or unclosed old accounts.',
      'Avoid simultaneous credit card/loan applications within short windows.',
    ],
    relatedCalculatorIds: ['emi', 'emergency-fund'],
    relatedServiceIds: ['bank-credit-cards', 'loan-personal', 'loan-home'],
    relatedArticleIds: ['art-loan-kfs-docs', 'art-loan-auto-personal-edu', 'art-bank-kyc-docs'],
    officialReferences: [
      { label: 'RBI Master Direction on Credit Information Reporting', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: LOAN_DISC,
  },
  {
    id: 'art-loan-kfs-docs',
    slug: 'kfs-apr-loan-documentation-checklist',
    categorySlug: 'loans',
    title: 'Key Fact Statement (KFS), APR & Loan Documentation Checklist',
    summary:
      'Review RBI’s mandatory Key Fact Statement (KFS) disclosure, Annual Percentage Rate (APR) math, and standard borrower verification records.',
    readingTimeMinutes: 5,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['kfs', 'key fact statement', 'apr', 'loan documentation', 'processing fee'],
    sections: [
      {
        id: 'what-kfs-reveals',
        heading: 'Reading the RBI-Mandated Key Fact Statement (KFS)',
        paragraphs: [
          'RBI mandates banks and NBFCs to provide retail and MSME borrowers with a standardized, plain-language Key Fact Statement (KFS) before loan execution. The KFS itemizes sanctioned principal, nominal interest rate, processing fees, stamp/legal charges, total interest payable, cooling-off/look-up windows, and Annual Percentage Rate (APR).',
          'Because APR rolls upfront fees and insurance charges into an all-inclusive annualized percentage cost, comparing KFS APR across two lenders reveals hidden fee inflation immediately.',
        ],
      },
      {
        id: 'standard-loan-papers',
        heading: 'Core Readiness Documents',
        paragraphs: [
          'Salaried applicants typically prepare PAN, Aadhaar, 3–6 months salary slips, 6–12 months bank statements, and Form 16. Self-employed and MSME borrowers generally prepare 2–3 years ITRs with computation/P&L/Balance Sheet, GST filings, and business registration proof.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Why APR Exceeds Headline Interest Rate',
      scenario:
        'Suppose a ₹2,00,000 1-year loan quotes a 12% reducing rate alongside ₹6,000 upfront processing + documentation fees (3%).',
      outcome:
        'Net cash disbursed is ₹1,94,000 while repayment happens on ₹2,00,000—pushing the true KFS Annual Percentage Rate noticeably above 17%.',
      caveat:
        'Never sign blank loan agreements or disburse via unverified apps not registered as RBI-regulated entities.',
    },
    keyTakeaways: [
      'Insist on inspecting the lender’s written KFS and APR before giving digital OTP consent.',
      'Confirm whether third-party credit-life insurance is optional—forced bundling violates fair practices.',
      'Cross-check lender NBFC registration directly on rbi.org.in.',
    ],
    relatedCalculatorIds: ['emi'],
    relatedServiceIds: ['loan-personal', 'loan-business', 'loan-term'],
    relatedArticleIds: ['art-loan-emi-math', 'art-loan-credit-scores', 'art-plan-fraud-safety'],
    officialReferences: [
      { label: 'RBI Key Fact Statement (KFS) Circular', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: LOAN_DISC,
  },
  {
    id: 'art-loan-prepayment-vs-invest',
    slug: 'loan-prepayment-vs-investing-principles',
    categorySlug: 'loans',
    title: 'Loan Prepayment vs. Investing & Responsible Debt Guardrails',
    summary:
      'Compare paying down debt early vs. building investments using after-tax rate math, cash-flow stress buffers, and emergency liquidity discipline.',
    readingTimeMinutes: 6,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['prepayment', 'debt to income', 'emi ratio', 'foreclosure', 'home loan vs sip'],
    sections: [
      {
        id: 'rate-spread-comparison',
        heading: 'Guaranteed Debt Savings vs. Market-Linked Uncertainty',
        paragraphs: [
          'Prepaying a high-cost 14% personal loan or 36% credit card balance earns an immediate, risk-free, tax-free 14%–36% effective return—almost always beating post-tax market investments on a risk-adjusted basis. Always eliminate expensive unsecured debt before investing surplus cash.',
          'For lower-cost secured Home Loans (8%–9.5%), households weigh debt peace-of-mind and guaranteed interest savings against long-term equity compounding, keeping in mind that New Tax Regime borrowers receive no residential home-loan Section 24(b) tax deduction on self-occupied homes.',
        ],
      },
      {
        id: 'responsible-emi-ceiling',
        heading: 'Cash-Flow Stress Testing Before Taking Debt',
        paragraphs: [
          'Maintain a funded 6-month emergency reserve BEFORE draining all cash into lump-sum loan prepayments—because prepaid principal cannot easily be re-withdrawn if a job disruption hits. Keep total combined EMIs comfortably resilient against temporary rate spikes.',
        ],
      },
    ],
    illustrativeExample: {
      title: '1 Extra EMI Per Year on a 20-Year Mortgage',
      scenario:
        'A borrower with a ₹40,00,000 loan at 8.75% (₹35,348/mo) prepays an amount equal to one extra EMI every 12 months.',
      outcome:
        'Even this modest annual prepayment cuts roughly 3 to 3.5 years off a 20-year schedule and saves several lakhs in cumulative interest—without starving monthly emergency cash.',
      caveat:
        'Verify lender prepayment minimums and foreclosure rules for fixed-rate or commercial loans.',
    },
    keyTakeaways: [
      'Retire credit card and unsecured personal loans ahead of equity or hybrid investing.',
      'Hold your emergency fund separately before making aggressive non-reversible home-loan prepayments.',
      'Remember that Section 24(b) self-occupied mortgage deductions apply under the Old Tax Regime only.',
    ],
    relatedCalculatorIds: ['emi', 'sip', 'emergency-fund'],
    relatedServiceIds: ['loan-home', 'loan-personal', 'inv-sip'],
    relatedArticleIds: ['art-loan-home-lap', 'art-loan-emi-math', 'art-plan-emergency-fund'],
    officialReferences: [
      { label: 'RBI Consumer Education & Prepayment Norms', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
    regulatoryDisclosure: LOAN_DISC,
  },
];
