import { SITE_CONFIG } from '../../config/site';
import {
  KnowledgeCategoryMeta,
  KnowledgeCategorySlug,
  KnowledgeSubjectCategorySlug,
} from './types';

export const KNOWLEDGE_LAST_REVIEWED = '2026-12-17';

export const KNOWLEDGE_CATEGORIES: ReadonlyArray<KnowledgeCategoryMeta> = [
  {
    slug: 'investments',
    number: '01',
    name: 'Investments',
    shortName: 'Investments',
    description:
      'Mutual fund mechanics, SIP vs lumpsum, Step-up SIP, SWP, STP, ELSS lock-ins, ETFs, expense ratios, NAV, and asset allocation principles.',
    officialAuthority: 'SEBI & AMFI',
    relatedServiceVerticalSlug: 'investments',
    defaultDisclosure: SITE_CONFIG.serviceAuthorizations.investments.notice,
  },
  {
    slug: 'insurance',
    number: '02',
    name: 'Insurance',
    shortName: 'Insurance',
    description:
      'Educational fundamentals of term life, health cover, super top-ups, motor insurance, critical illness, policy exclusions, and claim readiness.',
    officialAuthority: 'IRDAI',
    relatedServiceVerticalSlug: 'insurance',
    defaultDisclosure: SITE_CONFIG.serviceAuthorizations.insurance.notice,
  },
  {
    slug: 'banking',
    number: '03',
    name: 'Banking',
    shortName: 'Banking',
    description:
      'Savings and current accounts, Fixed Deposits, Recurring Deposits, PPF rules, account KYC documentation, DICGC deposit cover, and NRI accounts.',
    officialAuthority: 'RBI & DICGC',
    relatedServiceVerticalSlug: 'banking',
    defaultDisclosure: SITE_CONFIG.serviceAuthorizations.banking.notice,
  },
  {
    slug: 'loans',
    number: '04',
    name: 'Loans and Credit',
    shortName: 'Loans & Credit',
    description:
      'Home, personal, vehicle, education, gold loans, and LAMF; reducing-balance EMI math, CIBIL credit hygiene, Key Fact Statements, and prepayment.',
    officialAuthority: 'RBI Fair Practices & CICs',
    relatedServiceVerticalSlug: 'loans',
    defaultDisclosure: SITE_CONFIG.serviceAuthorizations.loans.notice,
  },
  {
    slug: 'tax-gst-accounting',
    number: '05',
    name: 'Income Tax, GST and Accounting',
    shortName: 'Tax, GST & Accounting',
    description:
      'ITR forms, Old vs New regime slabs, mutual fund capital gains, TDS/26AS/AIS checks, GST registration & returns, and balance sheet fundamentals.',
    officialAuthority: 'Income Tax Dept & CBIC',
    relatedServiceVerticalSlug: 'taxation-gst-accounting',
    defaultDisclosure: SITE_CONFIG.serviceAuthorizations.taxation.notice,
  },
  {
    slug: 'pf-epfo',
    number: '06',
    name: 'PF and EPFO',
    shortName: 'PF & EPFO',
    description:
      'Independent procedural literacy for UAN activation, KYC seeding, Form 31/19 withdrawals, Form 13 transfers, profile corrections, EPS, EDLI, and e-nomination.',
    officialAuthority: 'EPFO Member Guidelines',
    relatedServiceVerticalSlug: 'pf-epfo',
    defaultDisclosure: SITE_CONFIG.serviceAuthorizations['pf-epfo'].notice,
  },
  {
    slug: 'personal-finance',
    number: '07',
    name: 'Personal Finance and Financial Planning',
    shortName: 'Personal Finance',
    description:
      'Practical household budgeting, emergency fund sizing, inflation impact, goal-horizon planning, retirement drawdown awareness, and fraud safety.',
    officialAuthority: 'SEBI / RBI Investor Education',
    defaultDisclosure:
      'Educational literacy only: FinAura Capital is an AMFI Registered Mutual Fund Distributor (ARN-353581) and is not a SEBI Registered Investment Adviser (RIA). Personal planning frameworks shared here are general concepts, not personalized financial plans.',
  },
  {
    slug: 'glossary',
    number: '08',
    name: 'Financial Glossary',
    shortName: 'Financial Glossary',
    description:
      'Searchable A–Z dictionary of 100+ Indian mutual fund, banking, insurance, credit, income tax, GST, and EPFO terms with plain-language examples.',
    isGlossary: true,
    officialAuthority: 'Standard Indian Financial Definitions',
    defaultDisclosure:
      'Glossary definitions are provided for general financial education and clarity. Refer to official SEBI, AMFI, RBI, IRDAI, Income Tax, GST, or EPFO circulars for statutory interpretations.',
  },
];

export const SUBJECT_CATEGORIES: ReadonlyArray<KnowledgeCategoryMeta> =
  KNOWLEDGE_CATEGORIES.filter((c) => !c.isGlossary);

export const SUBJECT_CATEGORY_SLUGS: ReadonlyArray<KnowledgeSubjectCategorySlug> =
  SUBJECT_CATEGORIES.map((c) => c.slug as KnowledgeSubjectCategorySlug);

export function getKnowledgeCategory(
  slug?: string | null
): KnowledgeCategoryMeta | undefined {
  if (!slug) return undefined;
  return KNOWLEDGE_CATEGORIES.find((c) => c.slug === slug);
}
