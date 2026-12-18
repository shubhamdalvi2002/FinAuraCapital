import { OFFICIAL_PORTALS, SITE_CONFIG } from '../../config/site';
import { FinancialServiceItem } from '../catalogTypes';

const INSURANCE_DISCLOSURE = SITE_CONFIG.serviceAuthorizations.insurance.notice;

export const INSURANCE_CATALOG: FinancialServiceItem[] = [
  {
    id: 'ins-health',
    name: 'Health Insurance',
    verticalSlug: 'insurance',
    slug: 'health-insurance',
    iconName: 'HeartPulse',
    shortDescription:
      'Educational guide to individual & family floater medical cover—covering waiting periods, room-rent limits, co-pays, and claim cashless networks.',
    overview:
      'Health insurance reimburses or provides cashless settlement for eligible hospitalization, day-care procedures, and pre/post-hospitalization expenses up to the policy sum insured. Understanding policy clauses upfront protects families from unexpected claim deductions or forced mutual fund redemptions during medical emergencies.',
    keyFeatures: [
      'Individual vs. Family Floater sum-insured mechanics explained clearly.',
      'Clarity on cashless hospital networks, pre/post-hospitalization days, and no-claim bonuses.',
      'Guidance on evaluating restoration benefits, room-rent sub-limits, and deductible pairings.',
    ],
    whoMayBenefit: [
      'Individuals relying solely on employer group cover that ceases upon job change or retirement.',
      'Young families protecting household savings against rising private healthcare bills.',
      'Senior parents needing dedicated medical cover separate from younger family floaters.',
    ],
    eligibilityConsiderations: [
      'Entry age, member relationships, and full pre-existing disease disclosures determine underwriting.',
      'IRDAI-mandated waiting periods apply (initial 30-day wait, specific illness wait, and PED wait).',
      'Always purchase and bind policies strictly through IRDAI-licensed insurers or authorized intermediaries.',
    ],
    requiredDocuments: [
      'Proposer KYC (PAN, Aadhaar) and age proof for all insured family members.',
      'Accurate medical history, ongoing medications, and past hospitalization/discharge summaries.',
      'Existing employer or personal policy copies if evaluating portability under IRDAI norms.',
    ],
    processSteps: [
      'Audit current hospital costs in your city alongside any employer group cover limits.',
      'Compare base indemnity policy wordings—checking room-rent caps, co-payments, and disease sub-limits.',
      'Disclose every health condition honestly during proposal submission with an IRDAI-licensed insurer/intermediary.',
      'Retain policy schedule, health card, and cashless TPA helpline details accessible for family members.',
    ],
    exclusionsOrRisks: [
      'Initial 30-day waiting period (except accidents), specific-illness waiting periods, and pre-existing disease waiting periods.',
      'Non-medical consumables, cosmetic procedures, self-inflicted injuries, and non-disclosed conditions are typically excluded.',
      'FinAura Capital does NOT hold an active verified IRDAI registration on this website and does not sell policies or settle claims.',
    ],
    faqs: [
      {
        question: 'Does FinAura Capital issue health insurance policies or settle claims?',
        answer:
          'No. FinAura Capital currently shares educational health protection awareness only while IRDAI Broker/Corporate Agent/POSP verification is pending. Policies and claims are handled solely by IRDAI-licensed insurers.',
      },
      {
        question: 'Why is employer group health insurance often insufficient alone?',
        answer:
          'Employer cover ends when you change jobs or retire, and buying a personal policy at age 50+ carries higher premiums and pre-existing waiting periods.',
      },
    ],
    relatedServiceIds: ['ins-super-top-up', 'ins-critical-illness', 'ins-personal-accident'],
    relatedCalculators: [
      { tab: 'emergency-fund', label: 'Emergency Fund Calculator' },
      { tab: 'inflation', label: 'Medical Inflation Estimator' },
      { tab: 'tax', label: 'Sec 80D Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.irdaiBimaBharosa],
    disclosure: INSURANCE_DISCLOSURE,
    enquiryValue: 'Insurance — Health Insurance (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I would like educational clarity on Health Insurance policy terms.',
    keywords: ['health insurance', 'mediclaim', 'family floater', 'cashless', 'room rent', '80d'],
    seo: {
      title: 'Health Insurance Concepts & Policy Guide | FinAura Capital',
      description:
        'Understand individual & family floater Health Insurance—waiting periods, room-rent limits, exclusions, and document checklists. Educational awareness only.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (IRDAI Pending)',
      providerScope: 'Educational Protection Awareness Only — Not an IRDAI Intermediary',
      pendingOwnerAction: 'Provide verified IRDAI Broker / Corporate Agent / POSP license to enable advisory/sales.',
    },
  },
  {
    id: 'ins-term-life',
    name: 'Term Life Insurance',
    verticalSlug: 'insurance',
    slug: 'term-life-insurance',
    iconName: 'ShieldCheck',
    shortDescription:
      'Educational framework on pure-protection term cover—income replacement, policy tenure, claim honesty, and why pure cover separates from investing.',
    overview:
      'Term Life Insurance provides a lump-sum payout (or staggered income benefit) to your nominees if the life insured passes away during the policy term. Because it has no investment/maturity component in standard pure term plans, cover amounts relative to annual premium are substantially higher than bundled endowment or ULIP products.',
    keyFeatures: [
      'Pure death-benefit risk protection without mixing insurance and market returns.',
      'Clarifies Sum Assured estimation relative to dependent expenses, loans, and existing investments.',
      'Explains policy tenure (typically up to planned retirement age) and Married Women’s Property (MWP) Act option awareness.',
    ],
    whoMayBenefit: [
      'Primary household earners supporting spouses, children, or dependent parents.',
      'Borrowers carrying sizeable home, business, or education loans.',
    ],
    eligibilityConsiderations: [
      'Income proof, occupation risk classification, and medical underwriting govern maximum Sum Assured.',
      'Strict Section 45 Insurance Act accuracy—never omit smoking, alcohol, medical history, or existing policies.',
    ],
    requiredDocuments: [
      'PAN, Aadhaar, photograph, and latest 3 months salary slips / Form 16 / 3 years ITR.',
      'Details of existing life policies and medical check-up reports when requested by insurer.',
      'Accurate nominee identity details.',
    ],
    processSteps: [
      'Estimate financial liabilities plus 10–15x annual household expense need minus existing liquid assets.',
      'Review claim settlement ratio, solvency ratio, and pure-term policy wordings from IRDAI-licensed insurers.',
      'Complete medical tests and disclose all lifestyle/health facts truthfully on the proposal form.',
      'Inform nominees where the e-Insurance / policy document and claim contacts are stored.',
    ],
    exclusionsOrRisks: [
      'Standard 12-month suicide clause exclusion applies per IRDAI norms.',
      'Non-disclosure or misrepresentation of tobacco use, income, or medical history can lead to claim repudiation.',
      'Standard pure term plans pay zero survival benefit upon outliving the policy tenure.',
    ],
    faqs: [
      {
        question: 'Can FinAura Capital sell term insurance directly on this website?',
        answer:
          'No. FinAura Capital currently does not display a verified IRDAI license on this site and provides educational guidance only. Purchase policies directly from IRDAI-licensed life insurers or authorized intermediaries.',
      },
      {
        question: 'Should term life cover extend till age 85 or retirement age?',
        answer:
          'Conceptually, term cover is most impactful during earning years when dependents rely on your active income and before sufficient retirement assets are built.',
      },
    ],
    relatedServiceIds: ['ins-health', 'ins-personal-accident', 'ins-critical-illness'],
    relatedCalculators: [
      { tab: 'hlv', label: 'Human Life Value (HLV) Calculator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
      { tab: 'tax', label: 'Sec 80C Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.irdaiBimaBharosa],
    disclosure: INSURANCE_DISCLOSURE,
    enquiryValue: 'Insurance — Term Life Insurance (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I have an educational question about Term Life Insurance concepts.',
    keywords: ['term life insurance', 'term plan', 'pure protection', 'nominee', 'mwp act'],
    seo: {
      title: 'Term Life Insurance Concepts & Checklist | FinAura Capital',
      description:
        'Educational guide to pure Term Life Insurance—income replacement math, disclosure rules, exclusions, and checklists. Not an IRDAI broker.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (IRDAI Pending)',
      providerScope: 'Educational Protection Awareness Only',
      pendingOwnerAction: 'Pending verified IRDAI Broker / Corporate Agent / POSP license confirmation.',
    },
  },
  {
    id: 'ins-car',
    name: 'Car Insurance',
    verticalSlug: 'insurance',
    slug: 'car-insurance',
    iconName: 'Car',
    shortDescription:
      'Educational overview of mandatory Third-Party Motor cover vs. Comprehensive Own-Damage policies, IDV, NCB, and add-ons.',
    overview:
      'Under India’s Motor Vehicles Act, third-party liability insurance is mandatory for every registered private or commercial car. Comprehensive car policies additionally protect your own vehicle against accidents, theft, fire, and natural calamities—subject to Insured Declared Value (IDV), deductibles, and add-on riders.',
    keyFeatures: [
      'Distinguishes statutory Third-Party Liability from Comprehensive Own-Damage (OD) cover.',
      'Explains IDV calculation, No Claim Bonus (NCB) preservation, and voluntary deductibles.',
      'Clarifies useful add-ons: Zero Depreciation, Engine Protect, Return to Invoice, and Roadside Assistance.',
    ],
    whoMayBenefit: [
      'New and used passenger car owners reviewing renewal quotes and add-on relevance.',
      'Vehicle owners transferring NCB from a sold vehicle to a newly purchased car.',
    ],
    eligibilityConsiderations: [
      'Valid RC Book, previous policy copy (for continuity & NCB check), and PUC compliance.',
      'Commercial use of a private-registered vehicle violates policy terms.',
    ],
    requiredDocuments: [
      'Registration Certificate (RC) and owner KYC.',
      'Previous year insurance policy copy and NCB declaration.',
      'Vehicle inspection photos (mandatory when renewing a lapsed own-damage policy).',
    ],
    processSteps: [
      'Check vehicle market valuation to confirm realistic IDV rather than cutting IDV artificially.',
      'Compare standard depreciation deductions vs. Zero-Depreciation add-ons for newer cars.',
      'Verify NCB percentage and renew before expiry directly with an IRDAI-licensed motor insurer.',
    ],
    exclusionsOrRisks: [
      'Driving without a valid driving license, under intoxication, or outside geographical limits voids own-damage claims.',
      'Regular wear and tear, mechanical breakdown, and consequential engine damage without add-on cover are excluded.',
    ],
    faqs: [
      {
        question: 'Does a Zero-Depreciation add-on cover everything?',
        answer:
          'No. Even Zero-Depreciation excludes standard compulsory deductibles, mechanical failures, tyres/tubes (usually 50% unless specific add-on), and illegal/DUI driving.',
      },
    ],
    relatedServiceIds: ['ins-bike', 'ins-personal-accident'],
    relatedCalculators: [{ tab: 'emi', label: 'Car Loan EMI Calculator' }],
    officialResources: [OFFICIAL_PORTALS.irdaiBimaBharosa],
    disclosure: INSURANCE_DISCLOSURE,
    enquiryValue: 'Insurance — Car Insurance (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to understand Car Insurance IDV, NCB, and add-ons.',
    keywords: ['car insurance', 'motor insurance', 'idv', 'ncb', 'zero depreciation', 'third party'],
    seo: {
      title: 'Car Insurance Guide — IDV, NCB & Add-Ons | FinAura Capital',
      description:
        'Educational guide on Third-Party vs Comprehensive Car Insurance, IDV, Zero-Depreciation, exclusions, and documents.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (IRDAI Pending)',
      providerScope: 'Educational Motor Coverage Literacy Only',
    },
  },
  {
    id: 'ins-bike',
    name: 'Bike Insurance',
    verticalSlug: 'insurance',
    slug: 'bike-insurance',
    iconName: 'Bike',
    shortDescription:
      'Educational guide to two-wheeler Third-Party statutory cover, Owner-Driver PA cover, and Comprehensive own-damage renewals.',
    overview:
      'Two-wheeler insurance fulfills statutory Motor Vehicles Act requirements via Third-Party Liability cover and optionally protects your motorcycle or scooter against theft, collision, fire, or flood via Comprehensive Own-Damage plans—plus mandatory Personal Accident (PA) Owner-Driver protection unless already held separately.',
    keyFeatures: [
      'Clarity on multi-year Third-Party bundles vs. annual Own-Damage renewals.',
      'Explains Owner-Driver Personal Accident (PA) rule (₹15 lakh statutory PA cover).',
      'Explains pillion rider PA option, Zero-Dep add-on, and NCB retention.',
    ],
    whoMayBenefit: [
      'Daily commuters and two-wheeler owners keeping statutory compliance and theft protection active.',
    ],
    eligibilityConsiderations: [
      'Valid two-wheeler RC, active two-wheeler license, and timely renewal to avoid inspection breaks.',
    ],
    requiredDocuments: [
      'Two-wheeler RC details and previous policy number.',
      'Owner KYC and valid PUC certificate.',
    ],
    processSteps: [
      'Verify whether existing multi-year TP policy still has valid years before buying standalone OD cover.',
      'Confirm IDV, NCB discount, and PA Owner-Driver status.',
      'Renew before expiry with an IRDAI-licensed insurer to avoid lapsed-policy delays.',
    ],
    exclusionsOrRisks: [
      'Riding without a valid two-wheeler license, helmet/traffic breaches, or racing/commercial delivery on private RC can void claims.',
      'Consequential electrical/engine failure and normal ageing wear are excluded.',
    ],
    faqs: [
      {
        question: 'Why does the insurer ask about existing Personal Accident cover during bike renewal?',
        answer:
          'Under IRDAI guidelines, if you already hold a standalone ₹15 lakh CPA Owner-Driver policy, you need not buy duplicate CPA on every vehicle.',
      },
    ],
    relatedServiceIds: ['ins-car', 'ins-personal-accident'],
    relatedCalculators: [{ tab: 'emi', label: 'Two-Wheeler EMI Model' }],
    officialResources: [OFFICIAL_PORTALS.irdaiBimaBharosa],
    disclosure: INSURANCE_DISCLOSURE,
    enquiryValue: 'Insurance — Bike Insurance (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I have a question regarding Bike Insurance terminology and renewals.',
    keywords: ['bike insurance', 'two wheeler insurance', 'scooter insurance', 'cpa', 'ncb'],
    seo: {
      title: 'Bike & Two-Wheeler Insurance Concepts | FinAura Capital',
      description:
        'Understand Third-Party, Standalone Own-Damage, CPA Owner-Driver rules, and exclusions in Bike Insurance. Educational info only.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (IRDAI Pending)',
      providerScope: 'Educational Two-Wheeler Protection Literacy Only',
    },
  },
  {
    id: 'ins-personal-accident',
    name: 'Personal Accident Insurance',
    verticalSlug: 'insurance',
    slug: 'personal-accident-insurance',
    iconName: 'ShieldAlert',
    shortDescription:
      'Educational overview of accidental death, permanent total/partial disability, and temporary disability income-replacement cover.',
    overview:
      'Personal Accident (PA) Insurance provides fixed lump-sum or weekly compensation strictly arising from bodily injuries caused solely by external, violent, and visible accidents. Unlike standard health insurance that pays hospital bills or term life that triggers only upon death, PA policies specifically cover disability scenarios where earning capacity stops.',
    keyFeatures: [
      'Covers Accidental Death (AD), Permanent Total Disability (PTD), and Permanent Partial Disability (PPD) benefit tables.',
      'Optional Temporary Total Disability (TTD) weekly payout during recovery from fractures or accidental confinement.',
      'Worldwide 24x7 accident definition (subject to specific hazardous occupation/sport exclusions).',
    ],
    whoMayBenefit: [
      'Daily commuters, field professionals, self-employed earners, and breadwinners needing disability income cover.',
    ],
    eligibilityConsiderations: [
      'Sum insured limits are typically capped as a multiple of verified annual earned income.',
      'Occupation class affects underwriting (office vs. industrial/manual risk roles).',
    ],
    requiredDocuments: [
      'Identity & address KYC, income proof (ITR / salary slips) for higher disability multiples.',
      'Accurate occupation disclosure and nominee details.',
    ],
    processSteps: [
      'Check whether PTD/PPD disability schedules and TTD weekly limits match your living expenses.',
      'Distinguish comprehensive standalone PA cover from limited motor-only CPA policies.',
      'Review claim documentation rules (FIR/MLC, medical disability certificates) in the insurer policy wording.',
    ],
    exclusionsOrRisks: [
      'Natural illness or non-accidental disease deaths are NOT covered under Personal Accident policies.',
      'Self-harm, intoxication/DUI accidents, war, and adventure/professional sports are typically excluded.',
    ],
    faqs: [
      {
        question: 'If I already have Term Life and Health Insurance, why do people read about PA cover?',
        answer:
          'Term Life pays only on death and Health Insurance pays hospital bills; neither replaces lost monthly salary if an accident causes permanent disability.',
      },
    ],
    relatedServiceIds: ['ins-term-life', 'ins-health', 'ins-critical-illness'],
    relatedCalculators: [
      { tab: 'emergency-fund', label: 'Emergency Fund Calculator' },
      { tab: 'hlv', label: 'Human Life Value (HLV) Calculator' },
    ],
    officialResources: [OFFICIAL_PORTALS.irdaiBimaBharosa],
    disclosure: INSURANCE_DISCLOSURE,
    enquiryValue: 'Insurance — Personal Accident Insurance (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to learn about Personal Accident disability coverage concepts.',
    keywords: ['personal accident', 'disability insurance', 'ptd', 'ppd', 'ttd', 'accidental cover'],
    seo: {
      title: 'Personal Accident Insurance Concepts | FinAura Capital',
      description:
        'Educational breakdown of Personal Accident insurance—PTD, PPD, TTD weekly disability benefits, exclusions, and claim readiness.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (IRDAI Pending)',
      providerScope: 'Educational Disability Risk Literacy Only',
    },
  },
  {
    id: 'ins-critical-illness',
    name: 'Critical Illness Insurance',
    verticalSlug: 'insurance',
    slug: 'critical-illness-insurance',
    iconName: 'Activity',
    shortDescription:
      'Learn how fixed-benefit lump-sum Critical Illness plans complement hospital indemnity health insurance during severe diagnoses.',
    overview:
      'Critical Illness (CI) insurance pays a pre-agreed lump sum upon diagnosis of specified severe conditions (such as major heart attack, stroke, cancer of specified severity, or kidney failure) surviving the survival period—regardless of actual hospital bill amounts. This lump sum helps meet income loss, EMI obligations, or specialized non-hospital recovery expenses.',
    keyFeatures: [
      'Lump-sum fixed-benefit payout independent of indemnity hospital reimbursement.',
      'Helps bridge temporary income loss, home recovery costs, or EMI servicing during extended treatment.',
      'Clarifies difference between standalone CI plans and CI riders attached to Term/Health policies.',
    ],
    whoMayBenefit: [
      'Self-employed professionals without paid extended medical leave.',
      'Earners with ongoing EMIs or family history considerations seeking supplementary protection awareness.',
    ],
    eligibilityConsiderations: [
      'Check exact clinical definitions, initial 90-day waiting period, and 30-day survival period clauses.',
      'Never substitute Critical Illness cover for core hospitalization indemnity health insurance.',
    ],
    requiredDocuments: [
      'PAN, Aadhaar KYC, income records, and truthful medical/family health history disclosures.',
    ],
    processSteps: [
      'Ensure comprehensive base Health Insurance and Term Life cover are prioritized first.',
      'Inspect the exact list of covered conditions and severity definitions in the insurer wording.',
      'Verify survival period and benefit payout rules (single lump sum vs. staged cancer/cardiac payout).',
    ],
    exclusionsOrRisks: [
      'Initial waiting period (commonly 90 days) and survival period (commonly 15–30 days post-diagnosis) apply strictly.',
      'Early-stage / minor conditions not meeting policy clinical severity definitions are excluded unless staged cover applies.',
    ],
    faqs: [
      {
        question: 'Does Critical Illness cover replace regular Health Insurance?',
        answer:
          'No. Regular Health Insurance covers day-to-day hospitalization across hundreds of ailments, whereas Critical Illness triggers only for listed severe diagnoses.',
      },
    ],
    relatedServiceIds: ['ins-health', 'ins-super-top-up', 'ins-term-life'],
    relatedCalculators: [
      { tab: 'emergency-fund', label: 'Emergency Fund Calculator' },
      { tab: 'inflation', label: 'Medical Inflation Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.irdaiBimaBharosa],
    disclosure: INSURANCE_DISCLOSURE,
    enquiryValue: 'Insurance — Critical Illness Insurance (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to learn how Critical Illness fixed-benefit cover differs from Mediclaim.',
    keywords: ['critical illness', 'fixed benefit', 'cancer cover', 'survival period', 'health rider'],
    seo: {
      title: 'Critical Illness Insurance Explained | FinAura Capital',
      description:
        'Learn how fixed-benefit Critical Illness cover complements base Health Insurance—waiting periods, survival clauses, and exclusions.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (IRDAI Pending)',
      providerScope: 'Educational Protection Awareness Only',
    },
  },
  {
    id: 'ins-super-top-up',
    name: 'Super Top-up Health Insurance',
    verticalSlug: 'insurance',
    slug: 'super-top-up-health-insurance',
    iconName: 'PlusCircle',
    shortDescription:
      'Educational comparison of aggregate deductible Super Top-Up plans vs. per-claim Top-Up plans for higher catastrophic medical cover.',
    overview:
      'A Super Top-Up health policy activates once cumulative eligible medical bills within a single policy year cross an agreed deductible threshold. Unlike a basic Top-Up (which applies the deductible to each individual claim separately), a Super Top-Up aggregates multiple hospitalizations in the same policy year—making it a cost-conscious way to structure high catastrophic protection alongside a base health policy.',
    keyFeatures: [
      'Aggregate annual deductible math explained clearly against per-claim standard Top-Up policies.',
      'Works seamlessly above an employer base policy, personal base policy, or self-funded emergency reserve.',
      'Helps boost total annual hospitalization ceiling without multiplying base-policy premiums proportionally.',
    ],
    whoMayBenefit: [
      'Families holding a ₹5L–₹10L base policy wanting higher ₹25L–₹50L+ catastrophic hospitalization buffer.',
      'Employees supplementing employer medical cover with personal continuity.',
    ],
    eligibilityConsiderations: [
      'Select deductible cleanly at or slightly below your existing base sum insured.',
      'Check room-rent rules and waiting periods on the Super Top-Up independently (ideally align with the same insurer for smoother cashless coordination).',
    ],
    requiredDocuments: [
      'Base/employer policy details, KYC of insured members, and honest health disclosures.',
    ],
    processSteps: [
      'Compare base sum insured and emergency fund against high-cost metro hospitalization scenarios.',
      'Verify whether the policy is an aggregate Super Top-Up (not per-claim Top-Up).',
      'Review waiting periods and room-rent restrictions with an IRDAI-licensed insurer before purchase.',
    ],
    exclusionsOrRisks: [
      'Expenses below the annual deductible are NOT paid by the Super Top-Up policy.',
      'Standard health waiting periods and non-payable consumables exclusions still apply.',
    ],
    faqs: [
      {
        question: 'What is the main difference between Top-Up and Super Top-Up?',
        answer:
          'A standard Top-Up checks the deductible per single claim, whereas a Super Top-Up adds together all eligible hospitalization bills across the whole policy year.',
      },
    ],
    relatedServiceIds: ['ins-health', 'ins-critical-illness', 'bank-savings-account'],
    relatedCalculators: [
      { tab: 'emergency-fund', label: 'Emergency Fund Calculator' },
      { tab: 'inflation', label: 'Medical Inflation Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.irdaiBimaBharosa],
    disclosure: INSURANCE_DISCLOSURE,
    enquiryValue: 'Insurance — Super Top-up Health Insurance (Educational Literacy)',
    whatsappText: 'Hi FinAura Capital! I want to understand how Super Top-up Health Insurance deductibles work.',
    keywords: ['super top up', 'health top up', 'deductible', 'catastrophic medical cover'],
    seo: {
      title: 'Super Top-up Health Insurance Explained | FinAura Capital',
      description:
        'Learn how aggregate-deductible Super Top-Up health policies compare with regular Top-Ups, base cover alignment, and exclusions.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (IRDAI Pending)',
      providerScope: 'Educational Protection Awareness Only',
    },
  },
];
