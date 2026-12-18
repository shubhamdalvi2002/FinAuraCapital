import { SITE_CONFIG, OFFICIAL_PORTALS } from '../../../config/site';
import { KnowledgeArticle } from '../types';
import { KNOWLEDGE_LAST_REVIEWED } from '../categories';

const INS_DISC = SITE_CONFIG.serviceAuthorizations.insurance.notice;

export const INSURANCE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-ins-term-life',
    slug: 'term-life-insurance-fundamentals',
    categorySlug: 'insurance',
    title: 'Term Life Insurance Fundamentals: Pure Protection vs. Bundled Policies',
    summary:
      'Understand why pure term insurance provides high income-replacement cover at transparent cost, and how households evaluate cover adequacy.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['term insurance', 'hlv', 'life cover', 'nominee', 'claim settlement'],
    sections: [
      {
        id: 'what-term-insurance-does',
        heading: 'The Purpose of Pure Term Cover',
        paragraphs: [
          'Term life insurance is a pure risk-protection contract: if the insured breadwinner passes away during the policy term, the nominee receives the Sum Assured. If the policyholder outlives the policy term, standard pure term plans carry no maturity payout.',
          'Separating pure protection (term cover) from wealth accumulation (mutual funds or fixed income) helps households avoid under-insurance caused by high premiums on traditional endowment or money-back policies.',
        ],
      },
      {
        id: 'sizing-protection-needs',
        heading: 'Estimating Income-Replacement Needs (HLV)',
        paragraphs: [
          'Adequate cover depends on replacing household living expenses for dependents, clearing active mortgages or education loans, and funding upcoming family milestones—less existing liquid financial assets and active life policies.',
        ],
        bullets: [
          'Honest medical, occupation, and tobacco disclosures at proposal stage prevent claim repudiation.',
          'Update nominee details and inform family members where policy records are stored.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Gap Analysis Using Human Life Value',
      scenario:
        'A 32-year-old earning ₹12 Lakh/year with ₹8 Lakh annual family expenses, a ₹35 Lakh home loan, and ₹5 Lakh liquid savings plans protection for 25 years.',
      outcome:
        'Replacing expenses plus clearing the ₹35 Lakh liability typically indicates evaluating ₹1.2 Crore to ₹1.5 Crore pure term cover—minus existing employer/personal cover—using the HLV estimator.',
      caveat:
        'Educational illustration only; underwriting eligibility, riders, and premiums vary by insurer.',
    },
    keyTakeaways: [
      'Buy term insurance only if others depend financially on your income or unpaid liabilities exist.',
      'Never withhold pre-existing medical conditions, smoking status, or accurate income figures on proposals.',
      'Verify an insurer or intermediary’s active IRDAI license before buying any contract.',
    ],
    relatedCalculatorIds: ['hlv', 'emergency-fund'],
    relatedServiceIds: ['ins-term-life', 'ins-personal-accident'],
    relatedArticleIds: [
      'art-ins-exclusions-claims',
      'art-ins-terminology',
      'art-ins-health-basics',
    ],
    officialReferences: [
      { label: 'IRDAI Policyholder Education', url: 'https://irdai.gov.in/', authority: 'IRDAI' },
      { label: 'IRDAI Bima Bharosa Portal', url: OFFICIAL_PORTALS.irdaiBimaBharosa.url, authority: 'IRDAI' },
    ],
    regulatoryDisclosure: INS_DISC,
  },
  {
    id: 'art-ins-health-basics',
    slug: 'health-insurance-basics-guide',
    categorySlug: 'insurance',
    title: 'Health Insurance Basics: Sum Insured, Sub-Limits, Co-Pay & Riders',
    summary:
      'Learn how indemnity health insurance protects household savings against rising medical inflation, and what policy clauses impact out-of-pocket bills.',
    readingTimeMinutes: 6,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['health insurance', 'mediclaim', 'copay', 'room rent limit', 'cashless'],
    sections: [
      {
        id: 'indemnity-cover-mechanics',
        heading: 'How Indemnity Health Policies Work',
        paragraphs: [
          'Indemnity health insurance reimburses or settles eligible hospitalization expenses (room charges, surgeon fees, diagnostics, and pre/post-hospitalization bills within policy limits) up to the annual Sum Insured. It prevents medical emergencies from forcing premature liquidation of retirement or goal investments.',
          'While employer-provided group insurance is valuable, relying exclusively on it leaves families vulnerable during job transitions or post-retirement years.',
        ],
      },
      {
        id: 'critical-policy-clauses',
        heading: 'Clauses That Affect Claim Payouts',
        paragraphs: [
          'Two policies with the exact same ₹10 Lakh Sum Insured can pay drastically different claim amounts depending on room-rent caps, disease-wise sub-limits, and mandatory co-payment clauses.',
        ],
        bullets: [
          'Room Rent Sub-Limits: Selecting a higher room category than permitted often triggers proportionate deductions across the entire hospital bill.',
          'Co-Payment: Percentage of every admissible claim the policyholder agrees to pay out-of-pocket.',
          'Cumulative / No-Claim Bonus: Increases base cover in claim-free years subject to policy terms.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Proportionate Deduction Impact',
      scenario:
        'Suppose a policy caps room rent at 1% of Sum Insured (₹5,000/day on a ₹5L plan), and the patient chooses a ₹10,000/day room during a ₹2,00,000 surgery.',
      outcome:
        'Because the room rent chosen is double the allowed limit, non-package medical fees (surgeon, OT, doctor visits) may also face 50% proportionate reduction under standard sub-limit clauses.',
      caveat:
        'Always read the Customer Information Sheet (CIS) and Policy Wordings prescribed by IRDAI.',
    },
    keyTakeaways: [
      'Maintain independent family health cover alongside employer group policies.',
      'Prefer policies without restrictive room-rent sub-limits where budget permits.',
      'Verify network hospital cashless availability in your city before choosing a plan.',
    ],
    relatedCalculatorIds: ['emergency-fund', 'inflation'],
    relatedServiceIds: ['ins-health', 'ins-super-top-up', 'ins-critical-illness'],
    relatedArticleIds: [
      'art-ins-super-top-up',
      'art-ins-exclusions-claims',
      'art-plan-emergency-fund',
    ],
    officialReferences: [
      { label: 'IRDAI Health Insurance Guidelines', url: 'https://irdai.gov.in/', authority: 'IRDAI' },
      { label: 'IRDAI Bima Bharosa Portal', url: OFFICIAL_PORTALS.irdaiBimaBharosa.url, authority: 'IRDAI' },
    ],
    regulatoryDisclosure: INS_DISC,
  },
  {
    id: 'art-ins-super-top-up',
    slug: 'super-top-up-health-insurance-explained',
    categorySlug: 'insurance',
    title: 'Super Top-Up Plans vs. Top-Up Plans: Expanding Medical Cover Efficiently',
    summary:
      'Compare how aggregate-deductible Super Top-Up health policies differ from single-claim Top-Up policies when paired with a base plan.',
    readingTimeMinutes: 5,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['super top up', 'deductible', 'top up plan', 'health cover', 'aggregate'],
    sections: [
      {
        id: 'top-up-vs-super-top-up',
        heading: 'Per-Claim vs. Aggregate Annual Deductible',
        paragraphs: [
          'A standard Top-Up health plan triggers only when a single hospitalization bill exceeds the chosen threshold deductible (for example, ₹5 Lakh). Multiple smaller bills of ₹3 Lakh each in the same year do not qualify.',
          'A Super Top-Up policy, by contrast, sums all admissible medical expenses across the entire policy year. Once cumulative expenses cross the annual deductible, the Super Top-Up covers subsequent eligible bills up to its Sum Insured.',
        ],
      },
      {
        id: 'layering-with-base-policy',
        heading: 'Layering Deductible With a Base or Employer Policy',
        paragraphs: [
          'Many households align the Super Top-Up deductible with an existing ₹5 Lakh personal or employer base cover, letting the base policy absorb bills up to ₹5 Lakh and the Super Top-Up cushion major hospitalizations beyond ₹5 Lakh.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Two Hospitalizations in One Policy Year',
      scenario:
        'A family has a ₹5 Lakh base policy plus a ₹20 Lakh Super Top-Up (with ₹5 Lakh annual deductible). Claim 1 is ₹3.5 Lakh; Claim 2 three months later is ₹4.5 Lakh (total ₹8.0 Lakh).',
      outcome:
        'Base policy pays ₹3.5L on Claim 1 and remaining ₹1.5L on Claim 2 (reaching ₹5L aggregate). The Super Top-Up absorbs the remaining ₹3.0L of Claim 2—whereas a single-claim Top-Up would not trigger since neither bill exceeded ₹5L individually.',
      caveat:
        'Check waiting periods and coordination rules when base and super top-up policies are issued by different insurers.',
    },
    keyTakeaways: [
      'Super Top-Ups evaluate aggregate annual bills; standard Top-Ups evaluate each claim individually.',
      'Aligning the deductible with your base Sum Insured avoids uninsured gaps.',
      'Review pre-existing waiting periods separately on the Super Top-Up policy.',
    ],
    relatedCalculatorIds: ['emergency-fund', 'inflation'],
    relatedServiceIds: ['ins-super-top-up', 'ins-health'],
    relatedArticleIds: ['art-ins-health-basics', 'art-ins-terminology', 'art-ins-exclusions-claims'],
    officialReferences: [
      { label: 'IRDAI Customer Information Resources', url: 'https://irdai.gov.in/', authority: 'IRDAI' },
    ],
    regulatoryDisclosure: INS_DISC,
  },
  {
    id: 'art-ins-motor',
    slug: 'motor-insurance-third-party-own-damage',
    categorySlug: 'insurance',
    title: 'Motor Insurance Fundamentals: Third-Party Liability, IDV & Add-Ons',
    summary:
      'Learn statutory third-party motor requirements under Indian law, Own Damage cover, Insured Declared Value (IDV), No Claim Bonus (NCB), and add-ons.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['motor insurance', 'car insurance', 'bike insurance', 'third party', 'idv', 'ncb'],
    sections: [
      {
        id: 'statutory-third-party',
        heading: 'Mandatory Third-Party Liability vs. Own Damage',
        paragraphs: [
          'Under the Motor Vehicles Act, 1988, operating a car or two-wheeler on Indian public roads requires at least valid Third-Party (TP) liability insurance covering injury, death, or property damage caused to others. TP alone does not pay to repair your own vehicle.',
          'Comprehensive (Package) motor insurance combines statutory Third-Party liability with Own Damage (OD) cover for accidents, theft, fire, and natural calamities.',
        ],
      },
      {
        id: 'idv-ncb-addons',
        heading: 'IDV, No Claim Bonus & Common Add-Ons',
        paragraphs: [
          'Insured Declared Value (IDV) approximates the vehicle’s current market value minus age-based depreciation and sets the maximum claim ceiling for total loss or theft. No Claim Bonus (NCB) rewards claim-free years with discounts on Own Damage renewal premiums.',
        ],
        bullets: [
          'Zero Depreciation Add-On: Waives standard depreciation deductions on replaced plastic/rubber/metal parts.',
          'Engine Protect & Return to Invoice: Optional covers subject to vehicle age and insurer underwriting.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Depreciation Deduction Without Zero-Dep Cover',
      scenario:
        'A 3-year-old car incurs ₹60,000 in bumper, headlight, and fender replacements under a standard Own Damage policy.',
      outcome:
        'Under standard IRDAI motor tariff depreciation rates (up to 50% on plastic/nylon parts), the insurer deducts standard depreciation plus compulsory excess—whereas a valid Zero Depreciation add-on reduces part-depreciation out-of-pocket deductions.',
      caveat:
        'Driving with an invalid license, intoxicated, or after policy lapse invalidates Own Damage claims.',
    },
    keyTakeaways: [
      'Third-Party cover is legally mandatory for road use; Own Damage protects your own vehicle.',
      'Never let motor policies lapse past the NCB retention window or lose accumulated NCB discounts.',
      'Declare accurate IDV rather than artificially under-insuring to shave small premium amounts.',
    ],
    relatedCalculatorIds: ['emi', 'emergency-fund'],
    relatedServiceIds: ['ins-car', 'ins-bike', 'loan-car', 'loan-bike'],
    relatedArticleIds: ['art-ins-terminology', 'art-ins-exclusions-claims', 'art-loan-auto-personal-edu'],
    officialReferences: [
      { label: 'IRDAI Motor Insurance Information', url: 'https://irdai.gov.in/', authority: 'IRDAI' },
    ],
    regulatoryDisclosure: INS_DISC,
  },
  {
    id: 'art-ins-ci-pa',
    slug: 'critical-illness-personal-accident-basics',
    categorySlug: 'insurance',
    title: 'Critical Illness & Personal Accident Cover: Defined-Benefit Protection',
    summary:
      'Discover how fixed lump-sum benefits from Critical Illness and Personal Accident plans complement standard hospitalization indemnity insurance.',
    readingTimeMinutes: 5,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['critical illness', 'personal accident', 'disability', 'lump sum benefit'],
    sections: [
      {
        id: 'defined-benefit-concept',
        heading: 'Indemnity vs. Fixed Benefit Policies',
        paragraphs: [
          'Standard health insurance reimburses actual hospital bills. However, severe medical events or accidental disability often cause months of lost salary, home modifications, or recovery care outside hospitals—costs hospital bills do not reimburse.',
          'Critical Illness (CI) and Personal Accident (PA) policies work as defined-benefit contracts: upon diagnosis of a listed illness (meeting severity and survival-period terms) or accidental disability/death, they pay an agreed lump sum or structured benefit regardless of hospital bill receipts.',
        ],
      },
      {
        id: 'key-exclusions-check',
        heading: 'Checking Definitions, Survival Periods & Disability Tiers',
        paragraphs: [
          'Critical Illness policies cover only specified listed conditions matching clinical policy definitions and commonly impose an initial 90-day waiting period plus a survival period (often 15–30 days post-diagnosis). Personal Accident policies define percentage payouts for Permanent Total Disability (PTD), Permanent Partial Disability (PPD), and Accidental Death.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Complementing Base Health Insurance',
      scenario:
        'A self-employed consultant faces a 4-month recovery period away from work following a listed cardiac event where base health insurance settles hospital charges.',
      outcome:
        'Base mediclaim pays the hospital bill directly, while a fixed-benefit CI payout (if policy definitions and survival periods are satisfied) provides liquidity for household bills and EMIs during recovery.',
      caveat:
        'Check exact listed conditions, survival clauses, and pre-existing exclusions in the insurer brochure.',
    },
    keyTakeaways: [
      'Critical Illness and Personal Accident plans protect income loss alongside base hospitalization cover.',
      'Survival period and exact clinical definitions govern Critical Illness admissibility.',
      'Personal Accident policies do not cover illness; Critical Illness policies vary widely in covered lists.',
    ],
    relatedCalculatorIds: ['hlv', 'emergency-fund'],
    relatedServiceIds: ['ins-critical-illness', 'ins-personal-accident', 'ins-health'],
    relatedArticleIds: ['art-ins-health-basics', 'art-ins-term-life', 'art-ins-exclusions-claims'],
    officialReferences: [
      { label: 'IRDAI Policyholder Protection Portal', url: OFFICIAL_PORTALS.irdaiBimaBharosa.url, authority: 'IRDAI' },
    ],
    regulatoryDisclosure: INS_DISC,
  },
  {
    id: 'art-ins-terminology',
    slug: 'insurance-terminology-glossary-guide',
    categorySlug: 'insurance',
    title: 'Essential Insurance Terminology: Deductible, Moratorium, Portability & Free Look',
    summary:
      'Decode key IRDAI-regulated policy terms—Free-Look Period, Grace Period, Moratorium, Portability, Subrogation, and Cashless Pre-Authorization.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['free look', 'moratorium', 'portability', 'grace period', 'deductible', 'irdai'],
    sections: [
      {
        id: 'policy-rights-terms',
        heading: 'Core Policyholder Rights Under IRDAI Rules',
        paragraphs: [
          'Understanding standard insurance terms protects families during policy review and renewals. The Free-Look Period allows newly issued policyholders to examine terms and cancel within the permitted window if conditions are unacceptable (subject to statutory pro-rata deductions).',
          'Portability allows retail health policyholders to transfer existing policies between insurers without losing accumulated waiting-period credits when initiated strictly within prescribed pre-renewal timelines.',
        ],
        bullets: [
          'Grace Period: Permitted window after renewal due date to pay premium for continuity (claims during grace period remain subject to terms).',
          'Moratorium Period: After specified continuous coverage years under IRDAI rules, non-fraudulent pre-existing omissions become non-contestable for moratorium-covered terms.',
          'Deductible vs. Co-Pay: Deductible is a flat initial threshold borne by the policyholder; co-pay is a percentage share per claim.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Health Insurance Portability Timing',
      scenario:
        'A family holding a retail health policy for 4 continuous years wishes to switch insurers due to better network hospitals before their October 15 renewal.',
      outcome:
        'By submitting a portability request to the new insurer well in advance (typically 45–60 days before renewal per standard guidelines), earned waiting-period credits for the existing Sum Insured transfer subject to underwriting acceptance.',
      caveat:
        'Waiting-period credit carries over only up to the previous Sum Insured; any enhancement triggers fresh waiting periods on the incremental cover.',
    },
    keyTakeaways: [
      'Always inspect policy documents during the Free-Look window immediately after issuance.',
      'Initiate health policy portability ahead of expiry—never wait until renewal day.',
      'Disclose complete health history accurately to safeguard long-term claim continuity.',
    ],
    relatedCalculatorIds: ['hlv', 'emergency-fund'],
    relatedServiceIds: ['ins-health', 'ins-term-life', 'ins-super-top-up'],
    relatedArticleIds: ['art-ins-exclusions-claims', 'art-ins-health-basics', 'art-ins-term-life'],
    officialReferences: [
      { label: 'IRDAI Official Regulations & Circulars', url: 'https://irdai.gov.in/', authority: 'IRDAI' },
    ],
    regulatoryDisclosure: INS_DISC,
  },
  {
    id: 'art-ins-exclusions-claims',
    slug: 'policy-exclusions-waiting-periods-claims',
    categorySlug: 'insurance',
    title: 'Policy Exclusions, Waiting Periods & Avoiding Claim Surprises',
    summary:
      'Review initial 30-day waits, Pre-Existing Disease (PED) periods, permanent exclusions, and clean documentation practices before a claim arises.',
    readingTimeMinutes: 6,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['exclusions', 'waiting period', 'ped', 'claim', 'bima bharosa', 'ombudsman'],
    sections: [
      {
        id: 'standard-waiting-periods',
        heading: 'Three Types of Health Policy Waiting Periods',
        paragraphs: [
          'Most retail health policies carry three standard waiting windows: an initial waiting period (commonly 30 days from inception for non-accidental illnesses), specific-illness waiting periods (often 1–2 years for listed procedures like cataracts or hernia), and Pre-Existing Disease (PED) waiting periods for conditions diagnosed prior to purchase.',
          'Separately, permanent exclusions list scenarios not covered by standard policies unless endorsed—such as self-inflicted injury, cosmetic treatments, or war/nuclear risks.',
        ],
      },
      {
        id: 'claim-hygiene-redressal',
        heading: 'Claim Documentation & Grievance Escalation',
        paragraphs: [
          'Preserve original discharge summaries, itemized hospital bills, diagnostic reports, and payment receipts. For planned hospitalizations, submit cashless pre-authorization requests ahead of admission; for emergencies, notify the insurer/TPA within policy timelines.',
          'If a claim dispute remains unresolved by the insurer’s Grievance Redressal Officer, policyholders can escalate via IRDAI Bima Bharosa or the Insurance Ombudsman.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Accidental vs. Non-Accidental Claim During Day 18',
      scenario:
        'A policyholder purchases a retail health plan on May 1. On May 18, they suffer a road accident fracture requiring hospitalization.',
      outcome:
        'Initial 30-day waiting periods apply to illnesses, whereas genuine accidental injuries are generally covered from Day 1 subject to policy verification and terms.',
      caveat:
        'Verify exact waiting-period clauses and accidental definitions inside your insurer’s policy wording.',
    },
    keyTakeaways: [
      'Waiting periods begin on policy issuance—buying cover earlier while healthy builds waiting-period credits.',
      'Complete, truthful proposal disclosures are the strongest protection against claim rejection.',
      'Use IRDAI Bima Bharosa and Insurance Ombudsman channels for formal claim disputes.',
    ],
    relatedCalculatorIds: ['emergency-fund', 'hlv'],
    relatedServiceIds: ['ins-health', 'ins-term-life', 'ins-personal-accident'],
    relatedArticleIds: ['art-ins-terminology', 'art-ins-health-basics', 'art-ins-term-life'],
    officialReferences: [
      { label: 'IRDAI Bima Bharosa Grievance Portal', url: OFFICIAL_PORTALS.irdaiBimaBharosa.url, authority: 'IRDAI' },
      { label: 'IRDAI Master Guidelines', url: 'https://irdai.gov.in/', authority: 'IRDAI' },
    ],
    regulatoryDisclosure: INS_DISC,
  },
];
