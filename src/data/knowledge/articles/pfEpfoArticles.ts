import { SITE_CONFIG, OFFICIAL_PORTALS } from '../../../config/site';
import { KnowledgeArticle } from '../types';
import { KNOWLEDGE_LAST_REVIEWED } from '../categories';

const PF_DISC = SITE_CONFIG.serviceAuthorizations['pf-epfo'].notice;

export const PF_EPFO_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-pf-uan-activation',
    slug: 'uan-activation-epfo-portal-guide',
    categorySlug: 'pf-epfo',
    title: 'UAN Activation & First-Time EPFO Unified Member Portal Setup',
    summary:
      'Step-by-step literacy on locating your 12-digit Universal Account Number (UAN), activating login access on epfindia.gov.in, and reading passbooks.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['uan activation', 'epfo portal', 'member passbook', 'aadhaar mobile', 'pf balance'],
    sections: [
      {
        id: 'what-uan-does',
        heading: 'One Universal Account Number Across Employers',
        paragraphs: [
          'The 12-digit Universal Account Number (UAN) acts as a lifetime portable umbrella ID issued by EPFO. Every employer you join creates a separate Member ID linked underneath the same UAN—so employees must provide their existing UAN to new employers instead of generating duplicate UANs.',
        ],
      },
      {
        id: 'activation-prerequisites',
        heading: 'Before Activating on the Unified Member Portal',
        paragraphs: [
          'Activation requires your active UAN (from salary slip or employer), exact name and Date of Birth matching EPFO and Aadhaar records, and your Aadhaar-linked active mobile number for OTP confirmation on unifiedportal-mem.epfindia.gov.in.',
        ],
        bullets: [
          'Passbook Access: New passbooks become viewable shortly after initial activation once synced.',
          'Credential Rule: Never share your UAN password or Aadhaar/EPFO OTPs with any intermediary.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Checking Monthly Contributions in EPFO Passbook',
      scenario:
        'A salaried employee activates their UAN and logs into passbook.epfindia.gov.in to verify monthly deductions.',
      outcome:
        'The passbook clearly displays Employee Share (12% of Basic+DA), Employer EPF Share (balance after 8.33% EPS allocation up to statutory wage cap), and Pension Contribution separately—confirming timely employer deposits.',
      caveat:
        'FinAura Capital is an independent educational portal with zero affiliation with EPFO or the Government of India.',
    },
    keyTakeaways: [
      'Maintain strictly one UAN across your entire career.',
      'Ensure your mobile number is linked to Aadhaar before initiating UAN activation.',
      'Verify passbook credits quarterly rather than waiting until job changes or retirement.',
    ],
    relatedCalculatorIds: ['epf', 'retirement'],
    relatedServiceIds: ['pf-uan-activation', 'pf-passbook-balance', 'pf-mobile-update'],
    relatedArticleIds: [
      'art-pf-kyc-seeding',
      'art-pf-transfer-form13',
      'art-pf-profile-corrections',
    ],
    officialReferences: [
      { label: 'EPFO Unified Member Portal', url: OFFICIAL_PORTALS.epfoMemberPortal.url, authority: 'EPFO' },
      { label: 'EPFO Official Passbook Portal', url: OFFICIAL_PORTALS.epfoPassbook.url, authority: 'EPFO' },
    ],
    regulatoryDisclosure: PF_DISC,
  },
  {
    id: 'art-pf-kyc-seeding',
    slug: 'epfo-aadhaar-pan-bank-kyc-guide',
    categorySlug: 'pf-epfo',
    title: 'Linking Aadhaar, PAN & Bank Account KYC in EPFO Properly',
    summary:
      'Understand why verified Aadhaar, PAN, and IFSC-checked bank KYC are prerequisites for online PF claims, transfers, and lower TDS deductions.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['epfo kyc', 'aadhaar pan linking', 'bank ifsc', 'pf claim rejection'],
    sections: [
      {
        id: 'three-pillars-of-kyc',
        heading: 'Aadhaar, PAN & Bank Account Requirements',
        paragraphs: [
          'Online EPFO claims (Form 31, 19, 10C, and Form 13) require verified KYC seeded against your UAN. Bank account name and active IFSC code must match EPFO member records precisely so electronic settlement transfers do not bounce.',
          'PAN linking avoids higher statutory TDS (such as 30%+ under Section 192A) if taxable PF withdrawal applies before completing 5 years of continuous eligible service.',
        ],
      },
      {
        id: 'employer-approval-flow',
        heading: 'Pending Approval & Bank Merger IFSC Checks',
        paragraphs: [
          'Bank and PAN KYC requests submitted by members typically require digital verification by the current employer (or bank verification for supported banks), whereas Aadhaar demographic verification runs directly against UIDAI OTP/records. Whenever banks merge and IFSC codes update, refresh bank KYC immediately before submitting any claim.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Preventing Claim Rejection After Bank Merger',
      scenario:
        'An employee whose bank merged into a larger PSU bank files an online Form 31 claim using an outdated legacy IFSC stored in 2019.',
      outcome:
        'The claim fails credit verification; updating the current IFSC bank KYC under Manage -> KYC first ensures uninterrupted claim processing.',
      caveat:
        'Always verify employer approval status under "Current Active KYC" vs. "KYC Pending for Approval".',
    },
    keyTakeaways: [
      'Confirm Aadhaar, PAN, and current-IFSC Bank KYC all show "Verified" before applying for withdrawals.',
      'Mismatch in spelling between Aadhaar and bank passbook stalls digital transfers.',
      'Never share bank login credentials or OTPs during KYC updates.',
    ],
    relatedCalculatorIds: ['epf'],
    relatedServiceIds: ['pf-kyc-linking', 'pf-uan-activation', 'pf-online-withdrawal'],
    relatedArticleIds: [
      'art-pf-uan-activation',
      'art-pf-profile-corrections',
      'art-pf-withdrawals',
    ],
    officialReferences: [
      { label: 'EPFO Member Portal (Manage > KYC)', url: OFFICIAL_PORTALS.epfoMemberPortal.url, authority: 'EPFO' },
      { label: 'EPFO Official Instructions', url: OFFICIAL_PORTALS.epfoHome.url, authority: 'EPFO' },
    ],
    regulatoryDisclosure: PF_DISC,
  },
  {
    id: 'art-pf-withdrawals',
    slug: 'pf-withdrawals-form31-form19-rules',
    categorySlug: 'pf-epfo',
    title: 'PF Advances (Form 31) vs. Final Settlement (Form 19 & Form 10C)',
    summary:
      'Compare partial PF advances during active employment against full settlement upon resignation/retirement, plus the 5-year continuous-service tax rule.',
    readingTimeMinutes: 6,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['form 31', 'form 19', 'form 10c', 'pf withdrawal', '5 year rule', 'tds'],
    sections: [
      {
        id: 'advance-vs-final-settlement',
        heading: 'When Form 31 vs. Form 19 Applies',
        paragraphs: [
          'Form 31 allows eligible active employees to request non-refundable partial PF advances for specified statutory grounds (such as medical illness, housing, marriage, or natural calamity) without exiting employment.',
          'Form 19 (full EPF settlement) and Form 10C (EPS pension withdrawal benefit for <10 years eligible service, or Scheme Certificate) apply only after cessation of employment and waiting statutory non-employment periods where applicable—provided the previous employer’s Date of Exit is recorded.',
        ],
      },
      {
        id: 'tax-and-compounding-tradeoff',
        heading: 'Why Premature Full Withdrawals Hurt Retirement Compounding',
        paragraphs: [
          'Withdrawing entire PF balances upon job changes instead of transferring via Form 13 resets tax-exempt continuous-service history and destroys long-term compounding. If total continuous service (combining transferred prior employers) is under 5 years, final EPF settlement above ₹50,000 can attract TDS under Section 192A.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Preserving 5-Year Continuous Service via Form 13',
      scenario:
        'An employee works 3 years at Employer A, switches to Employer B for 2.5 years, and transfers Employer A’s PF into Employer B rather than cashing out.',
      outcome:
        'Combined continuous service reaches 5.5 years—protecting tax-free EPF compounding and uninterrupted EPS pension tenure.',
      caveat:
        'Verify latest EPFO claim eligibility ceilings and Auto-Settlement limits directly on epfindia.gov.in.',
    },
    keyTakeaways: [
      'Use Form 31 only for genuine emergencies; avoid draining retirement PF when changing jobs.',
      'Date of Exit and verified KYC are mandatory prerequisites before submitting Form 19/10C.',
      'Transferred prior employment tenures count toward the 5-year tax-free continuous service rule.',
    ],
    relatedCalculatorIds: ['epf', 'retirement'],
    relatedServiceIds: ['pf-online-withdrawal', 'pf-account-transfer', 'pf-date-of-exit'],
    relatedArticleIds: [
      'art-pf-transfer-form13',
      'art-pf-date-of-exit',
      'art-pf-eps-edli-nomination',
    ],
    officialReferences: [
      { label: 'EPFO Claim & Form Guidelines', url: OFFICIAL_PORTALS.epfoHome.url, authority: 'EPFO' },
    ],
    regulatoryDisclosure: PF_DISC,
  },
  {
    id: 'art-pf-transfer-form13',
    slug: 'pf-account-transfer-form13-guide',
    categorySlug: 'pf-epfo',
    title: 'Transferring Old PF Accounts Online via Form 13 on Job Changes',
    summary:
      'Learn how One Member – One EPF Account (Form 13) merges prior Member IDs into your current employer account while preserving EPS service.',
    readingTimeMinutes: 5,
    difficulty: 'Beginner',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    featured: true,
    keywords: ['form 13', 'pf transfer', 'old pf balance', 'member id', 'job change'],
    sections: [
      {
        id: 'why-transfer-instead-of-close',
        heading: 'Merging Multiple Member IDs Under One UAN',
        paragraphs: [
          'Each employer opens a distinct Member ID linked to your UAN. Leaving old balances un-transferred leaves them in separate ledger buckets (and accounts with zero contributions for 36+ months can encounter inoperative classification rules under EPFO norms). Submitting Online Form 13 ("One Member – One EPF Account") transfers accumulated EPF balance and links pension service history into your active employer Member ID.',
        ],
      },
      {
        id: 'transfer-attestation-steps',
        heading: 'Choosing Previous vs. Present Employer Attestation',
        paragraphs: [
          'On the Member Portal, applicants can authorize transfer attestation through either the Previous Employer or Present Employer (whichever carries an active DSC on EPFO). Ensure Date of Exit is populated on the outgoing Member ID first, and track claim progress under Online Services -> Track Claim Status.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Checking Annexure-K After Form 13 Approval',
      scenario:
        'A professional transfers ₹2,40,000 from Employer A’s Member ID to Employer B via Form 13.',
      outcome:
        'Once settled, the Member Passbook shows "Transfer In" credit on Employer B’s ledger, and Annexure-K records both EPF rupee balance and EPS service duration—which you should download and archive.',
      caveat:
        'Trust/Exempted PF establishments follow slightly different Annexure-K reconciliation steps; confirm with your HR payroll team.',
    },
    keyTakeaways: [
      'Record Date of Exit on old Member IDs before initiating Form 13 transfers.',
      'Download and store Annexure-K PDFs once any Form 13 transfer settles.',
      'EPS pension money does NOT move as cash into EPF; only pension service history merges via Form 13.',
    ],
    relatedCalculatorIds: ['epf', 'retirement'],
    relatedServiceIds: ['pf-account-transfer', 'pf-transfer-old-balance', 'pf-date-of-exit'],
    relatedArticleIds: ['art-pf-uan-activation', 'art-pf-date-of-exit', 'art-pf-withdrawals'],
    officialReferences: [
      { label: 'EPFO Member Portal (Form 13)', url: OFFICIAL_PORTALS.epfoMemberPortal.url, authority: 'EPFO' },
    ],
    regulatoryDisclosure: PF_DISC,
  },
  {
    id: 'art-pf-profile-corrections',
    slug: 'epfo-profile-name-dob-corrections',
    categorySlug: 'pf-epfo',
    title: 'EPFO Profile Corrections: Fixing Name, Date of Birth & Joint Declarations',
    summary:
      'Navigate EPFO’s online Joint Declaration workflow to resolve name spelling mismatches, Date of Birth gaps, and demographic blocks against Aadhaar.',
    readingTimeMinutes: 5,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['joint declaration', 'name correction', 'dob correction', 'epfo profile mismatch'],
    sections: [
      {
        id: 'why-mismatches-stall-claims',
        heading: 'Why Even Minor Name or DOB Differences Block KYC',
        paragraphs: [
          'EPFO cross-verifies Member Profile fields (Name, Date of Birth, Gender) electronically against UIDAI Aadhaar. Even small variations—initials vs. expanded middle names, or a 1-day DOB clerical typo—prevent Aadhaar seeding and online Form 31/19/13 submissions.',
        ],
      },
      {
        id: 'joint-declaration-workflow',
        heading: 'Online Joint Declaration Workflow & Supporting Evidence',
        paragraphs: [
          'Members submit correction requests under Manage -> Modify Basic Details / Joint Declaration on the Member Portal, uploading prescribed documentary proof (such as Aadhaar, Passport, Birth/10th Board Certificate depending on major vs. minor correction per EPFO Joint Declaration SOP). Employer and EPFO field-office approval finalize updates.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Standardizing Initials Against Aadhaar',
      scenario:
        'EPFO displays "R. K. Sharma" while Aadhaar reads "Ramesh Kumar Sharma", blocking Aadhaar KYC seeding.',
      outcome:
        'Submitting an online Joint Declaration attaching Aadhaar and PAN proof aligns EPFO profile spelling to Aadhaar so digital claims unlock.',
      caveat:
        'Corrections exceeding specified DOB difference ranges (e.g., >3 years under SOP guidelines) require additional evidentiary documents and EPFO Regional Office review.',
    },
    keyTakeaways: [
      'Align EPFO Name, DOB, and Gender strictly to your Aadhaar record.',
      'Check Joint Declaration documentary requirements per EPFO’s latest SOP before submitting.',
      'Notify both current HR and EPFO EPFiGMS if an employer has permanently closed.',
    ],
    relatedCalculatorIds: ['epf'],
    relatedServiceIds: ['pf-name-correction', 'pf-dob-correction', 'pf-kyc-linking'],
    relatedArticleIds: ['art-pf-kyc-seeding', 'art-pf-uan-activation', 'art-pf-date-of-exit'],
    officialReferences: [
      { label: 'EPFO Member Portal', url: OFFICIAL_PORTALS.epfoMemberPortal.url, authority: 'EPFO' },
      { label: 'EPFiGMS Official Grievance Portal', url: OFFICIAL_PORTALS.epfoHome.url, authority: 'EPFO' },
    ],
    regulatoryDisclosure: PF_DISC,
  },
  {
    id: 'art-pf-date-of-exit',
    slug: 'epfo-date-of-exit-update-guide',
    categorySlug: 'pf-epfo',
    title: 'Updating Date of Exit in EPFO & Handling Unresponsive Past Employers',
    summary:
      'Learn how employees mark Date of Exit themselves after 2 months of leaving a job, and options if Date of Joining or Exit dates overlap.',
    readingTimeMinutes: 5,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['date of exit', 'mark exit', 'service history', 'overlapping service', 'epfo'],
    sections: [
      {
        id: 'self-service-mark-exit',
        heading: 'Member Self-Service "Mark Exit" After Two Months',
        paragraphs: [
          'Without a Date of Exit recorded on a past Member ID, members cannot file final settlements or certain PF transfers. If an outgoing employer fails to update Date of Exit, EPFO allows members to self-update Date of Exit under Manage -> Mark Exit once at least two months have elapsed after the last employer PF contribution month (using Aadhaar OTP confirmation).',
        ],
      },
      {
        id: 'overlapping-service-dates',
        heading: 'Resolving Overlapping Date of Exit & New Date of Joining',
        paragraphs: [
          'If your previous employer contributed late or marked an exit date overlapping your next job’s joining date, Form 13 transfers or EPS pension calculations often stall until overlapping service periods are clarified with employers and EPFO.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Unlocking Stuck Form 13 After 65 Days',
      scenario:
        'An employee resigned on March 31, joined a new company in April, and discovers in June that the prior HR never updated March’s exit date.',
      outcome:
        'Once two full months pass after the final contribution month, using Manage -> Mark Exit -> select last contribution month updates the exit date immediately so Form 13 can be submitted.',
      caveat:
        'Select accurate exit dates matching relieving letters—incorrect exit dates require formal Joint Declaration reversal later.',
    },
    keyTakeaways: [
      'Self-service Mark Exit unlocks after 2 months from the final EPF contribution month.',
      'Check View -> Service History to spot missing or overlapping joining/exit dates early.',
      'Retain relieving letters and final payslips as proof in case overlapping-date clarification is needed.',
    ],
    relatedCalculatorIds: ['epf'],
    relatedServiceIds: ['pf-date-of-exit', 'pf-account-transfer', 'pf-online-withdrawal'],
    relatedArticleIds: ['art-pf-transfer-form13', 'art-pf-withdrawals', 'art-pf-profile-corrections'],
    officialReferences: [
      { label: 'EPFO Member Portal', url: OFFICIAL_PORTALS.epfoMemberPortal.url, authority: 'EPFO' },
    ],
    regulatoryDisclosure: PF_DISC,
  },
  {
    id: 'art-pf-eps-edli-nomination',
    slug: 'eps-pension-edli-e-nomination-guide',
    categorySlug: 'pf-epfo',
    title: 'EPS-95 Pension, EDLI Life Cover & Mandatory EPFO e-Nomination',
    summary:
      'Understand how the 8.33% EPS pension contribution, EDLI statutory employee insurance, and Aadhaar-signed e-Nomination protect family members.',
    readingTimeMinutes: 6,
    difficulty: 'Intermediate',
    lastVerifiedDate: KNOWLEDGE_LAST_REVIEWED,
    keywords: ['eps pension', 'edli', 'e-nomination', 'form 10d', 'family protection'],
    sections: [
      {
        id: 'eps-and-edli-pillars',
        heading: 'Three Benefits Under One EPF Contribution',
        paragraphs: [
          'Eligible EPF membership actually encompasses three schemes under the EPF & MP Act, 1952: Employees’ Provident Fund (EPF lump-sum savings), Employees’ Pension Scheme 1995 (EPS—funded from 8.33% of employer share up to the statutory wage ceiling, paying monthly pension at 58 after completing 10+ years of aggregate eligible service), and Employees’ Deposit Linked Insurance (EDLI—providing death-in-service life assurance benefit funded strictly by the employer without employee deduction).',
        ],
      },
      {
        id: 'e-nomination-importance',
        heading: 'Why Online e-Nomination Is Essential',
        paragraphs: [
          'Filing digital e-Nomination via Manage -> E-Nomination (e-signed using Aadhaar VID/OTP) updates family/nominee shares for both EPF and EPS cleanly. Active e-Nomination enables faster online death/family claims (Form 20 / 10D / 5IF) without requiring dependents to chase cumbersome physical indemnity paperwork during bereavement.',
        ],
      },
    ],
    illustrativeExample: {
      title: 'Preserving 10-Year EPS Eligibility Across Employers',
      scenario:
        'An employee works 6 years in Company A and 5 years in Company B before switching to independent consulting.',
      outcome:
        'Because Form 13 linked prior service cleanly instead of taking a premature Form 10C cash-out after Company A, total pensionable service reaches 11 years—qualifying for monthly EPS pension upon reaching statutory retirement age.',
      caveat:
        'Verify EPS wage-ceiling thresholds (and statutory changes such as wage-ceiling revisions) directly on epfindia.gov.in.',
    },
    keyTakeaways: [
      'Complete Aadhaar e-Signed e-Nomination for EPF and EPS right after KYC verification.',
      'Leaving EPS service below 10 years generally qualifies only for Form 10C withdrawal benefit or Scheme Certificate.',
      'EDLI provides statutory life assurance during active EPF service paid by the employer.',
    ],
    relatedCalculatorIds: ['epf', 'retirement', 'hlv'],
    relatedServiceIds: ['pf-e-nomination', 'pf-eps-pension', 'pf-edli-claim'],
    relatedArticleIds: ['art-pf-transfer-form13', 'art-pf-withdrawals', 'art-ins-term-life'],
    officialReferences: [
      { label: 'EPFO EPS & EDLI Scheme Rules', url: OFFICIAL_PORTALS.epfoHome.url, authority: 'EPFO' },
      { label: 'EPFO Unified Member Portal', url: OFFICIAL_PORTALS.epfoMemberPortal.url, authority: 'EPFO' },
    ],
    regulatoryDisclosure: PF_DISC,
  },
];
