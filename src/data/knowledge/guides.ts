import { OFFICIAL_PORTALS } from '../../config/site';
import { KNOWLEDGE_LAST_REVIEWED } from './categories';
import { GuideChecklist, KnowledgeSubjectCategorySlug } from './types';

export const GUIDE_CHECKLISTS: ReadonlyArray<GuideChecklist> = [
  {
    id: 'guide-first-time-mf',
    slug: 'first-time-mutual-fund-investors',
    title: 'First-Time Mutual Fund Investors Readiness Checklist',
    categorySlug: 'investments',
    summary:
      'Essential horizon, emergency-reserve, KYC, and Regular vs. Direct disclosure checkpoints before starting your first SIP or mutual fund purchase.',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    generalDocuments: [
      'PAN Card (mandatory for mutual fund folios and KYC registration)',
      'Aadhaar linked to an active mobile number for digital e-KYC / OTP authentication',
      'Active savings bank account proof (cancelled cheque leaf or latest bank statement)',
      'Nominee full name, relationship, date of birth (if minor), and guardian details',
      'Confirmation of 3–6 months emergency fund held separately in liquid bank reserves',
    ],
    providerOrEligibilityNotes: [
      'KYC status ("KYC Validated" vs. "KYC Registered") across KRA portals dictates whether fresh AMC onboarding requires re-KYC.',
      'NRI investors require NRE/NRO account proof, Overseas Address Proof, FATCA/CRS declarations, and jurisdiction-specific AMC eligibility checks.',
      'Regular Plan onboarding via AMFI-registered distributors (ARN-353581) embeds distributor trail commission inside scheme TER; Direct Plans omit commissions.',
    ],
    safetyReminder:
      'Mutual fund purchases credit authorized clearing corporations (ICCL / BSE / NSE) or AMC accounts—never an individual’s personal bank or UPI ID.',
    relatedCalculatorIds: ['sip', 'goal', 'emergency-fund'],
    relatedServiceIds: ['inv-mutual-funds', 'inv-sip'],
    relatedArticleIds: ['art-inv-mf-fundamentals', 'art-inv-sip-explained'],
    officialReferences: [
      { label: 'AMFI Mutual Fund Onboarding Guide', url: OFFICIAL_PORTALS.amfiIndia.url, authority: 'AMFI' },
      { label: 'SEBI Investor Portal', url: 'https://investor.sebi.gov.in/', authority: 'SEBI' },
    ],
  },
  {
    id: 'guide-investment-account',
    slug: 'investment-account-opening',
    title: 'Investment Account & NJ Wealth Digital Onboarding Checklist',
    categorySlug: 'investments',
    summary:
      'Standard identity, bank mandate, and verification checklist for opening an investment transaction account for Regular Plan mutual funds.',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    generalDocuments: [
      'Original PAN Card and Aadhaar Card (same-spelling verification across documents)',
      'Active personal email address and Aadhaar-linked mobile number',
      'Bank IFSC, Account Number, and personalized cancelled cheque / passbook front page',
      'Signature image on plain white paper and clear selfie/video KYC readiness',
      'Tax residency confirmation (Resident Indian) & annual income slab declaration',
    ],
    providerOrEligibilityNotes: [
      'Exact digital workflow (Aadhaar eSign, e-NACH vs. UPI AutoPay mandate limits) varies by executing platform, bank netbanking support, and RTA verification.',
      'Joint holding accounts require independent PAN, KYC status, and email/mobile validation for every joint holder.',
      'Minor folios require Birth Certificate / Passport plus guardian KYC and a bank account in the minor’s name (or joint with guardian).',
    ],
    safetyReminder:
      'Never share account login passwords, PINs, or transaction OTPs with anyone, including intermediaries.',
    relatedCalculatorIds: ['sip', 'lumpsum', 'elss'],
    relatedServiceIds: ['inv-mutual-funds', 'inv-sip', 'inv-step-up-sip'],
    relatedArticleIds: ['art-inv-mf-fundamentals', 'art-bank-kyc-docs'],
    officialReferences: [
      { label: 'AMFI KYC Status Guidelines', url: OFFICIAL_PORTALS.amfiIndia.url, authority: 'AMFI' },
    ],
  },
  {
    id: 'guide-insurance-awareness',
    slug: 'health-and-term-insurance-awareness',
    title: 'Health & Term Insurance Awareness & Policy Review Checklist',
    categorySlug: 'insurance',
    summary:
      'Pre-purchase educational checklist covering income protection sizing, medical history disclosure, policy wording checks, and intermediary verification.',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    generalDocuments: [
      'Age, identity, and address KYC documents of proposer and insured family members',
      'Accurate personal & family medical history, ongoing medications, and past surgeries',
      'Latest income proofs (Form 16 / Salary Slips / 3-yr ITRs) for Term Life underwriting',
      'Schedule of existing employer group cover, personal policies, and active loans',
      'Nominee identification details and family storage record for policy numbers',
    ],
    providerOrEligibilityNotes: [
      'Sum Assured eligibility multipliers, tele-medical/physical health tests, and rider availability depend strictly on the insurer’s underwriting rules.',
      'Check policy Customer Information Sheet (CIS) for room-rent caps, co-pay percentages, initial/PED waiting periods, and permanent exclusions.',
      'FinAura Capital does NOT display an IRDAI Broker/Agent/POSP license; confirm active IRDAI registration directly with any chosen insurer or licensed broker.',
    ],
    safetyReminder:
      'Material non-disclosure of health or lifestyle habits (such as smoking) is the leading cause of claim disputes—disclose accurately on every proposal.',
    relatedCalculatorIds: ['hlv', 'emergency-fund'],
    relatedServiceIds: ['ins-health', 'ins-term-life', 'ins-super-top-up'],
    relatedArticleIds: [
      'art-ins-term-life',
      'art-ins-health-basics',
      'art-ins-exclusions-claims',
    ],
    officialReferences: [
      { label: 'IRDAI Policyholder Protection Portal', url: OFFICIAL_PORTALS.irdaiBimaBharosa.url, authority: 'IRDAI' },
    ],
  },
  {
    id: 'guide-bank-account-opening',
    slug: 'bank-account-opening',
    title: 'Bank Account Opening & Re-KYC Documentation Checklist',
    categorySlug: 'banking',
    summary:
      'General RBI OVD identity checklist for opening Savings, Salary, or Business Current accounts plus nominee and DICGC checks.',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    generalDocuments: [
      'Permanent Account Number (PAN) or Form 60 where applicable',
      'One RBI Officially Valid Document (OVD): Aadhaar, Passport, Driving Licence, Voter ID, or NREGA Job Card',
      'Passport-size photograph (or live Video KYC camera & stable lighting)',
      'Completed Nominee details (Name, Relationship, Address)',
      'For Business Current Accounts: GST certificate, Udyam / Shop Act / Partnership or Incorporation documents',
    ],
    providerOrEligibilityNotes: [
      'Monthly Average Balance (MAB) tiers, cheque-book charges, and Video-KYC availability differ across scheduled commercial and small finance banks.',
      'NRE/NRO/FCNR(B) account opening requires Visa/Work Permit, Overseas Address Proof, and FEMA declaration verified per bank guidelines.',
      'FinAura Capital is not a bank or NBFC; deposits are held solely with and insured under respective RBI-regulated banks (DICGC ₹5L ceiling).',
    ],
    safetyReminder:
      'Genuine bank Re-KYC workflows never ask you to share debit card CVV, ATM PIN, netbanking passwords, or UPI MPIN.',
    relatedCalculatorIds: ['fd', 'rd', 'emergency-fund'],
    relatedServiceIds: ['bank-savings-account', 'bank-current-account', 'bank-fd'],
    relatedArticleIds: ['art-bank-kyc-docs', 'art-bank-dicgc-safety'],
    officialReferences: [
      { label: 'RBI KYC & Consumer Guidelines', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
      { label: 'DICGC Deposit Cover Rules', url: OFFICIAL_PORTALS.dicgc.url, authority: 'DICGC' },
    ],
  },
  {
    id: 'guide-loan-documentation',
    slug: 'loan-documentation',
    title: 'Loan Documentation & Key Fact Statement (KFS) Verification Checklist',
    categorySlug: 'loans',
    summary:
      'Standard borrower income, bank statement, collateral, and RBI KFS/APR checks prior to approaching an RBI-regulated lender.',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    generalDocuments: [
      'Identity & Address KYC (PAN Card + Aadhaar / Passport / Voter ID)',
      'Salaried applicants: Latest 3–6 months salary slips, Form 16, and 6–12 months bank statements',
      'Self-employed / Business: Last 2–3 years ITRs with computation, P&L & Balance Sheet, and GST returns',
      'Property / Vehicle / Gold collateral papers where applying for a secured loan',
      'Recent CIC Credit Report reviewed for errors or unauthorized accounts',
    ],
    providerOrEligibilityNotes: [
      'Minimum income, CIBIL score cutoffs, Loan-to-Value (LTV) ceilings, and collateral legal/technical clearances vary across banks and NBFCs.',
      'Always request the mandatory RBI Key Fact Statement (KFS) disclosing true APR, upfront processing charges, and foreclosure clauses before digital sanction OTP.',
      'FinAura Capital is not a bank, NBFC, or lender and does not sanction credit or quote guaranteed loan rates.',
    ],
    safetyReminder:
      'Avoid unregulated instant loan apps or advance "processing fee" transfers to personal UPI IDs; verify NBFCs on rbi.org.in.',
    relatedCalculatorIds: ['emi', 'emergency-fund'],
    relatedServiceIds: ['loan-home', 'loan-personal', 'loan-lap'],
    relatedArticleIds: ['art-loan-kfs-docs', 'art-loan-credit-scores', 'art-loan-emi-math'],
    officialReferences: [
      { label: 'RBI Regulated Entities & Fair Practices', url: OFFICIAL_PORTALS.rbiSachet.url, authority: 'RBI' },
    ],
  },
  {
    id: 'guide-itr-preparation',
    slug: 'itr-document-preparation',
    title: 'ITR Document Preparation & AIS Reconciliation Checklist',
    categorySlug: 'tax-gst-accounting',
    summary:
      'Organize Form 16, Form 26AS, AIS/TIS, bank interest certificates, capital gains statements, and deduction proofs smoothly before filing.',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    generalDocuments: [
      'PAN Card linked to Aadhaar and pre-validated primary bank account for tax refunds',
      'Form 16 (Part A & Part B) from every employer worked for during the Financial Year',
      'Downloaded Form 26AS, AIS, and TIS statements from incometax.gov.in',
      'Savings & Fixed Deposit interest certificates across all active bank accounts',
      'Mutual Fund & Equity Capital Gains statements (CAMS / KFintech / Broker Tax P&L)',
      'Old Regime proofs (if opting out of New Regime): Sec 80C receipts, 80D health receipts, HRA rent receipts, home loan certificate',
    ],
    providerOrEligibilityNotes: [
      'Mandatory ITR form selection (ITR-1 vs. ITR-2 vs. ITR-3 vs. ITR-4) depends strictly on exact income sources, directorships, capital gains, and turnover limits.',
      'Old vs. New Tax Regime suitability and capital-gains set-off rules should be confirmed with a practicing Chartered Accountant for non-standard cases.',
      'FinAura Capital does not act as an ICAI Chartered Accountant or statutory tax auditor.',
    ],
    safetyReminder:
      'Never ignore a mismatch between Form 16/AIS and your filed ITR—and complete Aadhaar/Netbanking e-Verification within 30 days of filing.',
    relatedCalculatorIds: ['tax', 'elss'],
    relatedServiceIds: ['tax-itr-filing', 'tax-capital-gains', 'tax-tds-compliance'],
    relatedArticleIds: [
      'art-tax-itr-basics',
      'art-tax-old-vs-new-regime',
      'art-tax-tds-26as-ais',
    ],
    officialReferences: [
      { label: 'Income Tax e-Filing Portal', url: OFFICIAL_PORTALS.incomeTaxPortal.url, authority: 'Income Tax Dept' },
    ],
  },
  {
    id: 'guide-gst-registration',
    slug: 'gst-registration',
    title: 'GST Registration & Return Readiness Checklist',
    categorySlug: 'tax-gst-accounting',
    summary:
      'Core identity, business constitution, and principal place-of-business proof checklist required prior to applying on gst.gov.in.',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    generalDocuments: [
      'PAN & Aadhaar of Proprietor / Partners / Directors plus passport photos',
      'Proof of business constitution (Partnership Deed / LLP Agreement / Certificate of Incorporation)',
      'Principal place of business proof: Recent Electricity/Property Tax Bill + Registered Rent Agreement & Owner NOC (or Ownership Deed)',
      'Business bank account cancelled cheque / statement',
      'Primary HSN codes (goods) or SAC codes (services) matching actual business activity',
    ],
    providerOrEligibilityNotes: [
      'Mandatory registration turnover thresholds (₹40L / ₹20L / ₹10L special states) and mandatory triggers vary by state, goods vs. services classification, and e-commerce rules under CBIC notifications.',
      'Post-application Aadhaar authentication or physical premise verification timelines are governed by GST officer jurisdiction rules.',
      'Consult a Chartered Accountant or registered GST Practitioner before selecting Regular vs. Composition or QRMP options.',
    ],
    safetyReminder:
      'Once GSTIN is active, file returns (even Nil returns) on schedule to prevent late fees and GSTIN suspension.',
    relatedCalculatorIds: ['gst'],
    relatedServiceIds: ['tax-gst-registration', 'tax-gst-return-filing', 'tax-accounting-bookkeeping'],
    relatedArticleIds: ['art-tax-gst-registration', 'art-tax-gst-returns'],
    officialReferences: [
      { label: 'GST Common Portal (gst.gov.in)', url: OFFICIAL_PORTALS.gstPortal.url, authority: 'GSTN / CBIC' },
      { label: 'CBIC GST Portal', url: 'https://www.cbic.gov.in/', authority: 'CBIC' },
    ],
  },
  {
    id: 'guide-pf-epfo',
    slug: 'pf-and-epfo-processes',
    title: 'PF & EPFO Self-Service Process Readiness Checklist',
    categorySlug: 'pf-epfo',
    summary:
      'Essential Member ID, KYC alignment, Date of Exit, and bank proof checklist before executing EPFO transfers, withdrawals, or corrections.',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    generalDocuments: [
      '12-digit UAN plus past & present employer Member IDs',
      'Aadhaar, PAN, and Bank Passbook/Cancelled Cheque with identical spelling and active IFSC',
      'Aadhaar-linked active mobile number capable of receiving UIDAI / EPFO OTPs',
      'Downloaded Member Passbook PDF & Service History dates (Date of Joining & Date of Exit)',
      '10th Board Certificate / Passport / Relieving Letter (only if filing Joint Declaration profile/date corrections)',
    ],
    providerOrEligibilityNotes: [
      'Approval timelines, employer Digital Signature (DSC) routing, and Exempted PF Trust rules vary across establishments and EPFO Regional Offices.',
      'Advance eligibility (Form 31 paragraphs) vs. full settlement (Form 19/10C) depends on service duration, reason, and 2-month non-employment conditions where applicable.',
      'FinAura Capital has NO affiliation with EPFO or the Government of India.',
    ],
    safetyReminder:
      'Strictly NEVER share your UAN password, Aadhaar OTP, or EPFO login OTP with any third party, caller, or form.',
    relatedCalculatorIds: ['epf', 'retirement'],
    relatedServiceIds: [
      'pf-uan-activation',
      'pf-kyc-linking',
      'pf-account-transfer',
      'pf-e-nomination',
    ],
    relatedArticleIds: [
      'art-pf-uan-activation',
      'art-pf-transfer-form13',
      'art-pf-eps-edli-nomination',
    ],
    officialReferences: [
      { label: 'EPFO Unified Member Portal', url: OFFICIAL_PORTALS.epfoMemberPortal.url, authority: 'EPFO' },
      { label: 'EPFO Official Website', url: OFFICIAL_PORTALS.epfoHome.url, authority: 'EPFO' },
    ],
  },
  {
    id: 'guide-retirement-planning',
    slug: 'retirement-planning',
    title: 'Retirement Planning Readiness & Corpus Audit Checklist',
    categorySlug: 'personal-finance',
    summary:
      'Long-term preparation checklist uniting essential monthly living expenses, EPF/PPF/SIP balances, health protection, and post-retirement drawdown hygiene.',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    generalDocuments: [
      'Current monthly household living expenses separated from temporary EMIs/child education costs',
      'Consolidated statements for EPF, PPF, NPS, Mutual Fund CAS, and Fixed Deposits',
      'Independent family Health Insurance + Super Top-Up continuity check beyond employer retirement age',
      'Updated nominations across Bank, Mutual Fund folios, Demat, Insurance, and EPFO UAN',
      'Estimated retirement age, life expectancy horizon, and post-retirement inflation assumptions',
    ],
    providerOrEligibilityNotes: [
      'Annuity/pension payouts under EPS-95 or NPS follow respective statutory rules in force at retirement age.',
      'SWP drawdown rates and debt/equity bucket rebalancing depend on household risk tolerance and ongoing tax slabs.',
      'Mutual fund calculations are mathematical illustrations only; consult a SEBI-registered RIA if seeking a comprehensive paid financial plan.',
    ],
    safetyReminder:
      'Never deploy retirement lump sums into unverified "high monthly return" schemes—verify every entity on SEBI/RBI portals.',
    relatedCalculatorIds: ['retirement', 'swp', 'epf', 'ppf'],
    relatedServiceIds: ['inv-sip', 'inv-swp', 'pf-eps-pension'],
    relatedArticleIds: ['art-plan-retirement', 'art-plan-inflation', 'art-pf-eps-edli-nomination'],
    officialReferences: [
      { label: 'SEBI Retirement Education', url: 'https://investor.sebi.gov.in/', authority: 'SEBI' },
      { label: 'EPFO Official Website', url: OFFICIAL_PORTALS.epfoHome.url, authority: 'EPFO' },
    ],
  },
];

export function searchGuides(
  query = '',
  categorySlug: KnowledgeSubjectCategorySlug | 'all' = 'all'
): GuideChecklist[] {
  const q = query.trim().toLowerCase();
  return GUIDE_CHECKLISTS.filter((g) => {
    if (categorySlug !== 'all' && g.categorySlug !== categorySlug) return false;
    if (!q) return true;
    const haystack = [
      g.title,
      g.summary,
      ...g.generalDocuments,
      ...g.providerOrEligibilityNotes,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
