export type ServiceAuthKey =
  | 'investments'
  | 'insurance'
  | 'banking'
  | 'loans'
  | 'taxation'
  | 'pf-epfo';

export type ServiceAvailabilityStatus =
  | 'Available'
  | 'Partner Assistance — Verified'
  | 'Educational Information'
  | 'Coming Soon';

export interface ServiceAuthorizationMeta {
  verified: boolean;
  defaultStatus: ServiceAvailabilityStatus;
  scopeLabel: string;
  registrationLabel: string;
  notice: string;
}

export const SITE_CONFIG = {
  brandName: 'FinAura Capital',
  tagline: 'Grow With Clarity, Invest With Confidence',
  platformTagline: 'Your Partner in Financial Well-being',
  founderName: 'Shubham Dalvi',
  founderFullName: 'Shubham Vilas Dalvi',
  designation: 'Founder & NISM Series V-A Certified Mutual Fund Distributor',
  reportDesignation: 'Founder & Mutual Fund Distributor',
  certification: 'NISM Series V-A Certified',
  amfiArn: 'ARN-353581',
  njPartnerCode: '103924',
  siteUrl: 'https://finauracapital.vercel.app',
  phoneDisplay: '+91 72189 18236',
  phoneDial: '+917218918236',
  phoneHref: 'tel:+917218918236',
  secondaryPhoneDisplay: '+91 94236 69236',
  whatsappDisplay: '+91 94236 69236',
  whatsappDigits: '919423669236',
  whatsappHref:
    'https://wa.me/919423669236?text=Hi%20FinAura%20Capital!%20I%20would%20like%20to%20enquire%20about%20mutual%20fund%20distribution%20and%20financial%20education%20services.',
  email: 'finnauracapital@gmail.com',
  emailHref: 'mailto:finnauracapital@gmail.com',
  investNowUrl: 'http://p.njw.bz/103924',
  googleFormUrl: 'https://forms.gle/mnC4LFNZMtRZ1MPd9',
  nismCertificateUrl:
    'https://drive.google.com/file/d/16VAKCq27GVd9-KcBID1b8h7cPZJPV8r3/view?usp=sharing',
  founderPortfolioUrl: 'https://shubhamdalviportfolio.vercel.app',
  founderImagePath: '/images/founder.webp',
  logoImagePath: '/assets/aistudio/finauracapital_24375669.webp',
  ogImagePath: '/og-image.png',
  socials: {
    instagram: 'https://www.instagram.com/finnauracapital',
    facebook: 'https://www.facebook.com/share/18ehkCsPPh/?mibextid=wwXIfr',
    linkedin: 'https://www.linkedin.com/in/finaura-capital-813770388/',
  },
  credentials: {
    amfiArn: 'ARN-353581',
    registeredHolderName: 'Shubham Dalvi (Individual ARN — entity mapping pending owner confirmation)',
    arnValidityStatus: 'Pending Owner Confirmation (verify active status on amfiindia.com)',
    euinStatus: 'Pending Owner Confirmation (Individual MFD EUIN / corporate employee EUIN if applicable)',
    nismSeries: 'NISM-Series-V-A: Mutual Fund Distributors Certification Examination',
    nismValidityStatus: 'Pending Owner Confirmation (3-year NISM validity & CPE renewal window)',
    sebiRiaStatus: 'Not Registered as a SEBI Investment Adviser (RIA)',
    irdaiStatus: 'No Confirmed IRDAI Broker / Corporate Agent / POSP License Displayed',
    rbiLenderStatus: 'Not a Bank, NBFC, or RBI-Regulated Entity (RE)',
    taxPractitionerStatus: 'Not Presented as an ICAI Chartered Accountant or Statutory GST Practitioner',
    epfoStatus: 'No Affiliation with EPFO or the Government of India',
  },
  serviceAuthorizations: {
    investments: {
      verified: true,
      defaultStatus: 'Partner Assistance — Verified',
      scopeLabel: 'AMFI Registered Mutual Fund Distribution (Regular Plans Only)',
      registrationLabel: 'AMFI ARN-353581 • NISM Series V-A Certified',
      notice:
        'FinAura Capital is an AMFI-registered Mutual Fund Distributor (ARN-353581) facilitating Regular Plan mutual funds only via NJ Wealth (Partner Code 103924), not a SEBI Registered Investment Adviser. Trail commission is received from Asset Management Companies; investors may compare Direct Plans separately.',
    },
    insurance: {
      verified: false,
      defaultStatus: 'Educational Information',
      scopeLabel: 'Educational Protection Awareness Only (Unverified IRDAI Registration)',
      registrationLabel: 'IRDAI CoR / POSP Registration: Pending Owner Confirmation',
      notice:
        'Educational scope only: FinAura Capital does not currently display a verified IRDAI Broker, Corporate Agent, or POSP license on this website and does not solicit, bind, or underwrite insurance contracts here. Consult an IRDAI-licensed insurer or intermediary before purchasing policies.',
    },
    banking: {
      verified: false,
      defaultStatus: 'Educational Information',
      scopeLabel: 'Educational Liquidity & Cash-Flow Literacy Only (Not a Bank / NBFC)',
      registrationLabel: 'Not an RBI-Licensed Bank or Deposit-Taking Institution',
      notice:
        'Educational scope only: FinAura Capital is not a bank or NBFC and does not accept public deposits or open bank accounts directly. Savings, FD, RD, and sweep concepts are shared for general financial literacy; deposit terms and DICGC rules are governed by the respective RBI-regulated bank.',
    },
    loans: {
      verified: false,
      defaultStatus: 'Educational Information',
      scopeLabel: 'Credit Readiness & EMI Education Only (Not an RBI-Regulated Lender)',
      registrationLabel: 'Not a Bank, NBFC, or Lending Regulated Entity (RE)',
      notice:
        'Educational scope only: FinAura Capital is not a bank, NBFC, or RBI-regulated lender and does not sanction loans or quote guaranteed interest rates. Final credit eligibility, LTV, Key Fact Statement (KFS), and APR are determined solely by the lending bank/NBFC.',
    },
    taxation: {
      verified: false,
      defaultStatus: 'Educational Information',
      scopeLabel: 'Calculator Estimates & Record Organization Only (Not a CA / GSTP)',
      registrationLabel: 'Statutory CA / GST Practitioner Credentials: Pending Owner Confirmation',
      notice:
        'Educational & preparation scope only: FinAura Capital does not represent itself as an ICAI Chartered Accountant or statutory GST Practitioner on this website unless verified. Income tax illustrations follow published Finance Act slabs; statutory filings, audits, and legal opinions require a qualified tax professional.',
    },
    'pf-epfo': {
      verified: false,
      defaultStatus: 'Educational Information',
      scopeLabel: 'Independent Procedural Literacy Only (No Govt / EPFO Affiliation)',
      registrationLabel: 'Independent Information Support — Not Affiliated with EPFO',
      notice:
        'Independent literacy scope only: FinAura Capital is not affiliated with EPFO or the Government of India and cannot guarantee EPFO claim settlement or processing timelines. Never share UAN passwords, OTPs, PINs, or banking credentials.',
    },
  } satisfies Record<ServiceAuthKey, ServiceAuthorizationMeta>,
  externalLinkNotices: {
    njWealthHttpWarning:
      'External link uses partner short-URL http://p.njw.bz/103924 (non-HTTPS scheme retained pending owner HTTPS verification). Do not enter sensitive credentials unless verified over a secure browser connection.',
    whatsappPrivacyNotice:
      'Clicking Send or WhatsApp opens an external third-party messaging platform outside this website. Do not include OTPs, PINs, passwords, Aadhaar/PAN document copies, or banking credentials.',
  },
  regulatoryDisclosures: {
    sebiAmfiMandatoryWarning:
      'Mutual fund investments are subject to market risks, read all scheme-related documents carefully.',
    notSebiRia:
      'FinAura Capital is an AMFI Registered Mutual Fund Distributor (ARN-353581) and is NOT a SEBI Registered Investment Adviser (RIA). Any goal, asset-allocation, or scheme discussion is incidental to mutual fund distribution only and does not constitute independent fee-only investment advice or a certified financial plan.',
    regularVsDirectDisclosure:
      'As an AMFI-registered distributor, FinAura Capital facilitates Regular Plan mutual fund units (not Direct Plans) and receives trail commissions from Asset Management Companies out of the scheme expense ratio. Investors retain full freedom to evaluate Direct Plans on AMC/RTAs or SEBI-registered RIA platforms.',
    calculatorAndReportDisclaimer:
      'All calculator outputs, tables, charts, PDF exports, and summary sheets are mathematical illustrations based on user-entered assumptions for educational clarity only. They do not guarantee future returns, tax savings, or loan approvals, and do not constitute personalized investment advice, scheme recommendations, or a certified financial plan.',
    neverShareCredentials:
      'Security Notice: Never share bank passwords, UPI PINs, OTPs, CVV numbers, demat/NJ passwords, or EPFO UAN passwords on forms, WhatsApp, email, or phone.',
  },
} as const;

export const OFFICIAL_PORTALS = {
  amfiIndia: { label: 'AMFI India Official Portal', url: 'https://www.amfiindia.com/' },
  sebiScores: { label: 'SEBI SCORES Investor Portal', url: 'https://scores.sebi.gov.in/' },
  irdaiBimaBharosa: { label: 'IRDAI Bima Bharosa Portal', url: 'https://bimabharosa.irdai.gov.in/' },
  rbiSachet: { label: 'RBI Sachet & Regulated Entities', url: 'https://www.rbi.org.in/' },
  dicgc: { label: 'DICGC Deposit Insurance Official Info', url: 'https://www.dicgc.org.in/' },
  incomeTaxPortal: { label: 'Income Tax e-Filing Portal (incometax.gov.in)', url: 'https://www.incometax.gov.in/' },
  gstPortal: { label: 'GST Official Portal (gst.gov.in)', url: 'https://www.gst.gov.in/' },
  epfoHome: { label: 'EPFO Official Website (epfindia.gov.in)', url: 'https://www.epfindia.gov.in/' },
  epfoMemberPortal: {
    label: 'EPFO Unified Member Portal (UAN Login)',
    url: 'https://unifiedportal-mem.epfindia.gov.in/memberinterface/',
  },
  epfoPassbook: {
    label: 'EPFO Member Passbook Portal',
    url: 'https://passbook.epfindia.gov.in/MemberPassBook/login',
  },
} as const;

export function buildWhatsAppUrl(serviceName?: string): string {
  const message = serviceName
    ? `Hi FinAura Capital! I would like to enquire about ${serviceName}.`
    : 'Hi FinAura Capital! I would like to enquire about your mutual fund distribution and financial education services.';
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

