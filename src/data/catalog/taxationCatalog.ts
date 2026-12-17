import { OFFICIAL_PORTALS, SITE_CONFIG } from '../../config/site';
import { FinancialServiceItem } from '../catalogTypes';

const TAX_DISCLOSURE = SITE_CONFIG.serviceAuthorizations.taxation.notice;

export const TAXATION_CATALOG: FinancialServiceItem[] = [
  {
    id: 'tax-itr-filing',
    name: 'Income Tax Return Filing',
    verticalSlug: 'taxation-gst-accounting',
    slug: 'income-tax-return-filing',
    iconName: 'FileText',
    shortDescription:
      'Educational ITR preparation literacy—Form 16, AIS/TIS reconciliation, Old vs. New Regime selection, and mutual fund reporting checklists.',
    overview:
      'Filing an accurate Income Tax Return (ITR) on the official Income Tax e-Filing portal requires matching Form 16, Annual Information Statement (AIS), Taxpayer Information Summary (TIS), Form 26AS, bank interest, and mutual fund/equity capital gains. FinAura Capital provides regime estimation calculators and record-organization checklists—statutory filing, tax audit, and representation require a qualified Chartered Accountant or tax practitioner.',
    keyFeatures: [
      'Interactive FY 2026–27 & FY 2025–26 Old vs. New Tax Regime comparison in our Tax Estimator.',
      'Pre-filing reconciliation checklist covering AIS/TIS, Form 26AS, dividend income, and bank interest.',
      'Guidance on selecting correct ITR forms conceptually (ITR-1, ITR-2 with capital gains, ITR-3/4 for business/profession).',
    ],
    whoMayBenefit: [
      'Salaried individuals with additional mutual fund capital gains or FD/savings interest requiring ITR-2 organization.',
      'Proprietors and freelancers organizing annual receipts and deduction proofs ahead of July/October statutory due dates.',
    ],
    eligibilityConsiderations: [
      'Taxable thresholds, Section 87A rebate rules, surcharge slabs, and deduction eligibility depend on residential status and chosen regime.',
      'FinAura Capital does NOT represent itself as an ICAI Chartered Accountant or statutory tax agent.',
    ],
    requiredDocuments: [
      'Form 16 (Parts A & B), Form 26AS, AIS & TIS from incometax.gov.in (review privately on official portal—do NOT share portal passwords).',
      'Bank interest certificates, Home Loan interest/principal certificate, 80C/80D proofs, and Capital Gains CAS.',
    ],
    processSteps: [
      'Estimate illustrative tax under Old vs. New Regime inside the FinAura Income Tax Calculator.',
      'Download AIS, TIS, and Form 26AS directly on incometax.gov.in and flag any mismatched employer/bank TDS entries early.',
      'Keep ELSS, 80D, and Capital Gains statements organized cleanly for self-filing or CA review.',
    ],
    exclusionsOrRisks: [
      'Under-reporting bank interest, dividends, or mutual fund redemptions flagged in AIS can trigger automated Income Tax Section 143(1) mismatch notices.',
      'Never share your incometax.gov.in password or e-Verification OTPs on public forms or messaging chats.',
    ],
    faqs: [
      {
        question: 'Can I file ITR-1 if I have Mutual Fund capital gains?',
        answer:
          'Generally, resident individuals reporting taxable capital gains (such as mutual fund STCG/LTCG beyond exempt rules or mixed gains) move to ITR-2 (or ITR-3 if having business/F&O income). Verify form eligibility on incometax.gov.in or with a CA.',
      },
    ],
    relatedServiceIds: ['tax-capital-gains', 'inv-elss', 'tax-tds-compliance'],
    relatedCalculators: [
      { tab: 'tax', label: 'Income Tax Estimator' },
      { tab: 'elss', label: 'ELSS Sec 80C Calculator' },
      { tab: 'ppf', label: 'PPF Calculator' },
    ],
    officialResources: [OFFICIAL_PORTALS.incomeTaxPortal],
    disclosure: TAX_DISCLOSURE,
    enquiryValue: 'Taxation — Income Tax Return Prep (Educational)',
    whatsappText: 'Hi FinAura Capital! I want help organizing my Mutual Fund capital gains & regime estimates for ITR prep.',
    keywords: ['itr filing', 'income tax return', 'ais', 'tis', 'form 16', 'old vs new regime', 'itr-2'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'Income Tax Return Preparation Checklist | FinAura Capital',
      description:
        'Organize Form 16, AIS/TIS, Mutual Fund capital gains, and compare Old vs. New Tax Regimes. Educational & record-prep scope only.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational & Record Prep (Not a CA)',
      providerScope: 'Tax Estimation & Document Checklist Only',
      pendingOwnerAction: 'Verify qualified CA / Tax Practitioner credentials if offering statutory ITR filing.',
    },
  },
  {
    id: 'tax-gst-registration',
    name: 'GST Registration and GST Number Assistance',
    verticalSlug: 'taxation-gst-accounting',
    slug: 'gst-registration-and-gst-number-assistance',
    iconName: 'FileCheck2',
    shortDescription:
      'Educational overview of GSTIN registration thresholds, interstate/e-commerce mandatory triggers, composition vs. regular schemes, and document checklists.',
    overview:
      'Goods and Services Tax (GST) registration establishes a 15-digit GSTIN for eligible businesses crossing aggregate turnover limits or triggering mandatory registration rules (such as interstate taxable supplies, e-commerce operator selling, or reverse-charge applicability). Understanding documentation accuracy—especially principal place of business rent/NOC proofs—prevents GST officer queries and rejections.',
    keyFeatures: [
      'Clarifies statutory turnover threshold concepts (goods vs. services & special-category states).',
      'Compares Regular Taxpayer GST registration (ITC-eligible) vs. Composition Scheme limits.',
      'Pre-submission document hygiene checklist for proprietor, partnership, and company setups.',
    ],
    whoMayBenefit: [
      'New founders, consultants, and MSMEs checking whether voluntary or mandatory GSTIN registration applies.',
    ],
    eligibilityConsiderations: [
      'Thresholds and mandatory triggers depend on business category, state, and interstate/online supply nature under the CGST Act.',
      'Official registration, Aadhaar authentication, and ARN tracking occur exclusively on gst.gov.in.',
    ],
    requiredDocuments: [
      'Applicant PAN & Aadhaar, passport photo, business constitution proof (Partnership Deed / COI), and bank cancelled cheque.',
      'Principal place of business proof: Electricity/property tax bill + Rent Agreement + signed Owner NOC.',
    ],
    processSteps: [
      'Assess aggregate turnover and interstate/e-commerce triggers against current CBIC GST rules.',
      'Verify exact legal address consistency across electricity bill, rental agreement, and owner NOC.',
      'Engage a registered GST Practitioner or CA for formal GST REG-01 submission and HSN/SAC code selection.',
    ],
    exclusionsOrRisks: [
      'Once registered under GST, monthly or quarterly returns (including Nil returns) become mandatory even with zero sales; late fees accrue daily.',
      'FinAura Capital does not currently represent verified GST Practitioner registration.',
    ],
    faqs: [
      {
        question: 'If I register voluntarily under GST and make zero sales in a month, do I still file returns?',
        answer:
          'Yes. Every active GSTIN must file Nil GSTR-1 and GSTR-3B for every tax period to avoid statutory late fees and suo-moto cancellation.',
      },
    ],
    relatedServiceIds: ['tax-gst-return-filing', 'bank-current-account', 'tax-accounting-bookkeeping'],
    relatedCalculators: [
      { tab: 'gst', label: 'GST Calculator' },
      { tab: 'tax', label: 'Income Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.gstPortal],
    disclosure: TAX_DISCLOSURE,
    enquiryValue: 'Taxation & GST — GST Registration Checklist (Educational)',
    whatsappText: 'Hi FinAura Capital! I want to review the GST registration document checklist and compliance rules.',
    keywords: ['gst registration', 'gstin', 'gst number', 'composition scheme', 'reg-01'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'GST Registration & GSTIN Checklist | FinAura Capital',
      description:
        'Understand GST registration thresholds, Regular vs. Composition scheme rules, and business address NOC checklists. Educational scope only.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational & Record Prep (Not a GSTP)',
      providerScope: 'Educational Checklist & Threshold Awareness Only',
      pendingOwnerAction: 'Confirm registered GST Practitioner / CA tie-up before offering statutory GST filing.',
    },
  },
  {
    id: 'tax-gst-return-filing',
    name: 'GST Return Filing',
    verticalSlug: 'taxation-gst-accounting',
    slug: 'gst-return-filing',
    iconName: 'Receipt',
    shortDescription:
      'Educational guide to GSTR-1 outward supply reporting, GSTR-2B Input Tax Credit matching, GSTR-3B tax settlement, and QRMP hygiene.',
    overview:
      'Ongoing GST compliance centers on reporting B2B/B2C outward invoices in GSTR-1, verifying supplier-uploaded Input Tax Credit (ITC) reflected in auto-drafted GSTR-2B, and reconciling net tax payable via GSTR-3B. Clean monthly invoice hygiene prevents ITC reversals, interest liabilities under Section 50, and e-way bill blocks.',
    keyFeatures: [
      'Clarifies roles of GSTR-1, IFF (under QRMP scheme), GSTR-2B ITC statement, and GSTR-3B.',
      'Highlights common GSTR-2B vs. purchase-register mismatch reasons and vendor follow-up steps.',
      'Organized invoice folder checklist (tax invoices, debit/credit notes, HSN summaries, and e-way bills).',
    ],
    whoMayBenefit: [
      'MSME owners and sole proprietors organizing monthly sales/purchase registers ahead of statutory filing.',
    ],
    eligibilityConsiderations: [
      'Monthly vs. quarterly QRMP filing frequency depends on aggregate turnover and portal opt-in windows.',
      'Statutory return filing and GST audits must be handled via gst.gov.in by the taxpayer or authorized GSTP/CA.',
    ],
    requiredDocuments: [
      'B2B & B2C sales invoice register with customer GSTINs and HSN/SAC totals.',
      'Vendor purchase invoices, credit/debit notes, RCM payment workings, and GSTR-2B export.',
    ],
    processSteps: [
      'Maintain numbered sequential GST tax invoices and classify B2B vs. B2C vs. Export supplies clearly.',
      'Cross-check every vendor purchase against auto-generated GSTR-2B before claiming ITC in GSTR-3B.',
      'Complete statutory GSTR-1 and GSTR-3B filings strictly via gst.gov.in with a qualified GSTP/CA before due dates.',
    ],
    exclusionsOrRisks: [
      'Claiming ITC missing from GSTR-2B or relating to blocked credits (Section 17(5)) invites GST notices, interest, and penalties.',
      'FinAura Capital never requests your GST portal login password or EVC OTPs.',
    ],
    faqs: [
      {
        question: 'Why must GSTR-2B be checked before claiming Input Tax Credit?',
        answer:
          'Under current CGST rules, eligible ITC claimed in GSTR-3B must match valid invoices reflected in the buyer’s GSTR-2B statement generated after supplier GSTR-1 filings.',
      },
    ],
    relatedServiceIds: ['tax-gst-registration', 'tax-accounting-bookkeeping', 'tax-tds-compliance'],
    relatedCalculators: [
      { tab: 'gst', label: 'GST Calculator' },
      { tab: 'tax', label: 'Income Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.gstPortal],
    disclosure: TAX_DISCLOSURE,
    enquiryValue: 'Taxation & GST — GST Return Prep (Educational)',
    whatsappText: 'Hi FinAura Capital! I want guidance on organizing sales/purchase registers and GSTR-2B checklists.',
    keywords: ['gst return', 'gstr-1', 'gstr-3b', 'gstr-2b', 'itc reconciliation', 'qrmp'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'GST Return Prep — GSTR-1, 2B & 3B Guide | FinAura Capital',
      description:
        'Educational guide to GSTR-1, GSTR-2B ITC reconciliation, GSTR-3B hygiene, and MSME invoice register organization. Not a registered GSTP.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational & Record Prep (Not a GSTP)',
      providerScope: 'Invoice Organization & Reconciliation Literacy Only',
    },
  },
  {
    id: 'tax-balance-sheet',
    name: 'Balance Sheet Preparation',
    verticalSlug: 'taxation-gst-accounting',
    slug: 'balance-sheet-preparation',
    iconName: 'Scale',
    shortDescription:
      'Educational overview of business Balance Sheets—assets, liabilities, owner capital equity, depreciation blocks, and bank/tax audit readiness.',
    overview:
      'A Balance Sheet presents a point-in-time snapshot of what a business owns (Fixed Assets, Receivables, Inventory, Cash/Bank) against what it owes (Secured/Unsecured Loans, Trade Payables) and Owner’s Equity as of March 31. Clean Balance Sheet preparation—backed by reconciled bank statements and fixed-asset schedules—is vital for ITR-3, MSME bank credit reviews, and statutory CA audits.',
    keyFeatures: [
      'Breaks down Asset vs. Liability classification, Working Capital ratios, and Capital Account tracking.',
      'Distinguishes internal management Balance Sheet drafts from statutory CA-certified audited financial statements.',
      'Highlights fixed-asset depreciation blocks under the Income-tax Act vs. Companies Act.',
    ],
    whoMayBenefit: [
      'Sole proprietors, firms, and startups organizing books ahead of bank loan applications or year-end CA sign-off.',
    ],
    eligibilityConsiderations: [
      'Statutory tax audits (Sec 44AB) and signed financial certifications MUST be audited and attested exclusively by a practicing Chartered Accountant with UDIN.',
    ],
    requiredDocuments: [
      '12 months reconciled bank/CC statements, loan amortization schedules, fixed-asset invoices, and closing stock & debtor/creditor aging lists.',
    ],
    processSteps: [
      'Reconcile every closing March 31 bank, loan, GST, and TDS ledger balance first.',
      'Verify proprietor drawings, capital introductions, and accurate debtor/creditor confirmation lists.',
      'Submit reconciled Trial Balance and supporting proofs to a practicing Chartered Accountant for statutory finalization/UDIN.',
    ],
    exclusionsOrRisks: [
      'FinAura Capital does NOT issue CA-certified Balance Sheets, statutory audit reports, or UDIN attestations.',
      'Mismatch between reported Balance Sheet debtors/turnover and GST returns creates tax scrutiny.',
    ],
    faqs: [
      {
        question: 'Can FinAura Capital certify a Balance Sheet for bank loans or tax audits?',
        answer:
          'No. Only an ICAI-registered practicing Chartered Accountant can sign and generate UDIN-certified audited financial statements. FinAura Capital provides literacy and record-organization guidance only.',
      },
    ],
    relatedServiceIds: ['tax-pnl-prep', 'tax-accounting-bookkeeping', 'loan-business'],
    relatedCalculators: [
      { tab: 'gst', label: 'GST Calculator' },
      { tab: 'tax', label: 'Income Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.incomeTaxPortal],
    disclosure: TAX_DISCLOSURE,
    enquiryValue: 'Accounting — Balance Sheet Record Prep (Educational)',
    whatsappText: 'Hi FinAura Capital! I want to review checklists for organizing year-end Balance Sheet schedules.',
    keywords: ['balance sheet', 'assets liabilities', 'trial balance', 'udin', 'msme financials'],
    seo: {
      title: 'Balance Sheet Record Preparation Guide | FinAura Capital',
      description:
        'Educational guide to organizing Balance Sheet schedules—bank reconciliations, fixed assets, debtors/creditors, and CA audit readiness.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational & Record Prep (Not a CA)',
      providerScope: 'Record Organization Literacy — Statutory Sign-off via Practicing CA',
    },
  },
  {
    id: 'tax-pnl-prep',
    name: 'Profit and Loss Statement Preparation',
    verticalSlug: 'taxation-gst-accounting',
    slug: 'profit-and-loss-statement-preparation',
    iconName: 'BookOpen',
    shortDescription:
      'Educational guide to Trading & Profit & Loss (P&L) statements—revenue recognition, COGS, operating expenses, and net taxable income alignment.',
    overview:
      'A Profit and Loss (Income) Statement summarizes gross sales, direct purchases/Cost of Goods Sold, operating overheads, depreciation, finance charges, and Net Profit over a financial year (April 1 to March 31). Separating personal expenses cleanly from allowable business deductions helps small enterprises track true margins and prepare accurate ITR schedules.',
    keyFeatures: [
      'Explains Gross Profit vs. EBITDA vs. Net Profit margins cleanly.',
      'Highlights cash-basis vs. mercantile/accrual accounting consistency and disallowance awareness (e.g., Sec 40A(3) cash expense caps, Sec 43B(h) MSME rules).',
      'Aligns P&L sales turnover with GSTR-1 / GSTR-3B annual reconciliations.',
    ],
    whoMayBenefit: [
      'Freelancers, traders, and service SMEs reviewing business profitability and statutory ITR-3/4 readiness.',
    ],
    eligibilityConsiderations: [
      'Eligible small businesses/professionals may evaluate Section 44AD / 44ADA presumptive taxation concepts with a CA; formal P&L audits require a practicing CA.',
    ],
    requiredDocuments: [
      'Monthly sales & purchase registers, payroll/contractor vouchers, rent/utility bills, interest certificates, and TDS workings.',
    ],
    processSteps: [
      'Categorize direct vs. indirect business expenses consistently every month rather than rushing in March.',
      'Exclude personal household drawings from business P&L expenditure ledgers.',
      'Reconcile P&L revenue with annual GST turnover and AIS Form 26AS receipts before CA review.',
    ],
    exclusionsOrRisks: [
      'Claiming personal expenses or high cash payouts (>₹10,000/day under Sec 40A(3)) risks tax disallowances and penalties.',
    ],
    faqs: [
      {
        question: 'Why must GST turnover and P&L turnover reconcile at year end?',
        answer:
          'Automated tax data sharing compares GST-declared outward supplies with ITR P&L gross receipts; timing or credit-note differences should be clearly documented in a reconciliation sheet.',
      },
    ],
    relatedServiceIds: ['tax-balance-sheet', 'tax-accounting-bookkeeping', 'loan-term'],
    relatedCalculators: [
      { tab: 'gst', label: 'GST Calculator' },
      { tab: 'tax', label: 'Income Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.incomeTaxPortal, OFFICIAL_PORTALS.gstPortal],
    disclosure: TAX_DISCLOSURE,
    enquiryValue: 'Accounting — Profit & Loss Statement Prep (Educational)',
    whatsappText: 'Hi FinAura Capital! I want guidance on structuring clean Trading & P&L expense ledgers.',
    keywords: ['profit and loss', 'p&l statement', 'income statement', 'ebitda', 'gross margin', '44ad'],
    seo: {
      title: 'Profit & Loss (P&L) Preparation Guide | FinAura Capital',
      description:
        'Educational guide to Trading & P&L statements—revenue matching with GST/AIS, expense hygiene, and tax-audit readiness.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational & Record Prep (Not a CA)',
      providerScope: 'P&L Record Organization Literacy Only',
    },
  },
  {
    id: 'tax-accounting-bookkeeping',
    name: 'Accounting and Bookkeeping',
    verticalSlug: 'taxation-gst-accounting',
    slug: 'accounting-and-bookkeeping',
    iconName: 'Calculator',
    shortDescription:
      'Educational workflows for monthly ledger hygiene, bank & UPI reconciliations, vendor aging, and clean MSME financial record-keeping.',
    overview:
      'Consistent monthly bookkeeping turns year-end tax chaos into predictable cash-flow visibility. By matching bank statements, UPI settlements, vendor bills, and customer receipts every month, sole proprietors and small businesses avoid missed ITC credits, duplicate payments, and rushed ITR deadlines.',
    keyFeatures: [
      'Monthly bank, wallet, and payment-gateway reconciliation discipline.',
      'Structured accounts receivable & accounts payable aging tracking.',
      'Clear workflow handoff templates so a qualified CA/GSTP can finalize statutory filings efficiently.',
    ],
    whoMayBenefit: [
      'Growing startups, shop owners, clinics, and freelancers transitioning out of ad-hoc spreadsheets.',
    ],
    eligibilityConsiderations: [
      'Under Companies Act / Income-tax Act Section 44AA, specified books of account retention rules (commonly 6–8 years) apply.',
    ],
    requiredDocuments: [
      'Bank statements, invoice PDFs, expense receipts, payroll/TDS sheets, and GST portal downloads.',
    ],
    processSteps: [
      'Establish a monthly closing calendar (e.g., by the 7th of the next month) for bank & GST voucher tagging.',
      'Maintain a single cloud backup folder organized by Financial Year -> Month -> Sales / Purchases / Bank.',
      'Review monthly net cash flow and emergency buffer separately from statutory CA audits.',
    ],
    exclusionsOrRisks: [
      'FinAura Capital does not offer statutory audit attestation or external CPA/CA practice sign-offs.',
    ],
    faqs: [
      {
        question: 'How long should Indian businesses preserve books of account and tax invoices?',
        answer:
          'Under Income-tax and GST laws, books, invoices, and e-way records must typically be preserved for 6 to 8+ years from the end of the relevant financial/assessment year (longer if assessments/appeals are pending).',
      },
    ],
    relatedServiceIds: ['tax-balance-sheet', 'tax-pnl-prep', 'bank-current-account'],
    relatedCalculators: [{ tab: 'tax', label: 'Income Tax Estimator' }],
    officialResources: [OFFICIAL_PORTALS.incomeTaxPortal, OFFICIAL_PORTALS.gstPortal],
    disclosure: TAX_DISCLOSURE,
    enquiryValue: 'Accounting — Bookkeeping & Monthly Record Hygiene',
    whatsappText: 'Hi FinAura Capital! I want to learn best practices for monthly MSME bookkeeping and reconciliations.',
    keywords: ['accounting', 'bookkeeping', 'bank reconciliation', 'ledger', '44aa'],
    seo: {
      title: 'Accounting & Monthly Bookkeeping Hygiene | FinAura Capital',
      description:
        'Practical educational workflows for monthly bank reconciliations, receivable tracking, and CA-ready bookkeeping.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational & Record Prep (Not a CA)',
      providerScope: 'Bookkeeping Organization & Cash-Flow Literacy Only',
    },
  },
  {
    id: 'tax-tds-compliance',
    name: 'TDS Compliance',
    verticalSlug: 'taxation-gst-accounting',
    slug: 'tds-compliance',
    iconName: 'Percent',
    shortDescription:
      'Educational overview of Tax Deducted at Source (TDS)—key sections (192, 194C, 194J, 194I, 194IA), TAN duties, monthly challans, and Form 26AS checks.',
    overview:
      'Tax Deducted at Source (TDS) requires payers crossing statutory thresholds (salaries, contractor fees, professional retainers, commercial rent, or property purchases >₹50L) to withhold tax, deposit challans by due dates, file quarterly statements (24Q/26Q/26QB), and issue Form 16/16A certificates. Understanding both payer compliance and payee Form 26AS verification prevents heavy late fees and credit losses.',
    keyFeatures: [
      'Overview of common TDS categories (Sec 192 Salary, 194C Contractor, 194J Professional, 194I/IB Rent, 194IA Property).',
      'Distinguishes payer duties (TAN, monthly Challan ITNS 281 by the 7th, quarterly 24Q/26Q) from payee reconciliation (Form 26AS/AIS).',
      'Explains statutory Section 234E late-fee mechanics and higher TDS if vendor PAN is inoperative.',
    ],
    whoMayBenefit: [
      'Small businesses paying contractors/professionals, homebuyers deducting 1% TDS under Sec 194IA, and salaried payees verifying credits.',
    ],
    eligibilityConsiderations: [
      'Threshold limits and section applicability vary by entity type (Individual/HUF audit-liable vs. non-audit) and Finance Act amendments.',
      'Statutory TDS returns and TRACES submissions must be executed by authorized deductors/CAs.',
    ],
    requiredDocuments: [
      'Valid TAN (for business deductors) or buyer/tenant PAN (for Form 26QB/26QC property/rent), vendor PANs, and invoice workings.',
    ],
    processSteps: [
      'Check vendor PAN validity (operative PAN vs. Aadhaar link) before processing payments above TDS thresholds.',
      'Track monthly TDS deposit deadline (typically 7th of succeeding month) and quarterly TRACES filings with your CA.',
      'As an investor or consultant, verify all deducted TDS appears cleanly in Form 26AS before filing ITR.',
    ],
    exclusionsOrRisks: [
      'Late deduction, late deposit, or missed quarterly 24Q/26Q filings trigger mandatory interest (1%–1.5%/month) and ₹200/day Sec 234E late fees.',
    ],
    faqs: [
      {
        question: 'Do individual salaried homebuyers need a TAN to deduct 1% TDS on property >₹50 lakh?',
        answer:
          'Generally under Section 194IA, resident individual homebuyers file challan-cum-statement Form 26QB using their PAN without obtaining a separate TAN—verify current rules on incometax.gov.in / TRACES.',
      },
    ],
    relatedServiceIds: ['tax-itr-filing', 'tax-accounting-bookkeeping', 'loan-home'],
    relatedCalculators: [{ tab: 'tax', label: 'Income Tax Estimator' }],
    officialResources: [OFFICIAL_PORTALS.incomeTaxPortal],
    disclosure: TAX_DISCLOSURE,
    enquiryValue: 'Taxation — TDS Compliance & Form 26AS Literacy',
    whatsappText: 'Hi FinAura Capital! I want educational clarity on TDS thresholds and Form 26AS verification.',
    keywords: ['tds compliance', '26q', '24q', '26qb', 'form 26as', '194j', '194c', 'tan'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'TDS Compliance & Form 26AS Literacy | FinAura Capital',
      description:
        'Educational guide to TDS sections (192, 194C, 194J, 194IA), deposit timelines, quarterly statements, and Form 26AS reconciliation.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational & Record Prep (Not a CA)',
      providerScope: 'TDS Threshold & Reconciliation Literacy Only',
    },
  },
  {
    id: 'tax-capital-gains',
    name: 'Capital Gains Computation',
    verticalSlug: 'taxation-gst-accounting',
    slug: 'capital-gains-computation',
    iconName: 'TrendingUp',
    shortDescription:
      'Educational primer on computing Short-Term vs. Long-Term Capital Gains across Mutual Funds (Equity, Debt, Hybrid), Gold, and Listed Equities.',
    overview:
      'Whenever mutual fund units are redeemed, switched between schemes, or transferred via STP/SWP, a taxable capital gain or loss arises. Holding-period cutoffs (e.g., 12 months for listed equities/equity-oriented MFs vs. applicable Finance Act rules for debt/other assets), FIFO unit accounting, STT, and AIS matching determine how gains are classified before ITR filing.',
    keyFeatures: [
      'Clarifies FIFO (First-In, First-Out) lot calculation across multi-year SIP redemptions and STP switches.',
      'Highlights how CAMS/KFintech/NJ Wealth Capital Gains Statements map into ITR-2 Schedule CG.',
      'Notes that switch transactions and STP debits count as taxable redemptions even without cash entering your bank.',
    ],
    whoMayBenefit: [
      'Mutual fund and equity investors preparing year-end redemption, SWP, or STP tax summaries.',
    ],
    eligibilityConsiderations: [
      'Special-rate STCG (Sec 111A) and LTCG (Sec 112A / 112) rules depend on asset class, purchase/redemption dates, and current Finance Act schedules.',
      'Note: FinAura’s Income Tax Estimator computes slab-rate salary/ordinary income only and explicitly excludes special-rate capital gains.',
    ],
    requiredDocuments: [
      'Consolidated Capital Gains Statement downloaded directly from NJ Wealth / MFCentral / CAMS / KFintech, plus broker P&L reports and AIS.',
    ],
    processSteps: [
      'Download official realized Capital Gains Statement (April 1 – March 31) from your AMC/RTA or NJ Wealth portal.',
      'Cross-verify ISINs, acquisition cost (including Jan 31, 2018 grandfathering where applicable), and FIFO dates against AIS.',
      'Share reconciled statements with a qualified CA or compute Schedule CG carefully on incometax.gov.in.',
    ],
    exclusionsOrRisks: [
      'Switching from one mutual fund scheme to another (including Regular-to-Direct or Growth-to-IDCW switches) is a taxable event.',
      'Advance tax quarterly installments (June, Sep, Dec, Mar) may apply when non-TDS capital gains tax liability exceeds ₹10,000.',
    ],
    faqs: [
      {
        question: 'If I only switch funds inside the same AMC or run an STP without withdrawing money to my bank, does tax apply?',
        answer:
          'Yes. Under the Income-tax Act, every mutual fund switch or STP transfer out of a source scheme constitutes a transfer/redemption triggering Capital Gains computation.',
      },
    ],
    relatedServiceIds: ['inv-swp', 'inv-stp', 'tax-itr-filing'],
    relatedCalculators: [
      { tab: 'cagr', label: 'CAGR Calculator' },
      { tab: 'swp', label: 'SWP Illustration' },
      { tab: 'tax', label: 'Slab Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.incomeTaxPortal, OFFICIAL_PORTALS.amfiIndia],
    disclosure: TAX_DISCLOSURE,
    enquiryValue: 'Taxation — Mutual Fund Capital Gains Computation (Educational)',
    whatsappText: 'Hi FinAura Capital! I want to understand how Mutual Fund Capital Gains CAS statements work for STP/SWP.',
    keywords: ['capital gains', 'stcg', 'ltcg', 'fifo', '112a', '111a', 'cas statement', 'switch tax'],
    seo: {
      title: 'Capital Gains Computation Guide — Mutual Funds | FinAura Capital',
      description:
        'Understand FIFO unit accounting, Equity vs. Debt MF holding periods, STP/switch taxability, and AIS reconciliation for Capital Gains.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational & Record Prep (Not a CA)',
      providerScope: 'Capital Gains Statement & FIFO Literacy Only',
    },
  },
];
