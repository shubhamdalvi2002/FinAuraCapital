import { CalcType } from '../lib/calculatorMath';
import { ServiceAvailabilityStatus, SITE_CONFIG } from '../config/site';
import { FinancialServiceItem, ServiceVerticalSlug } from './catalogTypes';
import { INVESTMENTS_CATALOG } from './catalog/investmentsCatalog';
import { INSURANCE_CATALOG } from './catalog/insuranceCatalog';
import { BANKING_CATALOG } from './catalog/bankingCatalog';
import { LOANS_CATALOG } from './catalog/loansCatalog';
import { TAXATION_CATALOG } from './catalog/taxationCatalog';
import { PF_EPFO_CATALOG } from './catalog/pfEpfoCatalog';

export type {
  ServiceVerticalSlug,
  ServiceIconName,
  ServiceFAQ,
  OfficialResourceLink,
  FinancialServiceAuthorization,
  FinancialServiceItem,
} from './catalogTypes';

export interface ServiceVertical {
  slug: ServiceVerticalSlug;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  badge: string;
  summary: string;
  highlights: string[];
  checklistTitle: string;
  checklist: string[];
  disclosure: string;
  relatedCalculators: Array<{ tab: CalcType; label: string }>;
  contactServiceValue: string;
  hasNjWealthActions?: boolean;
  assistantPrompt: string;
}

export const SERVICE_CATALOG: FinancialServiceItem[] = [
  ...INVESTMENTS_CATALOG,
  ...INSURANCE_CATALOG,
  ...BANKING_CATALOG,
  ...LOANS_CATALOG,
  ...TAXATION_CATALOG,
  ...PF_EPFO_CATALOG,
];

export const SERVICE_VERTICALS: ServiceVertical[] = [
  {
    slug: 'investments',
    number: '01',
    name: 'Investments',
    shortName: 'Investments',
    tagline: 'Mutual Funds, SIP, Step-up SIP, SWP, STP, ELSS, ETFs, Bonds & Gold',
    badge: 'AMFI ARN-353581 • Regular Plans',
    summary:
      'AMFI-registered Regular Plan mutual fund distribution executed digitally via NJ Wealth (Partner Code 103924) across SIP, Step-up SIP, Lumpsum, SWP, STP, and ELSS—paired with educational guides on Equities, ETFs, Fixed Income, and Digital Gold.',
    highlights: [
      '7 verified Regular Plan MF workflows via NJ Wealth',
      '4 educational guides (Stocks, ETFs, Bonds & Gold)',
      'Riskometer, exit load & horizon alignment',
    ],
    checklistTitle: 'Onboarding Readiness',
    checklist: [
      'PAN Card & Aadhaar (CKYC / KRA verification)',
      'Active bank account & cancelled cheque / bank proof',
      'Nominee details & mobile/email linked to Aadhaar',
      'Clear horizon & understanding of Regular Plan commissions & market risks',
    ],
    disclosure: SITE_CONFIG.serviceAuthorizations.investments.notice,
    relatedCalculators: [
      { tab: 'sip', label: 'SIP Calculator' },
      { tab: 'lumpsum', label: 'Lumpsum Calculator' },
      { tab: 'elss', label: 'ELSS Tax-Saver' },
      { tab: 'swp', label: 'SWP Calculator' },
      { tab: 'stp', label: 'STP Calculator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
      { tab: 'goal', label: 'Goal SIP Estimator' },
    ],
    contactServiceValue: 'Investments — Mutual Funds / SIP / ETFs',
    hasNjWealthActions: true,
    assistantPrompt: 'Which investment service or guide would you like to explore?',
  },
  {
    slug: 'insurance',
    number: '02',
    name: 'Insurance',
    shortName: 'Insurance',
    tagline: 'Health, Term Life, Motor, Personal Accident, Critical Illness & Super Top-up',
    badge: 'Educational Guide • IRDAI Pending',
    summary:
      'Educational protection literacy covering Health, Term Life, Car, Bike, Personal Accident, Critical Illness, and Super Top-up concepts. FinAura Capital does not currently display an IRDAI Broker, Corporate Agent, or POSP registration on this website.',
    highlights: [
      'Coverage concepts & exclusion checklists',
      'Base Health + Super Top-up deductible clarity',
      'Term Life income-replacement awareness',
    ],
    checklistTitle: 'Personal Policy Review Checklist',
    checklist: [
      'Existing personal or employer-provided policy schedules',
      'Dependent family members, ages & disclosure accuracy',
      'Outstanding liabilities & household annual expenses',
      'Insurer/intermediary IRDAI CoR or POSP license verification',
    ],
    disclosure: SITE_CONFIG.serviceAuthorizations.insurance.notice,
    relatedCalculators: [
      { tab: 'goal', label: 'Emergency Goal Estimator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
    ],
    contactServiceValue: 'Insurance — Educational Protection Literacy Query',
    assistantPrompt: 'Which protection literacy guide would you like to read?',
  },
  {
    slug: 'banking',
    number: '03',
    name: 'Banking',
    shortName: 'Banking',
    tagline: 'Savings, Current, Salary Accounts, FD, RD, Credit Cards & NRI Banking',
    badge: 'Educational • Not a Bank/NBFC',
    summary:
      'Educational comparison of household Savings/Salary accounts, business Current accounts, Fixed & Recurring Deposits, Credit Card hygiene, and NRI banking (NRE/NRO/FCNR) rules—so short-term liquidity complements long-term investing.',
    highlights: [
      'FD Laddering, DICGC & TDS literacy',
      'Emergency buffer & SIP mandate hygiene',
      'NRE/NRO FEMA & Credit Utilization guides',
    ],
    checklistTitle: 'Liquidity Readiness Checklist',
    checklist: [
      'Monthly fixed expenses & near-term 1–3 year cash goals',
      'Current savings/FD interest rates & maturity dates',
      'Income tax slab (for FD interest vs. debt fund comparison)',
      'Primary bank KYC & active e-Mandate readiness',
    ],
    disclosure: SITE_CONFIG.serviceAuthorizations.banking.notice,
    relatedCalculators: [
      { tab: 'goal', label: 'Emergency Goal Estimator' },
      { tab: 'swp', label: 'Income Cash-Flow (SWP)' },
    ],
    contactServiceValue: 'Banking — Liquidity & Cash-Flow Literacy',
    assistantPrompt: 'Which banking or liquidity service guide would you like to review?',
  },
  {
    slug: 'loans',
    number: '04',
    name: 'Loans',
    shortName: 'Loans',
    tagline: 'Home, Personal, Auto, Gold, LAP, Business, Term, Education & LAMF Credit',
    badge: 'Credit Readiness • Not a Lender',
    summary:
      'Educational comparison of EMI amortization, RBI Key Fact Statement (KFS) APR verification, prepayment math, secured property/gold/mutual-fund pledges, and MSME/Education credit readiness—without acting as a bank, NBFC, or lender.',
    highlights: [
      'Reducing-balance vs. flat-rate APR clarity',
      'Loan Against Mutual Funds (LAMF) & LAP risks',
      'KFS, LTV & CIBIL credit readiness checklists',
    ],
    checklistTitle: 'Credit Readiness Checklist',
    checklist: [
      'PAN, Aadhaar & current address proof',
      'Last 6 months bank statements & latest Form 16 / 2–3 yrs ITR',
      'Salary slips (salaried) or GST/financials (self-employed)',
      'Lender Key Fact Statement (KFS) & APR verification',
    ],
    disclosure: SITE_CONFIG.serviceAuthorizations.loans.notice,
    relatedCalculators: [
      { tab: 'emi', label: 'Loan EMI Calculator' },
      { tab: 'sip', label: 'SIP vs. Prepayment Model' },
    ],
    contactServiceValue: 'Loans — Credit Readiness & EMI Education',
    assistantPrompt: 'Which loan or credit readiness guide would you like to review?',
  },
  {
    slug: 'taxation-gst-accounting',
    number: '05',
    name: 'Taxation, GST & Accounting',
    shortName: 'Tax, GST & Accounts',
    tagline: 'ITR Prep, GST Registration & Returns, Balance Sheet, P&L, TDS & Capital Gains',
    badge: 'Estimation & Record Prep',
    summary:
      'Educational tax-regime comparisons and structured record-preparation checklists across ITR inputs, GST registration/returns, Balance Sheet & P&L schedules, monthly bookkeeping, TDS, and Mutual Fund Capital Gains—clearly separated from statutory CA or GSTP sign-off.',
    highlights: [
      'Capital Gains CAS & AIS/TIS checklists',
      'Old vs. New Tax Regime Estimator',
      'GSTR-2B, Balance Sheet, P&L & TDS prep guides',
    ],
    checklistTitle: 'Documents Typically Required',
    checklist: [
      'Form 16 / Salary Slips & Form 26AS / AIS summary',
      'Mutual Fund & Stock Capital Gains statements (NJ Wealth / RTA CAS)',
      'Bank interest certificates, 80C / 80D / home loan interest proofs',
      'Sales/Purchase invoices & bank statements (for GST & ledger prep)',
    ],
    disclosure: SITE_CONFIG.serviceAuthorizations.taxation.notice,
    relatedCalculators: [
      { tab: 'tax', label: 'Income Tax Estimator' },
      { tab: 'elss', label: 'ELSS Tax-Saver Calculator' },
    ],
    contactServiceValue: 'Taxation — Tax Estimate & Record Prep',
    assistantPrompt: 'Which taxation, GST, or accounting record-prep guide can I open?',
  },
  {
    slug: 'pf-epfo',
    number: '06',
    name: 'PF & EPFO Services',
    shortName: 'PF & EPFO',
    tagline: 'UAN Activation, KYC, Withdrawals, Form 13 Transfers, Corrections, EPS, EDLI & Passbook',
    badge: 'Independent EPFO Literacy',
    summary:
      'Independent procedural guidance across 13 essential EPFO workflows—UAN activation, Aadhaar/PAN/Bank KYC, Form 31/19 withdrawals, Form 13 & old PF transfers, Name/DOB/Date-of-Exit corrections, EPS pension, EDLI claims, mobile update, e-Nomination, and Passbook reading. Never share UAN passwords or OTPs.',
    highlights: [
      '13 dedicated self-service EPFO portal checklists',
      'Direct links to official epfindia.gov.in portals',
      'Strict No-OTP / No-Password security discipline',
    ],
    checklistTitle: 'Safety & Readiness for EPFO',
    checklist: [
      '12-digit UAN (keep password & Aadhaar/EPFO OTPs strictly private)',
      'PAN, Aadhaar (exact name/DOB spelling) & active Bank Passbook',
      'Previous & current employer Member IDs / Date of Joining & Exit',
      'Official EPFO Passbook PDF (downloaded directly from epfindia.gov.in)',
    ],
    disclosure: SITE_CONFIG.serviceAuthorizations['pf-epfo'].notice,
    relatedCalculators: [
      { tab: 'epf', label: 'EPF Corpus Calculator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
    ],
    contactServiceValue: 'PF & EPFO — Procedural Literacy Query',
    assistantPrompt: 'Which PF or EPFO procedural checklist can I open?',
  },
];

export const getVerticalBySlug = (slug?: string | null): ServiceVertical | undefined =>
  SERVICE_VERTICALS.find((v) => v.slug === slug);

export const getServicesByVertical = (
  verticalSlug: ServiceVerticalSlug
): FinancialServiceItem[] =>
  SERVICE_CATALOG.filter((item) => item.verticalSlug === verticalSlug);

export const getServiceBySlugs = (
  verticalSlug?: string | null,
  serviceSlug?: string | null
): FinancialServiceItem | undefined => {
  if (!verticalSlug || !serviceSlug) return undefined;
  return SERVICE_CATALOG.find(
    (item) => item.verticalSlug === verticalSlug && item.slug === serviceSlug
  );
};

export const getServiceById = (id?: string | null): FinancialServiceItem | undefined => {
  if (!id) return undefined;
  return SERVICE_CATALOG.find((item) => item.id === id);
};

export const findServiceByEnquiryOrName = (
  value?: string | null
): FinancialServiceItem | undefined => {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  return SERVICE_CATALOG.find(
    (item) =>
      item.enquiryValue.toLowerCase() === normalized ||
      item.id.toLowerCase() === normalized ||
      item.slug.toLowerCase() === normalized ||
      item.name.toLowerCase() === normalized
  );
};

export interface ServiceSearchFilters {
  query?: string;
  verticalSlug?: ServiceVerticalSlug | 'all';
  status?: ServiceAvailabilityStatus | 'all';
}

export function searchServices({
  query = '',
  verticalSlug = 'all',
  status = 'all',
}: ServiceSearchFilters = {}): FinancialServiceItem[] {
  const q = query.trim().toLowerCase();

  return SERVICE_CATALOG.filter((item) => {
    if (verticalSlug !== 'all' && item.verticalSlug !== verticalSlug) {
      return false;
    }
    if (status !== 'all' && item.authorization.status !== status) {
      return false;
    }
    if (!q) return true;

    const vertical = getVerticalBySlug(item.verticalSlug);
    const haystack = [
      item.name,
      item.shortDescription,
      item.overview,
      item.authorization.status,
      item.authorization.badgeLabel,
      vertical?.name ?? '',
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}
