import { OFFICIAL_PORTALS, SITE_CONFIG } from '../../config/site';
import { FinancialServiceItem } from '../catalogTypes';

const MF_DISCLOSURE = SITE_CONFIG.regulatoryDisclosures.notSebiRia + ' ' + SITE_CONFIG.regulatoryDisclosures.regularVsDirectDisclosure;

export const INVESTMENTS_CATALOG: FinancialServiceItem[] = [
  {
    id: 'inv-mutual-funds',
    name: 'Mutual Funds',
    verticalSlug: 'investments',
    slug: 'mutual-funds',
    iconName: 'TrendingUp',
    shortDescription:
      'Diversified Equity, Hybrid, Debt, and Liquid Regular Plan mutual fund distribution facilitated digitally via NJ Wealth under AMFI ARN-353581.',
    overview:
      'Mutual funds pool capital from multiple investors and invest across diversified baskets of equities, corporate/government debt, or money-market instruments managed by SEBI-registered Asset Management Companies (AMCs). As an AMFI-registered Mutual Fund Distributor (ARN-353581), FinAura Capital facilitates Regular Plan mutual fund onboarding and ongoing transaction execution through NJ Wealth (Partner Code 103924).',
    keyFeatures: [
      'Access across Equity, Hybrid, Debt, Liquid, and Solution-Oriented Regular Plan categories.',
      'Paperless digital onboarding, folio tracking, and e-Mandate support via NJ Wealth EWA.',
      'Transparent Scheme Information Document (SID), Riskometer, and exit-load review before execution.',
      'Flexible modes including SIP, Step-up SIP, Lumpsum, SWP, and STP within eligible AMC rules.',
    ],
    whoMayBenefit: [
      'Salaried professionals and families building goal-oriented portfolios across 3 to 15+ year horizons.',
      'First-time investors preferring assisted Regular Plan onboarding and service support over DIY execution.',
      'Retirees and business owners separating short-term liquidity (liquid/debt funds) from long-term compounding.',
    ],
    eligibilityConsiderations: [
      'Completed KYC (CKYC / KRA verified) with valid PAN, Aadhaar, and resident/NRI tax status.',
      'Active Indian bank account matching the first holder’s name for NACH / UPI / NetBanking payments.',
      'Clear understanding that market-linked returns fluctuate and Regular Plans carry distributor trail commissions.',
    ],
    requiredDocuments: [
      'PAN Card and Aadhaar Card (or Passport/OCI/NRE-NRO bank proof for NRIs).',
      'Cancelled cheque or latest bank statement showing account number and IFSC.',
      'Nominee name, relationship, and date of birth.',
      'Email ID and mobile number linked for KYC OTP confirmation on official AMC/RTA/NJ portals.',
    ],
    processSteps: [
      'Clarify your time horizon, liquidity buffer, and risk comfort via an introductory discussion.',
      'Complete or verify CKYC/KRA status and onboard digitally on NJ Wealth (Partner Code 103924).',
      'Review the Scheme Information Document (SID), KIM, expense ratio difference (Regular vs Direct), and Riskometer.',
      'Authorize purchase or SIP mandate and monitor consolidated portfolio statements periodically.',
    ],
    exclusionsOrRisks: [
      'Mutual fund investments are subject to market risks; capital and returns are never guaranteed.',
      'Regular Plan expense ratios are higher than Direct Plans because AMCs pay trail commission to distributors.',
      'FinAura Capital is an AMFI-registered distributor, NOT a SEBI Registered Investment Adviser (RIA).',
      'Short-term redemptions may attract AMC exit loads and Short-Term / Long-Term Capital Gains tax.',
    ],
    faqs: [
      {
        question: 'Does FinAura Capital offer Direct Plans or Regular Plans?',
        answer:
          'As an AMFI-registered Mutual Fund Distributor (ARN-353581), FinAura Capital facilitates Regular Plans only via NJ Wealth and earns AMC trail commissions. Investors remain free to choose Direct Plans independently via AMC websites, MF Central, or a SEBI-registered Investment Adviser.',
      },
      {
        question: 'Can I begin with a small monthly amount?',
        answer:
          'Yes. Most mutual fund schemes allow SIP instalments starting around ₹500 per month (scheme-specific minimums apply as stated in the SID/KIM).',
      },
      {
        question: 'Where are my mutual fund units held?',
        answer:
          'Units are held in your own folio with the respective SEBI-regulated AMC/RTA (CAMS/KFintech) or in your Demat account where opted, never in FinAura Capital’s name.',
      },
    ],
    relatedServiceIds: ['inv-sip', 'inv-lumpsum', 'inv-elss', 'inv-etfs-index-funds'],
    relatedCalculators: [
      { tab: 'sip', label: 'SIP Calculator' },
      { tab: 'cagr', label: 'CAGR Calculator' },
      { tab: 'lumpsum', label: 'Lumpsum Calculator' },
      { tab: 'goal', label: 'Goal SIP Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.amfiIndia, OFFICIAL_PORTALS.sebiScores],
    disclosure: MF_DISCLOSURE,
    enquiryValue: 'Investments — Mutual Funds (Regular Plans)',
    whatsappText: 'Hi FinAura Capital! I would like to enquire about Regular Plan Mutual Fund distribution (ARN-353581).',
    keywords: ['mutual fund', 'mf', 'amfi', 'regular plan', 'nj wealth', 'equity', 'hybrid', 'debt fund'],
    supportsNjPortal: true,
    seo: {
      title: 'Mutual Funds Distribution (Regular Plans) | FinAura Capital',
      description:
        'Explore AMFI-registered Regular Plan Mutual Fund distribution via NJ Wealth (ARN-353581) across Equity, Hybrid & Debt categories with transparent risk disclosures.',
    },
    authorization: {
      status: 'Partner Assistance — Verified',
      verified: true,
      badgeLabel: 'Partner Assistance — Verified (AMFI ARN-353581)',
      providerScope: 'Regular Plan Mutual Fund Distribution via NJ Wealth (Partner 103924)',
    },
  },
  {
    id: 'inv-sip',
    name: 'Systematic Investment Plan (SIP)',
    verticalSlug: 'investments',
    slug: 'systematic-investment-plan-sip',
    iconName: 'Repeat',
    shortDescription:
      'Automated periodic mutual fund investing that builds saving discipline and uses rupee cost averaging across market cycles.',
    overview:
      'A Systematic Investment Plan (SIP) lets you contribute a fixed rupee amount at regular intervals (typically monthly) into a chosen Regular Plan mutual fund scheme. Instead of attempting to predict market highs and lows, SIP automates investing across market cycles so more units are allotted when NAV is lower and fewer when NAV is higher.',
    keyFeatures: [
      'Disciplined monthly automation aligned with salary or business cash flows.',
      'Rupee cost averaging across market volatility without active market timing.',
      'Flexible pause, modify, or stop instructions subject to AMC cut-off timelines.',
      'Pairs directly with illustrative SIP growth modeling before starting.',
    ],
    whoMayBenefit: [
      'Salaried earners seeking structured long-term goal accumulation.',
      'Young investors starting early with modest monthly contributions.',
      'Families saving systematically for education, home down payments, or retirement.',
    ],
    eligibilityConsiderations: [
      'KYC-verified PAN and Aadhaar with active e-Mandate / UPI AutoPay / NACH registration.',
      'Emergency reserve of 6–12 months maintained separately before committing equity SIPs.',
      'Minimum SIP horizon generally suited to 5+ years for equity-oriented schemes.',
    ],
    requiredDocuments: [
      'PAN & Aadhaar KYC verification.',
      'Bank account with NetBanking / Debit Card / UPI for NACH or e-Mandate registration.',
      'Nominee details.',
    ],
    processSteps: [
      'Estimate target monthly contribution and illustrative horizon in the FinAura SIP Calculator.',
      'Complete KYC and select an appropriate Regular Plan scheme via NJ Wealth.',
      'Authorize your recurring bank mandate (NACH / UPI AutoPay) and debit date.',
      'Review annual cash-flow alignment and Step-up adjustments as income evolves.',
    ],
    exclusionsOrRisks: [
      'Rupee cost averaging does not assure a profit or protect against loss in declining markets.',
      'Repeated bank mandate bounces may trigger bank return charges and SIP cancellation.',
      'Equity SIPs carry market volatility and should not substitute emergency bank cash.',
    ],
    faqs: [
      {
        question: 'Can I pause or stop my SIP without penalty?',
        answer:
          'Mutual fund SIPs carry no lock-in (except 3 years per installment in ELSS funds) and can generally be paused or stopped online subject to AMC processing lead times.',
      },
      {
        question: 'What happens if I miss one SIP installment?',
        answer:
          'Your existing accumulated units remain invested; however, insufficient bank balance can incur bank NACH bounce fees, and multiple consecutive bounces may auto-cancel the mandate.',
      },
    ],
    relatedServiceIds: ['inv-step-up-sip', 'inv-mutual-funds', 'inv-elss'],
    relatedCalculators: [
      { tab: 'sip', label: 'SIP Calculator' },
      { tab: 'goal', label: 'Goal SIP Estimator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
    ],
    officialResources: [OFFICIAL_PORTALS.amfiIndia],
    disclosure: MF_DISCLOSURE,
    enquiryValue: 'Investments — Systematic Investment Plan (SIP)',
    whatsappText: 'Hi FinAura Capital! I would like to understand and start a Regular Plan Mutual Fund SIP.',
    keywords: ['sip', 'systematic investment plan', 'monthly sip', 'rupee cost averaging', 'mandate'],
    supportsNjPortal: true,
    seo: {
      title: 'Systematic Investment Plan (SIP) — Regular Plans | FinAura Capital',
      description:
        'Start disciplined monthly SIPs in Regular Plan mutual funds under AMFI ARN-353581. Estimate compounding and rupee cost averaging transparently.',
    },
    authorization: {
      status: 'Partner Assistance — Verified',
      verified: true,
      badgeLabel: 'Partner Assistance — Verified (AMFI ARN-353581)',
      providerScope: 'Regular Plan Mutual Fund SIP Distribution via NJ Wealth',
    },
  },
  {
    id: 'inv-step-up-sip',
    name: 'Step-up SIP',
    verticalSlug: 'investments',
    slug: 'step-up-sip',
    iconName: 'ArrowUpRight',
    shortDescription:
      'Automatically increment your monthly mutual fund SIP each year in line with salary appraisals and inflation.',
    overview:
      'A Step-up (Top-up) SIP allows investors to start with an affordable monthly contribution and pre-schedule an annual percentage or fixed-rupee increase. Aligning contributions with annual income growth helps counter inflation and meaningfully alters long-term corpus illustrations compared with flat SIPs.',
    keyFeatures: [
      'Annual percentage (e.g., 5%–15%) or fixed-rupee automatic top-up options (AMC-dependent).',
      'Keeps initial cash-flow pressure low while scaling savings with career growth.',
      'Can be modeled explicitly using the annual step-up input inside our SIP Calculator.',
    ],
    whoMayBenefit: [
      'Early-to-mid career professionals receiving annual salary increments.',
      'Goal planners whose target corpus grows due to education or lifestyle inflation.',
      'Investors bridging a gap between current savings capacity and long-term retirement goals.',
    ],
    eligibilityConsiderations: [
      'Check scheme-specific Step-up SIP facility rules and maximum NACH mandate cap.',
      'Ensure the bank e-Mandate upper limit accommodates future stepped-up installments.',
      'Annual review recommended if cash flows or family responsibilities change.',
    ],
    requiredDocuments: [
      'Active KYC-compliant mutual fund folio.',
      'Bank mandate (OTM / NACH) with sufficient upper debit limit for stepped-up amounts.',
    ],
    processSteps: [
      'Compare flat SIP vs. annual Step-up projections in the FinAura SIP Calculator.',
      'Set a realistic OTM/NACH ceiling when authorizing your bank mandate on NJ Wealth.',
      'Configure the annual top-up percentage or date (or add manual supplementary SIPs annually).',
    ],
    exclusionsOrRisks: [
      'Higher future installments require matching disposable income; set bank mandate caps carefully.',
      'Projected Step-up values are mathematical illustrations assuming constant annual returns.',
    ],
    faqs: [
      {
        question: 'Why does the mandate cap matter in a Step-up SIP?',
        answer:
          'If your OTM/NACH mandate limit is set only to your initial SIP amount, future stepped-up debits will fail once they cross the bank mandate cap.',
      },
    ],
    relatedServiceIds: ['inv-sip', 'inv-mutual-funds', 'inv-elss'],
    relatedCalculators: [
      { tab: 'step-up-sip', label: 'Step-up SIP Calculator' },
      { tab: 'sip', label: 'Standard SIP Calculator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
    ],
    officialResources: [OFFICIAL_PORTALS.amfiIndia],
    disclosure: MF_DISCLOSURE,
    enquiryValue: 'Investments — Step-up SIP',
    whatsappText: 'Hi FinAura Capital! I want to explore setting up an annual Step-up SIP via NJ Wealth.',
    keywords: ['step up sip', 'top up sip', 'annual increment sip', 'inflation sip'],
    supportsNjPortal: true,
    seo: {
      title: 'Step-up SIP Mutual Fund Distribution | FinAura Capital',
      description:
        'Scale your monthly mutual fund SIP annually with income growth. Explore Step-up SIP options via NJ Wealth (AMFI ARN-353581) and compare illustrations.',
    },
    authorization: {
      status: 'Partner Assistance — Verified',
      verified: true,
      badgeLabel: 'Partner Assistance — Verified (AMFI ARN-353581)',
      providerScope: 'Regular Plan Step-up SIP Distribution via NJ Wealth',
    },
  },
  {
    id: 'inv-lumpsum',
    name: 'Lumpsum Investment',
    verticalSlug: 'investments',
    slug: 'lumpsum-investment',
    iconName: 'Layers',
    shortDescription:
      'Deploy bonuses, business surpluses, or maturity proceeds into Regular Plan Mutual Funds aligned with horizon and liquidity.',
    overview:
      'Lumpsum mutual fund investing deploys a one-time capital amount into Debt, Hybrid, Liquid, or Equity mutual fund schemes based on holding period and volatility tolerance. Where equity timing feels uncertain, investors often evaluate parking capital in a Liquid/Ultra-Short scheme first and staggering transfers via STP.',
    keyFeatures: [
      'Direct one-time purchase via NetBanking, UPI, RTGS/NEFT, or NJ Wealth OTM.',
      'Suitable for Liquid/Debt short-term parking or long-horizon equity allocation.',
      'Can be combined seamlessly with Systematic Transfer Plan (STP) phasing.',
    ],
    whoMayBenefit: [
      'Individuals receiving annual bonuses, property proceeds, or maturing deposits.',
      'Businesses or professionals parking temporary treasury surplus in Liquid/Money-Market funds.',
    ],
    eligibilityConsiderations: [
      'Verify holding period before selecting Equity (5+ years) vs. Liquid/Short-Duration Debt.',
      'Account for NAV cut-off rules (funds realization before 3:00 PM IST for same-day NAV).',
    ],
    requiredDocuments: [
      'KYC-verified PAN & Aadhaar.',
      'Registered source bank account matching folio holder details (third-party payments prohibited).',
    ],
    processSteps: [
      'Compare lumpsum compounding illustrations in the FinAura Lumpsum Calculator.',
      'Evaluate asset category suitability (Liquid/Debt vs. Hybrid/Equity) based on withdrawal horizon.',
      'Execute purchase via verified NJ Wealth / AMC payment rails using your own registered bank.',
    ],
    exclusionsOrRisks: [
      'Deploying 100% into equity at a single market point exposes capital to immediate market drawdowns.',
      'Debt mutual funds also carry interest-rate and credit risks; check Macaulay duration and credit profile.',
    ],
    faqs: [
      {
        question: 'Should a lump sum go directly into equity or via STP?',
        answer:
          'Neither option guarantees better returns; direct deployment works if markets rise immediately, while STP spreads entry timing across months from a liquid/debt scheme (note capital gains & exit loads apply on each STP leg).',
      },
    ],
    relatedServiceIds: ['inv-stp', 'inv-mutual-funds', 'inv-sip'],
    relatedCalculators: [
      { tab: 'lumpsum', label: 'Lumpsum Calculator' },
      { tab: 'cagr', label: 'CAGR Calculator' },
      { tab: 'stp', label: 'STP Calculator' },
    ],
    officialResources: [OFFICIAL_PORTALS.amfiIndia],
    disclosure: MF_DISCLOSURE,
    enquiryValue: 'Investments — Lumpsum Investment',
    whatsappText: 'Hi FinAura Capital! I would like to discuss a Lumpsum Regular Plan Mutual Fund investment.',
    keywords: ['lumpsum', 'one time investment', 'bonus investment', 'liquid fund'],
    supportsNjPortal: true,
    seo: {
      title: 'Lumpsum Mutual Fund Investment (Regular Plans) | FinAura Capital',
      description:
        'Deploy surplus funds in Regular Plan mutual funds via AMFI-registered distributor FinAura Capital (ARN-353581). Compare lumpsum vs. STP scenarios.',
    },
    authorization: {
      status: 'Partner Assistance — Verified',
      verified: true,
      badgeLabel: 'Partner Assistance — Verified (AMFI ARN-353581)',
      providerScope: 'Regular Plan Lumpsum MF Distribution via NJ Wealth',
    },
  },
  {
    id: 'inv-swp',
    name: 'Systematic Withdrawal Plan (SWP)',
    verticalSlug: 'investments',
    slug: 'systematic-withdrawal-plan-swp',
    iconName: 'ArrowDownToLine',
    shortDescription:
      'Generate structured periodic cash flows from existing mutual fund holdings while the remaining corpus stays invested.',
    overview:
      'A Systematic Withdrawal Plan (SWP) instructs an AMC to redeem a fixed rupee amount at chosen intervals (monthly/quarterly) and credit proceeds to your registered bank account. Unlike guaranteed bank interest, SWP cash flows depend on unit NAV and remaining corpus—withdrawals faster than returns can gradually deplete principal.',
    keyFeatures: [
      'Customizable monthly or quarterly bank payout schedules.',
      'Remaining mutual fund units continue to participate in market movements.',
      'Transparent corpus-longevity modeling inside the FinAura SWP Calculator.',
    ],
    whoMayBenefit: [
      'Retirees seeking supplementary monthly cash flows from accumulated mutual fund savings.',
      'Individuals funding recurring family, tuition, or elder-care expenses.',
    ],
    eligibilityConsiderations: [
      'Existing eligible open-ended mutual fund corpus beyond any lock-in period (e.g., 3-year ELSS lock-in).',
      'Realistic withdrawal rate mindful of sequence-of-returns risk during equity downturns.',
    ],
    requiredDocuments: [
      'Active mutual fund folio with unencumbered units.',
      'Verified bank account mandate for electronic payout credit.',
    ],
    processSteps: [
      'Simulate withdrawal rate, illustrative return, and corpus depletion in the SWP Calculator.',
      'Check scheme exit loads and short-term/long-term capital gains tax impact per withdrawal.',
      'Submit SWP registration through NJ Wealth / AMC folio interface.',
    ],
    exclusionsOrRisks: [
      'SWP is NOT a guaranteed monthly income or bank interest product—corpus can deplete early in market downturns.',
      'Each SWP installment counts as a redemption subject to applicable capital gains taxation and exit load.',
    ],
    faqs: [
      {
        question: 'Can my SWP corpus run out to zero?',
        answer:
          'Yes. If your monthly withdrawal rate exceeds long-term scheme returns or occurs during prolonged market declines, the corpus can deplete completely.',
      },
    ],
    relatedServiceIds: ['inv-mutual-funds', 'inv-stp', 'inv-lumpsum'],
    relatedCalculators: [
      { tab: 'swp', label: 'SWP Calculator' },
      { tab: 'retirement', label: 'Retirement Corpus' },
    ],
    officialResources: [OFFICIAL_PORTALS.amfiIndia],
    disclosure: MF_DISCLOSURE,
    enquiryValue: 'Investments — Systematic Withdrawal Plan (SWP)',
    whatsappText: 'Hi FinAura Capital! I want to enquire about setting up a mutual fund SWP cash-flow facility.',
    keywords: ['swp', 'systematic withdrawal plan', 'retirement monthly income', 'payout'],
    supportsNjPortal: true,
    seo: {
      title: 'Systematic Withdrawal Plan (SWP) | FinAura Capital',
      description:
        'Understand and configure Regular Plan mutual fund SWP cash flows via NJ Wealth (AMFI ARN-353581) and model corpus longevity.',
    },
    authorization: {
      status: 'Partner Assistance — Verified',
      verified: true,
      badgeLabel: 'Partner Assistance — Verified (AMFI ARN-353581)',
      providerScope: 'Regular Plan Mutual Fund SWP Execution via NJ Wealth',
    },
  },
  {
    id: 'inv-stp',
    name: 'Systematic Transfer Plan (STP)',
    verticalSlug: 'investments',
    slug: 'systematic-transfer-plan-stp',
    iconName: 'ArrowRightLeft',
    shortDescription:
      'Automate phased intra-AMC transfers from a source liquid/debt fund into a target equity or hybrid scheme.',
    overview:
      'A Systematic Transfer Plan (STP) enables an investor holding a lump sum in a lower-volatility source fund (such as a Liquid or Ultra-Short fund) to transfer fixed rupee amounts periodically into another scheme within the same Asset Management Company (AMC). It is commonly used to stagger equity entry or rebalance gradually.',
    keyFeatures: [
      'Scheduled weekly or monthly intra-AMC unit transfers.',
      'Keeps un-transferred balances deployed in the source fund until transfer date.',
      'Illustrative source & destination modeling in the FinAura STP Calculator.',
    ],
    whoMayBenefit: [
      'Investors deploying large bonuses or sale proceeds who prefer phased equity entry.',
      'Holders shifting gradually from equity into debt ahead of an upcoming goal date.',
    ],
    eligibilityConsiderations: [
      'Source and target schemes must belong to the exact same AMC/fund house.',
      'Respect minimum STP installment amounts and minimum source balance criteria in the SID.',
    ],
    requiredDocuments: [
      'Existing KYC-verified folio in the chosen AMC with eligible source scheme units.',
    ],
    processSteps: [
      'Test transfer duration and total transferred value in the FinAura STP Calculator.',
      'Select intra-AMC source and destination Regular Plan schemes via NJ Wealth.',
      'Review exit-load window and tax on source redemptions before authorizing STP.',
    ],
    exclusionsOrRisks: [
      'Every STP transfer out of the source fund is treated as a redemption for capital gains tax.',
      'Source debt/liquid funds remain subject to mark-to-market and credit risk.',
    ],
    faqs: [
      {
        question: 'Can STP transfer between two different AMCs?',
        answer:
          'No. Standard STP works only between eligible schemes of the same Asset Management Company.',
      },
    ],
    relatedServiceIds: ['inv-lumpsum', 'inv-swp', 'inv-mutual-funds'],
    relatedCalculators: [
      { tab: 'stp', label: 'STP Calculator' },
      { tab: 'lumpsum', label: 'Lumpsum Calculator' },
    ],
    officialResources: [OFFICIAL_PORTALS.amfiIndia],
    disclosure: MF_DISCLOSURE,
    enquiryValue: 'Investments — Systematic Transfer Plan (STP)',
    whatsappText: 'Hi FinAura Capital! I want to learn about executing a phased mutual fund STP.',
    keywords: ['stp', 'systematic transfer plan', 'intra amc transfer', 'phased deployment'],
    supportsNjPortal: true,
    seo: {
      title: 'Systematic Transfer Plan (STP) | FinAura Capital',
      description:
        'Stagger lump-sum mutual fund deployment via intra-AMC STP execution under AMFI ARN-353581 and model outcomes in our STP Calculator.',
    },
    authorization: {
      status: 'Partner Assistance — Verified',
      verified: true,
      badgeLabel: 'Partner Assistance — Verified (AMFI ARN-353581)',
      providerScope: 'Regular Plan Mutual Fund STP Execution via NJ Wealth',
    },
  },
  {
    id: 'inv-elss',
    name: 'ELSS Tax Saving Funds',
    verticalSlug: 'investments',
    slug: 'elss-tax-saving-funds',
    iconName: 'BadgePercent',
    shortDescription:
      'Equity Linked Savings Schemes offering Section 80C deduction eligibility (Old Tax Regime) with a statutory 3-year lock-in per installment.',
    overview:
      'Equity Linked Savings Schemes (ELSS) are diversified equity mutual funds eligible for deductions up to the ₹1.50 lakh Section 80C limit—available only to taxpayers opting for the Old Tax Regime under the Income-tax Act, 1961. Each individual lump-sum purchase or SIP installment has its own independent 3-year statutory lock-in.',
    keyFeatures: [
      'Shortest 3-year statutory lock-in among traditional Section 80C instruments.',
      'Available via monthly SIP or lump-sum modes in Regular Plans through NJ Wealth.',
      'Illustrative Section 80C headroom & lock-in helper in our ELSS Calculator.',
    ],
    whoMayBenefit: [
      'Taxpayers filing under the Old Tax Regime who still have unused Section 80C limit (after EPF, PPF, term premium, etc.).',
      'Long-term equity investors seeking market-linked wealth creation beyond 3–5 years.',
    ],
    eligibilityConsiderations: [
      'Verify Old vs. New Tax Regime suitability first—Section 80C deductions do NOT reduce tax under the default New Tax Regime.',
      'Track each SIP installment’s separate 3-year unlock date before planning withdrawals.',
    ],
    requiredDocuments: [
      'PAN, Aadhaar KYC verification & registered bank account.',
      'Summary of existing Section 80C contributions (EPF, PPF, Tuition Fee, LIC) to avoid over-allocating solely for tax.',
    ],
    processSteps: [
      'Compare Old vs. New Tax Regime in FinAura’s Income Tax Estimator.',
      'Check remaining Section 80C headroom and unlock schedule in the ELSS Calculator.',
      'Start Regular Plan ELSS SIP or lump sum via NJ Wealth well before the March 31 financial-year deadline.',
    ],
    exclusionsOrRisks: [
      'Zero Section 80C tax benefit if filing under the New Tax Regime.',
      'Strictly locked in for 3 years per investment unit; premature redemption or SWP is not allowed during lock-in.',
      'Equity-oriented scheme—returns are market-linked and volatile.',
    ],
    faqs: [
      {
        question: 'If I invest via monthly ELSS SIP, when does the entire fund unlock?',
        answer:
          'Under ELSS rules, each monthly SIP installment is locked for 3 years from its own allotment date. An installment invested in March 2026 unlocks in March 2029.',
      },
    ],
    relatedServiceIds: ['inv-sip', 'inv-mutual-funds', 'tax-itr-filing'],
    relatedCalculators: [
      { tab: 'elss', label: 'ELSS Tax-Saver Calculator' },
      { tab: 'tax', label: 'Income Tax Estimator' },
    ],
    officialResources: [OFFICIAL_PORTALS.amfiIndia, OFFICIAL_PORTALS.incomeTaxPortal],
    disclosure: MF_DISCLOSURE,
    enquiryValue: 'Investments — ELSS Tax Saving Funds',
    whatsappText: 'Hi FinAura Capital! I would like to enquire about ELSS Regular Plan mutual funds and Section 80C math.',
    keywords: ['elss', 'tax saving mutual fund', '80c', '3 year lock in', 'old regime'],
    supportsNjPortal: true,
    seo: {
      title: 'ELSS Tax Saving Mutual Funds (Sec 80C) | FinAura Capital',
      description:
        'Explore Regular Plan ELSS mutual funds (AMFI ARN-353581). Understand Old Regime Section 80C eligibility, 3-year per-installment lock-in & risks.',
    },
    authorization: {
      status: 'Partner Assistance — Verified',
      verified: true,
      badgeLabel: 'Partner Assistance — Verified (AMFI ARN-353581)',
      providerScope: 'Regular Plan ELSS MF Distribution via NJ Wealth',
    },
  },
  {
    id: 'inv-stocks-equity',
    name: 'Stocks and Equity',
    verticalSlug: 'investments',
    slug: 'stocks-and-equity',
    iconName: 'CandlestickChart',
    shortDescription:
      'Educational primer on listed equities, Demat/trading accounts, corporate actions, and how direct stocks differ from diversified equity mutual funds.',
    overview:
      'Direct stock investing involves buying shares of listed companies on NSE/BSE through a SEBI-registered stockbroker and holding them in a NSDL/CDSL Demat account. FinAura Capital provides general investor literacy comparing direct equity concentration risk against diversified equity mutual funds—and does NOT act as a SEBI-registered stockbroker or equity research analyst.',
    keyFeatures: [
      'Clarity on NSE/BSE equity settlement (T+1), Demat custody, and corporate actions.',
      'Comparison between single-stock business risk and diversified mutual fund portfolios.',
      'Capital gains & STT awareness for direct equity transactions.',
    ],
    whoMayBenefit: [
      'New investors deciding whether direct stock picking or diversified mutual funds fits their time and research capacity.',
      'Individuals wanting foundational literacy on Demat accounts and risk diversification.',
    ],
    eligibilityConsiderations: [
      'Opening and trading direct shares requires a SEBI-registered Stockbroker and Depository Participant.',
      'FinAura Capital does not offer stock tips, intraday calls, or direct equity broking services on this website.',
    ],
    requiredDocuments: [
      'For independent SEBI-registered broker onboarding: PAN, Aadhaar e-KYC, bank proof, and nominee nomination.',
    ],
    processSteps: [
      'Assess whether you have time and research bandwidth for single-stock analysis vs. professionally managed mutual funds.',
      'Verify any stockbroker’s SEBI registration directly on SEBI portals before opening a Demat account.',
      'Never rely on unsolicited tips or guaranteed-return stock groups.',
    ],
    exclusionsOrRisks: [
      'FinAura Capital has NO verified stockbroking, sub-broker, or SEBI Research Analyst / Investment Adviser registration.',
      'Direct equities carry high volatility, company-specific failure risk, and potential permanent capital loss.',
    ],
    faqs: [
      {
        question: 'Does FinAura Capital provide stock recommendations or Demat trading?',
        answer:
          'No. FinAura Capital is an AMFI-registered Mutual Fund Distributor (ARN-353581) and does not provide direct stock broking, stock tips, or SEBI Research Analyst / RIA advice.',
      },
    ],
    relatedServiceIds: ['inv-etfs-index-funds', 'inv-mutual-funds', 'tax-capital-gains'],
    relatedCalculators: [
      { tab: 'cagr', label: 'CAGR Calculator' },
      { tab: 'lumpsum', label: 'Compounding Illustration' },
      { tab: 'sip', label: 'SIP Illustration' },
    ],
    officialResources: [OFFICIAL_PORTALS.sebiScores],
    disclosure:
      'Educational information only: FinAura Capital is an AMFI-registered Mutual Fund Distributor (ARN-353581) and is NOT a SEBI-registered Stockbroker, Research Analyst, or Investment Adviser. Direct equity execution requires an independent SEBI-registered stockbroker.',
    enquiryValue: 'Investments — Stocks & Equity (Educational Information)',
    whatsappText: 'Hi FinAura Capital! I have a general educational question about equity mutual funds vs. direct stocks.',
    keywords: ['stocks', 'equity', 'shares', 'demat', 'nse', 'bse', 'direct equity'],
    supportsNjPortal: false,
    seo: {
      title: 'Stocks & Equity Literacy (Educational) | FinAura Capital',
      description:
        'Educational comparison of listed equities vs. diversified mutual funds. FinAura Capital provides literacy only and does not offer stockbroking or stock tips.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (No Stockbroking)',
      providerScope: 'Investor Literacy Only — Stockbroking Not Offered',
      pendingOwnerAction: 'Verified SEBI stockbroker/authorized-person tie-up not configured on site.',
    },
  },
  {
    id: 'inv-etfs-index-funds',
    name: 'ETFs and Index Funds',
    verticalSlug: 'investments',
    slug: 'etfs-and-index-funds',
    iconName: 'PieChart',
    shortDescription:
      'Understand passive index tracking—distinguishing exchange-traded ETFs (requiring a Demat/broker) from mutual fund Index Funds.',
    overview:
      'Index Funds and Exchange Traded Funds (ETFs) both aim to replicate a market benchmark such as Nifty 50, Sensex, or Gold prices rather than picking active stocks. While Index Mutual Funds (Regular Plans) can be accessed via NJ Wealth without a Demat account, ETFs trade intraday on stock exchanges and require a Demat and broking account.',
    keyFeatures: [
      'Passive rules-based benchmark replication with transparent portfolio holdings.',
      'Clear structural comparison: Index Mutual Funds (NAV-based, SIP-ready) vs. ETFs (exchange-traded, Demat required).',
      'Awareness of tracking error, tracking difference, and exchange bid-ask liquidity.',
    ],
    whoMayBenefit: [
      'Cost-conscious long-term investors comparing active vs. passive market exposure.',
      'Investors deciding between Index Mutual Funds (no Demat needed) and ETFs (Demat + brokerage applies).',
    ],
    eligibilityConsiderations: [
      'Exchange-traded ETFs require a separate SEBI-registered Demat & broking account and awareness of bid-ask spreads.',
      'Regular Plan Index Mutual Funds remain accessible under AMFI ARN-353581 without Demat custody.',
    ],
    requiredDocuments: [
      'PAN & Aadhaar KYC verification (plus Demat/broker account only if purchasing exchange ETFs directly).',
    ],
    processSteps: [
      'Understand tracking error and expense structure between Regular Index Mutual Funds and exchange ETFs.',
      'Check liquidity volumes before placing any exchange ETF order via an external broker.',
      'Evaluate Regular Plan Index Mutual Funds on NJ Wealth if preferring automated SIP execution without Demat.',
    ],
    exclusionsOrRisks: [
      'Index trackers fully experience market downturns because they remain nearly fully invested in the benchmark.',
      'Low-volume ETFs can experience wide bid-ask spreads on stock exchanges.',
    ],
    faqs: [
      {
        question: 'Can I invest in an Index Mutual Fund without a Demat account?',
        answer:
          'Yes. Index Mutual Funds (including Nifty 50 index funds) are open-ended mutual funds that work via standard SIP/lumpsum folios without requiring a Demat account, whereas ETFs trade on exchanges and require Demat.',
      },
    ],
    relatedServiceIds: ['inv-mutual-funds', 'inv-stocks-equity', 'inv-digital-gold'],
    relatedCalculators: [
      { tab: 'cagr', label: 'CAGR Calculator' },
      { tab: 'sip', label: 'SIP Calculator' },
      { tab: 'lumpsum', label: 'Lumpsum Calculator' },
    ],
    officialResources: [OFFICIAL_PORTALS.amfiIndia, OFFICIAL_PORTALS.sebiScores],
    disclosure:
      'Educational distinction: FinAura Capital (AMFI ARN-353581) facilitates Regular Plan Index Mutual Funds via NJ Wealth; exchange-traded ETFs require an external SEBI-registered stockbroker and Demat account. Direct Plan Index Funds are available independently.',
    enquiryValue: 'Investments — ETFs and Index Funds',
    whatsappText: 'Hi FinAura Capital! I want to understand ETFs vs. Regular Plan Index Mutual Funds.',
    keywords: ['etf', 'index fund', 'nifty 50', 'passive investing', 'gold etf', 'tracking error'],
    supportsNjPortal: false,
    seo: {
      title: 'ETFs and Index Funds Guide | FinAura Capital',
      description:
        'Learn how ETFs (Demat required) compare against Index Mutual Funds—covering tracking error, liquidity, costs, and SIP access.',
    },
    authorization: {
      status: 'Educational Information',
      verified: false,
      badgeLabel: 'Educational Information (Index MFs via ARN)',
      providerScope: 'ETF Literacy (Demat via External Broker) • Index MFs via ARN-353581',
    },
  },
  {
    id: 'inv-bonds-fixed-income',
    name: 'Bonds and Fixed Income',
    verticalSlug: 'investments',
    slug: 'bonds-and-fixed-income',
    iconName: 'Landmark',
    shortDescription:
      'Educational guide to Government Securities, corporate bonds, RBI Floating Rate Savings Bonds, and debt mutual fund alternatives.',
    overview:
      'Fixed-income instruments include Government Securities (G-Secs), Treasury Bills, State Development Loans, RBI Floating Rate Savings Bonds, and SEBI-regulated listed corporate bonds. FinAura Capital currently shares educational information on fixed-income yield, credit ratings, and duration risks; direct bond-platform distribution is marked Coming Soon pending verified partner arrangements.',
    keyFeatures: [
      'Clarity on YTM (Yield to Maturity), coupon frequency, credit rating tiers, and secondary liquidity.',
      'Comparison between individual bonds, bank Fixed Deposits, and Regular Plan Debt Mutual Funds.',
      'Interest-rate sensitivity (duration) and sovereign vs. corporate credit risk awareness.',
    ],
    whoMayBenefit: [
      'Conservative investors seeking fixed-income education alongside mutual fund debt categories.',
      'Retirees evaluating predictable interest schedules and credit safety principles.',
    ],
    eligibilityConsiderations: [
      'Direct exchange/OBPP bond purchases require Demat & KYC on SEBI-registered Online Bond Platform Providers or RBI Retail Direct.',
      'Regular Plan Debt & Liquid Mutual Funds are already accessible under AMFI ARN-353581.',
    ],
    requiredDocuments: [
      'PAN, Aadhaar KYC, bank proof (and Demat details where investing via external bond platforms or RBI Retail Direct).',
    ],
    processSteps: [
      'Evaluate liquidity needs and tax slab impact before locking capital into long-maturity bonds.',
      'Check SEBI credit ratings, secured vs. subordinated status, and call/put options.',
      'Explore RBI Retail Direct or Regular Plan Debt Mutual Funds while direct bond partner setup remains Coming Soon.',
    ],
    exclusionsOrRisks: [
      'No direct corporate bond broking or OBPP partnership is currently active on FinAura Capital.',
      'Unlisted or high-yield bonds carry significant default and illiquidity risk; higher yield implies higher credit risk.',
    ],
    faqs: [
      {
        question: 'Can I invest in Debt Mutual Funds through FinAura Capital right now?',
        answer:
          'Yes. While direct individual bond distribution is Coming Soon, Regular Plan Liquid, Short-Duration, Corporate Bond, and Gilt Mutual Funds are currently available under AMFI ARN-353581.',
      },
    ],
    relatedServiceIds: ['inv-mutual-funds', 'bank-fd', 'inv-swp'],
    relatedCalculators: [
      { tab: 'fd', label: 'Fixed Deposit Comparison' },
      { tab: 'cagr', label: 'CAGR Calculator' },
      { tab: 'swp', label: 'SWP Cash-Flow Model' },
    ],
    officialResources: [OFFICIAL_PORTALS.rbiSachet, OFFICIAL_PORTALS.sebiScores],
    disclosure:
      'Educational information / Coming Soon: FinAura Capital does not currently operate as a SEBI-registered Online Bond Platform Provider (OBPP) or bond broker. Regular Plan Debt Mutual Funds remain accessible via AMFI ARN-353581.',
    enquiryValue: 'Investments — Bonds and Fixed Income (Educational / Upcoming)',
    whatsappText: 'Hi FinAura Capital! I want to learn about Fixed Income options and Debt Mutual Funds.',
    keywords: ['bonds', 'fixed income', 'g-sec', 'rbi bonds', 'corporate bonds', 'debt funds'],
    supportsNjPortal: false,
    seo: {
      title: 'Bonds & Fixed Income Guide (Coming Soon) | FinAura Capital',
      description:
        'Educational guide to Government & corporate bonds, credit ratings, YTM, and Debt Mutual Funds. Direct bond platform tie-up is Coming Soon.',
    },
    authorization: {
      status: 'Coming Soon',
      verified: false,
      badgeLabel: 'Coming Soon (Educational Guide Live)',
      providerScope: 'Direct Bond Platform Pending Verification • Debt MFs via ARN-353581',
      pendingOwnerAction: 'Verify SEBI-registered OBPP / bond distribution tie-up before enabling execution.',
    },
  },
  {
    id: 'inv-digital-gold',
    name: 'Digital Gold',
    verticalSlug: 'investments',
    slug: 'digital-gold',
    iconName: 'Coins',
    shortDescription:
      'Educational comparison between unregulated online digital gold apps, Sovereign Gold Bonds, and SEBI-regulated Gold ETFs / Gold Mutual Funds.',
    overview:
      'Digital Gold sold via consumer apps allows buying fractional 24K gold online, but is generally NOT regulated by SEBI or RBI and carries GST plus buy-sell spread costs and counterparty custody risk. FinAura Capital provides objective educational clarity comparing Gold ETFs / Gold Mutual Funds (SEBI-regulated) with app-based digital gold, while direct Digital Gold partner arrangements remain unverified.',
    keyFeatures: [
      'Side-by-side educational comparison: Unregulated Digital Gold vs. SEBI-regulated Gold ETFs & Gold Mutual Funds.',
      'Transparent breakdown of 3% GST, spread markups, and storage/validity limits in consumer gold products.',
      'Access to Regular Plan Gold Mutual Funds via AMFI ARN-353581 where portfolio diversification is desired.',
    ],
    whoMayBenefit: [
      'Households allocating a modest 5%–10% portfolio hedge against inflation and currency risk.',
      'Investors wanting to understand regulatory safeguards before buying gold electronically.',
    ],
    eligibilityConsiderations: [
      'SEBI has cautioned investors regarding unregulated digital gold products outside regulated exchanges.',
      'Gold Mutual Funds (Fund of Funds investing in Gold ETFs) remain available under AMFI ARN-353581 without Demat.',
    ],
    requiredDocuments: [
      'PAN & Aadhaar KYC verification for regulated Gold Mutual Fund investments.',
    ],
    processSteps: [
      'Compare spread, 3% GST, storage tenure caps, and regulatory oversight across gold instruments.',
      'For SEBI-regulated exposure without physical making charges, review Gold Mutual Funds or Demat Gold ETFs.',
      'Keep gold as a portfolio diversifier rather than expecting steady income cash flows.',
    ],
    exclusionsOrRisks: [
      'App-based Digital Gold is NOT currently regulated by SEBI or RBI; counterparty & vault audit risks apply.',
      'FinAura Capital has no verified Digital Gold partner tie-up (Coming Soon / Educational only).',
    ],
    faqs: [
      {
        question: 'Is there a SEBI-regulated alternative to Digital Gold without needing a Demat account?',
        answer:
          'Yes. SEBI-regulated Gold Mutual Funds (Gold Fund of Funds investing in underlying Gold ETFs) can be purchased via SIP or lump sum without a Demat account.',
      },
    ],
    relatedServiceIds: ['inv-etfs-index-funds', 'inv-mutual-funds'],
    relatedCalculators: [
      { tab: 'inflation', label: 'Inflation Impact Calculator' },
      { tab: 'cagr', label: 'CAGR Calculator' },
      { tab: 'sip', label: 'SIP Illustration' },
    ],
    officialResources: [OFFICIAL_PORTALS.sebiScores, OFFICIAL_PORTALS.amfiIndia],
    disclosure:
      'Educational information / Coming Soon: Unregulated Digital Gold is not covered under SEBI investor protection mechanisms. FinAura Capital currently has no verified Digital Gold distribution arrangement; SEBI-regulated Gold Mutual Funds are accessible via AMFI ARN-353581.',
    enquiryValue: 'Investments — Digital Gold & Gold Funds (Educational)',
    whatsappText: 'Hi FinAura Capital! I want to compare Digital Gold vs. SEBI-regulated Gold Mutual Funds.',
    keywords: ['digital gold', 'gold mutual fund', 'gold etf', 'sgb', '24k gold'],
    supportsNjPortal: false,
    seo: {
      title: 'Digital Gold vs Gold Mutual Funds (Educational) | FinAura Capital',
      description:
        'Understand unregulated digital gold risks, spreads & GST compared against SEBI-regulated Gold ETFs and Gold Mutual Funds.',
    },
    authorization: {
      status: 'Coming Soon',
      verified: false,
      badgeLabel: 'Coming Soon (Educational Guide Live)',
      providerScope: 'Educational Comparison • Regulated Gold MFs via ARN-353581',
      pendingOwnerAction: 'Confirm whether to restrict strictly to SEBI-regulated Gold Mutual Funds.',
    },
  },
];
