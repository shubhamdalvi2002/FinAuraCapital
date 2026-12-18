import { KnowledgeDifficulty, KnowledgeSubjectCategorySlug, QuizQuestion } from './types';

export const QUIZ_QUESTIONS: ReadonlyArray<QuizQuestion> = [
  // 1. Investments (6 questions: 3 Beginner + 3 Intermediate)
  {
    id: 'quiz-inv-1',
    categorySlug: 'investments',
    difficulty: 'Beginner',
    question: 'Which statement accurately describes a Regular Plan vs. Direct Plan of the same mutual fund scheme?',
    options: [
      'Direct Plans invest in completely different stocks managed by a different fund manager',
      'Both share the same underlying portfolio; Regular Plans include distributor trail commission inside TER',
      'Regular Plans guarantee fixed returns whereas Direct Plans do not',
      'Direct Plans cannot be redeemed online',
    ],
    correctIndex: 1,
    explanation:
      'Both Direct and Regular plans hold the exact same portfolio under the same fund manager. Regular Plans carry a higher Total Expense Ratio (TER) because the AMC pays trail commission to the AMFI-registered distributor.',
  },
  {
    id: 'quiz-inv-2',
    categorySlug: 'investments',
    difficulty: 'Beginner',
    question: 'Why is buying an equity NFO at ₹10 NAV NOT inherently "cheaper" than an existing fund at ₹100 NAV?',
    options: [
      'Because ₹10 NAV funds charge double exit load',
      'Because percentage portfolio growth determines rupee return regardless of starting unit price',
      'Because SEBI sets all mutual fund NAVs back to ₹10 every April',
      'Because ₹10 NAV funds give fewer units per ₹1,000',
    ],
    correctIndex: 1,
    explanation:
      'A 12% rise in identical portfolios turns ₹10 into ₹11.20 and ₹100 into ₹112.00. In both cases, a ₹1,00,000 investment grows to ₹1,12,000.',
  },
  {
    id: 'quiz-inv-3',
    categorySlug: 'investments',
    difficulty: 'Beginner',
    question: 'What is the primary benefit of Rupee Cost Averaging in a monthly SIP?',
    options: [
      'It eliminates all risk of market losses permanently',
      'It automatically buys more units when NAV dips and fewer when NAV rallies',
      'It locks in a fixed bank-like annual interest rate',
      'It waives all capital gains taxes automatically',
    ],
    correctIndex: 1,
    explanation:
      'Investing a fixed rupee amount periodically acquires more units at lower prices and fewer at higher prices, reducing single-day timing risk.',
  },
  {
    id: 'quiz-inv-4',
    categorySlug: 'investments',
    difficulty: 'Intermediate',
    question: 'If you invest ₹5,000/month in an ELSS SIP, when do units purchased in March 2027 unlock?',
    options: [
      'March 2028 (1 year from purchase)',
      'March 2029 (3 years from the very first SIP installment)',
      'March 2030 (3 years from that specific installment’s allotment date)',
      'Never unless converted to a Direct Plan',
    ],
    correctIndex: 2,
    explanation:
      'Every individual ELSS SIP installment carries an independent statutory 3-year lock-in counted from its respective unit allotment date.',
  },
  {
    id: 'quiz-inv-5',
    categorySlug: 'investments',
    difficulty: 'Intermediate',
    question: 'What happens legally when a Systematic Transfer Plan (STP) moves money from a liquid fund to an equity fund?',
    options: [
      'It counts as a taxable redemption from the source liquid scheme followed by a purchase in equity',
      'It is completely tax-exempt because both schemes are within one AMC',
      'It freezes all existing SIPs permanently',
      'It converts equity units into bank FD balances',
    ],
    correctIndex: 0,
    explanation:
      'Each STP transfer is treated as a redemption of source scheme units subject to applicable capital gains tax and exit load rules.',
  },
  {
    id: 'quiz-inv-6',
    categorySlug: 'investments',
    difficulty: 'Intermediate',
    question: 'Which metric best captures annualized returns across multiple irregular SIP deposits and withdrawals?',
    options: ['Simple Absolute Return', 'Face Value Yield', 'XIRR (Extended Internal Rate of Return)', 'IDCW Ratio'],
    correctIndex: 2,
    explanation:
      'While CAGR suits point-to-point single cash flows, XIRR accurately annualizes multiple cash flows occurring on different dates.',
  },

  // 2. Insurance (6 questions)
  {
    id: 'quiz-ins-1',
    categorySlug: 'insurance',
    difficulty: 'Beginner',
    question: 'What is the core financial purpose of pure Term Life Insurance?',
    options: [
      'Generating high short-term trading profits',
      'Replacing lost household income and covering liabilities for financial dependents if the insured passes away',
      'Paying guaranteed annual cash bonuses every December',
      'Reimbursing routine outpatient dentist bills',
    ],
    correctIndex: 1,
    explanation:
      'Pure term life insurance provides maximum protection cover for dependents during working years without bundling high-fee investment components.',
  },
  {
    id: 'quiz-ins-2',
    categorySlug: 'insurance',
    difficulty: 'Beginner',
    question: 'Under India’s Motor Vehicles Act, which motor insurance cover is legally mandatory to drive on public roads?',
    options: [
      'Zero Depreciation Add-On only',
      'Third-Party Liability Insurance',
      'Engine Hydrostatic Lock Rider',
      'Return-to-Invoice Cover',
    ],
    correctIndex: 1,
    explanation:
      'Third-Party liability insurance is mandatory by law to cover injury, death, or property damage caused to third parties; Own Damage cover is optional protection for your own vehicle.',
  },
  {
    id: 'quiz-ins-3',
    categorySlug: 'insurance',
    difficulty: 'Beginner',
    question: 'What does an "Indemnity" health insurance policy do when hospitalization occurs?',
    options: [
      'Pays a fixed ₹10 Lakh bonus regardless of hospital bill size',
      'Reimburses or cashless-settles actual eligible hospital bills up to Sum Insured and policy terms',
      'Automatically invests unused premiums in Nifty 50',
      'Pays off home loan EMIs indefinitely',
    ],
    correctIndex: 1,
    explanation:
      'Standard medical insurance is an indemnity contract covering admissible hospitalization charges subject to Sum Insured, sub-limits, co-pay, and waiting periods.',
  },
  {
    id: 'quiz-ins-4',
    categorySlug: 'insurance',
    difficulty: 'Intermediate',
    question: 'How does a Super Top-Up health plan differ from a standard Top-Up plan?',
    options: [
      'Super Top-Ups waive all pre-existing waiting periods from Day 1',
      'Super Top-Ups apply the deductible against cumulative bills across the whole policy year rather than per claim',
      'Super Top-Ups only cover two-wheeler accidents',
      'Super Top-Ups refund 100% premium if no claim is made',
    ],
    correctIndex: 1,
    explanation:
      'If two separate hospitalizations of ₹3.5L and ₹4.5L happen in one year under a ₹5L deductible, a Super Top-Up aggregates both (₹8L total) and triggers coverage for bills above ₹5L.',
  },
  {
    id: 'quiz-ins-5',
    categorySlug: 'insurance',
    difficulty: 'Intermediate',
    question: 'If a health policy has a ₹5,000/day room-rent cap and the patient selects a ₹10,000/day room, what commonly happens?',
    options: [
      'The insurer pays the full surgery bill and only deducts ₹5,000/day room difference',
      'Proportionate deduction may reduce non-package surgeon/OT bills across the entire claim',
      'The policy automatically upgrades to VIP Sum Insured',
      'Nothing changes because room rent never affects OT charges',
    ],
    correctIndex: 1,
    explanation:
      'Policies with room-rent sub-limits typically apply proportionate reductions to associated medical charges billed in higher room categories.',
  },
  {
    id: 'quiz-ins-6',
    categorySlug: 'insurance',
    difficulty: 'Intermediate',
    question: 'What is the primary distinction of a Critical Illness policy compared with regular hospitalization insurance?',
    options: [
      'It pays an agreed fixed lump sum upon confirmed diagnosis of a listed illness meeting survival terms',
      'It pays double for minor viral fevers',
      'It requires zero medical underwriting',
      'It replaces statutory motor insurance',
    ],
    correctIndex: 0,
    explanation:
      'Critical Illness policies are fixed-benefit plans paying a lump sum upon diagnosis of specified major conditions (subject to waiting & survival periods), usable for income recovery or home care.',
  },

  // 3. Banking (6 questions)
  {
    id: 'quiz-bank-1',
    categorySlug: 'banking',
    difficulty: 'Beginner',
    question: 'Up to what combined limit does DICGC insure a depositor’s principal + accrued interest per insured bank?',
    options: ['₹1,00,000', '₹2,50,000', '₹5,00,000', 'Unlimited for all banks'],
    correctIndex: 2,
    explanation:
      'DICGC insures up to ₹5,00,000 (principal + interest combined across all branches of a single bank in the same right and capacity).',
  },
  {
    id: 'quiz-bank-2',
    categorySlug: 'banking',
    difficulty: 'Beginner',
    question: 'Which deposit account category is built for high daily business transaction volume and typically earns zero interest?',
    options: ['Savings Account', 'Current Account', 'Public Provident Fund', 'Recurring Deposit'],
    correctIndex: 1,
    explanation:
      'Current Accounts serve commercial enterprises needing unrestricted transaction limits and overdraft flexibility, and generally carry zero interest under RBI norms.',
  },
  {
    id: 'quiz-bank-3',
    categorySlug: 'banking',
    difficulty: 'Beginner',
    question: 'Which day of the month is critical to maximize monthly interest inside a PPF account?',
    options: [
      'On or before the 5th day of each month',
      'Strictly the 15th of the month',
      'Only March 31 every year',
      'The last Sunday of each month',
    ],
    correctIndex: 0,
    explanation:
      'PPF interest is computed on the lowest balance between the close of the 5th day and the end of each month; depositing by the 5th captures that month’s interest.',
  },
  {
    id: 'quiz-bank-4',
    categorySlug: 'banking',
    difficulty: 'Intermediate',
    question: 'When does a PPF account opened on August 18, 2026 normally reach statutory 15-year maturity?',
    options: ['August 18, 2041', 'March 31, 2041', 'April 1, 2042', 'August 18, 2042'],
    correctIndex: 2,
    explanation:
      'Under the Public Provident Fund Scheme 2019, maturity runs for Opening FY (FY 2026–27) plus 15 complete post-opening financial years (ending March 31, 2042 -> matures April 1, 2042).',
  },
  {
    id: 'quiz-bank-5',
    categorySlug: 'banking',
    difficulty: 'Intermediate',
    question: 'What is a key difference between NRE and NRO accounts for FEMA NRIs?',
    options: [
      'NRE accounts accept foreign earnings and allow free repatriation; NRO accounts hold India-sourced income subject to Indian tax & TDS',
      'NRO interest is completely tax-free while NRE interest is taxed at 30%',
      'Both accounts operate only in US Dollars',
      'NRE accounts are mandatory for resident Indian students',
    ],
    correctIndex: 0,
    explanation:
      'NRE holds repatriable foreign remittances (interest generally tax-exempt for FEMA NRIs), whereas NRO receives Indian income like rent or dividends and attracts Indian taxation/TDS.',
  },
  {
    id: 'quiz-bank-6',
    categorySlug: 'banking',
    difficulty: 'Intermediate',
    question: 'Which statement about bank Fixed Deposit TDS under Section 194A is accurate?',
    options: [
      'Submitting Form 15G/15H makes FD interest permanently exempt even for 30% bracket earners',
      'TDS is a pre-collected tax credit reconciled against your actual slab liability in your ITR',
      'Cumulative FDs never incur income tax until age 70',
      'NBFC fixed deposits carry the exact same DICGC ₹5L bank insurance',
    ],
    correctIndex: 1,
    explanation:
      'FD interest is taxable annually/on accrual per accounting method; banks deduct TDS above statutory limits as advance credit reported in Form 26AS/AIS.',
  },

  // 4. Loans and Credit (6 questions)
  {
    id: 'quiz-loan-1',
    categorySlug: 'loans',
    difficulty: 'Beginner',
    question: 'In a standard reducing-balance loan EMI, how does the interest vs. principal composition change over time?',
    options: [
      'Early EMIs are mostly principal; later EMIs are mostly interest',
      'Early EMIs are interest-heavy; principal repayment share increases steadily as balance falls',
      'Interest and principal remain 50/50 every month',
      'Principal is paid only in the final month',
    ],
    correctIndex: 1,
    explanation:
      'Because monthly interest is calculated on remaining unpaid principal, opening EMIs carry high interest and small principal deductions before flipping later in tenure.',
  },
  {
    id: 'quiz-loan-2',
    categorySlug: 'loans',
    difficulty: 'Beginner',
    question: 'What happens if you pay only the "Minimum Amount Due" on a credit card statement?',
    options: [
      'Zero interest is charged on the remaining balance',
      'Late fee default is avoided, yet steep finance charges accrue on the unpaid balance and new purchases',
      'Your credit limit automatically doubles',
      'The remaining balance is waived after 90 days',
    ],
    correctIndex: 1,
    explanation:
      'Paying only Minimum Amount Due leaves the revolving balance exposed to heavy annualized interest (often 36%–48% p.a.) and erodes the interest-free grace period.',
  },
  {
    id: 'quiz-loan-3',
    categorySlug: 'loans',
    difficulty: 'Beginner',
    question: 'Which document mandated by RBI displays the true all-inclusive APR and upfront fees before signing a retail loan?',
    options: ['PAN Card', 'Key Fact Statement (KFS)', 'Cancelled Cheque', 'Form 16'],
    correctIndex: 1,
    explanation:
      'RBI requires banks and NBFCs to furnish a standardized Key Fact Statement (KFS) showing principal, all fees, penal charges, and Annual Percentage Rate (APR).',
  },
  {
    id: 'quiz-loan-4',
    categorySlug: 'loans',
    difficulty: 'Intermediate',
    question: 'Why does a 10% "flat rate" 3-year loan cost dramatically more than a 10% reducing-balance loan?',
    options: [
      'Flat-rate interest keeps charging 10% on the full original principal throughout all 3 years even as you repay monthly',
      'Reducing-balance loans double the principal every year',
      'Flat-rate loans omit monthly EMIs',
      'There is no mathematical difference',
    ],
    correctIndex: 0,
    explanation:
      'Charging interest on initial principal rather than shrinking monthly balance pushes a 10% 3-year flat rate close to ~18% effective reducing APR.',
  },
  {
    id: 'quiz-loan-5',
    categorySlug: 'loans',
    difficulty: 'Intermediate',
    question: 'What key risk arises in a Loan Against Mutual Funds (LAMF) if equity markets fall sharply?',
    options: [
      'The fund manager switches units into gold automatically',
      'Collateral shortfall can trigger a margin call or forced unit liquidation at depressed market NAVs',
      'Loan interest rate drops to 0%',
      'The 3-year ELSS lock-in cancels immediately',
    ],
    correctIndex: 1,
    explanation:
      'If collateral value declines below permitted LTV bounds, lenders issue margin calls requiring top-up collateral/repayment or enforce the lien by redeeming units.',
  },
  {
    id: 'quiz-loan-6',
    categorySlug: 'loans',
    difficulty: 'Intermediate',
    question: 'Which action applies under RBI fair-practice norms on floating-rate home loans taken by individuals for non-business use?',
    options: [
      'Mandatory 5% foreclosure penalty on any partial prepayment',
      'Zero foreclosure/prepayment penalty applies on early closure or partial prepayments',
      'Lenders cannot link home loans to external benchmarks',
      'Interest resets happen only once every 10 years',
    ],
    correctIndex: 1,
    explanation:
      'RBI directives prohibit foreclosure charges/prepayment penalties on floating-rate term loans sanctioned to individual borrowers for purposes other than business.',
  },

  // 5. Income Tax, GST and Accounting (6 questions)
  {
    id: 'quiz-tax-1',
    categorySlug: 'tax-gst-accounting',
    difficulty: 'Beginner',
    question: 'Which statement is true about Section 80C deductions (ELSS, PPF, Term Insurance) for FY 2026–27?',
    options: [
      'Available identically under both Old and New Tax Regimes',
      'Available exclusively under the Old Tax Regime up to a combined ₹1,50,000 cap',
      'Unlimited with no annual ceiling',
      'Only available for GST-registered shopkeepers',
    ],
    correctIndex: 1,
    explanation:
      'Section 80C deductions (capped at ₹1,50,000 across eligible instruments) are permitted under the Old Tax Regime, while the default New Regime drops 80C.',
  },
  {
    id: 'quiz-tax-2',
    categorySlug: 'tax-gst-accounting',
    difficulty: 'Beginner',
    question: 'What happens to a GST invoice raised from a Mumbai vendor to a customer located in Pune (same state)?',
    options: [
      'Full IGST applies',
      'Split equally into CGST + SGST (half rate each)',
      'Zero GST applies on intra-state supplies',
      'Only UTGST applies',
    ],
    correctIndex: 1,
    explanation:
      'Intra-state supplies (within Maharashtra) split total GST equally between Central GST (CGST) and State GST (SGST), whereas inter-state supplies attract IGST.',
  },
  {
    id: 'quiz-tax-3',
    categorySlug: 'tax-gst-accounting',
    difficulty: 'Beginner',
    question: 'Which fundamental equation must every Balance Sheet satisfy?',
    options: [
      'Revenue − Tax = Gross Margin',
      'Assets = Liabilities + Owner’s Equity',
      'Sales + GST = Net Profit',
      'Bank Cash = Total Turnover',
    ],
    correctIndex: 1,
    explanation:
      'A Balance Sheet captures financial position on a date where total enterprise Assets equal Liabilities plus Owner’s/Shareholders’ Equity.',
  },
  {
    id: 'quiz-tax-4',
    categorySlug: 'tax-gst-accounting',
    difficulty: 'Intermediate',
    question: 'Why must you review AIS alongside Form 16 before filing your ITR?',
    options: [
      'AIS lists bank savings interest, dividends, FD interest, and mutual fund trades that Form 16 does not show',
      'AIS automatically files GST returns for employees',
      'Form 16 replaces capital gains tax completely',
      'AIS applies only to retired non-residents',
    ],
    correctIndex: 0,
    explanation:
      'Form 16 reflects only employer-reported salary/TDS, whereas AIS aggregates interest, dividends, and securities redemptions across institutions.',
  },
  {
    id: 'quiz-tax-5',
    categorySlug: 'tax-gst-accounting',
    difficulty: 'Intermediate',
    question: 'Which GST statement shows auto-drafted Input Tax Credit (ITC) based on your suppliers’ filed GSTR-1?',
    options: ['GSTR-1', 'GSTR-2B', 'Form 15G', 'Form 19'],
    correctIndex: 1,
    explanation:
      'GSTR-2B is the static monthly auto-drafted ITC statement reflecting supplier invoices uploaded in GSTR-1, which you reconcile before settling GSTR-3B.',
  },
  {
    id: 'quiz-tax-6',
    categorySlug: 'tax-gst-accounting',
    difficulty: 'Intermediate',
    question: 'In a partial mutual fund redemption from an active SIP folio, which accounting rule determines unit cost and holding period?',
    options: [
      'LIFO (Last-In, First-Out)',
      'FIFO (First-In, First-Out)',
      'Random unit sampling',
      'Average NAV cost basis for tax holding days',
    ],
    correctIndex: 1,
    explanation:
      'Indian income tax rules apply First-In, First-Out (FIFO) folio-by-folio, treating earliest purchased SIP units as sold first.',
  },

  // 6. PF and EPFO (6 questions)
  {
    id: 'quiz-pf-1',
    categorySlug: 'pf-epfo',
    difficulty: 'Beginner',
    question: 'How many Universal Account Numbers (UANs) should an employee ideally maintain across multiple job changes?',
    options: [
      'One new UAN for every employer',
      'One lifelong 12-digit UAN linking multiple Member IDs',
      'Three UANs maximum',
      'Zero UANs if salary is below ₹50,000',
    ],
    correctIndex: 1,
    explanation:
      'UAN is permanently portable across employers; providing your existing UAN on joining ensures each new Member ID links underneath one umbrella.',
  },
  {
    id: 'quiz-pf-2',
    categorySlug: 'pf-epfo',
    difficulty: 'Beginner',
    question: 'Which safety rule is mandatory when seeking independent guidance on PF/EPFO workflows?',
    options: [
      'Share UAN password and Aadhaar OTP so someone else can log in faster',
      'Never share your UAN password, banking PINs, or Aadhaar/EPFO OTPs with anyone',
      'Email ATM PINs to HR weekly',
      'Create a new UAN every time you forget your password',
    ],
    correctIndex: 1,
    explanation:
      'EPFO portals protect account modifications and withdrawals via Aadhaar OTPs and passwords—always enter credentials yourself strictly on official epfindia.gov.in URLs.',
  },
  {
    id: 'quiz-pf-3',
    categorySlug: 'pf-epfo',
    difficulty: 'Beginner',
    question: 'Which EPFO form is used for an online PF balance transfer from a former employer to your current employer?',
    options: ['Form 31', 'Form 13', 'Form 15H', 'GSTR-3B'],
    correctIndex: 1,
    explanation:
      'Form 13 ("One Member – One EPF Account") merges accumulated EPF balances and pension service duration into your current Member ID.',
  },
  {
    id: 'quiz-pf-4',
    categorySlug: 'pf-epfo',
    difficulty: 'Intermediate',
    question: 'When can an employee self-mark "Date of Exit" on the EPFO Member Portal if a past employer has not updated it?',
    options: [
      'On the morning of resignation before final payroll',
      'Once at least 2 months have passed after the last employer PF contribution month',
      'Only after turning age 60',
      'Never; employees cannot self-update Date of Exit',
    ],
    correctIndex: 1,
    explanation:
      'EPFO enables member self-service Date of Exit updates (via Aadhaar OTP) once two full months pass following the employer’s final contribution month.',
  },
  {
    id: 'quiz-pf-5',
    categorySlug: 'pf-epfo',
    difficulty: 'Intermediate',
    question: 'What is true about the 8.33% employer contribution directed to EPS-95 during a Form 13 PF transfer?',
    options: [
      'EPS cash transfers into EPF cash immediately',
      'EPS service duration/history carries forward via Form 13/Annexure-K rather than moving EPS funds into EPF balance',
      'EPS is forfeited whenever you switch jobs',
      'EPS pays double interest inside Form 31 advances',
    ],
    correctIndex: 1,
    explanation:
      'While EPF rupee corpus transfers directly into the new Member ID, EPS pension service history consolidates via Annexure-K to help meet 10-year pension eligibility.',
  },
  {
    id: 'quiz-pf-6',
    categorySlug: 'pf-epfo',
    difficulty: 'Intermediate',
    question: 'Which three statutory benefits operate alongside active EPF membership under the EPF & MP Act?',
    options: [
      'EPF Savings, EPS-95 Pension, and EDLI Life Assurance (with e-Nomination)',
      'Mutual Fund SIP, Motor Cover, and GST ITC',
      'Credit Card Limit, Home Loan Subsidy, and FCNR',
      'PPF Extension, Section 80D, and Equity Broking',
    ],
    correctIndex: 0,
    explanation:
      'EPFO administers EPF lump-sum savings, EPS-95 retirement/family pension, and employer-funded EDLI death-in-service assurance.',
  },

  // 7. Personal Finance and Financial Planning (6 questions)
  {
    id: 'quiz-plan-1',
    categorySlug: 'personal-finance',
    difficulty: 'Beginner',
    question: 'Where should a household’s 3–6 month Emergency Fund primarily be held?',
    options: [
      'Small-cap equity mutual funds for maximum CAGR',
      '3-year locked-in ELSS units',
      'Instant-access liquid options such as savings accounts or sweep-ready FDs',
      'Unregulated high-yield private schemes',
    ],
    correctIndex: 2,
    explanation:
      'Emergency funds require immediate accessibility and capital stability during crises rather than volatile equity exposure or statutory lock-ins.',
  },
  {
    id: 'quiz-plan-2',
    categorySlug: 'personal-finance',
    difficulty: 'Beginner',
    question: 'Why does "pay yourself first" work better than saving what remains at month-end?',
    options: [
      'Automating goal SIPs/RDs soon after income credit prevents discretionary lifestyle creep from consuming savings',
      'Banks charge zero fees only on the 1st of every month',
      'It eliminates household utility bills',
      'It doubles salary automatically',
    ],
    correctIndex: 0,
    explanation:
      'Reversing cash flow—automating goal contributions upfront and budgeting within remaining funds—builds consistent long-term savings discipline.',
  },
  {
    id: 'quiz-plan-3',
    categorySlug: 'personal-finance',
    difficulty: 'Beginner',
    question: 'What is a guaranteed red flag of a financial scam?',
    options: [
      'A published SEBI Riskometer rating on an AMC factsheet',
      'Promises of "assured 3% monthly stock profits" or requests for your OTP / UPI PIN to unlock KYC',
      'Checking DICGC registration on dicgc.org.in',
      'Reviewing a Key Fact Statement before taking a bank loan',
    ],
    correctIndex: 1,
    explanation:
      'Regulated market investments never offer guaranteed double-digit monthly returns, and genuine KYC/banks never ask for OTPs, PINs, or verification fee transfers.',
  },
  {
    id: 'quiz-plan-4',
    categorySlug: 'personal-finance',
    difficulty: 'Intermediate',
    question: 'If an educational course costs ₹10,00,000 today and faces 7% annual inflation, roughly what will it cost in 10 years?',
    options: ['₹10,70,000', '₹17,00,000', '₹19,67,151', '₹7,00,000'],
    correctIndex: 2,
    explanation:
      'Inflation compounds exponentially: ₹10,00,000 × (1.07)^10 ≈ ₹19,67,151—nearly double today’s sticker price.',
  },
  {
    id: 'quiz-plan-5',
    categorySlug: 'personal-finance',
    difficulty: 'Intermediate',
    question: 'How should asset allocation generally evolve as a 10-year equity-funded goal enters its final 12–18 months?',
    options: [
      'Increase small-cap equity exposure to 100%',
      'Gradually de-risk / shift needed corpus toward safer liquid or low-volatility debt options',
      'Convert all savings into a 20-year personal loan',
      'Freeze bank accounts',
    ],
    correctIndex: 1,
    explanation:
      'Gliding accumulated goal funds out of volatile equities 1–2 years before the spend date protects the target against sudden pre-deadline market downturns.',
  },
  {
    id: 'quiz-plan-6',
    categorySlug: 'personal-finance',
    difficulty: 'Intermediate',
    question: 'Which statement explains "Real Return" accurately?',
    options: [
      'Headline FD rate before taxes and inflation',
      'Net purchasing-power growth remaining after accounting for taxes and inflation',
      'Gross monthly salary before EPF deductions',
      'Only dividend cashouts excluding NAV changes',
    ],
    correctIndex: 1,
    explanation:
      'Real return measures whether your wealth actually grew faster than rising living costs after paying applicable income taxes.',
  },
];

export interface QuizFilterOptions {
  categorySlug: KnowledgeSubjectCategorySlug;
  difficulty?: KnowledgeDifficulty | 'All';
}

export function getQuizQuestions({
  categorySlug,
  difficulty = 'All',
}: QuizFilterOptions): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => {
    if (q.categorySlug !== categorySlug) return false;
    if (difficulty !== 'All' && q.difficulty !== difficulty) return false;
    return true;
  });
}

export interface QuizScoreResult {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  percentage: number;
}

export function scoreQuizAnswers(
  questions: ReadonlyArray<QuizQuestion>,
  selectedAnswers: Record<string, number>
): QuizScoreResult {
  const totalQuestions = questions.length;
  let answeredCount = 0;
  let correctCount = 0;

  for (const q of questions) {
    const choice = selectedAnswers[q.id];
    if (typeof choice === 'number' && Number.isInteger(choice)) {
      answeredCount += 1;
      if (choice === q.correctIndex) {
        correctCount += 1;
      }
    }
  }

  const percentage =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  return {
    totalQuestions,
    answeredCount,
    correctCount,
    percentage,
  };
}
