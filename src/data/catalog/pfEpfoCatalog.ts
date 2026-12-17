import { OFFICIAL_PORTALS, SITE_CONFIG } from '../../config/site';
import { FinancialServiceItem } from '../catalogTypes';

const EPFO_DISCLOSURE = SITE_CONFIG.serviceAuthorizations['pf-epfo'].notice;
const EPFO_OFFICIAL_LINKS = [
  OFFICIAL_PORTALS.epfoHome,
  OFFICIAL_PORTALS.epfoMemberPortal,
  OFFICIAL_PORTALS.epfoPassbook,
];

export const PF_EPFO_CATALOG: FinancialServiceItem[] = [
  {
    id: 'pf-uan-activation',
    name: 'UAN Activation',
    verticalSlug: 'pf-epfo',
    slug: 'uan-activation',
    iconName: 'KeyRound',
    shortDescription:
      'Independent step-by-step literacy on activating your 12-digit Universal Account Number directly on the official EPFO Member Portal.',
    overview:
      'Your Universal Account Number (UAN) is a 12-digit permanent identifier allotted by EPFO across employers. Activating your UAN on the official EPFO Unified Member Portal enables online passbook access, KYC seeding, Form 13 transfers, e-Nomination, and claim tracking. You should always activate UAN personally using your own Aadhaar-linked mobile number.',
    keyFeatures: [
      'Walkthrough of official self-service activation steps on unifiedportal-mem.epfindia.gov.in.',
      'Clarifies how Aadhaar-linked mobile OTP authentication works during first-time activation.',
      'Strong security reminder: never share UAN password or Aadhaar OTP with any intermediary.',
    ],
    whoMayBenefit: [
      'First-time salaried employees whose salary slip shows a UAN they have never logged into.',
      'Workers verifying whether Aadhaar/PAN records align prior to initiating transfers or withdrawals.',
    ],
    eligibilityConsiderations: [
      'Requires an allotted UAN (visible on salary slip or employer HR portal), matching Aadhaar number, Date of Birth, and active Aadhaar-linked mobile number.',
      'FinAura Capital is an independent educational guide with zero affiliation with EPFO or the Government of India.',
    ],
    requiredDocuments: [
      'Keep ready privately for self-entry on the official EPFO portal ONLY: 12-digit UAN, Aadhaar number, exact name & DOB per EPFO records, and Aadhaar-linked mobile.',
    ],
    processSteps: [
      'Visit the official EPFO Unified Member Portal and click "Activate UAN" under Important Links.',
      'Enter UAN, Aadhaar, Name, Date of Birth, and Aadhaar-linked Mobile Number personally.',
      'Validate the Aadhaar OTP directly on the EPFO page and set a strong private password via SMS.',
    ],
    exclusionsOrRisks: [
      'Never submit UAN passwords, Aadhaar OTPs, or Aadhaar copies on website forms, WhatsApp, or unverified third parties.',
      'Name or Date of Birth mismatches between Aadhaar and employer EPFO records will block activation until corrected via Joint Declaration.',
    ],
    faqs: [
      {
        question: 'Does FinAura Capital log into my EPFO portal on my behalf?',
        answer:
          'No. For your security, you must always perform UAN activation, password creation, and OTP verification personally on epfindia.gov.in. We only share procedural checklists and calculators.',
      },
    ],
    relatedServiceIds: ['pf-kyc-linking', 'pf-passbook-balance', 'pf-name-correction'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Corpus Calculator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — UAN Activation Guidance',
    whatsappText: 'Hi FinAura Capital! I have a procedural question about UAN Activation steps on the official EPFO portal.',
    keywords: ['uan activation', 'epfo uan', 'activate uan', 'unified member portal'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPFO UAN Activation Guide | FinAura Capital',
      description:
        'Independent step-by-step literacy on activating your UAN safely on official EPFO Member Portal without sharing passwords or OTPs.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-kyc-linking',
    name: 'Aadhaar, PAN and Bank KYC Linking and Approval Assistance',
    verticalSlug: 'pf-epfo',
    slug: 'aadhaar-pan-bank-kyc-linking',
    iconName: 'Fingerprint',
    shortDescription:
      'Procedural checklist for seeding Aadhaar, PAN, and Bank IFSC under UAN Manage -> KYC and understanding employer/UIDAI verification stages.',
    overview:
      'Online PF claims, Form 13 transfers, and tax-free threshold checks require valid Aadhaar, PAN, and active Bank Account (with exact IFSC) verified in EPFO KYC. Understanding the difference between Aadhaar UIDAI auto-verification and Bank/PAN digital-signature (DSC) approval prevents months of pending KYC frustration.',
    keyFeatures: [
      'Explains Manage -> KYC workflow on the official EPFO Unified Member Portal.',
      'Clarifies why Bank Account KYC requires name-match + employer/bank verification and why PAN seeding prevents 34.6% maximum TDS on early taxable withdrawals.',
      'Checklist for spotting common IFSC or bank-merger mismatches (e.g., old Syndicate/Andhra/Corporation Bank IFSCs).',
    ],
    whoMayBenefit: [
      'Employees preparing UAN KYC cleanly prior to job resignation or PF transfer.',
      'Workers facing "KYC Pending for Approval" notifications on the EPFO portal.',
    ],
    eligibilityConsiderations: [
      'Exact spelling of Name, Date of Birth, and Gender must align across UAN profile, Aadhaar, PAN, and Bank records.',
      'Employer Digital Signature Certificate (DSC) or bank verification rules govern approval timelines.',
    ],
    requiredDocuments: [
      'Self-check privately before entering on official EPFO portal: Aadhaar card, PAN card, and active Bank Passbook / cancelled cheque with updated IFSC.',
    ],
    processSteps: [
      'Log in personally to the official EPFO Member Portal -> Manage -> KYC.',
      'Add Bank Account + IFSC and PAN directly; verify Aadhaar status under Verified KYC.',
      'Follow up with your current employer HR/payroll team if Bank/PAN KYC shows "Pending with Employer for Digital Signing".',
    ],
    exclusionsOrRisks: [
      'FinAura Capital cannot approve employer DSCs or override EPFO/UIDAI verification pipelines.',
      'Never send Aadhaar/PAN copies, passbook photos, or bank OTPs over website forms.',
    ],
    faqs: [
      {
        question: 'My previous bank merged into another bank—why did my EPFO claim fail?',
        answer:
          'Old IFSC codes from merged PSU banks frequently cause bank-validation failure; seed the updated IFSC of your active merged bank branch in Manage -> KYC first.',
      },
    ],
    relatedServiceIds: ['pf-uan-activation', 'pf-online-withdrawal', 'pf-name-correction'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Corpus Calculator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — Aadhaar, PAN & Bank KYC Guidance',
    whatsappText: 'Hi FinAura Capital! I want guidance on resolving pending EPFO Aadhaar/PAN/Bank KYC.',
    keywords: ['epfo kyc', 'aadhaar pan bank linking', 'ifsc', 'dsc pending', 'uan kyc'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPFO Aadhaar, PAN & Bank KYC Guide | FinAura Capital',
      description:
        'Independent checklist for seeding Aadhaar, PAN, and active Bank IFSC inside EPFO UAN KYC and tracking employer DSC approval.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-online-withdrawal',
    name: 'Online PF Withdrawal',
    verticalSlug: 'pf-epfo',
    slug: 'online-pf-withdrawal',
    iconName: 'Banknote',
    shortDescription:
      'Educational overview of EPFO Form 31 partial advances, Form 19 final PF settlement, 5-year service tax rules, and common claim rejection checks.',
    overview:
      'Eligible EPF members can submit online withdrawal claims directly on the official EPFO portal—using Form 31 for permitted partial advances during employment or Form 19 for final PF settlement after meeting unemployment / retirement conditions. Checking KYC, Date of Exit, continuous 5-year service rules, and TDS implications beforehand avoids premature tax leakage and claim rejections.',
    keyFeatures: [
      'Clear comparison: Form 31 (Partial Advance while employed) vs. Form 19 (Final EPF Settlement after exit).',
      'Explains 5-year continuous service taxability rules (and Form 15G threshold rules on early taxable withdrawals).',
      'Diagnoses common EPFO rejection reasons (unmerged past Member IDs, missing Date of Exit, name/bank mismatch).',
    ],
    whoMayBenefit: [
      'Employees checking withdrawal rules vs. preserving tax-free compounding until retirement.',
    ],
    eligibilityConsiderations: [
      'Form 19 full settlement generally requires 2 months unemployment after updated Date of Exit (or statutory retirement/specified exceptions).',
      'Always verify Form 31 advance reasons and withdrawal caps directly in current EPFO circulars.',
    ],
    requiredDocuments: [
      'All submissions happen solely on the official EPFO portal using Aadhaar OTP e-Sign—never share OTPs or cancelled cheques publicly.',
    ],
    processSteps: [
      'Confirm all past employer Member ID balances are transferred into your latest Member ID first.',
      'Check that Date of Exit is updated and Aadhaar/PAN/Bank KYC are approved on unifiedportal-mem.epfindia.gov.in.',
      'Submit Online Services -> Claim (Form 31 / 19) personally with Aadhaar OTP and track status via Track Claim Status.',
    ],
    exclusionsOrRisks: [
      'Withdrawing before 5 years of continuous combined service can attract income tax and TDS (up to 10% with PAN, higher without PAN).',
      'FinAura Capital makes zero guarantees on claim approval or EPFO settlement timelines.',
    ],
    faqs: [
      {
        question: 'Should I withdraw my old PF every time I change jobs?',
        answer:
          'Normally no—transferring old Member IDs via Form 13 preserves continuous 5-year tax-exempt service and long-term EPF compounding.',
      },
    ],
    relatedServiceIds: ['pf-transfer-old-balance', 'pf-date-of-exit', 'pf-eps-pension'],
    relatedCalculators: [
      { tab: 'epf', label: 'EPF Corpus Calculator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
    ],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — Online PF Withdrawal Guidance (Form 31 / 19)',
    whatsappText: 'Hi FinAura Capital! I want to check the pre-claim checklist for EPFO Form 31 / Form 19.',
    keywords: ['online pf withdrawal', 'form 31', 'form 19', 'pf claim', '5 year rule', 'epf tds'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'Online PF Withdrawal (Form 31 & 19) Guide | FinAura Capital',
      description:
        'Independent checklist for EPFO Form 31 advances and Form 19 settlements—KYC readiness, 5-year service tax rules & rejection checks.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-account-transfer',
    name: 'PF Account Transfer',
    verticalSlug: 'pf-epfo',
    slug: 'pf-account-transfer',
    iconName: 'ArrowRightLeft',
    shortDescription:
      'Independent procedural guide to merging Member IDs online via Form 13 when changing employers—preserving continuous service and interest accrual.',
    overview:
      'Every time you join a new EPF-covered employer, a distinct Member ID is created under your UAN. Submitting an online One Member – One EPF Account (Form 13) transfer request consolidates active balances and service history into your current Member ID, preventing dormant accounts from missing continuous 5-year service benefits.',
    keyFeatures: [
      'Walkthrough of Online Services -> One Member One EPF Account (Form 13) self-service steps.',
      'Explains choosing Previous vs. Present Employer attestation for DSC approval.',
      'Clarifies why EPS service history transfers internally even when only EPF corpus moves visibly in Passbook.',
    ],
    whoMayBenefit: [
      'Job changers ensuring previous employer PF accounts merge cleanly into their active job.',
    ],
    eligibilityConsiderations: [
      'Previous employer Date of Exit must be updated before Form 13 submission, and Father/Spouse name & DOJ gaps can trigger rejection.',
    ],
    requiredDocuments: [
      'Keep Member IDs and UAN passbook handy privately when submitting Form 13 directly on the official EPFO portal.',
    ],
    processSteps: [
      'Verify Date of Exit in View -> Service History for the previous Member ID.',
      'Log in to EPFO Member Portal -> Online Services -> One Member – One EPF Account (Transfer Request).',
      'Select previous vs. present employer attestation, authenticate personally via Aadhaar OTP, and save Form 13 printable acknowledgment.',
    ],
    exclusionsOrRisks: [
      'Exempted (Trust) employer PF funds often follow trust-specific transfer verification flows alongside Form 13.',
    ],
    faqs: [
      {
        question: 'Should I choose Previous Employer or Present Employer to attest Form 13?',
        answer:
          'Choosing your Present Employer is often smoother because your current HR/payroll DSC team is immediately accessible if follow-up is needed.',
      },
    ],
    relatedServiceIds: ['pf-transfer-old-balance', 'pf-date-of-exit', 'pf-passbook-balance'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Corpus Calculator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — PF Account Transfer (Form 13) Guidance',
    whatsappText: 'Hi FinAura Capital! I want step-by-step guidance on submitting EPFO Form 13 PF Account Transfer.',
    keywords: ['pf account transfer', 'form 13', 'one member one epf', 'job switch pf'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'PF Account Transfer (Form 13) Guide | FinAura Capital',
      description:
        'Independent checklist for online EPFO Form 13 PF Account Transfer—Date of Exit, employer attestation, and continuous service rules.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-transfer-old-balance',
    name: 'Transfer of Old PF Balance to Current Employer Account',
    verticalSlug: 'pf-epfo',
    slug: 'transfer-old-pf-balance-current-employer',
    iconName: 'FolderSync',
    shortDescription:
      'Checklist for tracing older or unlinked Member IDs, consolidating dual UANs if allotted, and merging legacy balances into your active employer.',
    overview:
      'Employees who worked across multiple organizations—especially prior to universal UAN adoption or across unlinked UANs—frequently have orphaned Member IDs holding unclaimed PF balances. Tracing old Member IDs, checking EPFO interest-credit status on inoperative accounts, and executing Form 13 (or Annexure K tracking for Exempt Trusts) consolidates everything cleanly into your current employer account.',
    keyFeatures: [
      'Checklist for auditing View -> Service History across all past jobs to spot missing Member IDs.',
      'Explains handling Exempted PF Trust (Annexure K) transfers vs. un-exempted EPFO regional office transfers.',
      'Addresses dual-UAN remediation workflows before merging balances.',
    ],
    whoMayBenefit: [
      'Mid-career professionals discovering forgotten PF balances from early career employers or dual UAN numbers.',
    ],
    eligibilityConsiderations: [
      'Requires matching demographic details (Name, DOB, Father/Husband Name) across old and current Member IDs.',
    ],
    requiredDocuments: [
      'Past employer salary slips / relieving letters showing old PF Establishment Code and Member ID (kept private for your EPFO checks).',
    ],
    processSteps: [
      'Review View -> Service History and View -> Passbook to list every Member ID and check if Transfer-In credits landed.',
      'If an old account lies under a separate UAN or Exempt Trust, coordinate Annexure K / Joint Declaration with old HR/EPFO first.',
      'Execute Form 13 online directly on unifiedportal-mem.epfindia.gov.in and verify credited Transfer-In entry in EPFO Passbook.',
    ],
    exclusionsOrRisks: [
      'Old balances left un-transferred can face stalled updates or tax confusion if withdrawn separately under 5 years.',
    ],
    faqs: [
      {
        question: 'My Form 13 was approved, why is the old balance not showing in my current Passbook yet?',
        answer:
          'For Exempted Trusts or inter-office transfers, Annexure K clearance by the destination EPFO field office can take a few weeks after employer approval.',
      },
    ],
    relatedServiceIds: ['pf-account-transfer', 'pf-passbook-balance', 'pf-date-of-exit'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Accumulation Calculator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — Transfer Old PF Balance to Current Employer',
    whatsappText: 'Hi FinAura Capital! I need help understanding how to trace and transfer an old PF balance.',
    keywords: ['old pf balance transfer', 'dual uan', 'annexure k', 'exempt trust pf', 'member id merge'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'Transfer Old PF Balance to Current Employer Guide | FinAura Capital',
      description:
        'Checklist for locating older Member IDs, dual UANs, Annexure K transfers, and merging legacy PF balances safely.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-name-correction',
    name: 'Name Correction',
    verticalSlug: 'pf-epfo',
    slug: 'name-correction',
    iconName: 'UserCheck',
    shortDescription:
      'Independent walkthrough of the EPFO Online Joint Declaration workflow to fix spelling, initials, or surname mismatches with Aadhaar.',
    overview:
      'Even a single-letter difference, missing middle name, or expanded initial between your Aadhaar card and EPFO UAN profile can block KYC seeding, UAN activation, and online PF claims. Under EPFO’s Joint Declaration SOP, members submit online demographic correction requests directly through the Member Portal for employer and EPFO field-office verification.',
    keyFeatures: [
      'Explains EPFO Joint Declaration SOP categories (Minor vs. Major name changes).',
      'Lists standard supporting documents accepted by EPFO (Aadhaar, PAN, Passport, Birth/10th Certificate, Gazette if complete name change).',
      'Clarifies workflow stages: Member upload -> Employer approval -> EPFO Field Office processing.',
    ],
    whoMayBenefit: [
      'Employees whose EPFO profile contains initials or old spellings mismatched against Aadhaar/PAN.',
    ],
    eligibilityConsiderations: [
      'Aadhaar acts as the primary demographic reference anchor under current EPFO Joint Declaration circulars.',
      'Closed/untraceable past employers follow specific EPFO attestation exceptions outlined in official circulars.',
    ],
    requiredDocuments: [
      'Check exact EPFO Joint Declaration SOP document table privately before uploading directly on unifiedportal-mem.epfindia.gov.in.',
    ],
    processSteps: [
      'Compare View -> Profile on EPFO Member Portal character-for-character against your Aadhaar card.',
      'Submit Manage -> Joint Declaration personally on the official EPFO portal selecting the relevant Member ID.',
      'Track Employer & EPFO Field Office status until demographic profile reflects exact Aadhaar spelling.',
    ],
    exclusionsOrRisks: [
      'FinAura Capital cannot alter EPFO records or expedite Regional PF Commissioner approvals.',
    ],
    faqs: [
      {
        question: 'My name on Aadhaar has my full middle name, while EPFO has only an initial—can that block claims?',
        answer:
          'Yes. Mismatches between Aadhaar and EPFO profile frequently trigger Aadhaar-seeding or bank-name-match rejections until aligned via Joint Declaration.',
      },
    ],
    relatedServiceIds: ['pf-dob-correction', 'pf-kyc-linking', 'pf-uan-activation'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Corpus Calculator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — Name Correction (Joint Declaration Guide)',
    whatsappText: 'Hi FinAura Capital! I want guidance on the EPFO Joint Declaration process for Name Correction.',
    keywords: ['pf name correction', 'joint declaration', 'aadhaar name mismatch', 'uan profile fix'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPFO Name Correction & Joint Declaration Guide | FinAura Capital',
      description:
        'Independent walkthrough of fixing spelling or initial mismatches in your EPFO UAN profile via the official Joint Declaration workflow.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-dob-correction',
    name: 'Date of Birth Correction',
    verticalSlug: 'pf-epfo',
    slug: 'date-of-birth-correction',
    iconName: 'Calendar',
    shortDescription:
      'Checklist for correcting Date of Birth (DOB) discrepancies in EPFO records under official Joint Declaration threshold rules (<3 years vs. ≥3 years).',
    overview:
      'Accurate Date of Birth (DOB) in EPFO records determines Aadhaar authentication success, EPS-95 pension eligibility at age 58, and claim clearance. Under official EPFO Joint Declaration norms, DOB gaps under 3 years versus 3 years or more carry distinct supporting-document requirements alongside Aadhaar verification.',
    keyFeatures: [
      'Explains why <3 year vs. ≥3 year DOB differences trigger different EPFO documentary scrutiny.',
      'Lists standard age proofs recognized under EPFO SOP (Birth Certificate, 10th Marksheet/School Leaving, Passport).',
      'Explains employer and EPFO field-office verification queue directly on the portal.',
    ],
    whoMayBenefit: [
      'Members seeing incorrect birth years or swapped DD/MM dates on their EPFO Member Profile.',
    ],
    eligibilityConsiderations: [
      'Aadhaar DOB must first match authentic documentary proof before initiating EPFO Joint Declaration.',
    ],
    requiredDocuments: [
      'Keep ready for direct upload ONLY on the official EPFO portal: Aadhaar card + recognized Birth/10th Education/Passport proof.',
    ],
    processSteps: [
      'Verify exact DOB discrepancy in View -> Profile against Aadhaar and 10th certificate.',
      'Open Manage -> Joint Declaration personally on unifiedportal-mem.epfindia.gov.in.',
      'Upload legible supporting proofs directly on the portal and notify employer HR for digital verification.',
    ],
    exclusionsOrRisks: [
      'DOB differences ≥3 years typically undergo stricter Regional PF Office inspection and take longer.',
    ],
    faqs: [
      {
        question: 'If my Aadhaar has the wrong DOB, should I fix EPFO first or Aadhaar first?',
        answer:
          'Fix Aadhaar DOB at an authorized UIDAI center using valid birth/school records first, because EPFO validates demographic fixes against Aadhaar.',
      },
    ],
    relatedServiceIds: ['pf-name-correction', 'pf-kyc-linking', 'pf-eps-pension'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Retirement Estimator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — Date of Birth Correction (Joint Declaration)',
    whatsappText: 'Hi FinAura Capital! I want to check EPFO Joint Declaration requirements for Date of Birth correction.',
    keywords: ['dob correction', 'epfo date of birth', 'joint declaration dob', 'age proof epf'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPFO Date of Birth (DOB) Correction Guide | FinAura Capital',
      description:
        'Independent checklist for correcting Date of Birth in EPFO UAN profiles under Joint Declaration rules (<3 years vs >=3 years).',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-date-of-exit',
    name: 'Date of Exit Update',
    verticalSlug: 'pf-epfo',
    slug: 'date-of-exit-update',
    iconName: 'LogOut',
    shortDescription:
      'Self-service literacy on updating missing Date of Exit (DOE) after the statutory 2-month cooling period so transfers and final claims proceed.',
    overview:
      'A missing Date of Exit (DOE) from a previous employer is one of the most frequent blockers for Form 13 PF transfers and Form 19 settlements. When an employer forgets to mark your exit date in ECR filings, EPFO allows members to self-update Date of Exit online once two months have elapsed after the last PF contribution month.',
    keyFeatures: [
      'Explains Manage -> Mark Exit self-service steps on unifiedportal-mem.epfindia.gov.in.',
      'Clarifies the 2-month post-last-contribution eligibility wait and exact month-selection rule.',
      'Explains what to do if an erroneous DOE was already punched by an employer (Joint Declaration fix).',
    ],
    whoMayBenefit: [
      'Professionals stuck unable to submit Form 13 transfer or Form 19 due to missing previous exit dates.',
    ],
    eligibilityConsiderations: [
      'Self-marking DOE requires 2 full months since the last monthly employer PF contribution.',
      'Self-marked DOE cannot be edited directly afterward without Joint Declaration—choose the exact date carefully.',
    ],
    requiredDocuments: [
      'Verify your last contribution month in EPFO Passbook alongside your relieving letter privately before logging into EPFO.',
    ],
    processSteps: [
      'Check View -> Service History to confirm whether Date of Exit (EPF & EPS) is blank.',
      'Confirm the last contribution month in your Passbook and wait 2 months if recently resigned.',
      'Use Manage -> Mark Exit directly on the official EPFO portal and authenticate via Aadhaar OTP.',
    ],
    exclusionsOrRisks: [
      'Selecting an exit date in the wrong month can conflict with the final ECR contribution month or overlap with your next employer’s Date of Joining.',
    ],
    faqs: [
      {
        question: 'Can I mark Date of Exit immediately on my last working day?',
        answer:
          'No. The member self-mark facility activates only after 2 months have passed following the last PF contribution paid by that employer (unless your employer updates it sooner in their ECR portal).',
      },
    ],
    relatedServiceIds: ['pf-account-transfer', 'pf-online-withdrawal', 'pf-transfer-old-balance'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Corpus Calculator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — Date of Exit Update Guidance',
    whatsappText: 'Hi FinAura Capital! I want step-by-step literacy on updating missing EPFO Date of Exit.',
    keywords: ['date of exit', 'mark exit', 'doe update', 'epfo service history'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPFO Date of Exit (DOE) Update Guide | FinAura Capital',
      description:
        'Independent checklist on marking Date of Exit on EPFO Member Portal after 2 months, avoiding ECR overlap errors before Form 13/19.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-eps-pension',
    name: 'EPS Pension Claim Assistance',
    verticalSlug: 'pf-epfo',
    slug: 'eps-pension-claim-assistance',
    iconName: 'ShieldCheck',
    shortDescription:
      'Educational guide to Employees’ Pension Scheme (EPS-95)—Form 10C withdrawal/Scheme Certificate (<10 yrs) vs. Form 10D monthly pension (≥10 yrs).',
    overview:
      'Alongside your EPF provident fund balance, eligible salaried employees contribute 8.33% of capped pensionable wages toward the Employees’ Pension Scheme (EPS-95). Understanding the critical 10-year service milestone—choosing between Form 10C withdrawal benefit (<9.5 years), Scheme Certificate (to preserve pension eligibility across jobs/breaks), and Form 10D monthly pension at age 58—protects lifetime pension rights.',
    keyFeatures: [
      'Distinguishes Form 10C (<10 years total EPS service) from Form 10D Monthly Pension (≥10 years service, starting at age 58 or reduced at 50+).',
      'Explains why rounding rules (9 years 6 months+) count toward 10-year EPS pension eligibility.',
      'Highlights common EPS overlap or erroneous non-contribution audit fixes that block final PF settlements.',
    ],
    whoMayBenefit: [
      'Employees leaving jobs or nearing age 50–58 checking whether to opt for a Scheme Certificate vs. Form 10C.',
    ],
    eligibilityConsiderations: [
      'EPS eligibility depends on wage ceiling rules at first EPF joining date (e.g., post-Sep 2014 ₹15,000 basic wage cap exclusions).',
      'If total combined service crosses 10 years, lump-sum Form 10C withdrawal is NOT permitted—only Scheme Certificate or Form 10D pension applies.',
    ],
    requiredDocuments: [
      'Complete Service History across all Member IDs, Date of Exit, UAN KYC, and bank details checked privately on official EPFO portals.',
    ],
    processSteps: [
      'Verify cumulative EPS service years across ALL employers in View -> Service History (even previously transferred jobs).',
      'If under 9.5 years and planning to rejoin EPF employment later, understand Scheme Certificate vs. Form 10C impact.',
      'Submit Form 10C or 10D directly via official EPFO portal / Regional Office guidelines with current pension circulars.',
    ],
    exclusionsOrRisks: [
      'Withdrawing EPS via Form 10C resets past pension service years to zero if you later rejoin employment.',
      'FinAura Capital does not adjudicate EPS pension calculations or Form 10D orders.',
    ],
    faqs: [
      {
        question: 'Why did EPFO reject my Form 10C saying "10 years service completed"?',
        answer:
          'Even if you transferred PF across companies, total cumulative EPS service stays combined; once cumulative service is 9 years 6 months or longer, Form 10C cash withdrawal is disallowed and Form 10D applies.',
      },
    ],
    relatedServiceIds: ['pf-online-withdrawal', 'pf-edli-claim', 'pf-e-nomination'],
    relatedCalculators: [
      { tab: 'epf', label: 'EPF Corpus Calculator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
    ],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — EPS Pension (Form 10C / 10D) Guidance',
    whatsappText: 'Hi FinAura Capital! I want to learn the rules distinguishing EPFO Form 10C, Scheme Certificate & Form 10D.',
    keywords: ['eps pension', 'eps 95', 'form 10c', 'form 10d', 'scheme certificate', '10 year rule'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPS Pension (Form 10C & 10D) Literacy | FinAura Capital',
      description:
        'Understand EPS-95 10-year service rules, Form 10C withdrawal vs. Scheme Certificate, and Form 10D pension claim checklists.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-edli-claim',
    name: 'EDLI Insurance Claim Assistance',
    verticalSlug: 'pf-epfo',
    slug: 'edli-insurance-claim-assistance',
    iconName: 'Shield',
    shortDescription:
      'Independent educational checklist on Employees’ Deposit Linked Insurance (EDLI) Form 5IF family protection—eligibility, limits, and e-Nomination readiness.',
    overview:
      'The Employees’ Deposit Linked Insurance Scheme (EDLI, 1976) provides statutory life-insurance coverage linked to EPF membership for active employees who pass away while in service, without requiring separate employee premium deductions. Educating families upfront about Form 5IF (alongside Form 20 PF & Form 10D family pension) and keeping EPF e-Nomination active prevents severe claim delays during bereavement.',
    keyFeatures: [
      'Explains statutory EDLI benefit principles (linked to last 12 months wage average & continuous service under current EPFO notifications, subject to ₹7 lakh ceiling under current rules).',
      'Clarifies composite death-claim forms: Form 20 (PF), Form 10D (Family Pension), and Form 5IF (EDLI benefit).',
      'Connects directly to why completing EPFO e-Nomination today protects dependents.',
    ],
    whoMayBenefit: [
      'Salaried families ensuring dependents know EDLI benefits exist alongside active e-Nomination records.',
      'Bereaved nominees preparing employer attestation and death-claim paperwork checklists.',
    ],
    eligibilityConsiderations: [
      'Employee must have been an active EPF member at the time of death; benefit quantum & continuous-service clauses follow statutory EDLI provisions.',
    ],
    requiredDocuments: [
      'Submitted directly to employer & concerned EPFO Regional Office: Death certificate, claimant KYC & bank proof, e-Nomination / Succession / Guardianship certificate where applicable, and Form 5IF.',
    ],
    processSteps: [
      'As an active employee today: complete e-Nomination via Aadhaar OTP so family claims can proceed smoothly online.',
      'In an unfortunate family event, coordinate composite Form 20 + Form 10D + Form 5IF attestation via the deceased member’s last employer HR.',
      'Verify current statutory EDLI ceilings and circular procedures directly on epfindia.gov.in.',
    ],
    exclusionsOrRisks: [
      'Missing e-Nomination forces grieving families to obtain legal heir / succession documentation, slowing settlement.',
      'FinAura Capital is not affiliated with EPFO and cannot process or expedite death claims.',
    ],
    faqs: [
      {
        question: 'Does an employee pay extra monthly premium for EDLI?',
        answer:
          'No. Statutory EDLI contribution is borne by the employer (unless the employer operates an approved higher-benefit exempted group insurance policy).',
      },
    ],
    relatedServiceIds: ['pf-e-nomination', 'pf-eps-pension', 'ins-term-life'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Corpus Calculator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — EDLI Insurance (Form 5IF) Literacy',
    whatsappText: 'Hi FinAura Capital! I want educational information on EPFO EDLI Form 5IF and composite claim checklists.',
    keywords: ['edli', 'form 5if', 'epfo death claim', 'form 20', 'employees deposit linked insurance'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPFO EDLI Insurance Claim (Form 5IF) Guide | FinAura Capital',
      description:
        'Independent checklist on EPFO EDLI benefits, Form 5IF / Form 20 / Form 10D composite claims, and e-Nomination readiness.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-mobile-update',
    name: 'Registered Mobile Number Linking and Update Assistance',
    verticalSlug: 'pf-epfo',
    slug: 'registered-mobile-number-linking-update',
    iconName: 'Smartphone',
    shortDescription:
      'Independent walkthrough for updating your UAN-registered mobile number on the official EPFO portal or via "Forgot Password" Aadhaar OTP recovery.',
    overview:
      'Every UAN login, KYC confirmation, and claim submission relies on your Aadhaar-linked mobile number. When employees lose access to an old mobile number or change SIMs, EPFO provides self-service mobile update tools under Manage -> Contact Details or during Forgot Password recovery—subject to matching active Aadhaar-linked mobile OTP.',
    keyFeatures: [
      'Explains updating UAN mobile number inside Manage -> Contact Details (when already logged in).',
      'Explains recovering lost UAN access via "Forgot Password" when your Aadhaar-linked mobile differs from the old UAN mobile.',
      'Reminds users to update Aadhaar mobile at UIDAI Seva Kendra first if the Aadhaar SIM itself was lost.',
    ],
    whoMayBenefit: [
      'Members unable to receive EPFO login OTPs due to deactivated old work or personal SIM numbers.',
    ],
    eligibilityConsiderations: [
      'Online mobile change on EPFO requires an active Aadhaar-linked mobile number capable of receiving UIDAI OTP.',
    ],
    requiredDocuments: [
      'Self-entry only on official EPFO portal: UAN, Name, DOB, Gender, Aadhaar number, and new Aadhaar-linked mobile number.',
    ],
    processSteps: [
      'First confirm your active mobile number is linked with Aadhaar at UIDAI (check on myaadhaar.uidai.gov.in).',
      'If unable to log in to EPFO, click "Forgot Password" on unifiedportal-mem.epfindia.gov.in and choose to verify with a new Aadhaar-linked mobile.',
      'Once logged in, verify Manage -> Contact Details shows the current active mobile and email ID.',
    ],
    exclusionsOrRisks: [
      'Never share OTPs received on your new or old SIM with anyone claiming to update UAN remotely.',
    ],
    faqs: [
      {
        question: 'Can I change my EPFO mobile number if my Aadhaar also still has my old deactivated number?',
        answer:
          'No. Because EPFO validates mobile updates via Aadhaar OTP, you must first update your mobile number in Aadhaar at an official Aadhaar Seva Kendra / Post Office.',
      },
    ],
    relatedServiceIds: ['pf-uan-activation', 'pf-kyc-linking', 'pf-e-nomination'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Corpus Calculator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — Mobile Number Linking & Update Literacy',
    whatsappText: 'Hi FinAura Capital! I want guidance on the official process to update my UAN mobile number.',
    keywords: ['epfo mobile update', 'uan mobile change', 'forgot password uan', 'aadhaar mobile link'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPFO Registered Mobile Number Update Guide | FinAura Capital',
      description:
        'Independent checklist for updating your UAN-registered mobile number safely via official EPFO & Aadhaar-linked OTP steps.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-e-nomination',
    name: 'e-Nomination Assistance',
    verticalSlug: 'pf-epfo',
    slug: 'e-nomination-assistance',
    iconName: 'Users',
    shortDescription:
      'Independent walkthrough of completing EPFO e-Nomination (Manage -> E-nomination) and Aadhaar e-Sign so EPF, EPS & EDLI family rights remain protected.',
    overview:
      'EPFO e-Nomination digitally records your chosen family nominee(s) and share percentages for EPF, EPS-95 pension, and EDLI insurance—replacing legacy paper Form 2. Completing e-Nomination and finishing the final Aadhaar Virtual ID e-Sign step also prevents e-Nomination lockouts when checking Passbook or initiating settlements.',
    keyFeatures: [
      'Walkthrough of View -> Profile (photo & address) prerequisites before adding family members in Manage -> E-nomination.',
      'Highlights the crucial final "e-Sign" step using Aadhaar OTP / VID—without which status remains stuck as "Pending Nomination".',
      'Explains family-definition rules (spouse/children/dependent parents) under the EPF Scheme.',
    ],
    whoMayBenefit: [
      'Every active EPF member, especially newly married employees or parents updating dependents.',
    ],
    eligibilityConsiderations: [
      'Profile photo, permanent & current address, and approved Aadhaar KYC must be updated first on EPFO Member Portal.',
    ],
    requiredDocuments: [
      'Keep ready privately for self-entry on official EPFO portal: Family members’ Aadhaar numbers, DOBs, photos, and bank details (optional/member-specific).',
    ],
    processSteps: [
      'Upload profile photo and save permanent/current addresses under View -> Profile on unifiedportal-mem.epfindia.gov.in.',
      'Go to Manage -> E-nomination, declare family status ("Yes/No"), add nominee details, and allocate 100% EPF/EPS share.',
      'Click "e-Sign" and verify personally via Aadhaar OTP/VID until status displays "Nomination Successful".',
    ],
    exclusionsOrRisks: [
      'Stopping before the final Aadhaar e-Sign leaves your nomination unrecorded ("Pending Nomination").',
      'Never share Aadhaar VIDs, family Aadhaar data, or e-Sign OTPs on website enquiry forms.',
    ],
    faqs: [
      {
        question: 'Do I need employer approval after submitting EPFO e-Nomination?',
        answer:
          'No. Once you successfully complete the final Aadhaar e-Sign step yourself on the EPFO portal, e-Nomination takes effect directly without employer intervention.',
      },
    ],
    relatedServiceIds: ['pf-edli-claim', 'pf-eps-pension', 'pf-kyc-linking'],
    relatedCalculators: [{ tab: 'epf', label: 'EPF Corpus Calculator' }],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — e-Nomination Literacy',
    whatsappText: 'Hi FinAura Capital! I want guidance on completing EPFO e-Nomination & Aadhaar e-Sign cleanly.',
    keywords: ['e-nomination', 'epfo nomination', 'form 2', 'aadhaar esign', 'family pension'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPFO e-Nomination & e-Sign Step Guide | FinAura Capital',
      description:
        'Independent checklist for completing EPFO e-Nomination—profile prerequisites, share allocation, and finishing Aadhaar e-Sign.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Procedural Guidance Only',
    },
  },
  {
    id: 'pf-passbook-balance',
    name: 'PF Passbook and Balance Assistance',
    verticalSlug: 'pf-epfo',
    slug: 'pf-passbook-and-balance-assistance',
    iconName: 'BookMarked',
    shortDescription:
      'Educational guide to reading Employee Share, Employer EPF Share, EPS contribution columns, annual interest credits, and Exempted Trust passbooks.',
    overview:
      'Your EPFO Member Passbook breaks down monthly Employee Contribution (12%), Employer EPF contribution (3.67% or balance above ₹1,250 EPS cap), Employer EPS pension contribution (8.33% up to ₹1,250 on statutory wage ceiling), annual interest credits, and Transfer-In/Claim debits. Learning how to read these columns helps spot missing employer ECR deposits early.',
    keyFeatures: [
      'Explains the 3 contribution columns: Employee Share (withdrawable), Employer Share (withdrawable), and Pension Contribution (non-withdrawable in PF).',
      'Explains why newly activated UANs wait ~6 hours before Passbook Portal access syncs.',
      'Links directly to FinAura’s EPF Calculator so members can project long-term EPF accumulation.',
    ],
    whoMayBenefit: [
      'Employees checking monthly ECR deposit timeliness, annual interest posting, or Form 13 Transfer-In completion.',
    ],
    eligibilityConsiderations: [
      'Exempted (Private Trust) establishments maintain passbooks via internal HR/Trust portals rather than the centralized EPFO Passbook site.',
    ],
    requiredDocuments: [
      'Self-login only on official passbook.epfindia.gov.in using your private UAN & password.',
    ],
    processSteps: [
      'Log in directly at passbook.epfindia.gov.in (do NOT enter UAN passwords on third-party websites).',
      'Select each Member ID under your UAN and verify monthly ECR credit dates and annual EPFO interest rows.',
      'Download Passbook PDF for your records and project future retirement EPF balance in the FinAura EPF Calculator.',
    ],
    exclusionsOrRisks: [
      'Note that Pension Contribution (Column 3) is NOT added to your withdrawable EPF cash balance—it tracks EPS-95 pension credit separately.',
    ],
    faqs: [
      {
        question: 'Why is the "Pension Contribution" column not included in my total PF balance?',
        answer:
          'Under EPF/EPS rules, your Employee Share and Employer EPF Share accrue interest and form your PF balance, whereas the 8.33% Pension Share funds monthly EPS-95 pension eligibility separately.',
      },
    ],
    relatedServiceIds: ['pf-uan-activation', 'pf-account-transfer', 'pf-eps-pension'],
    relatedCalculators: [
      { tab: 'epf', label: 'EPF Corpus Calculator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
    ],
    officialResources: EPFO_OFFICIAL_LINKS,
    disclosure: EPFO_DISCLOSURE,
    enquiryValue: 'PF & EPFO — Passbook & Balance Reading Literacy',
    whatsappText: 'Hi FinAura Capital! I want to understand how to read my EPFO Passbook columns and interest credits.',
    keywords: ['pf passbook', 'epf balance', 'employee vs employer share', 'eps column', 'ecr'],
    requiresSensitiveCredentialWarning: true,
    seo: {
      title: 'EPFO PF Passbook & Balance Reading Guide | FinAura Capital',
      description:
        'Understand EPFO Passbook columns—Employee Share, Employer EPF Share, EPS contribution, annual interest & Transfer-In entries.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Independent EPFO Literacy (No Govt Affiliation)',
      providerScope: 'Self-Service Passbook Literacy Only',
    },
  },
];
