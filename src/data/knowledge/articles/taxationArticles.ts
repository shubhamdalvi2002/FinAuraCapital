import { SITE_CONFIG, OFFICIAL_PORTALS } from '../../../config/site';
import { KnowledgeArticle } from '../types';
import { KNOWLEDGE_LAST_REVIEWED } from '../categories';

const TAX_DISC = SITE_CONFIG.serviceAuthorizations.taxation.notice;

export const TAXATION_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-tax-itr-basics',
    slug: 'itr-fundamentals-and-forms',
    categorySlug: 'tax-gst-accounting',
    title: 'Income Tax Return (ITR) Fundamentals: Forms, Verification & Due Dates',
    summary:
      'Understand why filing Income Tax Returns matters beyond tax payment, which common ITR form fits salary/capital-gains/business profiles, and e-verification.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['itr', 'itr-1', 'itr-2', 'itr-3', 'itr-4', 'e-verification', 'incometax'],
    sections: [
      {
        id: 'why-file-itr',
        heading: 'Why Timely ITR Filing Matters',
        paragraphs: [
          'An Income Tax Return (ITR) reports your gross income across five heads (Salary, House Property, Business/Profession, Capital Gains, and Other Sources), deductions claimed, taxes already paid via TDS/Advance Tax, and refunds or balances due. Filing timely ITRs builds official income history for home loans/visas, enables loss carry-forward (such as equity capital losses), and triggers TDS refunds.',
        ],
      },
      {
        id: 'choosing-common-itr-forms',
        heading: 'Matching Common ITR Forms to Income Profiles',
        paragraphs: [
          'Selecting an incorrect ITR form renders a return defective until rectified. Common individual forms notified by the Income Tax Department include:',
        ],
        bullets: [
          'ITR-1 (Sahaj): Resident individuals with total income up to ₹50 Lakh from salary, one house property, and basic interest income (not eligible if taxable capital gains or foreign assets exist, subject to small Section 112A thresholds where permitted).',
          'ITR-2: Individuals/HUFs without business/professional income who earn Capital Gains from mutual funds/shares, own multiple properties, or hold foreign assets.',
          'ITR-3 / ITR-4 (Sugam): Business/professional proprietors, F&O traders, or eligible presumptive-taxation professionals (Sections 44AD/44ADA).',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Why Completing e-Verification Matters',
      scenario:
        'A taxpayer uploads their ITR-2 JSON on July 28 on incometax.gov.in but forgets to click Aadhaar OTP or Netbanking e-Verification within 30 days.',
      outcome:
        'An unverified ITR is treated as invalid ("never filed") by CPC Bengaluru—delaying refunds and forfeiting capital-loss carry-forward eligibility.',
      caveat:
        'Verify applicable ITR utility rules and statutory due dates on incometax.gov.in each Assessment Year; consult an ICAI CA for complex filings.',
    },
    keyTakeaways: [
      'Always e-verify an uploaded ITR within the 30-day statutory window.',
      'Taxpayers booking mutual fund or equity redemptions typically need ITR-2 or ITR-3 rather than ITR-1.',
      'Keep ITR acknowledgments and computation workpapers for statutory assessment periods.',
    ],
    relatedCalculatorIds: ['tax', 'elss'],
    relatedServiceIds: ['tax-itr-filing', 'tax-capital-gains', 'tax-tds-compliance'],
    relatedArticleIds: [
      'art-tax-old-vs-new-regime',
      'art-tax-capital-gains',
      'art-tax-tds-26as-ais',
    ],
    officialReferences: [
      { label: 'Income Tax e-Filing Official Portal', url: OFFICIAL_PORTALS.incomeTaxPortal.url, authority: 'Income Tax Dept' },
    ],
    regulatoryDisclosure: TAX_DISC,
  },
  {
    id: 'art-tax-old-vs-new-regime',
    slug: 'old-vs-new-tax-regime-comparison',
    categorySlug: 'tax-gst-accounting',
    title: 'Old vs. New Income Tax Regime Compared (FY 2025–26 & FY 2026–27 Rules)',
    summary:
      'Compare India’s default New Tax Regime (with enhanced ₹75,000 standard deduction and rebate) against the Old Regime’s 80C/80D/HRA deductions.',
    readingTimeMinutes: 7,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['new tax regime', 'old tax regime', 'fy 2026-27', '87a rebate', '80c', '80d'],
    sections: [
      {
        id: 'new-regime-default-structure',
        heading: 'Default New Tax Regime Highlights',
        paragraphs: [
          'The New Tax Regime (Section 115BAC under the Income Tax Act, 1961 / Income-tax Act, 2025 alignment) serves as the default regime for individuals. For FY 2025–26 and FY 2026–27, salaried taxpayers receive a ₹75,000 standard deduction and broader lower slab brackets with resident normal-income Section 87A/156 rebate up to ₹12,00,000 taxable income (₹12,75,000 salaried gross before standard deduction), alongside marginal relief just above the rebate threshold.',
          'However, the New Regime drops most Chapter VI-A deductions including Section 80C, Section 80D health premiums, HRA, and self-occupied home loan interest.',
        ],
      },
      {
        id: 'when-old-regime-competes',
        heading: 'When the Old Tax Regime Remains Competitive',
        paragraphs: [
          'Taxpayers claiming substantial combined deductions—such as full ₹1.5L Section 80C, Section 80D health cover, significant HRA exemption, self-occupied Section 24(b) mortgage interest, and Section 80CCD(1B) NPS—may still find the Old Regime competitive depending on income level. Our Income Tax calculator lets you test your exact break-even.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Salaried ₹12,50,000 Income Regime Comparison',
      scenario:
        'A resident salaried individual (<60 yrs) earns ₹12,50,000 gross salary in FY 2026–27 with ₹1,50,000 under 80C and ₹25,000 under 80D.',
      outcome:
        'Under the New Regime, ₹12,50,000 minus ₹75,000 standard deduction = ₹11,75,000 taxable income—eligible for full normal-income rebate (₹0 tax before special-rate capital gains). Under the Old Regime, taxable income after ₹50k standard + ₹1.75L deductions stays at ₹10,25,000, triggering higher slab tax.',
      caveat:
        'Rebate does not offset special-rate income like STCG/LTCG on listed equities; consult a Chartered Accountant before regime selection.',
    },
    keyTakeaways: [
      'Calculate total tax mathematically across BOTH regimes before buying lock-in products purely for 80C.',
      'Rebate thresholds apply to resident individuals on normal slab-rate income (special-rate capital gains are taxed separately).',
      'Salaried individuals may opt out or switch annually; business/profession earners face stricter switch-once limits.',
    ],
    relatedCalculatorIds: ['tax', 'elss', 'ppf'],
    relatedServiceIds: ['tax-itr-filing', 'inv-elss', 'tax-tds-compliance'],
    relatedArticleIds: ['art-tax-itr-basics', 'art-inv-elss-etfs-index', 'art-tax-capital-gains'],
    officialReferences: [
      { label: 'Income Tax Department Official Slabs & Calculators', url: OFFICIAL_PORTALS.incomeTaxPortal.url, authority: 'Income Tax Dept' },
    ],
    regulatoryDisclosure: TAX_DISC,
  },
  {
    id: 'art-tax-capital-gains',
    slug: 'mutual-fund-capital-gains-basics',
    categorySlug: 'tax-gst-accounting',
    title: 'Capital Gains Basics on Mutual Funds: Equity vs. Non-Equity, FIFO & STPs',
    summary:
      'Understand holding-period definitions, FIFO unit-accounting for SIP/STP redemptions, and how AMC/RTA Capital Gains statements reconcile with AIS.',
    readingTimeMinutes: 6,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['capital gains', 'ltcg', 'stcg', 'fifo', 'stp tax', 'cas statement'],
    sections: [
      {
        id: 'realization-and-fifo',
        heading: 'When Capital Gains Arise & First-In, First-Out (FIFO)',
        paragraphs: [
          'Mutual fund appreciation is NOT taxed annually on notional unrealized NAV gains—capital gains arise strictly upon redemption, switch-out, or STP transfer of units. Each redemption uses First-In, First-Out (FIFO) unit matching, redeeming your earliest purchased SIP installments first.',
          'Remember: transferring money between Debt Fund A and Equity Fund B via STP counts legally as a sale of Fund A units followed by a purchase in Fund B.',
        ],
      },
      {
        id: 'equity-vs-debt-classification',
        heading: 'Holding Periods & Statement Reconciliation',
        paragraphs: [
          'Tax classification depends on scheme asset mix (65%+ domestic equity vs. specified/debt funds under current Finance Act provisions) and exact unit holding period. Always download official Capital Gains statements from CAMS/KFintech or your distributor portal and match reported figures with your Income Tax AIS before filing ITR-2/ITR-3.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'FIFO Matching on Monthly SIP Redemptions',
      scenario:
        'An investor runs a ₹10,000 equity SIP for 24 months and redeems ₹80,000 worth of units in Month 25.',
      outcome:
        'Under FIFO, the system redeems units purchased during Months 1–7 first (held >12 months, Long-Term) rather than the newest Month 24 units—altering tax classification.',
      caveat:
        'Finance Act capital-gains rates and exemptions change across budgets; verify current Assessment Year rules with a qualified CA.',
    },
    keyTakeaways: [
      'Both switches and STP installments trigger capital gains calculations.',
      'Reconcile CAMS/KFintech Capital Gains PDFs with AIS/TIS prior to submitting ITR-2.',
      'FIFO accounting applies folio-by-folio automatically on every redemption.',
    ],
    relatedCalculatorIds: ['stp', 'swp', 'tax'],
    relatedServiceIds: ['tax-capital-gains', 'tax-itr-filing', 'inv-stp', 'inv-swp'],
    relatedArticleIds: ['art-tax-itr-basics', 'art-tax-tds-26as-ais', 'art-inv-stepup-swp-stp'],
    officialReferences: [
      { label: 'Income Tax Department Official Portal', url: OFFICIAL_PORTALS.incomeTaxPortal.url, authority: 'Income Tax Dept' },
    ],
    regulatoryDisclosure: TAX_DISC,
  },
  {
    id: 'art-tax-tds-26as-ais',
    slug: 'tds-26as-ais-tis-reconciliation',
    categorySlug: 'tax-gst-accounting',
    title: 'TDS, Form 26AS, AIS & TIS Reconciliation Before Filing ITR',
    summary:
      'Learn why pre-filing reconciliation of Form 16, Form 26AS, Annual Information Statement (AIS), and TIS prevents automated tax demand notices.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['tds', '26as', 'ais', 'tis', 'form 16', 'tax notice'],
    sections: [
      {
        id: 'understanding-ais-and-26as',
        heading: 'Form 26AS vs. AIS & TIS',
        paragraphs: [
          'Form 26AS summarizes TDS/TCS deposited against your PAN by employers, banks, and property buyers. The Annual Information Statement (AIS) and Taxpayer Information Summary (TIS) go much wider—capturing savings interest, FD interest, dividends, mutual fund purchases/redemptions, share trades, and high-value transactions reported by institutions.',
        ],
      },
      {
        id: 'correcting-discrepancies',
        heading: 'Spotting & Reporting AIS Mismatches Early',
        paragraphs: [
          'Under-reporting savings/FD interest visible in AIS or filing before an employer updates Q4 TDS returns frequently triggers automated Section 143(1) mismatch adjustments. If an AIS entry contains an authentic reporting error (such as duplicate reporting), taxpayers can submit feedback directly inside the AIS compliance portal.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Small Savings Interest Visible in AIS',
      scenario:
        'A salaried employee holds three dormant savings accounts earning ₹2,400 total interest without receiving TDS deductions.',
      outcome:
        'All ₹2,400 appears inside AIS under "Interest from Savings Bank"; reporting it properly prevents a post-filing tax mismatch demand.',
      caveat:
        'Always wait until Q4 TDS updates reflect (typically late May/early June) before finalizing salaried ITRs.',
    },
    keyTakeaways: [
      'Cross-verify Form 16, Form 26AS, and AIS/TIS together before filing any return.',
      'Even zero-TDS savings and dividend inflows appear inside AIS.',
      'Use official AIS feedback workflows promptly if any third-party entry is factually inaccurate.',
    ],
    relatedCalculatorIds: ['tax', 'fd'],
    relatedServiceIds: ['tax-tds-compliance', 'tax-itr-filing', 'bank-fd'],
    relatedArticleIds: ['art-tax-itr-basics', 'art-bank-fd-rules', 'art-tax-capital-gains'],
    officialReferences: [
      { label: 'Income Tax Portal — AIS & Form 26AS', url: OFFICIAL_PORTALS.incomeTaxPortal.url, authority: 'Income Tax Dept' },
    ],
    regulatoryDisclosure: TAX_DISC,
  },
  {
    id: 'art-tax-gst-registration',
    slug: 'gst-registration-and-gstin-basics',
    categorySlug: 'tax-gst-accounting',
    title: 'GST Registration, GSTIN Structure & Voluntary vs. Mandatory Thresholds',
    summary:
      'Review India’s Goods & Services Tax framework, 15-digit GSTIN anatomy, inter-state vs. e-commerce triggers, and composition basics.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['gst', 'gstin', 'gst registration', 'threshold', 'composition scheme', 'cbic'],
    sections: [
      {
        id: 'when-gst-applies',
        heading: 'Mandatory Triggers & Regular vs. Composition Options',
        paragraphs: [
          'Goods & Services Tax (GST) registration applies once aggregate turnover exceeds state-specific statutory thresholds for goods or services, OR regardless of turnover for specified categories such as mandatory inter-state taxable supplies of goods or covered e-commerce operators (check current CBIC notifications for exempted service classes).',
          'Businesses registering as Regular Taxpayers can issue tax invoices and pass on Input Tax Credit (ITC), whereas eligible small businesses under the Composition Scheme pay a flat lower turnover percentage without charging GST on bills or claiming ITC.',
        ],
      },
      {
        id: 'decoding-gstin',
        heading: 'Decoding the 15-Character GSTIN',
        paragraphs: [
          'Every GST Identification Number (GSTIN) encodes: 2-digit State Code (e.g., 27 for Maharashtra), 10-character Business/Proprietor PAN, 1-digit entity count within the state, default Z, and 1 check-digit.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Intra-State (CGST + SGST) vs. Inter-State (IGST) Billing',
      scenario:
        'A Pune supplier invoices ₹1,00,000 + 18% GST to a Mumbai buyer vs. a Bengaluru buyer.',
      outcome:
        'To Mumbai (same state), invoice splits 9% CGST (₹9,000) + 9% SGST (₹9,000) = ₹1,18,000.00. To Bengaluru (inter-state), invoice charges 18% IGST (₹18,000) = ₹1,18,000.00.',
      caveat:
        'Verify exact HSN/SAC slab classifications (including 56th GST Council GST 2.0 updates) and state turnover thresholds on gst.gov.in with a GST Practitioner or CA.',
    },
    keyTakeaways: [
      'Even businesses with zero monthly sales must file Nil GST returns once registered.',
      'Ensure principal place-of-business proofs (rent agreement + NOC + electricity bill) match portal records during verification.',
      'Verify counterparty GSTINs directly on gst.gov.in before claiming Input Tax Credit.',
    ],
    relatedCalculatorIds: ['gst'],
    relatedServiceIds: ['tax-gst-registration', 'tax-gst-return-filing', 'loan-business'],
    relatedArticleIds: ['art-tax-gst-returns', 'art-tax-balance-sheet-pnl', 'art-tax-itr-basics'],
    officialReferences: [
      { label: 'GST Common Portal (gst.gov.in)', url: OFFICIAL_PORTALS.gstPortal.url, authority: 'GSTN / CBIC' },
      { label: 'CBIC Official GST Notifications', url: 'https://www.cbic.gov.in/', authority: 'CBIC' },
    ],
    regulatoryDisclosure: TAX_DISC,
  },
  {
    id: 'art-tax-gst-returns',
    slug: 'gst-returns-gstr1-gstr3b-itc',
    categorySlug: 'tax-gst-accounting',
    title: 'GST Returns (GSTR-1, GSTR-2B, GSTR-3B) & Input Tax Credit (ITC) Basics',
    summary:
      'Learn the monthly/QRMP workflow connecting outward invoices (GSTR-1), supplier auto-drafted credit (GSTR-2B), and net cash/ITC settlement (GSTR-3B).',
    readingTimeMinutes: 6,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['gstr-1', 'gstr-3b', 'gstr-2b', 'input tax credit', 'itc', 'qrmp'],
    sections: [
      {
        id: 'three-core-statements',
        heading: 'How GSTR-1, GSTR-2B & GSTR-3B Connect',
        paragraphs: [
          'GSTR-1 reports every B2B and summarized B2C outward sales invoice raised during the period. Once your vendors file their own GSTR-1 on time, those purchase credits flow automatically into your read-only GSTR-2B Input Tax Credit statement.',
          'GSTR-3B is the summary tax payment return reconciling total outward GST liability minus eligible GSTR-2B Input Tax Credit, settling any remaining balance via the Electronic Cash Ledger.',
        ],
      },
      {
        id: 'itc-eligibility-rules',
        heading: 'Key Conditions to Claim Valid Input Tax Credit',
        paragraphs: [
          'Under Section 16 of the CGST Act, businesses generally claim ITC only when holding a valid tax invoice, having actually received the goods/services, having the invoice reflected in GSTR-2B, and paying vendor invoices within statutory 180-day timelines. Blocked credits under Section 17(5) (such as certain personal motor vehicles or club memberships) remain ineligible.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Computing Net Cash GST Payable',
      scenario:
        'A consulting firm collects ₹54,000 GST on client invoices in GSTR-1 and holds ₹18,000 eligible vendor credit reflected in GSTR-2B.',
      outcome:
        'On GSTR-3B, ₹18,000 ITC offsets liability, leaving ₹36,000 payable in cash (split accurately across IGST/CGST/SGST set-off order).',
      caveat:
        'Late filing incurs statutory daily late fees and 18% p.a. interest on net cash tax; verify due dates with a CA or GST Practitioner.',
    },
    keyTakeaways: [
      'Always reconcile purchase books against GSTR-2B every month before filing GSTR-3B.',
      'Reversal rules apply if vendors remain unpaid past 180 days from invoice date.',
      'Keep physical/digital tax invoices, e-Way bills, and bank payment trails cleanly indexed.',
    ],
    relatedCalculatorIds: ['gst', 'tax'],
    relatedServiceIds: ['tax-gst-return-filing', 'tax-gst-registration', 'tax-accounting-bookkeeping'],
    relatedArticleIds: ['art-tax-gst-registration', 'art-tax-balance-sheet-pnl', 'art-tax-tds-26as-ais'],
    officialReferences: [
      { label: 'GST Portal Return Filing Manuals', url: OFFICIAL_PORTALS.gstPortal.url, authority: 'GSTN / CBIC' },
    ],
    regulatoryDisclosure: TAX_DISC,
  },
  {
    id: 'art-tax-balance-sheet-pnl',
    slug: 'balance-sheet-pnl-accounting-basics',
    categorySlug: 'tax-gst-accounting',
    title: 'Balance Sheets, Profit & Loss Statements & Bookkeeping Fundamentals',
    summary:
      'Understand the core accounting equation (Assets = Liabilities + Equity), accrual vs. cash profit, and bank reconciliation for small enterprises.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['balance sheet', 'profit and loss', 'accounting', 'bookkeeping', 'cash flow'],
    sections: [
      {
        id: 'pnl-vs-balance-sheet',
        heading: 'Flow Over Time (P&L) vs. Snapshot on One Date (Balance Sheet)',
        paragraphs: [
          'The Profit & Loss (Income) Statement measures revenue minus expenses over a period (for instance, April 1 to March 31) to determine Net Profit or Net Loss. However, healthy accounting profit does not always mean cash is in the bank—unpaid customer receivables inflate revenue before cash arrives.',
          'The Balance Sheet is a snapshot on March 31 satisfying Assets = Liabilities + Owner’s Equity, showing what the enterprise owns (cash, inventory, machinery, receivables) against what it owes (loans, vendor payables) and proprietor capital.',
        ],
      },
      {
        id: 'monthly-bookkeeping-habits',
        heading: 'Clean Bookkeeping Habits for MSMEs & Proprietors',
        paragraphs: [
          'Reconciling business bank statements monthly against sales/purchase ledgers, tracking GST/TDS ledgers separately, and maintaining asset purchase invoices simplify year-end Balance Sheet preparation and bank working-capital reviews.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Why Profit Differs From Closing Bank Balance',
      scenario:
        'A firm earns ₹12 Lakh net profit on accrual invoices, while ₹5 Lakh remains unpaid in Accounts Receivable and ₹3 Lakh repays term-loan principal.',
      outcome:
        'Cash rises by much less than ₹12 Lakh even though P&L shows ₹12 Lakh profit—explaining why lenders inspect both P&L and Balance Sheet schedules.',
      caveat:
        'Statutory tax audits, Schedule III financial statements, and certifications require an ICAI-practicing Chartered Accountant.',
    },
    keyTakeaways: [
      'P&L tracks operating performance over a year; Balance Sheet tracks financial position on a specific date.',
      'Reconcile business bank accounts monthly rather than scrambling in March.',
      'Keep proprietor personal withdrawals cleanly recorded under Capital/Drawings.',
    ],
    relatedCalculatorIds: ['gst', 'cagr', 'emi'],
    relatedServiceIds: ['tax-balance-sheet', 'tax-pnl-prep', 'tax-accounting-bookkeeping'],
    relatedArticleIds: ['art-tax-gst-returns', 'art-tax-itr-basics', 'art-loan-kfs-docs'],
    officialReferences: [
      { label: 'Income Tax Books of Account Rules', url: OFFICIAL_PORTALS.incomeTaxPortal.url, authority: 'Income Tax Dept' },
    ],
    regulatoryDisclosure: TAX_DISC,
  },
];
