import { OFFICIAL_PORTALS, SITE_CONFIG } from '../../config/site';
import { FinancialServiceItem } from '../catalogTypes';

const BANKING_DISCLOSURE = SITE_CONFIG.serviceAuthorizations.banking.notice;

export const BANKING_CATALOG: FinancialServiceItem[] = [
  {
    id: 'bank-savings-account',
    name: 'Savings Bank Account',
    verticalSlug: 'banking',
    slug: 'savings-bank-account',
    iconName: 'PiggyBank',
    shortDescription:
      'Educational guide to retail savings accounts, auto-sweep liquidity, DICGC ₹5 lakh insurance rules, and clean SIP mandate hygiene.',
    overview:
      'A Savings Bank Account serves as the foundational household hub for salary receipts, UPI payments, emergency cash buffers, and mutual fund SIP e-Mandates. Understanding minimum average balance (MAB) rules, auto-sweep FD options, Section 80TTA/80TTB interest rules, and DICGC protection helps keep short-term liquidity safe and transparent.',
    keyFeatures: [
      'Instant T+0 liquidity via UPI, IMPS, NEFT, RTGS, and Debit Card access.',
      'Optional auto-sweep facilities converting idle surplus above a threshold into sweep FDs.',
      'Clarity on DICGC deposit protection (up to ₹5 lakh per depositor per bank, in the same right and capacity).',
    ],
    whoMayBenefit: [
      'Households separating everyday expense spending from a dedicated SIP / emergency reserve bank account.',
      'First-time earners organizing KYC, PAN-Aadhaar seeding, and nominee registration.',
    ],
    eligibilityConsiderations: [
      'Account opening, KYC verification, interest rates, and fee schedules are handled strictly by RBI-licensed banks.',
      'FinAura Capital is NOT a bank and does not open accounts or accept public deposits.',
    ],
    requiredDocuments: [
      'For bank verification directly with an RBI-licensed bank: PAN, Aadhaar e-KYC, photograph, and initial funding.',
    ],
    processSteps: [
      'Separate your day-to-day UPI spend account from your emergency/SIP bank account to prevent accidental mandate bounces.',
      'Compare Minimum Average Balance (MAB) penalties, NEFT/IMPS limits, and customer service directly on scheduled bank portals.',
      'Verify nominee registration and PAN seeding inside mobile banking.',
    ],
    exclusionsOrRisks: [
      'Savings interest is taxable at slab rates (subject to limited Old Regime 80TTA/80TTB deductions where applicable).',
      'Keeping excessive idle cash in low-interest savings accounts loses purchasing power against inflation.',
    ],
    faqs: [
      {
        question: 'Can FinAura Capital open a savings bank account for me?',
        answer:
          'No. FinAura Capital is not a bank or BC agent and does not open bank accounts. We share liquidity and SIP mandate hygiene literacy alongside mutual fund distribution.',
      },
    ],
    relatedServiceIds: ['bank-salary-account', 'bank-fd', 'inv-sip'],
    relatedCalculators: [
      { tab: 'emergency-fund', label: 'Emergency Fund Calculator' },
      { tab: 'goal', label: 'Emergency Reserve Goal' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet, OFFICIAL_PORTALS.dicgc],
    disclosure: BANKING_DISCLOSURE,
    enquiryValue: 'Banking — Savings Bank Account (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I have a question on organizing savings liquidity and SIP bank mandates.',
    keywords: ['savings account', 'dicgc', 'auto sweep', 'emergency fund', 'mab', '80tta'],
    seo: {
      title: 'Savings Bank Account & Liquidity Hygiene | FinAura Capital',
      description:
        'Educational guide on Savings Bank Accounts, auto-sweep FDs, DICGC ₹5L limits, and SIP bank-mandate organization. FinAura Capital is not a bank.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Bank)',
      providerScope: 'Educational Liquidity & Cash-Flow Literacy Only',
    },
  },
  {
    id: 'bank-current-account',
    name: 'Current Bank Account',
    verticalSlug: 'banking',
    slug: 'current-bank-account',
    iconName: 'Briefcase',
    shortDescription:
      'Educational overview of business current accounts—transaction volume limits, GST/vendor reconciliation hygiene, and RBI compliance.',
    overview:
      'A Current Bank Account is designed for sole proprietors, partnerships, LLPs, and private companies needing high daily transaction limits, bulk vendor payouts, cheque clearance, and clean separation of business receipts from personal savings—essential for clean GST and Income Tax bookkeeping.',
    keyFeatures: [
      'Higher daily RTGS/NEFT/cash deposit thresholds suited to active commercial cash flows.',
      'Supports clean business-vs-personal ledger separation for GST and Balance Sheet prep.',
      'Optional cash-credit / overdraft linkage subject to bank credit underwriting.',
    ],
    whoMayBenefit: [
      'Sole proprietors, freelancers, MSMEs, shops, and registered firms managing commercial inflows.',
    ],
    eligibilityConsiderations: [
      'RBI current-account exposure guidelines restrict multiple current accounts when holding large working-capital limits.',
      'Account terms, zero-balance startup tiers, and cash-handling fees vary by scheduled bank.',
    ],
    requiredDocuments: [
      'Business registration proof (GST Certificate, Udyam, Shop & Establishment, Partnership Deed, or COI/MOA/AOA).',
      'Entity & promoter PAN, Aadhaar KYC, and business address verification directly with the bank.',
    ],
    processSteps: [
      'Separate every business invoice and vendor payment strictly through a dedicated current account.',
      'Reconcile monthly current-account statements alongside GST sales registers and TDS records.',
      'Park excess non-working business cash consciously rather than leaving large sums idle at 0% current-account interest.',
    ],
    exclusionsOrRisks: [
      'Current accounts normally earn 0% interest; high QAB non-maintenance charges can apply.',
      'FinAura Capital does not open business bank accounts or provide working-capital banking.',
    ],
    faqs: [
      {
        question: 'Why should sole proprietors avoid mixing business receipts in a personal savings account?',
        answer:
          'Mixing personal and business cash flows complicates GST/AIS reconciliations, increases ITR audit scrutiny, and obscures real business profitability.',
      },
    ],
    relatedServiceIds: ['tax-gst-registration', 'tax-accounting-bookkeeping', 'loan-business'],
    relatedCalculators: [
      { tab: 'gst', label: 'GST Calculator' },
      { tab: 'tax', label: 'Income Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet, OFFICIAL_PORTALS.gstPortal],
    disclosure: BANKING_DISCLOSURE,
    enquiryValue: 'Banking — Current Bank Account (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to learn about business Current Account hygiene and bookkeeping alignment.',
    keywords: ['current account', 'business banking', 'msme account', 'proprietor bank account'],
    seo: {
      title: 'Current Bank Account & Business Cash-Flow Guide | FinAura Capital',
      description:
        'Educational overview of Current Bank Accounts, RBI compliance rules, QAB charges, and GST/bookkeeping separation. Not a bank.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Bank)',
      providerScope: 'Educational Business Cash-Flow Literacy Only',
    },
  },
  {
    id: 'bank-salary-account',
    name: 'Salary Account',
    verticalSlug: 'banking',
    slug: 'salary-account',
    iconName: 'Wallet',
    shortDescription:
      'Educational overview of corporate salary accounts—zero-balance rules, job-change conversion risks, and automated SIP alignment.',
    overview:
      'Salary Accounts are specialized zero-balance savings accounts opened by employers or chosen employees under corporate banking tie-ups. While offering zero minimum balance waivers during continuous salary credits, they typically convert into standard savings accounts requiring minimum balances if salary credits stop for consecutive months.',
    keyFeatures: [
      'Zero minimum balance requirement while active corporate salary credits continue.',
      'Ideal origin point for scheduling monthly mutual fund SIPs shortly after salary credit date.',
      'Awareness of auto-conversion fees when switching employers or taking career breaks.',
    ],
    whoMayBenefit: [
      'Salaried professionals setting up automated monthly savings on Day 2–5 after payday.',
    ],
    eligibilityConsiderations: [
      'Requires verified corporate employer linkage per bank rules; FinAura Capital does not process employer bank tie-ups.',
    ],
    requiredDocuments: [
      'Employer offer/appointment letter or employee ID alongside PAN and Aadhaar KYC with the bank.',
    ],
    processSteps: [
      'Schedule recurring SIPs and fixed bills 2–3 days after regular monthly salary credit.',
      'Update HR payroll and standing SIP mandates promptly if changing banks during a job switch.',
      'Close unused dormant salary accounts cleanly so standard savings MAB penalties do not accrue.',
    ],
    exclusionsOrRisks: [
      'Stopping salary credits for 3+ months generally triggers standard savings account minimum balance charges.',
    ],
    faqs: [
      {
        question: 'What should I check before closing an old salary account after switching jobs?',
        answer:
          'Migrate all mutual fund SIP NACH mandates, EMIs, and EPFO UAN-seeded bank details to your active bank account first.',
      },
    ],
    relatedServiceIds: ['bank-savings-account', 'inv-sip', 'pf-kyc-linking'],
    relatedCalculators: [{ tab: 'sip', label: 'Monthly SIP Calculator' }],
    officialResources: [OFFICIAL_PORTALS.rbiSachet],
    disclosure: BANKING_DISCLOSURE,
    enquiryValue: 'Banking — Salary Account (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to learn about aligning Salary Account cash flows with SIPs and EPFO KYC.',
    keywords: ['salary account', 'zero balance', 'payday sip', 'employer bank account'],
    seo: {
      title: 'Salary Account & Payday Cash-Flow Guide | FinAura Capital',
      description:
        'Understand Salary Account rules, job-change MAB conversion, and SIP/EPFO bank-seeding hygiene. Educational literacy only.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Bank)',
      providerScope: 'Educational Cash-Flow Literacy Only',
    },
  },
  {
    id: 'bank-fd',
    name: 'Fixed Deposit (FD)',
    verticalSlug: 'banking',
    slug: 'fixed-deposit-fd',
    iconName: 'Landmark',
    shortDescription:
      'Educational comparison of bank Fixed Deposits—FD laddering, premature penalty, Form 15G/15H TDS rules, and slab taxation vs. Liquid Funds.',
    overview:
      'A Bank Fixed Deposit (FD) locks a lump sum for a pre-agreed tenure at a fixed interest rate published by an RBI-regulated bank. FDs are widely used for capital preservation and near-term goals under 1–3 years, though accrued interest is taxed annually at income slab rates and premature closure typically incurs interest penalties.',
    keyFeatures: [
      'FD Laddering framework across 6-month, 1-year, and 2-year buckets to reduce break penalties.',
      'Clarity on cumulative compounding vs. monthly/quarterly interest payout modes.',
      'Awareness of Section 194A TDS thresholds, Form 15G/15H eligibility, and DICGC ₹5L coverage limits.',
    ],
    whoMayBenefit: [
      'Conservative savers prioritizing capital stability for near-term expenses.',
      'Senior citizens evaluating bank FD interest tiers alongside SCSS or Liquid/SWP options.',
    ],
    eligibilityConsiderations: [
      'Interest rates, senior-citizen spreads, and premature withdrawal penalties vary by bank.',
      'Section 80C 5-year Tax-Saver FDs apply only under the Old Tax Regime and cannot be broken prematurely.',
    ],
    requiredDocuments: [
      'Active KYC with the issuing bank, PAN (to prevent 20% higher TDS deduction), and nominee update.',
    ],
    processSteps: [
      'Confirm whether capital may be needed unexpectedly—avoid locking emergency funds in non-callable FDs.',
      'Split deposits into laddered maturities directly on your bank portal.',
      'Reconcile annual accrued FD interest reflected in AIS/Form 26AS during ITR preparation.',
    ],
    exclusionsOrRisks: [
      'FD interest is fully taxable at your marginal income-tax slab even before maturity in cumulative FDs.',
      'Post-tax FD returns may trail retail inflation for individuals in 20%–30% tax brackets.',
      'FinAura Capital does NOT accept FDs or quote live bank deposit rates.',
    ],
    faqs: [
      {
        question: 'Is bank FD interest tax-free if TDS was not deducted?',
        answer:
          'No. Even if interest is below the bank TDS threshold, total FD interest earned during the year remains reportable and taxable under Income from Other Sources.',
      },
    ],
    relatedServiceIds: ['bank-rd', 'inv-bonds-fixed-income', 'inv-mutual-funds'],
    relatedCalculators: [
      { tab: 'fd', label: 'Fixed Deposit (FD) Calculator' },
      { tab: 'inflation', label: 'Inflation Impact Calculator' },
      { tab: 'tax', label: 'Income Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet, OFFICIAL_PORTALS.dicgc],
    disclosure: BANKING_DISCLOSURE,
    enquiryValue: 'Banking — Fixed Deposit (FD) (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to learn about FD laddering and post-tax comparisons with Debt/Liquid funds.',
    keywords: ['fixed deposit', 'fd', 'fd laddering', '15g', '15h', 'tds on fd', 'dicgc'],
    seo: {
      title: 'Fixed Deposit (FD) Literacy & Laddering | FinAura Capital',
      description:
        'Educational guide on bank Fixed Deposits—FD laddering, Form 15G/15H TDS rules, DICGC limits, and tax comparison vs. Liquid Mutual Funds.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Bank)',
      providerScope: 'Educational Deposit Literacy Only',
    },
  },
  {
    id: 'bank-rd',
    name: 'Recurring Deposit (RD)',
    verticalSlug: 'banking',
    slug: 'recurring-deposit-rd',
    iconName: 'Repeat',
    shortDescription:
      'Educational overview of bank Recurring Deposits for short-term fixed monthly goals and how RDs compare with Liquid/Debt SIPs.',
    overview:
      'A Recurring Deposit (RD) allows depositing a fixed monthly sum with a bank over a chosen 6-month to 10-year tenure at an agreed interest rate. RDs suit predictable near-term targets (such as annual insurance premiums, travel, or school fees within 1–2 years) where market volatility should be avoided.',
    keyFeatures: [
      'Fixed monthly deduction discipline with assured bank rate at opening.',
      'Objective comparison between RDs (near-term certainty, slab-taxed interest) and mutual fund SIPs (long-term market-linked compounding).',
      'Awareness of delayed installment penalty clauses and TDS rules.',
    ],
    whoMayBenefit: [
      'Savers accumulating for known short-dated expenses under 24 months.',
    ],
    eligibilityConsiderations: [
      'Missed monthly RD installments or premature closure can incur bank penalty charges.',
      'Interest rates and minimum tenures are governed exclusively by the issuing bank or India Post.',
    ],
    requiredDocuments: [
      'Existing KYC-verified savings account with your bank to link monthly RD standing instructions.',
    ],
    processSteps: [
      'Match tenure cleanly to your target expense date (6–24 months).',
      'Set RD debit shortly after salary receipt inside your bank portal.',
      'For 5+ year wealth goals, compare fixed RD returns against diversified SIP illustrations.',
    ],
    exclusionsOrRisks: [
      'Interest is taxable annually per income slab; inflation can erode real purchasing power over multi-year RDs.',
    ],
    faqs: [
      {
        question: 'When does a Recurring Deposit make more sense than an Equity SIP?',
        answer:
          'For goals strictly under 1–2 years where protecting principal from short-term equity market drops is essential, fixed bank instruments are generally preferred over equity mutual funds.',
      },
    ],
    relatedServiceIds: ['bank-fd', 'inv-sip', 'bank-savings-account'],
    relatedCalculators: [
      { tab: 'rd', label: 'Recurring Deposit (RD) Calculator' },
      { tab: 'sip', label: 'Long-Term SIP Comparison' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet, OFFICIAL_PORTALS.dicgc],
    disclosure: BANKING_DISCLOSURE,
    enquiryValue: 'Banking — Recurring Deposit (RD) (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to compare Recurring Deposits (RD) vs. Mutual Fund SIPs for different horizons.',
    keywords: ['recurring deposit', 'rd', 'short term saving', 'bank deposit'],
    seo: {
      title: 'Recurring Deposit (RD) vs SIP Literacy | FinAura Capital',
      description:
        'Understand bank Recurring Deposits—penalties, TDS rules, and when short-term RDs differ from long-term Mutual Fund SIPs.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Bank)',
      providerScope: 'Educational Deposit Literacy Only',
    },
  },
  {
    id: 'bank-credit-cards',
    name: 'Credit Cards',
    verticalSlug: 'banking',
    slug: 'credit-cards',
    iconName: 'CreditCard',
    shortDescription:
      'Educational credit-card hygiene—billing cycles, full-balance payoff rules, revolving APR traps, utilization ratios, and RBI card rules.',
    overview:
      'Used responsibly and paid in full by the due date, credit cards offer short-term interest-free grace periods, fraud chargeback protection, and credit-score history building. However, paying only the "Minimum Amount Due" triggers steep revolving APR (often 36%–45%+ annualized) and removes the interest-free grace window on new purchases.',
    keyFeatures: [
      'Explains Statement Date vs. Due Date and why Minimum Amount Due traps borrowers in high-cost debt.',
      'Credit Utilization Ratio (keeping usage low relative to credit limit) for healthy CIBIL scores.',
      'Awareness of RBI card-billing, tokenization, and unsolicited upgrade consent protections.',
    ],
    whoMayBenefit: [
      'Young earners building disciplined credit history before applying for future home loans.',
      'Cardholders looking to eliminate revolving balances or organize recurring autopay hygiene.',
    ],
    eligibilityConsiderations: [
      'Card underwriting, credit limits, reward structures, and APR schedules are decided solely by RBI-licensed card issuers.',
      'FinAura Capital does not distribute credit cards or collect card numbers, CVVs, or OTPs.',
    ],
    requiredDocuments: [
      'Standard issuer KYC & income proof directly on the issuing bank portal.',
    ],
    processSteps: [
      'Enable Auto-Debit for Total Amount Due (never Minimum Amount Due).',
      'Keep monthly statement utilization comfortably under 30% of sanctioned credit limit.',
      'Avoid credit card cash withdrawals (which attract immediate daily interest plus cash advance fees).',
    ],
    exclusionsOrRisks: [
      'Never share card numbers, expiry dates, CVV, PIN, or transaction OTPs with anyone.',
      'Revolving card debt erodes household cash flow far faster than mutual fund compounding builds wealth.',
    ],
    faqs: [
      {
        question: 'Does paying Minimum Amount Due avoid late fees and interest?',
        answer:
          'Paying the minimum avoids a late-payment penalty fee, NOT interest—steep monthly interest accrues on the unpaid balance and new purchases immediately.',
      },
    ],
    relatedServiceIds: ['loan-personal', 'bank-savings-account'],
    relatedCalculators: [{ tab: 'emi', label: 'Debt Cost / EMI Calculator' }],
    officialResources: [OFFICIAL_PORTALS.rbiSachet],
    disclosure: BANKING_DISCLOSURE,
    enquiryValue: 'Banking — Credit Cards & Credit Hygiene (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want educational tips on credit utilization and clearing high-cost card debt.',
    keywords: ['credit card', 'cibil score', 'minimum amount due', 'apr', 'credit utilization'],
    seo: {
      title: 'Credit Cards & CIBIL Hygiene Guide | FinAura Capital',
      description:
        'Educational guide on Credit Card billing cycles, utilization ratio, avoiding Minimum-Due debt traps, and RBI card protections.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Card Issuer)',
      providerScope: 'Educational Credit Hygiene Literacy Only',
    },
  },
  {
    id: 'bank-nri-banking',
    name: 'NRI Banking Services',
    verticalSlug: 'banking',
    slug: 'nri-banking-services',
    iconName: 'Globe',
    shortDescription:
      'Educational overview of NRE, NRO, and FCNR(B) account structures, FEMA residential-status updates, repatriation, and NRI mutual fund compliance.',
    overview:
      'When an Indian resident becomes a Non-Resident Indian (NRI) under FEMA, existing resident savings accounts must be re-designated as NRO (Non-Resident Ordinary) accounts, while foreign earnings can be parked in repatriable NRE (Non-Resident External) or FCNR(B) accounts. Understanding NRE vs. NRO rules is equally essential before completing NRI mutual fund KYC.',
    keyFeatures: [
      'Clear comparison: NRE (foreign-sourced, freely repatriable) vs. NRO (India-sourced rent/dividends, restricted repatriation) vs. FCNR(B).',
      'Checklist on FEMA resident-to-NRO conversion duties when moving abroad.',
      'Guidance on linking NRE/NRO bank accounts cleanly for compliant NRI mutual fund folios (country rules apply, e.g., US/Canada AMC restrictions).',
    ],
    whoMayBenefit: [
      'NRIs, OCIs, and outbound professionals planning banking compliance alongside Indian mutual fund investments.',
    ],
    eligibilityConsiderations: [
      'NRI residential status definitions differ slightly between FEMA (immediate intent/duration) and Income Tax Act (day-count rules).',
      'US/Canada-based NRIs face FATCA/SEC restrictions across several Indian AMCs—verify eligible AMCs before investing.',
    ],
    requiredDocuments: [
      'Valid Passport, Visa/Work Permit or OCI Card, overseas address proof, and Tax Residency details (FATCA/CRS) submitted directly to bank/KRA.',
    ],
    processSteps: [
      'Re-designate existing Indian savings accounts to NRO upon qualifying as an NRI under FEMA.',
      'Update KYC status from Resident to NRI across PAN, CKYC/KRA, and mutual fund folios.',
      'Route repatriable mutual fund investments through NRE accounts where free repatriation is desired.',
    ],
    exclusionsOrRisks: [
      'NRO interest attracts higher statutory TDS (30% + surcharge/cess unless DTAA benefit is claimed via TRC & Form 10F).',
      'FinAura Capital is not a bank or FEMA tax counsel; confirm cross-border tax obligations with a qualified international tax CA.',
    ],
    faqs: [
      {
        question: 'Can an NRI continue investing in Indian Mutual Funds via a regular resident savings account?',
        answer:
          'No. Under FEMA regulations, once you become an NRI, resident savings accounts must be converted to NRO, and mutual fund KYC & bank links must reflect NRI status via NRE/NRO accounts.',
      },
    ],
    relatedServiceIds: ['inv-mutual-funds', 'bank-fd', 'tax-itr-filing'],
    relatedCalculators: [
      { tab: 'sip', label: 'SIP Illustration' },
      { tab: 'tax', label: 'Indian Income Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet, OFFICIAL_PORTALS.incomeTaxPortal],
    disclosure: BANKING_DISCLOSURE,
    enquiryValue: 'Banking — NRI Banking Services (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to understand NRE vs NRO rules and NRI Mutual Fund KYC readiness.',
    keywords: ['nri banking', 'nre', 'nro', 'fcnr', 'fema', 'nri mutual fund', 'fatca'],
    seo: {
      title: 'NRI Banking Guide — NRE, NRO & FCNR(B) | FinAura Capital',
      description:
        'Educational guide to NRE, NRO, and FCNR(B) accounts, FEMA account conversion, repatriation rules, and NRI mutual fund KYC requirements.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Bank)',
      providerScope: 'Educational NRI Cash-Flow & KYC Literacy Only',
    },
  },
];
