import { OFFICIAL_PORTALS, SITE_CONFIG } from '../../config/site';
import { FinancialServiceItem } from '../catalogTypes';

const LOANS_DISCLOSURE = SITE_CONFIG.serviceAuthorizations.loans.notice;

export const LOANS_CATALOG: FinancialServiceItem[] = [
  {
    id: 'loan-personal',
    name: 'Personal Loan',
    verticalSlug: 'loans',
    slug: 'personal-loan',
    iconName: 'Wallet',
    shortDescription:
      'Educational overview of unsecured personal credit—APR calculation, Key Fact Statement (KFS) checks, processing fees, and debt-to-income hygiene.',
    overview:
      'A Personal Loan is an unsecured installment facility offered by RBI-regulated banks and NBFCs for short-to-medium term cash needs without pledging collateral. Because no asset backs the loan, lenders apply strict income, credit-score (CIBIL), and employment stability checks—and interest rates plus processing fees can significantly exceed secured loans.',
    keyFeatures: [
      'Clarity on reducing-balance EMI amortization vs. misleading "flat interest rate" quotes.',
      'RBI Key Fact Statement (KFS) checklist covering APR, processing charges, stamp duty, and foreclosure clauses.',
      'Debt-to-income (DTI) ratio guidance so monthly EMIs do not crowd out essential living expenses or emergency buffers.',
    ],
    whoMayBenefit: [
      'Borrowers evaluating emergency financing costs vs. tapping liquid reserves.',
      'Individuals consolidating fragmented high-cost credit-card balances into a fixed tenure schedule.',
    ],
    eligibilityConsiderations: [
      'CIBIL / credit bureau score, FOIR (Fixed Obligation to Income Ratio), and verified salary/ITR records govern lender underwriting.',
      'FinAura Capital does NOT sanction loans, guarantee approvals, or quote binding lender interest rates.',
    ],
    requiredDocuments: [
      'PAN & Aadhaar KYC, 3–6 months salary slips / 2 years ITR, and 6 months bank statements submitted only to RBI-regulated lenders.',
    ],
    processSteps: [
      'Model monthly EMI and total lifetime interest outgo using the FinAura Loan EMI Calculator.',
      'Inspect the lender’s official RBI-mandated Key Fact Statement (KFS) for true all-in APR and prepayment penalties.',
      'Avoid applying to multiple unregulated loan apps simultaneously; compare verified banks/NBFCs directly.',
    ],
    exclusionsOrRisks: [
      'Unregulated digital loan apps carry severe harassment and hidden-fee risks; verify RBI RE status first.',
      'Missing EMIs damages CIBIL score and attracts penal charges.',
    ],
    faqs: [
      {
        question: 'Why should borrowers check APR in the KFS instead of only the headline interest rate?',
        answer:
          'Processing fees, insurance add-ons, and documentation charges raise true borrowing cost; the RBI-mandated KFS expresses the true all-in Annual Percentage Rate (APR).',
      },
    ],
    relatedServiceIds: ['loan-lamf', 'loan-business', 'bank-credit-cards'],
    relatedCalculators: [{ tab: 'emi', label: 'Loan EMI Calculator' }],
    officialResources: [OFFICIAL_PORTALS.rbiSachet],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Personal Loan (Credit Readiness Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to understand Personal Loan EMI math and KFS cost checks.',
    keywords: ['personal loan', 'unsecured loan', 'kfs', 'apr', 'foir', 'emi'],
    seo: {
      title: 'Personal Loan Credit Readiness & EMI Guide | FinAura Capital',
      description:
        'Educational guide to Personal Loans—KFS APR verification, FOIR affordability, foreclosure terms, and EMI modeling. Not an RBI lender.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'Credit Readiness & EMI Education Only',
    },
  },
  {
    id: 'loan-home',
    name: 'Home Loan',
    verticalSlug: 'loans',
    slug: 'home-loan',
    iconName: 'Home',
    shortDescription:
      'Educational breakdown of long-tenure home loans—repo-linked floating rates, LTV down-payment rules, prepayment impact, and balance transfers.',
    overview:
      'A Home Loan is a long-term secured mortgage facility provided by banks and Housing Finance Companies (HFCs) for purchasing, constructing, or renovating residential property. Small changes in floating benchmark spreads or periodic principal prepayments can save substantial cumulative interest over a 15–25 year amortization curve.',
    keyFeatures: [
      'Explains EBLR (External Benchmark / Repo-Linked) floating rates vs. fixed-rate reset clauses.',
      'Illustrates early-year interest amortization and how extra annual prepayments compress tenure.',
      'Break-even checklist for evaluating Home Loan Balance Transfers after MODT/legal/processing costs.',
    ],
    whoMayBenefit: [
      'Homebuyers estimating affordable down-payment (LTV) and safe EMI ratios before property booking.',
      'Existing borrowers testing prepayment vs. continuing mutual fund SIP math.',
    ],
    eligibilityConsiderations: [
      'RBI Loan-to-Value (LTV) caps normally mandate 15%–25%+ borrower down payment plus registration/stamp duty.',
      'Property legal chain, sanctioned plan, and technical valuation determine final sanction with the lender.',
    ],
    requiredDocuments: [
      'KYC, salary slips/Form 16 or 3-year audited ITRs, 6–12 months bank statements, and complete property title/agreement documents.',
    ],
    processSteps: [
      'Stress-test monthly EMI at +1% to +2% higher interest rates in the FinAura Loan EMI Calculator.',
      'Keep emergency liquidity intact alongside down payment and registration costs.',
      'Compare lender KFS, zero-prepayment-penalty rules for individual floating-rate home loans, and legal requirements directly with regulated banks/HFCs.',
    ],
    exclusionsOrRisks: [
      'Floating interest rates reset periodically with RBI repo policy changes, extending tenure or raising EMIs.',
      'Payment default risks SARFAESI foreclosure on mortgaged residential property.',
    ],
    faqs: [
      {
        question: 'Do floating-rate individual home loans attract foreclosure penalties?',
        answer:
          'Under RBI guidelines, banks and HFCs generally cannot levy foreclosure/prepayment charges on floating-rate home loans sanctioned to individual non-business borrowers.',
      },
    ],
    relatedServiceIds: ['loan-lap', 'loan-lamf', 'ins-term-life'],
    relatedCalculators: [
      { tab: 'emi', label: 'Home Loan EMI Calculator' },
      { tab: 'sip', label: 'SIP vs. Prepayment Model' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Home Loan (Credit Readiness Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to model Home Loan EMI scenarios and prepayment math.',
    keywords: ['home loan', 'housing loan', 'eblr', 'balance transfer', 'prepayment', 'ltv'],
    seo: {
      title: 'Home Loan EMI & Prepayment Guide | FinAura Capital',
      description:
        'Understand Home Loan EBLR floating rates, LTV down-payment rules, prepayment savings, and balance transfer math. Educational guide only.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'Credit Readiness & EMI Education Only',
    },
  },
  {
    id: 'loan-car',
    name: 'Car Loan',
    verticalSlug: 'loans',
    slug: 'car-loan',
    iconName: 'Car',
    shortDescription:
      'Educational overview of auto financing on depreciating vehicles—tenure traps, hypothecation, dealer vs. bank KFS, and insurance bundling.',
    overview:
      'A Car Loan finances new or pre-owned passenger vehicles against hypothecation of the vehicle to the bank or NBFC. Because automobiles depreciate rapidly from Day 1, opting for overly long loan tenures (6–7 years) increases cumulative interest on an asset losing resale value.',
    keyFeatures: [
      'Highlights the difference between flat-rate dealer pitches and reducing-balance annualized EMI math.',
      'Explains vehicle hypothecation endorsement and Form 35 NOC removal after loan closure.',
      'Cautions against mandatory cross-selling of bundled insurance or accessories inside loan principal.',
    ],
    whoMayBenefit: [
      'Vehicle buyers sizing down payment, tenure (3–5 years), and monthly total cost of ownership (EMI + fuel + insurance).',
    ],
    eligibilityConsiderations: [
      'Lenders fund a percentage of ex-showroom/on-road price depending on credit score and income stability.',
    ],
    requiredDocuments: [
      'PAN, Aadhaar, income proof, 6 months bank statements, proforma dealer invoice, and valid driving KYC directly with the lender.',
    ],
    processSteps: [
      'Run 3-year vs. 5-year vs. 7-year total interest comparisons inside our Loan EMI Calculator.',
      'Insist on itemized KFS quotes from scheduled banks before signing showroom finance.',
      'Collect Form 35 & bank NOC immediately upon full repayment to remove RC hypothecation.',
    ],
    exclusionsOrRisks: [
      'Fixed-rate auto loans often carry foreclosure penalties of 2%–5% if settled early.',
      'Negative equity risk occurs when loan balance exceeds market resale value in early years.',
    ],
    faqs: [
      {
        question: 'Why does a dealer quote look lower than a bank rate sometimes?',
        answer:
          'A "flat interest rate" calculates interest on initial principal every year; a 7% flat rate is roughly ~12.8%–13.5% on a reducing-balance EMI basis.',
      },
    ],
    relatedServiceIds: ['ins-car', 'loan-bike', 'loan-personal'],
    relatedCalculators: [{ tab: 'emi', label: 'Car Loan EMI Calculator' }],
    officialResources: [OFFICIAL_PORTALS.rbiSachet],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Car Loan (Credit Readiness Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to check Car Loan reducing-balance EMI math vs. flat rate quotes.',
    keywords: ['car loan', 'auto loan', 'hypothecation', 'flat vs reducing rate', 'form 35'],
    seo: {
      title: 'Car Loan EMI & Flat vs Reducing Rate Guide | FinAura Capital',
      description:
        'Educational guide to Car Loans—reducing-balance vs. flat rate math, KFS checks, hypothecation NOC, and total ownership budgeting.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'Credit Readiness & EMI Education Only',
    },
  },
  {
    id: 'loan-bike',
    name: 'Bike Loan',
    verticalSlug: 'loans',
    slug: 'bike-loan',
    iconName: 'Bike',
    shortDescription:
      'Educational overview of two-wheeler loans—evaluating hidden dealer subvention fees, short tenures, and total interest burden.',
    overview:
      'Two-Wheeler (Bike/Scooter) Loans typically span 12 to 36 months for commuter motorcycles, scooters, or higher-capacity bikes. Because ticket sizes are smaller, fixed processing charges, documentation fees, and flat-rate quotes can produce high effective APRs unless checked carefully via the RBI KFS.',
    keyFeatures: [
      'Exposes how processing/documentation fees affect effective APR on smaller ₹60k–₹2L ticket sizes.',
      'Encourages keeping tenure short (12–24 months) and comparing larger down payments.',
    ],
    whoMayBenefit: [
      'Commuters and young earners evaluating cash purchase vs. short-tenure two-wheeler EMI.',
    ],
    eligibilityConsiderations: [
      'Minimum income criteria, stable local residence verification, and active credit profile per lender policy.',
    ],
    requiredDocuments: [
      'KYC, income/bank statements, and dealer quotation directly to the bank/NBFC.',
    ],
    processSteps: [
      'Verify exact total outflow (Down Payment + Fees + All EMIs minus On-Road Price) in our EMI Calculator.',
      'Inspect RBI Key Fact Statement (KFS) for all-in APR—especially on "0% EMI" schemes.',
      'Keep RC hypothecation removal NOC safe after the final installment.',
    ],
    exclusionsOrRisks: [
      'Defaulting on two-wheeler EMIs triggers repossession notices and adverse CIBIL reporting.',
    ],
    faqs: [
      {
        question: 'Are "Zero-Interest" two-wheeler schemes truly free?',
        answer:
          'Often processing fees, upfront file charges, or lost cash discounts replace explicit interest; the KFS must disclose total APR and fees.',
      },
    ],
    relatedServiceIds: ['ins-bike', 'loan-car'],
    relatedCalculators: [{ tab: 'emi', label: 'Two-Wheeler EMI Calculator' }],
    officialResources: [OFFICIAL_PORTALS.rbiSachet],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Bike Loan (Credit Readiness Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to check true APR and EMI math on a Two-Wheeler Loan.',
    keywords: ['bike loan', 'two wheeler loan', 'scooter emi', 'kfs apr'],
    seo: {
      title: 'Bike & Two-Wheeler Loan APR Guide | FinAura Capital',
      description:
        'Educational guide to Two-Wheeler Loans—checking hidden file charges, KFS APR, short tenures, and RC hypothecation closure.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'Credit Readiness & EMI Education Only',
    },
  },
  {
    id: 'loan-gold',
    name: 'Gold Loan',
    verticalSlug: 'loans',
    slug: 'gold-loan',
    iconName: 'Coins',
    shortDescription:
      'Educational overview of secured loans against pledged household gold ornaments—RBI 75% LTV rules, bullet vs. EMI repayment, and auction risk.',
    overview:
      'A Gold Loan is a short-term secured facility sanctioned by RBI-regulated banks and NBFCs against pledged 18–24 carat household gold jewelry (note: RBI prohibits banks/NBFCs from lending against primary gold bullion/bars beyond specific coin limits). Repayment structures range from monthly EMI to bullet principal-plus-interest at maturity.',
    keyFeatures: [
      'Clarifies RBI 75% Loan-to-Value (LTV) ceiling across gold-loan tenures.',
      'Compares monthly interest-servicing schedules vs. bullet-repayment compounding risks.',
      'Highlights purity assay transparency, safe vault insurance, and timely renewal rules.',
    ],
    whoMayBenefit: [
      'Families or micro-businesses comparing short-term secured gold bridge credit vs. expensive unsecured loans.',
    ],
    eligibilityConsiderations: [
      'Strict ownership verification and purity testing at regulated bank/NBFC branches.',
      'Loan amount depends strictly on pure gold weight (excluding stone weight) and RBI LTV cap.',
    ],
    requiredDocuments: [
      'Borrower KYC (PAN, Aadhaar) directly at an RBI-regulated bank or licensed gold-loan NBFC.',
    ],
    processSteps: [
      'Compare regulated bank gold-loan APRs against NBFC rates and valuation deductions.',
      'Track interest due dates diligently if choosing bullet repayment to avoid compounding penal interest.',
      'Verify full ornament weight and hallmarked details upon pledge and redemption.',
    ],
    exclusionsOrRisks: [
      'Sharp drops in gold market prices or overdue interest beyond LTV limits can trigger margin calls or statutory gold auction notices.',
    ],
    faqs: [
      {
        question: 'Can banks lend against gold bars or biscuits?',
        answer:
          'Under RBI guidelines, banks and NBFCs primarily lend against household gold ornaments/jewellery (and limited bank-sold coins), not primary gold bullion.',
      },
    ],
    relatedServiceIds: ['inv-digital-gold', 'loan-lamf', 'loan-personal'],
    relatedCalculators: [{ tab: 'emi', label: 'Loan Repayment Estimator' }],
    officialResources: [OFFICIAL_PORTALS.rbiSachet],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Gold Loan (Credit Readiness Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to learn about Gold Loan LTV limits and repayment options.',
    keywords: ['gold loan', 'jewellery loan', 'ltv 75%', 'bullet repayment'],
    seo: {
      title: 'Gold Loan Literacy — LTV & Repayment Guide | FinAura Capital',
      description:
        'Educational guide to Gold Loans—RBI 75% LTV norms, EMI vs. bullet repayment, valuation checks, and auction risk awareness.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'Credit Readiness & EMI Education Only',
    },
  },
  {
    id: 'loan-lap',
    name: 'Loan Against Property',
    verticalSlug: 'loans',
    slug: 'loan-against-property',
    iconName: 'Building2',
    shortDescription:
      'Educational guide to secured mortgage loans against residential or commercial property—LTV haircuts, OD drop-line structures, and cash-flow checks.',
    overview:
      'Loan Against Property (LAP) unlocks liquidity by mortgaging self-owned residential, commercial, or industrial property with an RBI-regulated bank or HFC/NBFC for business expansion, medical needs, or debt consolidation. Because LAP carries longer underwriting cycles and legal title checks, lenders typically sanction 50%–70% of assessed market valuation.',
    keyFeatures: [
      'Explains standard Term LAP vs. Drop-Line Overdraft (DOD) limits where interest applies only on utilized balance.',
      'Clarifies property valuation LTV haircuts, MODT/stamp-duty costs, and legal title chain standards.',
      'Emphasizes realistic DSCR (Debt Service Coverage Ratio) so pledged property stays safe.',
    ],
    whoMayBenefit: [
      'Business owners and families with unencumbered property seeking lower-APR secured funding than unsecured business/personal loans.',
    ],
    eligibilityConsiderations: [
      'Clean property title deed, approved municipal building plan, occupancy status, and verified cash-flow repayment capacity.',
    ],
    requiredDocuments: [
      'Applicant KYC, 3 years financial statements/ITRs, 12 months bank statements, GST returns (business), and full original property title chain.',
    ],
    processSteps: [
      'Verify business or household repayment capacity under stress-tested rates using the FinAura EMI Calculator.',
      'Ensure property municipal approvals and chain documents are complete before applying to avoid wasted valuation fees.',
      'Review RBI KFS carefully for business-purpose prepayment rules (which differ from individual non-business home loans).',
    ],
    exclusionsOrRisks: [
      'Unlike non-business individual home loans, LAP sanctioned for business purposes may carry prepayment/foreclosure fees—check KFS.',
      'Extended EMI defaults put the mortgaged residential or commercial property at legal recovery risk.',
    ],
    faqs: [
      {
        question: 'How does LAP differ from a Home Loan?',
        answer:
          'Home Loans finance buying/constructing a home and generally carry lower rates and higher LTV; LAP monetizes an already-owned property for wider personal/business needs at slightly higher rates and lower LTV.',
      },
    ],
    relatedServiceIds: ['loan-home', 'loan-business', 'loan-term'],
    relatedCalculators: [{ tab: 'emi', label: 'LAP EMI Calculator' }],
    officialResources: [OFFICIAL_PORTALS.rbiSachet],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Loan Against Property (Credit Readiness Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to learn about Loan Against Property LTV, DOD, and EMI math.',
    keywords: ['loan against property', 'lap', 'mortgage loan', 'drop line overdraft', 'dod'],
    seo: {
      title: 'Loan Against Property (LAP) Literacy Guide | FinAura Capital',
      description:
        'Educational guide to Loan Against Property—LTV valuation haircuts, Drop-Line Overdrafts, title checklists, and KFS risks.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'Credit Readiness & EMI Education Only',
    },
  },
  {
    id: 'loan-business',
    name: 'Business Loan',
    verticalSlug: 'loans',
    slug: 'business-loan',
    iconName: 'Briefcase',
    shortDescription:
      'Educational credit-readiness guide for MSMEs & proprietors—unsecured working capital, GST turnover trends, DSCR ratios, and clean books.',
    overview:
      'Business Loans help MSMEs, traders, manufacturers, and service professionals bridge working-capital cycles, inventory stocking, or equipment upgrades. RBI-regulated lenders evaluate GST filing consistency, current-account banking conduct (zero cheque bounces), Balance Sheet leverage, and Debt Service Coverage Ratio (DSCR).',
    keyFeatures: [
      'Breaks down what lenders inspect: GST GSTR-3B turnover consistency, ABB (Average Bank Balance), and ITR profit margins.',
      'Compares unsecured business term loans against Cash Credit / Overdraft (CC/OD) working-capital facilities.',
      'Connects directly to Balance Sheet & Bookkeeping hygiene in our Taxation & Accounting vertical.',
    ],
    whoMayBenefit: [
      'Sole proprietors, partnerships, LLPs, and MSMEs preparing financial records ahead of bank credit reviews.',
    ],
    eligibilityConsiderations: [
      'Business vintage (typically 2–3+ years), positive profitability/EBITDA, and clean bureau history.',
      'Government scheme rules (such as CGTMSE or MUDRA via participating banks) depend exclusively on participating lenders.',
    ],
    requiredDocuments: [
      'Business registration (Udyam, GST), 2–3 years ITR with Computation, Balance Sheet & P&L, 12 months Current Account statements, and KYC.',
    ],
    processSteps: [
      'Clean up current-account banking conduct and reconcile GSTR-3B sales against annual financials.',
      'Evaluate whether short-term OD/CC matches seasonal working capital better than rigid fixed EMIs.',
      'Compare true APR across multiple RBI-regulated banks before submitting formal credit applications.',
    ],
    exclusionsOrRisks: [
      'High-interest unsecured business loans can squeeze narrow operating margins during slow sales quarters.',
      'FinAura Capital does NOT underwrite, broker, or approve MSME credit.',
    ],
    faqs: [
      {
        question: 'Why do current-account cheque bounces hurt business loan eligibility?',
        answer:
          'Frequent inward/outward returns (I/W bounces) signal liquidity stress in banking analyzer algorithms used by RBI-regulated lenders.',
      },
    ],
    relatedServiceIds: ['loan-term', 'loan-lap', 'tax-balance-sheet'],
    relatedCalculators: [
      { tab: 'emi', label: 'Business EMI Calculator' },
      { tab: 'tax', label: 'Income Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet, OFFICIAL_PORTALS.gstPortal],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Business Loan (MSME Credit Readiness)',
    whatsappText: 'Hi FinAura Capital! I want to learn how GST & Balance Sheet records affect MSME credit readiness.',
    keywords: ['business loan', 'msme loan', 'working capital', 'dscr', 'cash credit', 'mudra'],
    seo: {
      title: 'Business Loan & MSME Credit Readiness Guide | FinAura Capital',
      description:
        'Educational guide for MSME Business Loans—DSCR ratios, GST turnover hygiene, CC/OD vs. term loans, and bank document checklists.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'MSME Credit Readiness & Bookkeeping Literacy Only',
    },
  },
  {
    id: 'loan-term',
    name: 'Term Loan',
    verticalSlug: 'loans',
    slug: 'term-loan',
    iconName: 'FileCheck2',
    shortDescription:
      'Educational overview of fixed-tenure Term Loans for capex, machinery, and asset expansion—moratoriums, DSCR, and amortization schedules.',
    overview:
      'A Term Loan provides a lump-sum principal disbursement repaid over a defined fixed tenure (commonly 1 to 10 years) in scheduled principal-plus-interest installments, typically earmarked for capital expenditure such as machinery purchase, clinic/office setup, or commercial expansion rather than daily working capital.',
    keyFeatures: [
      'Explains why capex assets should be funded with matching-tenure Term Loans rather than short-term OD limits.',
      'Clarifies construction/installation moratorium windows and step-up repayment schedules.',
      'Demonstrates interest-to-principal split across early vs. late repayment years.',
    ],
    whoMayBenefit: [
      'Professionals, manufacturers, and growing enterprises evaluating equipment or capex financing math.',
    ],
    eligibilityConsiderations: [
      'Lenders evaluate project feasibility, collateral/hypothecation of machinery, promoter margin money, and DSCR.',
    ],
    requiredDocuments: [
      'Project report / vendor capex quotation, 3 years audited financials & ITRs, GST filings, and promoter KYC.',
    ],
    processSteps: [
      'Match loan tenure strictly below the useful economic life of the funded equipment or asset.',
      'Compute expected monthly cash inflows against scheduled EMI inside our EMI Calculator.',
      'Confirm margin contribution and insurance covenants stipulated by the lending bank.',
    ],
    exclusionsOrRisks: [
      'Capex delays without matching revenue while moratorium expires can strain operating cash flows.',
    ],
    faqs: [
      {
        question: 'What is the difference between a Cash Credit limit and a Term Loan?',
        answer:
          'Cash Credit is a revolving working-capital line for day-to-day inventory/receivables where interest applies on daily utilized balance, whereas a Term Loan funds fixed long-term assets via scheduled installments.',
      },
    ],
    relatedServiceIds: ['loan-business', 'loan-lap', 'tax-pnl-prep'],
    relatedCalculators: [{ tab: 'emi', label: 'Term Loan EMI Calculator' }],
    officialResources: [OFFICIAL_PORTALS.rbiSachet],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Term Loan (Capex Credit Readiness)',
    whatsappText: 'Hi FinAura Capital! I want to learn about Term Loan amortization and DSCR concepts.',
    keywords: ['term loan', 'capex loan', 'machinery loan', 'equipment finance', 'moratorium'],
    seo: {
      title: 'Term Loan & Capex Financing Guide | FinAura Capital',
      description:
        'Educational guide to Term Loans—matching asset life to tenure, moratorium interest, DSCR modeling, and lender checklists.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'Credit Readiness & EMI Education Only',
    },
  },
  {
    id: 'loan-education',
    name: 'Education Loan',
    verticalSlug: 'loans',
    slug: 'education-loan',
    iconName: 'GraduationCap',
    shortDescription:
      'Educational guide to domestic & overseas student loans—simple interest during study moratorium, Section 80E (Old Regime), and SIP planning.',
    overview:
      'Education Loans finance tuition, hostel, exam fees, and study expenses for accredited domestic or international programs. Understanding how simple interest accrues during the course-plus-grace moratorium period—and how Section 80E applies strictly under the Old Tax Regime—helps families plan realistic repayment schedules or pair early child-education SIPs beforehand.',
    keyFeatures: [
      'Illustrates moratorium interest accrual and capitalization when converting to post-study EMIs.',
      'Clarifies collateral thresholds, co-applicant requirements, and forex disbursement risks for overseas studies.',
      'Highlights Section 80E interest deduction rules (Old Regime only) alongside Goal SIP planning for younger parents.',
    ],
    whoMayBenefit: [
      'Students and co-applicant parents evaluating higher-education financing vs. pre-built mutual fund Goal SIPs.',
    ],
    eligibilityConsiderations: [
      'Confirmed admission letter from recognized institution, co-applicant credit/income profile, and collateral for higher limits.',
    ],
    requiredDocuments: [
      'Admission offer & fee schedule, student & co-applicant KYC, academic transcripts, and co-applicant income/collateral records.',
    ],
    processSteps: [
      'Project total debt at graduation including accrued moratorium interest before accepting full sanction.',
      'Check if paying simple interest monthly during study reduces post-graduation EMI burden.',
      'For parents with 5–15 years until college, model pre-funding via our Goal SIP Estimator instead of debt.',
    ],
    exclusionsOrRisks: [
      'Compound capitalization of unpaid moratorium interest significantly increases post-graduation EMI.',
      'Section 80E deduction is NOT available under the default New Tax Regime.',
    ],
    faqs: [
      {
        question: 'Does interest stay paused at zero during college years under a moratorium?',
        answer:
          'No. Moratorium only defers EMI payment; simple interest normally continues accruing during the study period and capitalizes into principal once EMIs start.',
      },
    ],
    relatedServiceIds: ['inv-sip', 'loan-personal', 'tax-itr-filing'],
    relatedCalculators: [
      { tab: 'emi', label: 'Education EMI Calculator' },
      { tab: 'goal', label: 'Child Education Goal SIP' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet, OFFICIAL_PORTALS.incomeTaxPortal],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Education Loan (Credit Readiness Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to compare Education Loan moratorium math with Goal SIP planning.',
    keywords: ['education loan', 'student loan', 'moratorium', '80e', 'abroad study loan'],
    seo: {
      title: 'Education Loan Moratorium & Goal Planning | FinAura Capital',
      description:
        'Educational guide to Education Loans—moratorium simple interest, Section 80E (Old Regime), co-applicant norms, and Goal SIP alternatives.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'Education Credit Readiness & Goal Literacy Only',
    },
  },
  {
    id: 'loan-lamf',
    name: 'Loan Against Mutual Funds',
    verticalSlug: 'loans',
    slug: 'loan-against-mutual-funds',
    iconName: 'Layers',
    shortDescription:
      'Educational overview of pledging eligible mutual fund units for an overdraft facility—LTV haircuts, margin-call risks, and exit-load trade-offs.',
    overview:
      'A Loan Against Mutual Funds (LAMF) lets investors mark a digital lien on eligible equity or debt mutual fund units in favour of an RBI-regulated bank or NBFC to access an overdraft credit line—rather than redeeming units immediately. While keeping units invested avoids exit loads or capital gains realization at that moment, pledged units remain fully exposed to market volatility and LTV margin calls.',
    keyFeatures: [
      'Explains Overdraft (OD) interest billing—interest charged only on drawn amount and actual days utilized.',
      'Contrasts Debt MF LTV (~75%–80%) vs. Equity MF LTV (~45%–50%) haircuts.',
      'Transparent comparison of borrowing APR against capital gains tax & exit load upon redemption.',
    ],
    whoMayBenefit: [
      'Investors facing strictly temporary short-term liquidity gaps who wish to weigh lien overdraft vs. unit redemption.',
    ],
    eligibilityConsiderations: [
      'Not all schemes (e.g., ELSS within 3-year lock-in or minor folios) are eligible for digital lien marking.',
      'Sanction, lien processing, interest rate, and margin-call triggers are governed strictly by RBI-regulated banks/NBFCs.',
    ],
    requiredDocuments: [
      'PAN & Aadhaar KYC matching RTA (CAMS/KFintech) mutual fund holdings, active bank account.',
    ],
    processSteps: [
      'Compare true OD interest cost against redeeming lower-priority holdings or tapping bank emergency reserves.',
      'Understand LTV shortfall timelines—if NAV drops, you must pledge more units or top up cash rapidly to prevent forced unit invocation.',
      'Evaluate regulated bank/NBFC LAMF terms carefully; never pledge retirement core funds lightly.',
    ],
    exclusionsOrRisks: [
      'Severe equity market corrections trigger LTV margin calls; failing to top up can lead the lender to invoke and sell pledged units at market lows.',
      'FinAura Capital is NOT a lender and does not sanction LAMF overdrafts directly.',
    ],
    faqs: [
      {
        question: 'Can ELSS units inside their 3-year lock-in be pledged for LAMF?',
        answer:
          'No. Units under statutory 3-year ELSS lock-in cannot be pledged for a Loan Against Mutual Funds until unlocked.',
      },
    ],
    relatedServiceIds: ['inv-mutual-funds', 'inv-swp', 'loan-personal'],
    relatedCalculators: [
      { tab: 'emi', label: 'Borrowing Cost Estimator' },
      { tab: 'swp', label: 'SWP Cash-Flow Model' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet, OFFICIAL_PORTALS.amfiIndia],
    disclosure: LOANS_DISCLOSURE,
    enquiryValue: 'Loans — Loan Against Mutual Funds (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to learn how Loan Against Mutual Funds LTV and lien rules work.',
    keywords: ['loan against mutual funds', 'lamf', 'mf overdraft', 'lien marking', 'margin call'],
    seo: {
      title: 'Loan Against Mutual Funds (LAMF) Explained | FinAura Capital',
      description:
        'Educational guide to Loan Against Mutual Funds—LTV haircuts, overdraft interest, margin-call risks, and ELSS restrictions.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Not a Lender)',
      providerScope: 'Educational LAMF & Liquidity Literacy Only',
    },
  },
];
