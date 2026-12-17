import type { jsPDF as JsPdfInstance } from 'jspdf';
import {
  PDF_COLORS,
  PDF_LAYOUT,
  addBrandedContinuationPage,
  formatReportDate,
  loadCompanyLogo,
  renderBrandedPdfHeader,
  renderPdfFooters,
} from './pdfBranding';
import {
  CalcType,
  CompoundingFrequency,
  DurationUnit,
  ELSSMode,
  GSTMode,
  GSTSupplyType,
  InflationMode,
  PPFContributionMode,
  PPFContributionTiming,
  PPF_DEFAULT_OPENING_FY,
  PPF_DEFAULT_RATE,
  PPF_RATE_EFFECTIVE_PERIOD,
  SIPStepUpType,
  SIPTiming,
  TaxFinancialYear,
  calculateCAGR,
  calculateELSS,
  calculateEMI,
  calculateEPF,
  calculateEmergencyFund,
  calculateFD,
  calculateGST,
  calculateGoal,
  calculateHLV,
  calculateIncomeTax,
  calculateInflation,
  calculateLumpsum,
  calculatePPF,
  calculateRD,
  calculateRetirement,
  calculateSIP,
  calculateSTP,
  calculateSWP,
  calculateStepUpSIPComparison,
} from './calculatorMath';
import { formatCurrency, formatExactInr } from './utils';

export interface CalculatorPlansState {
  sip: {
    amount: number;
    rate: number;
    years: number;
    timing: SIPTiming;
    stepUpEnabled: boolean;
    stepUpType: SIPStepUpType;
    stepUpPct: number;
    stepUpAmount: number;
  };
  lumpsum: {
    principal: number;
    rate: number;
    years: number;
  };
  elss: {
    mode: ELSSMode;
    sipAmount: number;
    lumpsumAmount: number;
    rate: number;
    years: number;
    taxSlab: number;
    existing80C: number;
  };
  swp: {
    corpus: number;
    withdrawal: number;
    rate: number;
  };
  stp: {
    lump: number;
    transfer: number;
    srcRate: number;
    tgtRate: number;
  };
  retirement: {
    currentAge: number;
    retireAge: number;
    expenses: number;
    inflation: number;
    preReturn: number;
    postReturn: number;
    payoutYears: number;
    existingSavings: number;
  };
  emi: {
    loanAmount: number;
    interestRate: number;
    tenure: number;
  };
  goal: {
    target: number;
    years: number;
    returns: number;
    inflationRate: number;
    existingSavings: number;
  };
  epf: {
    basicSalary: number;
    years: number;
    rate: number;
    employeePct: number;
    employerEpfPct: number;
    salaryGrowth: number;
    existingBalance: number;
  };
  tax: {
    grossIncome: number;
    section80C: number;
    section80D: number;
    otherDeductions: number;
    isSalaried: boolean;
    financialYear: TaxFinancialYear;
  };
  'step-up-sip': {
    amount: number;
    rate: number;
    years: number;
    timing: SIPTiming;
    stepUpType: SIPStepUpType;
    stepUpPct: number;
    stepUpAmount: number;
  };
  fd: {
    principal: number;
    rate: number;
    durationValue: number;
    durationUnit: DurationUnit;
    compounding: CompoundingFrequency;
  };
  rd: {
    monthlyDeposit: number;
    rate: number;
    durationValue: number;
    durationUnit: DurationUnit;
  };
  ppf: {
    contribution: number;
    contributionMode: PPFContributionMode;
    annualRate: number;
    years: number;
    timing: PPFContributionTiming;
    extendWithContribution: boolean;
    openingFinancialYear: number;
    openingMonth?: number;
  };
  gst: {
    amount: number;
    rate: number;
    mode: GSTMode;
    supplyType: GSTSupplyType;
  };
  cagr: {
    initialValue: number;
    finalValue: number;
    durationValue: number;
    durationUnit: DurationUnit;
  };
  hlv: {
    currentAge: number;
    retireAge: number;
    annualIncome: number;
    personalExpenses: number;
    dependencyYears: number;
    incomeGrowthRate: number;
    discountRate: number;
    existingLiabilities: number;
    existingFinancialAssets: number;
    existingLifeCover: number;
  };
  inflation: {
    mode: InflationMode;
    amount: number;
    rate: number;
    years: number;
  };
  'emergency-fund': {
    householdExpenses: number;
    loanEmis: number;
    otherObligations: number;
    coverageMonths: number;
    existingLiquidSavings: number;
    monthlyContribution: number;
  };
}

export const DEFAULT_CALCULATOR_PLANS_STATE: CalculatorPlansState = {
  sip: {
    amount: 10000,
    rate: 12,
    years: 10,
    timing: 'beginning',
    stepUpEnabled: false,
    stepUpType: 'percentage',
    stepUpPct: 10,
    stepUpAmount: 1000,
  },
  lumpsum: {
    principal: 500000,
    rate: 12,
    years: 10,
  },
  elss: {
    mode: 'sip',
    sipAmount: 12500,
    lumpsumAmount: 150000,
    rate: 12,
    years: 5,
    taxSlab: 30,
    existing80C: 0,
  },
  swp: {
    corpus: 2000000,
    withdrawal: 15000,
    rate: 8,
  },
  stp: {
    lump: 500000,
    transfer: 25000,
    srcRate: 6.5,
    tgtRate: 12,
  },
  retirement: {
    currentAge: 30,
    retireAge: 60,
    expenses: 50000,
    inflation: 6,
    preReturn: 12,
    postReturn: 8,
    payoutYears: 25,
    existingSavings: 0,
  },
  emi: {
    loanAmount: 2500000,
    interestRate: 8.5,
    tenure: 20,
  },
  goal: {
    target: 2000000,
    years: 10,
    returns: 12,
    inflationRate: 6,
    existingSavings: 0,
  },
  epf: {
    basicSalary: 45000,
    years: 20,
    rate: 8.25,
    employeePct: 12,
    employerEpfPct: 3.67,
    salaryGrowth: 5,
    existingBalance: 150000,
  },
  tax: {
    grossIncome: 1400000,
    section80C: 150000,
    section80D: 25000,
    otherDeductions: 150000,
    isSalaried: true,
    financialYear: '2026-27',
  },
  'step-up-sip': {
    amount: 10000,
    rate: 12,
    years: 15,
    timing: 'beginning',
    stepUpType: 'percentage',
    stepUpPct: 10,
    stepUpAmount: 1000,
  },
  fd: {
    principal: 500000,
    rate: 7.1,
    durationValue: 5,
    durationUnit: 'years',
    compounding: 'quarterly',
  },
  rd: {
    monthlyDeposit: 10000,
    rate: 7.0,
    durationValue: 60,
    durationUnit: 'months',
  },
  ppf: {
    contribution: 150000,
    contributionMode: 'annual',
    annualRate: PPF_DEFAULT_RATE,
    years: 15,
    timing: 'before-5th',
    extendWithContribution: true,
    openingFinancialYear: PPF_DEFAULT_OPENING_FY,
    openingMonth: 4,
  },
  gst: {
    amount: 100000,
    rate: 18,
    mode: 'exclusive',
    supplyType: 'intra-state',
  },
  cagr: {
    initialValue: 250000,
    finalValue: 550000,
    durationValue: 5,
    durationUnit: 'years',
  },
  hlv: {
    currentAge: 32,
    retireAge: 60,
    annualIncome: 1500000,
    personalExpenses: 300000,
    dependencyYears: 25,
    incomeGrowthRate: 6,
    discountRate: 7.5,
    existingLiabilities: 2000000,
    existingFinancialAssets: 800000,
    existingLifeCover: 5000000,
  },
  inflation: {
    mode: 'future-cost',
    amount: 100000,
    rate: 6,
    years: 10,
  },
  'emergency-fund': {
    householdExpenses: 45000,
    loanEmis: 20000,
    otherObligations: 10000,
    coverageMonths: 6,
    existingLiquidSavings: 150000,
    monthlyContribution: 25000,
  },
};

export interface BulkReportConfig {
  plans: CalculatorPlansState;
  includedTabs: CalcType[];
  generatedAt?: Date;
}

export interface BulkCalculatorSection {
  id: CalcType;
  title: string;
  category: string;
  primaryInputSummary: string;
  horizonSummary: string;
  headlineLabel: string;
  headlineValue: string;
  assumptions: Array<{ label: string; value: string }>;
  metrics: Array<{ label: string; value: string; highlight?: boolean }>;
  splitBar: {
    leftLabel: string;
    leftValue: number;
    rightLabel: string;
    rightValue: number;
  };
  milestones: string[];
}

export interface BulkExecutiveSummary {
  totalSections: number;
  totalProjectedWealthCorpus: number;
  totalWealthInvested: number;
  totalWealthGains: number;
  elssTaxSaved: number;
  retirementCorpusTarget: number | null;
  monthlyEmiOutflow: number | null;
  totalEmergencyTarget: number;
  recommendedTaxText: string | null;
  sections: BulkCalculatorSection[];
}

function toPdfCurrency(amount: number): string {
  return formatCurrency(amount).replace(/₹/g, 'Rs. ');
}

function toPdfExactGst(amount: number): string {
  return formatExactInr(amount, 'Rs. ');
}

function toPdfCleanText(text: string): string {
  return text
    .replace(/₹/g, 'Rs. ')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00b7/g, '|');
}

function pickMilestones(
  rows: Array<{ label: string; val: number }>
): string[] {
  if (rows.length === 0) return [];
  const indices = Array.from(
    new Set([0, Math.floor((rows.length - 1) / 2), rows.length - 1])
  );
  return indices.map((idx) => `${rows[idx].label}: ${toPdfCurrency(rows[idx].val)}`);
}

export function buildBulkSummarySections(
  config: BulkReportConfig
): BulkExecutiveSummary {
  const { plans, includedTabs } = config;
  const uniqueTabs = Array.from(new Set(includedTabs));

  let totalProjectedWealthCorpus = 0;
  let totalWealthInvested = 0;
  let elssTaxSaved = 0;
  let retirementCorpusTarget: number | null = null;
  let monthlyEmiOutflow: number | null = null;
  let totalEmergencyTarget = 0;
  let recommendedTaxText: string | null = null;

  const sections: BulkCalculatorSection[] = [];

  for (const tab of uniqueTabs) {
    if (tab === 'sip') {
      const s = plans.sip;
      const stepVal = s.stepUpEnabled
        ? s.stepUpType === 'percentage'
          ? s.stepUpPct
          : s.stepUpAmount
        : 0;
      const res = calculateSIP(s.amount, s.rate, s.years, s.timing, stepVal, s.stepUpType);
      totalProjectedWealthCorpus += res.futureValue;
      totalWealthInvested += res.totalInvested;
      sections.push({
        id: 'sip',
        title: 'SIP Calculator',
        category: 'Systematic Wealth Creation',
        primaryInputSummary: `${toPdfCurrency(s.amount)}/mo`,
        horizonSummary: `${s.years} Yrs @ ${s.rate}% p.a.`,
        headlineLabel: 'Total Value',
        headlineValue: toPdfCurrency(res.futureValue),
        assumptions: [
          { label: 'Monthly SIP', value: toPdfCurrency(s.amount) },
          { label: 'Return & Tenure', value: `${s.rate}% p.a. / ${s.years} Yrs` },
          {
            label: 'Annual Step-Up',
            value: s.stepUpEnabled
              ? s.stepUpType === 'percentage'
                ? `${s.stepUpPct}% / yr`
                : `+${toPdfCurrency(s.stepUpAmount)} / yr`
              : 'Flat SIP',
          },
        ],
        metrics: [
          { label: 'Invested Amount', value: toPdfCurrency(res.totalInvested) },
          { label: 'Est. Returns', value: toPdfCurrency(res.estimatedReturns) },
          { label: 'Projected Value', value: toPdfCurrency(res.futureValue), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Invested',
          leftValue: Math.max(0, res.totalInvested),
          rightLabel: 'Est. Returns',
          rightValue: Math.max(0, res.estimatedReturns),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Value }))
        ),
      });
    } else if (tab === 'lumpsum') {
      const l = plans.lumpsum;
      const res = calculateLumpsum(l.principal, l.rate, l.years);
      totalProjectedWealthCorpus += res.futureValue;
      totalWealthInvested += res.totalInvested;
      sections.push({
        id: 'lumpsum',
        title: 'Lumpsum Calculator',
        category: 'One-Time Capital Compounding',
        primaryInputSummary: toPdfCurrency(l.principal),
        horizonSummary: `${l.years} Yrs @ ${l.rate}% p.a.`,
        headlineLabel: 'Total Value',
        headlineValue: toPdfCurrency(res.futureValue),
        assumptions: [
          { label: 'Principal Capital', value: toPdfCurrency(l.principal) },
          { label: 'Expected Return', value: `${l.rate.toFixed(1)}% p.a.` },
          { label: 'Investment Horizon', value: `${l.years} Years` },
        ],
        metrics: [
          { label: 'Invested Amount', value: toPdfCurrency(res.totalInvested) },
          { label: 'Est. Returns', value: toPdfCurrency(res.estimatedReturns) },
          { label: 'Projected Value', value: toPdfCurrency(res.futureValue), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Principal',
          leftValue: Math.max(0, res.totalInvested),
          rightLabel: 'Compounded Gain',
          rightValue: Math.max(0, res.estimatedReturns),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Value }))
        ),
      });
    } else if (tab === 'elss') {
      const e = plans.elss;
      const amt = e.mode === 'sip' ? e.sipAmount : e.lumpsumAmount;
      const res = calculateELSS(amt, e.rate, e.years, e.mode, e.taxSlab, e.existing80C);
      totalProjectedWealthCorpus += res.futureValue;
      totalWealthInvested += res.totalInvested;
      elssTaxSaved += res.totalTaxSaved;
      sections.push({
        id: 'elss',
        title: 'ELSS (Tax Saver) Calculator',
        category: 'Section 80C Wealth & Tax Saving',
        primaryInputSummary:
          e.mode === 'sip' ? `${toPdfCurrency(e.sipAmount)}/mo SIP` : `${toPdfCurrency(e.lumpsumAmount)} Lump Sum`,
        horizonSummary: `${e.years} Yrs (${e.taxSlab}% Slab)`,
        headlineLabel: 'ELSS Corpus',
        headlineValue: toPdfCurrency(res.futureValue),
        assumptions: [
          {
            label: e.mode === 'sip' ? 'Monthly ELSS SIP' : 'Lump Sum Amount',
            value: toPdfCurrency(amt),
          },
          { label: 'Horizon (3-Yr Lock-In)', value: `${e.years} Yrs @ ${e.rate}%` },
          {
            label: 'Old Regime Slab',
            value: `${e.taxSlab}% (${res.effectiveTaxRateWithCess.toFixed(1)}% w/ cess)`,
          },
        ],
        metrics: [
          { label: 'Total Invested', value: toPdfCurrency(res.totalInvested) },
          { label: '80C Tax Saved', value: toPdfCurrency(res.totalTaxSaved) },
          { label: 'ELSS Corpus', value: toPdfCurrency(res.futureValue), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Net Outlay',
          leftValue: Math.max(0, res.effectiveNetInvested),
          rightLabel: 'Gain + Tax Saved',
          rightValue: Math.max(0, res.estimatedReturns + res.totalTaxSaved),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Value }))
        ),
      });
    } else if (tab === 'swp') {
      const w = plans.swp;
      const res = calculateSWP(w.corpus, w.withdrawal, w.rate);
      const durationDisplay = res.isSustainableIndefinitely
        ? 'Perpetual (Yield >= Payout)'
        : res.reachedMaxHorizon
          ? '50+ Years'
          : `${res.yearsActive}y ${res.remainingMonthsActive}m`;
      sections.push({
        id: 'swp',
        title: 'SWP Calculator',
        category: 'Structured Cash-Flow Payouts',
        primaryInputSummary: `${toPdfCurrency(w.corpus)} Corpus`,
        horizonSummary: `${toPdfCurrency(w.withdrawal)}/mo @ ${w.rate}%`,
        headlineLabel: 'Total Withdrawn',
        headlineValue: toPdfCurrency(res.totalWithdrawn),
        assumptions: [
          { label: 'Initial Corpus', value: toPdfCurrency(w.corpus) },
          { label: 'Monthly Withdrawal', value: toPdfCurrency(w.withdrawal) },
          { label: 'Payout Horizon', value: durationDisplay },
        ],
        metrics: [
          { label: 'Total Withdrawn', value: toPdfCurrency(res.totalWithdrawn) },
          { label: 'Final Balance', value: toPdfCurrency(res.remainingBalance), highlight: true },
          { label: 'Active Months', value: `${res.monthsActive} mos` },
        ],
        splitBar: {
          leftLabel: 'Total Withdrawn',
          leftValue: Math.max(0, res.totalWithdrawn),
          rightLabel: 'Final Balance',
          rightValue: Math.max(0, res.remainingBalance),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Balance }))
        ),
      });
    } else if (tab === 'stp') {
      const t = plans.stp;
      const res = calculateSTP(t.lump, t.transfer, t.srcRate, t.tgtRate);
      sections.push({
        id: 'stp',
        title: 'STP Calculator',
        category: 'Phased Asset Allocation',
        primaryInputSummary: `${toPdfCurrency(t.lump)} Initial`,
        horizonSummary: `${toPdfCurrency(t.transfer)}/mo (${res.yearsActive}y ${res.remainingMonthsActive}m)`,
        headlineLabel: 'Target Fund Value',
        headlineValue: toPdfCurrency(res.targetFundFinal),
        assumptions: [
          { label: 'Initial Lumpsum', value: toPdfCurrency(t.lump) },
          { label: 'Monthly Transfer', value: toPdfCurrency(t.transfer) },
          { label: 'Source / Target Rate', value: `${t.srcRate}% / ${t.tgtRate}% p.a.` },
        ],
        metrics: [
          { label: 'Transfer Duration', value: `${res.yearsActive}y ${res.remainingMonthsActive}m` },
          { label: 'Source Remaining', value: toPdfCurrency(res.sourceFundRemaining) },
          { label: 'Target Fund Value', value: toPdfCurrency(res.targetFundFinal), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Source Remaining',
          leftValue: Math.max(0, res.sourceFundRemaining),
          rightLabel: 'Target Fund',
          rightValue: Math.max(0, res.targetFundFinal),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d['Total Portfolio'] }))
        ),
      });
    } else if (tab === 'retirement') {
      const r = plans.retirement;
      const safeRetire = Math.max(r.currentAge + 1, r.retireAge);
      const res = calculateRetirement(
        r.currentAge,
        safeRetire,
        r.expenses,
        r.inflation,
        r.preReturn,
        r.postReturn,
        r.payoutYears,
        r.existingSavings ?? 0
      );
      retirementCorpusTarget = res.corpusRequired;
      sections.push({
        id: 'retirement',
        title: 'Retirement Corpus Estimator',
        category: 'Long-Term Retirement Readiness',
        primaryInputSummary: `Age ${r.currentAge} -> ${safeRetire}`,
        horizonSummary: `${toPdfCurrency(r.expenses)}/mo today`,
        headlineLabel: 'Target Corpus',
        headlineValue: toPdfCurrency(res.corpusRequired),
        assumptions: [
          { label: 'Age Horizon', value: `${r.currentAge} to ${safeRetire} Yrs` },
          {
            label: 'Expense / Existing',
            value:
              res.existingSavings > 0
                ? `${toPdfCurrency(r.expenses)}/mo | ${toPdfCurrency(res.existingSavings)}`
                : `${toPdfCurrency(r.expenses)} / mo`,
          },
          { label: 'Inflation / Returns', value: `${r.inflation}% Inf / ${r.preReturn}% Pre` },
        ],
        metrics: [
          {
            label: `Expense at Age ${safeRetire}`,
            value: `${toPdfCurrency(res.monthlyExpensesAtRetire)}/mo`,
          },
          { label: 'Monthly SIP Needed', value: toPdfCurrency(res.monthlySavingsRequired) },
          { label: 'Target Corpus', value: toPdfCurrency(res.corpusRequired), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Invested Capital',
          leftValue: Math.max(0, res.investedCapital),
          rightLabel: 'Compounded Growth',
          rightValue: Math.max(0, res.estimatedReturnGrowth),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Value }))
        ),
      });
    } else if (tab === 'emi') {
      const m = plans.emi;
      const res = calculateEMI(m.loanAmount, m.interestRate, m.tenure);
      monthlyEmiOutflow = res.monthlyEMI;
      sections.push({
        id: 'emi',
        title: 'Loan EMI Calculator',
        category: 'Debt & Amortization Estimate',
        primaryInputSummary: toPdfCurrency(m.loanAmount),
        horizonSummary: `${m.tenure} Yrs @ ${m.interestRate}%`,
        headlineLabel: 'Monthly EMI',
        headlineValue: toPdfCurrency(res.monthlyEMI),
        assumptions: [
          { label: 'Loan Principal', value: toPdfCurrency(m.loanAmount) },
          { label: 'Interest Rate', value: `${m.interestRate.toFixed(1)}% p.a.` },
          { label: 'Loan Tenure', value: `${m.tenure} Years (${m.tenure * 12} EMIs)` },
        ],
        metrics: [
          { label: 'Monthly EMI', value: toPdfCurrency(res.monthlyEMI), highlight: true },
          { label: 'Total Interest', value: toPdfCurrency(res.totalInterest) },
          { label: 'Total Payable', value: toPdfCurrency(res.totalPayment) },
        ],
        splitBar: {
          leftLabel: 'Principal',
          leftValue: Math.max(0, m.loanAmount),
          rightLabel: 'Total Interest',
          rightValue: Math.max(0, res.totalInterest),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Balance }))
        ),
      });
    } else if (tab === 'goal') {
      const g = plans.goal;
      const res = calculateGoal(
        g.target,
        g.years,
        g.returns,
        g.inflationRate,
        g.existingSavings ?? 0
      );
      totalProjectedWealthCorpus += res.adjustedTargetAmount;
      totalWealthInvested += res.totalSavingsInvested;
      sections.push({
        id: 'goal',
        title: 'Goal SIP Estimator',
        category: 'Inflation-Adjusted Milestone',
        primaryInputSummary: `${toPdfCurrency(g.target)} Today`,
        horizonSummary: `${g.years} Yrs (${g.inflationRate}% Inf)`,
        headlineLabel: 'Monthly SIP Needed',
        headlineValue: toPdfCurrency(res.monthlySavingsNeeded),
        assumptions: [
          {
            label: 'Goal / Existing',
            value:
              res.existingSavings > 0
                ? `${toPdfCurrency(g.target)} | ${toPdfCurrency(res.existingSavings)}`
                : toPdfCurrency(g.target),
          },
          { label: 'Time Horizon', value: `${g.years} Yrs @ ${g.returns}% p.a.` },
          { label: 'Goal Inflation', value: `${g.inflationRate.toFixed(1)}% p.a.` },
        ],
        metrics: [
          { label: 'Adjusted Target', value: toPdfCurrency(res.adjustedTargetAmount) },
          { label: 'Total Principal', value: toPdfCurrency(res.totalSavingsInvested) },
          { label: 'Monthly SIP Needed', value: toPdfCurrency(res.monthlySavingsNeeded), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Total Invested',
          leftValue: Math.max(0, res.totalSavingsInvested),
          rightLabel: 'Est. Growth',
          rightValue: Math.max(0, res.estimatedGrowthReturns),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Value }))
        ),
      });
    } else if (tab === 'epf') {
      const p = plans.epf;
      const res = calculateEPF(
        p.basicSalary,
        p.years,
        p.rate,
        p.employeePct,
        p.employerEpfPct,
        p.salaryGrowth,
        p.existingBalance
      );
      totalProjectedWealthCorpus += res.finalCorpus;
      totalWealthInvested += res.totalContributions;
      sections.push({
        id: 'epf',
        title: 'EPF / PF Corpus Calculator',
        category: 'Retiral Provident Fund Accumulation',
        primaryInputSummary: `${toPdfCurrency(p.basicSalary)}/mo Basic`,
        horizonSummary: `${p.years} Yrs @ ${p.rate}% EPF`,
        headlineLabel: 'Projected Corpus',
        headlineValue: toPdfCurrency(res.finalCorpus),
        assumptions: [
          { label: 'Basic + DA / Mo', value: toPdfCurrency(p.basicSalary) },
          { label: 'Existing Balance', value: toPdfCurrency(p.existingBalance) },
          { label: 'EPF Rate & Growth', value: `${p.rate}% / ${p.salaryGrowth}% sal.` },
        ],
        metrics: [
          { label: 'Total Contributions', value: toPdfCurrency(res.totalContributions) },
          { label: 'Interest Earned', value: toPdfCurrency(res.totalInterestEarned) },
          { label: 'Projected Corpus', value: toPdfCurrency(res.finalCorpus), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Contributions',
          leftValue: Math.max(0, res.totalContributions),
          rightLabel: 'Interest Earned',
          rightValue: Math.max(0, res.totalInterestEarned),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d['Total Corpus'] }))
        ),
      });
    } else if (tab === 'tax') {
      const x = plans.tax;
      const fy = x.financialYear ?? '2026-27';
      const res = calculateIncomeTax(
        x.grossIncome,
        x.section80C,
        x.section80D,
        x.otherDeductions,
        x.isSalaried,
        fy
      );
      recommendedTaxText =
        res.recommendedRegime === 'new'
          ? `New Regime (-${toPdfCurrency(res.taxSavings)})`
          : res.recommendedRegime === 'old'
            ? `Old Regime (-${toPdfCurrency(res.taxSavings)})`
            : 'Equal Tax';
      sections.push({
        id: 'tax',
        title: 'Income Tax Regime Estimator',
        category: `FY ${fy} (${res.assessmentYear}) Old vs. New`,
        primaryInputSummary: `${toPdfCurrency(x.grossIncome)} Gross`,
        horizonSummary: `FY ${fy} · ${x.isSalaried ? 'Salaried' : 'Self-Emp.'} · ${toPdfCurrency(res.oldRegime.chapter6ADeductions)} Ded.`,
        headlineLabel: 'Advantage',
        headlineValue: recommendedTaxText,
        assumptions: [
          { label: 'Gross Income', value: toPdfCurrency(x.grossIncome) },
          { label: 'FY / Profile', value: `FY ${fy} · ${x.isSalaried ? 'Salaried' : 'Self-Emp.'}` },
          {
            label: '80C / 80D / Other',
            value: toPdfCurrency(res.oldRegime.chapter6ADeductions),
          },
        ],
        metrics: [
          { label: 'New Regime Tax', value: toPdfCurrency(res.newRegime.totalTax) },
          { label: 'Old Regime Tax', value: toPdfCurrency(res.oldRegime.totalTax) },
          { label: 'Tax Advantage', value: recommendedTaxText, highlight: true },
        ],
        splitBar: {
          leftLabel: 'Old Regime Tax',
          leftValue: Math.max(0, res.oldRegime.totalTax),
          rightLabel: 'New Regime Tax',
          rightValue: Math.max(0, res.newRegime.totalTax),
        },
        milestones: [
          `New Taxable: ${toPdfCurrency(res.newRegime.taxableIncome)}`,
          `Old Taxable: ${toPdfCurrency(res.oldRegime.taxableIncome)}`,
          `New Effective: ${res.newRegime.effectiveRate.toFixed(1)}% vs Old: ${res.oldRegime.effectiveRate.toFixed(1)}%`,
        ],
      });
    } else if (tab === 'step-up-sip') {
      const su = plans['step-up-sip'];
      const stepVal = su.stepUpType === 'percentage' ? su.stepUpPct : su.stepUpAmount;
      const cmp = calculateStepUpSIPComparison(
        su.amount,
        su.rate,
        su.years,
        su.timing,
        stepVal,
        su.stepUpType
      );
      totalProjectedWealthCorpus += cmp.stepUpResult.futureValue;
      totalWealthInvested += cmp.stepUpResult.totalInvested;
      sections.push({
        id: 'step-up-sip',
        title: 'Step-up SIP Calculator',
        category: 'Standard vs Step-up SIP Comparison',
        primaryInputSummary: `${toPdfCurrency(su.amount)}/mo`,
        horizonSummary: `${su.years} Yrs · ${su.stepUpType === 'percentage' ? `${su.stepUpPct}%/yr` : `+${toPdfCurrency(su.stepUpAmount)}/yr`}`,
        headlineLabel: 'Step-up Corpus',
        headlineValue: toPdfCurrency(cmp.stepUpResult.futureValue),
        assumptions: [
          { label: 'Starting SIP', value: `${toPdfCurrency(su.amount)} / mo` },
          {
            label: 'Annual Step-Up',
            value:
              su.stepUpType === 'percentage'
                ? `${su.stepUpPct}% / yr`
                : `+${toPdfCurrency(su.stepUpAmount)} / yr`,
          },
          { label: 'Final Year SIP', value: `${toPdfCurrency(cmp.stepUpResult.finalMonthlySip)} / mo` },
        ],
        metrics: [
          { label: 'Standard SIP Invested', value: toPdfCurrency(cmp.flatResult.totalInvested) },
          { label: 'Standard SIP Corpus', value: toPdfCurrency(cmp.flatResult.futureValue) },
          {
            label: 'Step-up Invested (+Extra)',
            value: `${toPdfCurrency(cmp.stepUpResult.totalInvested)} (+${toPdfCurrency(cmp.additionalInvestedFromStepUp)})`,
          },
          {
            label: 'Additional Est. Gains',
            value: `+${toPdfCurrency(cmp.additionalGainFromStepUp)}`,
          },
          {
            label: 'Difference in Corpus',
            value: `+${toPdfCurrency(cmp.additionalCorpusFromStepUp)}`,
          },
          { label: 'Step-up SIP Corpus', value: toPdfCurrency(cmp.stepUpResult.futureValue), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Standard SIP',
          leftValue: Math.max(0, cmp.flatResult.futureValue),
          rightLabel: 'Step-up Advantage',
          rightValue: Math.max(0, cmp.additionalCorpusFromStepUp),
        },
        milestones: pickMilestones(
          cmp.stepUpResult.chartData.map((d) => ({ label: d.name, val: d.Value }))
        ),
      });
    } else if (tab === 'fd') {
      const f = plans.fd;
      const res = calculateFD(f.principal, f.rate, f.durationValue, f.durationUnit, f.compounding);
      totalProjectedWealthCorpus += res.maturityAmount;
      totalWealthInvested += res.principal;
      sections.push({
        id: 'fd',
        title: 'Fixed Deposit (FD) Calculator',
        category: 'Banking & Fixed Deposit Compounding',
        primaryInputSummary: toPdfCurrency(f.principal),
        horizonSummary: `${res.totalMonths} Mos @ ${f.rate}% (${f.compounding})`,
        headlineLabel: 'Maturity Value',
        headlineValue: toPdfCurrency(res.maturityAmount),
        assumptions: [
          { label: 'Principal Deposit', value: toPdfCurrency(f.principal) },
          { label: 'Interest Rate', value: `${f.rate.toFixed(1)}% p.a.` },
          { label: 'Compounding / Tenure', value: `${f.compounding} · ${res.totalMonths}m` },
        ],
        metrics: [
          { label: 'Principal Amount', value: toPdfCurrency(res.principal) },
          { label: 'Total Interest', value: toPdfCurrency(res.totalInterest) },
          { label: 'Maturity Amount', value: toPdfCurrency(res.maturityAmount), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Principal',
          leftValue: Math.max(0, res.principal),
          rightLabel: 'Total Interest',
          rightValue: Math.max(0, res.totalInterest),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Value }))
        ),
      });
    } else if (tab === 'rd') {
      const r = plans.rd;
      const res = calculateRD(r.monthlyDeposit, r.rate, r.durationValue, r.durationUnit);
      totalProjectedWealthCorpus += res.maturityValue;
      totalWealthInvested += res.totalDeposits;
      sections.push({
        id: 'rd',
        title: 'Recurring Deposit (RD) Calculator',
        category: 'Monthly Deposit · Quarterly Compounding',
        primaryInputSummary: `${toPdfCurrency(r.monthlyDeposit)}/mo`,
        horizonSummary: `${res.totalMonths} Mos @ ${r.rate}% p.a.`,
        headlineLabel: 'Maturity Value',
        headlineValue: toPdfCurrency(res.maturityValue),
        assumptions: [
          { label: 'Monthly Deposit', value: toPdfCurrency(r.monthlyDeposit) },
          { label: 'Tenure', value: `${res.totalMonths} Months` },
          { label: 'Interest / Method', value: `${r.rate.toFixed(1)}% (Quarterly)` },
        ],
        metrics: [
          { label: 'Total Deposits', value: toPdfCurrency(res.totalDeposits) },
          { label: 'Total Interest', value: toPdfCurrency(res.totalInterest) },
          { label: 'Maturity Value', value: toPdfCurrency(res.maturityValue), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Total Deposits',
          leftValue: Math.max(0, res.totalDeposits),
          rightLabel: 'Interest Earned',
          rightValue: Math.max(0, res.totalInterest),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Value }))
        ),
      });
    } else if (tab === 'ppf') {
      const p = plans.ppf;
      const res = calculatePPF(
        p.contribution,
        p.contributionMode,
        p.annualRate,
        p.years,
        p.timing,
        p.extendWithContribution,
        p.openingFinancialYear ?? PPF_DEFAULT_OPENING_FY,
        p.openingMonth ?? 4
      );
      if (res.isValid) {
        totalProjectedWealthCorpus += res.maturityCorpus;
        totalWealthInvested += res.totalContributions;
      }
      sections.push({
        id: 'ppf',
        title: 'Public Provident Fund (PPF)',
        category: 'Scheme 2019 · Opening FY + 15 Complete FYs',
        primaryInputSummary: res.isValid
          ? `${toPdfCurrency(res.qualifyingAnnualDeposit)}/yr`
          : 'Invalid Input',
        horizonSummary: `${res.openingMonthLabel} ${res.openingFYLabel} -> ${res.statutoryMaturityDateLabel}`,
        headlineLabel: res.isValid ? 'Maturity Corpus' : 'Validation Error',
        headlineValue: res.isValid ? toPdfCurrency(res.maturityCorpus) : 'Check Limits',
        assumptions: [
          {
            label: 'Opening Period',
            value: `${res.openingMonthLabel} ${res.openingFYLabel} (${res.projectedPeriodsCount} FYs)`,
          },
          {
            label: 'Qualifying / Timing',
            value: `${toPdfCurrency(res.qualifyingAnnualDeposit)}/yr · ${p.timing === 'before-5th' ? 'On/Before 5th' : 'After 5th'}`,
          },
          {
            label: 'Statutory Maturity',
            value: `${res.statutoryMaturityDateLabel} (${res.extensionBlocks}x5y ext)`,
          },
        ],
        metrics: [
          { label: 'Total Contributed', value: toPdfCurrency(res.totalContributions) },
          { label: 'Total Interest', value: toPdfCurrency(res.totalInterest) },
          {
            label: res.years > 15 ? `Extended (${res.projectedWithdrawalDateLabel})` : `Maturity (${res.statutoryMaturityDateLabel})`,
            value: res.isValid ? toPdfCurrency(res.maturityCorpus) : 'Invalid',
            highlight: true,
          },
        ],
        splitBar: {
          leftLabel: 'Contributed',
          leftValue: Math.max(0, res.totalContributions),
          rightLabel: 'Interest Earned',
          rightValue: Math.max(0, res.totalInterest),
        },
        milestones: res.isValid
          ? [
              ...pickMilestones(res.chartData.map((d) => ({ label: d.name, val: d.Value }))),
              `Rate: ${res.annualRate}% (${PPF_RATE_EFFECTIVE_PERIOD})`,
            ]
          : [res.validationMessage ?? 'Verify statutory annual deposit (Rs.500 - Rs.1,50,000)'],
      });
    } else if (tab === 'gst') {
      const g = plans.gst;
      const res = calculateGST(g.amount, g.rate, g.mode, g.supplyType);
      sections.push({
        id: 'gst',
        title: 'GST Calculator',
        category: g.supplyType === 'intra-state' ? 'CGST + SGST Invoice' : 'IGST Invoice',
        primaryInputSummary: toPdfExactGst(g.amount),
        horizonSummary: `${g.rate}% (${g.mode})`,
        headlineLabel: 'Invoice Total',
        headlineValue: res.isValid ? toPdfExactGst(res.finalInvoiceAmount) : 'Invalid Amount',
        assumptions: [
          { label: 'Input Value', value: toPdfExactGst(g.amount) },
          { label: 'GST Mode & Slab', value: `${g.mode} · ${g.rate}%` },
          {
            label: 'Supply Type',
            value: g.supplyType === 'intra-state' ? 'Intra-State (CGST+SGST)' : 'Inter-State (IGST)',
          },
        ],
        metrics: [
          { label: 'Taxable Base', value: toPdfExactGst(res.taxableAmount) },
          { label: 'Total GST', value: toPdfExactGst(res.totalGstAmount) },
          { label: 'Invoice Total', value: toPdfExactGst(res.finalInvoiceAmount), highlight: true },
        ],
        splitBar: {
          leftLabel: 'Taxable Value',
          leftValue: Math.max(0, res.taxableAmount),
          rightLabel: 'Total GST',
          rightValue: Math.max(0, res.totalGstAmount),
        },
        milestones: res.isValid
          ? g.supplyType === 'intra-state'
            ? [
                `CGST (${res.cgstRatePct}%): ${toPdfExactGst(res.cgstAmount)}`,
                `SGST (${res.sgstRatePct}%): ${toPdfExactGst(res.sgstAmount)}`,
              ]
            : [`IGST (${res.igstRatePct}%): ${toPdfExactGst(res.igstAmount)}`]
          : [res.validationMessage ?? 'Enter positive amount'],
      });
    } else if (tab === 'cagr') {
      const c = plans.cagr;
      const res = calculateCAGR(c.initialValue, c.finalValue, c.durationValue, c.durationUnit);
      sections.push({
        id: 'cagr',
        title: 'CAGR Calculator',
        category: 'Annualized Point-to-Point Growth',
        primaryInputSummary: `${toPdfCurrency(c.initialValue)} -> ${toPdfCurrency(c.finalValue)}`,
        horizonSummary: `${c.durationValue} ${c.durationUnit}`,
        headlineLabel: 'Annualized CAGR',
        headlineValue: res.isValid ? `${res.cagrPct.toFixed(2)}% p.a.` : 'Invalid Input',
        assumptions: [
          { label: 'Initial Value', value: toPdfCurrency(c.initialValue) },
          { label: 'Final Value', value: toPdfCurrency(c.finalValue) },
          { label: 'Duration', value: `${c.durationValue} ${c.durationUnit}` },
        ],
        metrics: [
          { label: 'Absolute Growth', value: toPdfCurrency(res.absoluteGrowth) },
          { label: 'Cumulative %', value: `${res.totalGrowthPct.toFixed(1)}%` },
          {
            label: 'Annualized CAGR',
            value: res.isValid ? `${res.cagrPct.toFixed(2)}% p.a.` : '—',
            highlight: true,
          },
        ],
        splitBar: {
          leftLabel: 'Initial Value',
          leftValue: Math.max(0, c.initialValue),
          rightLabel: 'Absolute Change',
          rightValue: Math.abs(res.absoluteGrowth),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d.Trajectory }))
        ),
      });
    } else if (tab === 'hlv') {
      const h = plans.hlv;
      const res = calculateHLV(
        h.currentAge,
        h.retireAge,
        h.annualIncome,
        h.personalExpenses,
        h.dependencyYears,
        h.incomeGrowthRate,
        h.discountRate,
        h.existingLiabilities,
        h.existingFinancialAssets,
        h.existingLifeCover
      );
      sections.push({
        id: 'hlv',
        title: 'Human Life Value (HLV)',
        category: 'Educational Income-Replacement Cover',
        primaryInputSummary: `${toPdfCurrency(h.annualIncome)}/yr`,
        horizonSummary: `Age ${h.currentAge} · ${res.effectiveDependencyYears}y Horz.`,
        headlineLabel: res.estimatedProtectionGap > 0 ? 'Cover Gap' : 'Cover Surplus',
        headlineValue: toPdfCurrency(
          res.estimatedProtectionGap > 0 ? res.estimatedProtectionGap : res.coverageSurplus
        ),
        assumptions: [
          { label: 'Net Family Contrib', value: `${toPdfCurrency(res.netAnnualContribution)}/yr` },
          { label: 'Existing Cover + Assets', value: toPdfCurrency(res.existingLifeCover + res.existingFinancialAssets) },
          { label: 'Liabilities / Horizon', value: `${toPdfCurrency(res.existingLiabilities)} · ${res.effectiveDependencyYears}y` },
        ],
        metrics: [
          { label: 'PV Future Income', value: toPdfCurrency(res.pvOfFutureContributions) },
          { label: 'Net Protection Need', value: toPdfCurrency(res.totalProtectionRequirement) },
          {
            label: res.estimatedProtectionGap > 0 ? 'Est. Protection Gap' : 'Coverage Surplus',
            value: toPdfCurrency(
              res.estimatedProtectionGap > 0 ? res.estimatedProtectionGap : res.coverageSurplus
            ),
            highlight: true,
          },
        ],
        splitBar: {
          leftLabel: 'Assets + Cover',
          leftValue: Math.max(0, res.existingFinancialAssets + res.existingLifeCover),
          rightLabel: 'Remaining Gap',
          rightValue: Math.max(0, res.estimatedProtectionGap),
        },
        milestones: [
          `Gross Need: ${toPdfCurrency(res.grossProtectionNeed)}`,
          `Discount: ${res.discountRate}% | Growth: ${res.incomeGrowthRate}%`,
        ],
      });
    } else if (tab === 'inflation') {
      const inf = plans.inflation;
      const res = calculateInflation(inf.amount, inf.rate, inf.years, inf.mode);
      sections.push({
        id: 'inflation',
        title: 'Inflation Calculator',
        category: 'Future Cost & Purchasing Power',
        primaryInputSummary: toPdfCurrency(inf.amount),
        horizonSummary: `${inf.years} Yrs @ ${inf.rate}% Inf.`,
        headlineLabel: inf.mode === 'future-cost' ? 'Future Cost' : 'Real Power Today',
        headlineValue: toPdfCurrency(
          inf.mode === 'future-cost' ? res.futureCost : res.presentPurchasingPower
        ),
        assumptions: [
          { label: 'Base Sum', value: toPdfCurrency(inf.amount) },
          { label: 'Inflation Rate', value: `${inf.rate.toFixed(1)}% p.a.` },
          { label: 'Horizon / Mode', value: `${inf.years} Yrs (${inf.mode === 'future-cost' ? 'Cost' : 'Power'})` },
        ],
        metrics: [
          { label: 'Inflated Future Cost', value: toPdfCurrency(res.futureCost), highlight: inf.mode === 'future-cost' },
          {
            label: 'Real Purchasing Power',
            value: toPdfCurrency(res.presentPurchasingPower),
            highlight: inf.mode === 'present-purchasing-power',
          },
          { label: 'Power Erosion', value: `${res.purchasingPowerReductionPct.toFixed(1)}%` },
        ],
        splitBar: {
          leftLabel: 'Base Amount',
          leftValue: Math.max(0, inf.amount),
          rightLabel: 'Inflation Escalation',
          rightValue: Math.max(0, res.costIncreaseAmount),
        },
        milestones: pickMilestones(
          res.chartData.map((d) => ({ label: d.name, val: d['Adjusted Value'] }))
        ),
      });
    } else if (tab === 'emergency-fund') {
      const ef = plans['emergency-fund'];
      const res = calculateEmergencyFund(
        ef.householdExpenses,
        ef.loanEmis,
        ef.otherObligations,
        ef.coverageMonths,
        ef.existingLiquidSavings,
        ef.monthlyContribution
      );
      if (res.isValid) {
        totalEmergencyTarget += res.requiredEmergencyFund;
      }
      sections.push({
        id: 'emergency-fund',
        title: 'Emergency Fund Calculator',
        category: 'Household Liquidity Reserve',
        primaryInputSummary: `${toPdfCurrency(res.totalMonthlyOutflow)}/mo`,
        horizonSummary: `${res.coverageMonths} Mos Reserve Target`,
        headlineLabel: res.isValid ? 'Target Fund' : 'Validation Error',
        headlineValue: res.isValid ? toPdfCurrency(res.requiredEmergencyFund) : 'Outflow = Rs. 0',
        assumptions: [
          { label: 'Monthly Outflow', value: `${toPdfCurrency(res.totalMonthlyOutflow)} / mo` },
          { label: 'Coverage Target', value: `${res.coverageMonths} Months` },
          { label: 'Liquid Savings', value: toPdfCurrency(res.existingLiquidSavings) },
        ],
        metrics: [
          { label: 'Target Reserve', value: toPdfCurrency(res.requiredEmergencyFund) },
          { label: 'Funded Progress', value: `${res.coverageProgressPct.toFixed(0)}% (${res.currentlyCoveredMonths.toFixed(1)}m)` },
          {
            label: res.remainingGap > 0 ? 'Remaining Gap' : 'Surplus',
            value: toPdfCurrency(res.remainingGap > 0 ? res.remainingGap : res.surplusAmount),
            highlight: true,
          },
        ],
        splitBar: {
          leftLabel: 'Liquid Savings',
          leftValue: Math.max(0, Math.min(res.existingLiquidSavings, res.requiredEmergencyFund || res.existingLiquidSavings)),
          rightLabel: 'Remaining Gap',
          rightValue: Math.max(0, res.remainingGap),
        },
        milestones: [
          `Time to Goal: ${res.estimatedMonthsToGoal !== null ? `${res.estimatedMonthsToGoal} mos` : 'N/A'}`,
          `Monthly Saving: ${toPdfCurrency(res.monthlySavingsContribution)}`,
          ...(res.isScheduleTruncated
            ? [`Schedule capped at ${res.scheduleLimitMonths} mos`]
            : []),
        ],
      });
    }
  }

  return {
    totalSections: sections.length,
    totalProjectedWealthCorpus,
    totalWealthInvested,
    totalWealthGains: Math.max(0, totalProjectedWealthCorpus - totalWealthInvested),
    elssTaxSaved,
    retirementCorpusTarget,
    monthlyEmiOutflow,
    totalEmergencyTarget,
    recommendedTaxText,
    sections,
  };
}

export async function createBulkSummaryPdfDocument(
  config: BulkReportConfig
): Promise<JsPdfInstance> {
  const logo = await loadCompanyLogo();
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const summary = buildBulkSummarySections(config);

  const marginX = PDF_LAYOUT.marginX;
  const contentW = PDF_LAYOUT.contentWidth;
  const reportTitle = 'Comprehensive Financial Calculation Report';

  const formattedDate = formatReportDate(config.generatedAt ?? new Date());

  // Page 1 Corporate Branded Header
  const headerLayout = renderBrandedPdfHeader(doc, {
    reportTitle,
    generatedDate: formattedDate,
    metaRight: `Generated on ${formattedDate}  |  ${summary.totalSections} Calculators`,
    logo,
  });

  // Executive Snapshot Cards
  let y = headerLayout.contentStartY + 1.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('AGGREGATED EXECUTIVE SNAPSHOT', marginX, y);

  y += 2.8;
  const execCards: Array<{ label: string; value: string; highlight?: boolean }> = [
    {
      label: 'Combined Wealth Corpus',
      value: toPdfCurrency(summary.totalProjectedWealthCorpus),
      highlight: true,
    },
    {
      label: 'Total Wealth Invested',
      value: toPdfCurrency(summary.totalWealthInvested),
    },
    {
      label: 'Est. Compounding Gain',
      value: toPdfCurrency(summary.totalWealthGains),
    },
    {
      label:
        summary.retirementCorpusTarget !== null
          ? 'Retirement Target'
          : summary.monthlyEmiOutflow !== null
            ? 'Monthly Loan EMI'
            : 'Active Calculators Included',
      value:
        summary.retirementCorpusTarget !== null
          ? toPdfCurrency(summary.retirementCorpusTarget)
          : summary.monthlyEmiOutflow !== null
            ? toPdfCurrency(summary.monthlyEmiOutflow)
            : `${summary.totalSections} Modules`,
    },
  ];

  const cGap = 3;
  const cW = (contentW - cGap * (execCards.length - 1)) / execCards.length;
  const cH = 16.5;
  execCards.forEach((card, idx) => {
    const cx = marginX + idx * (cW + cGap);
    if (card.highlight) {
      doc.setFillColor(235, 249, 245);
      doc.setDrawColor(167, 243, 208);
    } else {
      doc.setFillColor(250, 250, 249);
      doc.setDrawColor(231, 229, 228);
    }
    doc.roundedRect(cx, y, cW, cH, 2.2, 2.2, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(card.highlight ? 0 : 87, card.highlight ? 122 : 83, card.highlight ? 92 : 78);
    doc.text(card.label, cx + 3, y + 5.2, { maxWidth: cW - 6 });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(card.highlight ? 0 : 28, card.highlight ? 122 : 25, card.highlight ? 92 : 23);
    doc.text(card.value, cx + 3, y + 12, { maxWidth: cW - 6 });
  });

  // Summary Matrix Table
  y += cH + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('INCLUDED CALCULATOR OVERVIEW', marginX, y);

  y += 2.8;
  const colNameX = marginX + 2.5;
  const colInputX = marginX + 49;
  const colHorizonX = marginX + 91;
  const colOutX = marginX + contentW - 2.5;

  const drawMatrixHeader = (topY: number) => {
    doc.setFillColor(244, 246, 250);
    doc.setDrawColor(226, 232, 240);
    doc.rect(marginX, topY, contentW, 7, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
    doc.text('Calculator Module', colNameX, topY + 4.8);
    doc.text('Primary Input', colInputX, topY + 4.8);
    doc.text('Horizon / Params', colHorizonX, topY + 4.8);
    doc.text('Headline Result', colOutX, topY + 4.8, { align: 'right' });
  };

  drawMatrixHeader(y);
  y += 7;

  const matrixRowH = 6.0;
  summary.sections.forEach((sec, idx) => {
    if (y + matrixRowH > headerLayout.maxContentY) {
      const nextPage = addBrandedContinuationPage(doc, {
        reportTitle,
        generatedDate: formattedDate,
        logo,
      });
      y = nextPage.contentStartY;
      drawMatrixHeader(y);
      y += 7;
    }
    if (idx % 2 === 1) {
      doc.setFillColor(250, 251, 253);
      doc.rect(marginX, y, contentW, matrixRowH, 'F');
    }
    doc.setDrawColor(238, 240, 244);
    doc.line(marginX, y + matrixRowH, marginX + contentW, y + matrixRowH);

    const ty = y + 4.2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(28, 25, 23);
    doc.text(`${String(idx + 1).padStart(2, '0')}. ${sec.title}`, colNameX, ty, {
      maxWidth: 44,
    });

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(68, 64, 60);
    doc.text(sec.primaryInputSummary, colInputX, ty, { maxWidth: 40 });
    doc.text(sec.horizonSummary, colHorizonX, ty, { maxWidth: 41 });

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 122, 92);
    doc.text(`${sec.headlineLabel}: ${sec.headlineValue}`, colOutX, ty, {
      align: 'right',
      maxWidth: 50,
    });

    y += matrixRowH;
  });

  // Detailed Section Breakdowns
  y += 7;

  summary.sections.forEach((sec, idx) => {
    const metricRowCount = Math.max(1, Math.ceil(sec.metrics.length / 3));
    const currentBlockH = 55 + (metricRowCount - 1) * 15;

    if (y + currentBlockH > headerLayout.maxContentY) {
      const nextPage = addBrandedContinuationPage(doc, {
        reportTitle,
        generatedDate: formattedDate,
        logo,
      });
      y = nextPage.contentStartY;
    }

    // Outer container
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(marginX, y, contentW, currentBlockH, 2.5, 2.5, 'FD');

    // Top band
    doc.setFillColor(244, 246, 250);
    doc.rect(marginX + 0.3, y + 0.3, contentW - 0.6, 8.5, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(marginX, y + 8.8, marginX + contentW, y + 8.8);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
    doc.text(`${String(idx + 1).padStart(2, '0')}. ${toPdfCleanText(sec.title)}`, marginX + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(120, 113, 108);
    doc.text(toPdfCleanText(sec.category), marginX + contentW - 4, y + 6, { align: 'right' });

    // Assumptions row (3 cols)
    const innerX = marginX + 4;
    const innerW = contentW - 8;
    const colW = (innerW - 6) / 3;
    const aY = y + 11.5;

    sec.assumptions.forEach((a, aIdx) => {
      const ax = innerX + aIdx * (colW + 3);
      doc.setFillColor(250, 250, 249);
      doc.setDrawColor(238, 237, 236);
      doc.roundedRect(ax, aY, colW, 11, 1.5, 1.5, 'FD');

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(120, 113, 108);
      doc.text(toPdfCleanText(a.label), ax + 2.5, aY + 4);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(41, 37, 36);
      doc.text(toPdfCleanText(a.value), ax + 2.5, aY + 8.8, { maxWidth: colW - 5 });
    });

    // Metrics rows (3 cols per row)
    const mBaseY = aY + 13.5;
    sec.metrics.forEach((m, mIdx) => {
      const mRow = Math.floor(mIdx / 3);
      const mCol = mIdx % 3;
      const mx = innerX + mCol * (colW + 3);
      const my = mBaseY + mRow * 15;
      if (m.highlight) {
        doc.setFillColor(235, 249, 245);
        doc.setDrawColor(167, 243, 208);
      } else {
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(231, 229, 228);
      }
      doc.roundedRect(mx, my, colW, 13, 1.5, 1.5, 'FD');

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(m.highlight ? 0 : 100, m.highlight ? 122 : 95, m.highlight ? 92 : 90);
      doc.text(toPdfCleanText(m.label), mx + 2.5, my + 4.4, { maxWidth: colW - 5 });

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(sec.metrics.length > 3 ? 8.1 : 9);
      doc.setTextColor(m.highlight ? 0 : 28, m.highlight ? 122 : 25, m.highlight ? 92 : 23);
      doc.text(toPdfCleanText(m.value), mx + 2.5, my + 10.2, { maxWidth: colW - 5 });
    });

    // Proportional Split Bar + Milestones footer
    const barY = mBaseY + metricRowCount * 15 + 1;
    const totalSplit = sec.splitBar.leftValue + sec.splitBar.rightValue;
    const leftRatio = totalSplit > 0 ? sec.splitBar.leftValue / totalSplit : 0.5;
    const barW = 72;
    const leftBarW = Math.max(1.5, Math.min(barW - 1.5, barW * leftRatio));

    doc.setFillColor(83, 103, 255);
    doc.rect(innerX, barY, leftBarW, 2.2, 'F');
    doc.setFillColor(0, 179, 134);
    doc.rect(innerX + leftBarW, barY, barW - leftBarW, 2.2, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(87, 83, 78);
    doc.text(
      `${toPdfCleanText(sec.splitBar.leftLabel)} ${(leftRatio * 100).toFixed(0)}%  |  ${toPdfCleanText(sec.splitBar.rightLabel)} ${((1 - leftRatio) * 100).toFixed(0)}%`,
      innerX,
      barY + 5.6
    );

    if (sec.milestones.length > 0) {
      doc.setTextColor(120, 113, 108);
      doc.text(
        toPdfCleanText(sec.milestones.join('  |  ')),
        marginX + contentW - 4,
        barY + 4.4,
        {
          align: 'right',
          maxWidth: innerW - barW - 6,
        }
      );
    }

    y += currentBlockH + 4.2;
  });

  // Minimal Regulatory Footer & Page Numbers across every page
  const taxFy = config.plans.tax.financialYear ?? '2026-27';
  renderPdfFooters(doc, {
    disclaimer:
      `Disclosure: Mutual fund investments are subject to market risks, read all scheme documents carefully. Outputs across all included modules (FY ${taxFy} tax comparison, 7.1% default PPF w/ Rs.1.5L cap, FD/RD excl. TDS, GST arithmetic, HLV non-brokerage, and mutual fund projections) are educational illustrations only and are not personalized investment, tax, insurance, or legal advice.`,
  });

  return doc;
}

export async function downloadBulkSummaryPdf(
  config: BulkReportConfig
): Promise<void> {
  const doc = await createBulkSummaryPdfDocument(config);
  doc.save(
    `FinAura-Comprehensive-Report-${config.includedTabs.length}Tabs.pdf`
  );
}
