/**
 * FinAura Capital - Mathematical Calculation Engines (19 Calculators)
 * Illustrative financial planning & tax calculators across Investments, Banking, Insurance, Loans, Taxation, Planning, and PF/EPFO.
 * Figures shown are mathematical illustrations based on user inputs and do not represent guaranteed returns or formal tax/financial advice.
 */

export type CalcType =
  | 'sip'
  | 'step-up-sip'
  | 'lumpsum'
  | 'elss'
  | 'swp'
  | 'stp'
  | 'fd'
  | 'rd'
  | 'ppf'
  | 'retirement'
  | 'emi'
  | 'goal'
  | 'epf'
  | 'tax'
  | 'gst'
  | 'cagr'
  | 'hlv'
  | 'inflation'
  | 'emergency-fund';

export type SIPTiming = 'beginning' | 'end';

export type SIPStepUpType = 'percentage' | 'amount';

const MAX_HORIZON_YEARS = 100;

export interface SIPScheduleRow {
  period: string;
  monthlySip: number;
  invested: number;
  returns: number;
  value: number;
}

export interface SIPResult {
  futureValue: number;
  totalInvested: number;
  estimatedReturns: number;
  finalMonthlySip: number;
  chartData: Array<{ name: string; Invested: number; Value: number }>;
  schedule: SIPScheduleRow[];
}

/**
 * SIP Projection Engine.
 * Convention: Nominal annual rate converted to monthly rate r = annualRate / 100 / 12.
 * Supports beginning-of-month (annuity due) and end-of-month (ordinary annuity) timing,
 * plus annual percentage step-up or fixed rupee annual top-up applied after every 12 months.
 */
export function calculateSIP(
  amount: number,
  annualRate: number,
  years: number,
  timing: SIPTiming = 'beginning',
  annualStepUpValue = 0,
  stepUpType: SIPStepUpType = 'percentage'
): SIPResult {
  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0;
  const safeYears =
    Number.isFinite(years) && years > 0
      ? Math.min(MAX_HORIZON_YEARS, Math.floor(years))
      : 0;
  const safeRate = Number.isFinite(annualRate) ? Math.max(-100, Math.min(100, annualRate)) : 0;
  const safeStepUp =
    Number.isFinite(annualStepUpValue) && annualStepUpValue > 0 ? annualStepUpValue : 0;

  if (safeAmount === 0 || safeYears === 0) {
    return {
      futureValue: 0,
      totalInvested: 0,
      estimatedReturns: 0,
      finalMonthlySip: 0,
      chartData: [],
      schedule: [],
    };
  }

  const r = safeRate / 100 / 12;
  const monthlyFactor = Math.max(0, 1 + r);
  const n = safeYears * 12;
  const isShortHorizon = safeYears <= 2;

  if (safeStepUp === 0) {
    const sipFactor = (months: number): number => {
      if (Math.abs(r) < 1e-10) return months;
      if (monthlyFactor <= 0) return 0;
      const base = (Math.pow(monthlyFactor, months) - 1) / r;
      return timing === 'beginning' ? base * monthlyFactor : base;
    };

    const rawFutureValue = safeAmount * sipFactor(n);
    const futureValue = Number.isFinite(rawFutureValue) ? rawFutureValue : Number.MAX_SAFE_INTEGER;
    const totalInvested = safeAmount * n;
    const estimatedReturns = futureValue - totalInvested;

    const chartData: Array<{ name: string; Invested: number; Value: number }> = [];
    const schedule: SIPScheduleRow[] = [];
    const limit = isShortHorizon ? n : safeYears;

    for (let i = 1; i <= limit; i++) {
      const m = isShortHorizon ? i : i * 12;
      const period = isShortHorizon ? `Mo ${m}` : `Yr ${i}`;
      const investedPct = safeAmount * m;
      const progressValue = safeAmount * sipFactor(m);

      chartData.push({
        name: period,
        Invested: Math.round(investedPct),
        Value: Math.round(progressValue),
      });
      schedule.push({
        period,
        monthlySip: safeAmount,
        invested: Math.round(investedPct),
        returns: Math.round(progressValue - investedPct),
        value: Math.round(progressValue),
      });
    }

    return {
      futureValue,
      totalInvested,
      estimatedReturns,
      finalMonthlySip: safeAmount,
      chartData,
      schedule,
    };
  }

  let monthlyContribution = safeAmount;
  let balance = 0;
  let totalInvested = 0;
  const stepFactor = 1 + Math.min(1000, safeStepUp) / 100;
  const chartData: Array<{ name: string; Invested: number; Value: number }> = [];
  const schedule: SIPScheduleRow[] = [];

  for (let m = 1; m <= n; m++) {
    totalInvested += monthlyContribution;
    if (timing === 'beginning') {
      balance = Math.max(0, (balance + monthlyContribution) * monthlyFactor);
    } else {
      balance = Math.max(0, balance * monthlyFactor + monthlyContribution);
    }

    if (isShortHorizon || m % 12 === 0) {
      const period = isShortHorizon ? `Mo ${m}` : `Yr ${m / 12}`;
      const investedRounded = Math.round(totalInvested);
      const valueRounded = Math.round(balance);

      chartData.push({
        name: period,
        Invested: investedRounded,
        Value: valueRounded,
      });
      schedule.push({
        period,
        monthlySip: Math.round(monthlyContribution),
        invested: investedRounded,
        returns: valueRounded - investedRounded,
        value: valueRounded,
      });
    }

    if (m % 12 === 0 && m < n) {
      if (stepUpType === 'amount') {
        monthlyContribution += safeStepUp;
      } else {
        monthlyContribution *= stepFactor;
      }
    }
  }

  return {
    futureValue: balance,
    totalInvested,
    estimatedReturns: balance - totalInvested,
    finalMonthlySip: monthlyContribution,
    chartData,
    schedule,
  };
}

export interface LumpsumScheduleRow {
  period: string;
  openingBalance: number;
  periodGrowth: number;
  closingBalance: number;
  cumulativeReturns: number;
}

export interface LumpsumResult {
  futureValue: number;
  totalInvested: number;
  estimatedReturns: number;
  chartData: Array<{ name: string; Invested: number; Value: number }>;
  schedule: LumpsumScheduleRow[];
}

/**
 * Lumpsum Projection Engine.
 * Convention: Annual compounding FV = P * (1 + R/100)^t, using fractional t = m/12 for <= 2 year schedules.
 */
export function calculateLumpsum(
  principal: number,
  annualRate: number,
  years: number
): LumpsumResult {
  const safePrincipal = Number.isFinite(principal) && principal > 0 ? principal : 0;
  const safeYears =
    Number.isFinite(years) && years > 0
      ? Math.min(MAX_HORIZON_YEARS, Math.floor(years))
      : 0;
  const safeRate = Number.isFinite(annualRate) ? Math.max(-100, Math.min(100, annualRate)) : 0;

  if (safePrincipal === 0 || safeYears === 0) {
    return {
      futureValue: 0,
      totalInvested: 0,
      estimatedReturns: 0,
      chartData: [],
      schedule: [],
    };
  }

  const annualFactor = Math.max(0, 1 + safeRate / 100);
  const rawFutureValue = safePrincipal * Math.pow(annualFactor, safeYears);
  const futureValue = Number.isFinite(rawFutureValue) ? rawFutureValue : Number.MAX_SAFE_INTEGER;
  const totalInvested = safePrincipal;
  const estimatedReturns = futureValue - totalInvested;

  const isShortHorizon = safeYears <= 2;
  const totalMonths = safeYears * 12;
  const limit = isShortHorizon ? totalMonths : safeYears;
  const chartData: Array<{ name: string; Invested: number; Value: number }> = [];
  const schedule: LumpsumScheduleRow[] = [];

  let prevValue = safePrincipal;
  for (let i = 1; i <= limit; i++) {
    const yearsElapsed = isShortHorizon ? i / 12 : i;
    const period = isShortHorizon ? `Mo ${i}` : `Yr ${i}`;
    const currentValue = safePrincipal * Math.pow(annualFactor, yearsElapsed);
    const investedRounded = Math.round(safePrincipal);
    const valueRounded = Math.round(currentValue);

    chartData.push({
      name: period,
      Invested: investedRounded,
      Value: valueRounded,
    });

    schedule.push({
      period,
      openingBalance: Math.round(prevValue),
      periodGrowth: Math.round(currentValue - prevValue),
      closingBalance: valueRounded,
      cumulativeReturns: valueRounded - investedRounded,
    });
    prevValue = currentValue;
  }

  return {
    futureValue,
    totalInvested,
    estimatedReturns,
    chartData,
    schedule,
  };
}

export type ELSSMode = 'sip' | 'lumpsum';

export interface ELSSScheduleRow {
  period: string;
  invested: number;
  returns: number;
  value: number;
  cumulativeTaxSaved: number;
}

export interface ELSSResult {
  mode: ELSSMode;
  annualContribution: number;
  eligible80CAmount: number;
  remaining80CHeadroom: number;
  effectiveTaxRateWithCess: number;
  annualTaxSaved: number;
  totalTaxSaved: number;
  totalInvested: number;
  estimatedReturns: number;
  futureValue: number;
  effectiveNetInvested: number;
  totalValueWithTaxSavings: number;
  lockInYears: number;
  chartData: Array<{ name: string; Invested: number; Value: number }>;
  schedule: ELSSScheduleRow[];
}

export const SECTION_80C_LIMIT = 150000;
export const ELSS_LOCK_IN_YEARS = 3;

/**
 * Calculates illustrative ELSS (Equity Linked Savings Scheme) wealth accumulation
 * alongside Old Tax Regime Section 80C tax savings (including 4% Health & Education Cess).
 * Note: Section 80C deductions apply only under the Old Tax Regime (excluding surcharge).
 * Each SIP installment carries an independent 3-year lock-in period from unit allotment.
 */
export function calculateELSS(
  amount: number,
  annualRate: number,
  years: number,
  mode: ELSSMode = 'sip',
  taxSlabPercent = 30,
  existing80CUsed = 0
): ELSSResult {
  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0;
  const safeYears =
    Number.isFinite(years) && years > 0
      ? Math.min(MAX_HORIZON_YEARS, Math.floor(years))
      : 0;
  const safeRate = Number.isFinite(annualRate) ? Math.max(-100, Math.min(100, annualRate)) : 0;
  const safeSlab =
    Number.isFinite(taxSlabPercent) && taxSlabPercent > 0
      ? Math.min(30, taxSlabPercent)
      : 0;
  const safeExisting80C = Math.min(
    SECTION_80C_LIMIT,
    Math.max(0, Number.isFinite(existing80CUsed) ? existing80CUsed : 0)
  );

  const remaining80CHeadroom = Math.max(0, SECTION_80C_LIMIT - safeExisting80C);
  const effectiveTaxRateWithCess = safeSlab * 1.04;

  if (safeAmount === 0 || safeYears === 0) {
    return {
      mode,
      annualContribution: 0,
      eligible80CAmount: 0,
      remaining80CHeadroom,
      effectiveTaxRateWithCess,
      annualTaxSaved: 0,
      totalTaxSaved: 0,
      totalInvested: 0,
      estimatedReturns: 0,
      futureValue: 0,
      effectiveNetInvested: 0,
      totalValueWithTaxSavings: 0,
      lockInYears: ELSS_LOCK_IN_YEARS,
      chartData: [],
      schedule: [],
    };
  }

  const annualContribution = mode === 'sip' ? safeAmount * 12 : safeAmount;
  const eligible80CAmount = Math.min(annualContribution, remaining80CHeadroom);
  const annualTaxSaved = eligible80CAmount * (effectiveTaxRateWithCess / 100);
  const totalTaxSaved = mode === 'sip' ? annualTaxSaved * safeYears : annualTaxSaved;

  const baseProjection =
    mode === 'sip'
      ? calculateSIP(safeAmount, safeRate, safeYears, 'beginning')
      : calculateLumpsum(safeAmount, safeRate, safeYears);

  const futureValue = baseProjection.futureValue;
  const totalInvested = baseProjection.totalInvested;
  const estimatedReturns = baseProjection.estimatedReturns;
  const effectiveNetInvested = Math.max(0, totalInvested - totalTaxSaved);
  const totalValueWithTaxSavings = futureValue + totalTaxSaved;

  const totalPoints = baseProjection.chartData.length;
  const schedule: ELSSScheduleRow[] = baseProjection.chartData.map((point, index) => {
    const cumulativeTaxSaved =
      mode === 'sip'
        ? safeYears <= 2
          ? Math.round((annualTaxSaved / 12) * (index + 1))
          : Math.round(annualTaxSaved * (index + 1))
        : Math.round(totalTaxSaved);

    return {
      period: point.name,
      invested: point.Invested,
      returns: point.Value - point.Invested,
      value: point.Value,
      cumulativeTaxSaved: totalPoints > 0 ? cumulativeTaxSaved : 0,
    };
  });

  return {
    mode,
    annualContribution,
    eligible80CAmount,
    remaining80CHeadroom,
    effectiveTaxRateWithCess,
    annualTaxSaved,
    totalTaxSaved,
    totalInvested,
    estimatedReturns,
    futureValue,
    effectiveNetInvested,
    totalValueWithTaxSavings,
    lockInYears: ELSS_LOCK_IN_YEARS,
    chartData: baseProjection.chartData,
    schedule,
  };
}

export interface SWPScheduleRow {
  period: string;
  periodWithdrawn: number;
  cumulativeWithdrawn: number;
  remainingBalance: number;
}

export interface SWPResult {
  remainingBalance: number;
  totalWithdrawn: number;
  monthsActive: number;
  yearsActive: number;
  remainingMonthsActive: number;
  isSustainableIndefinitely: boolean;
  reachedMaxHorizon: boolean;
  chartData: Array<{ name: string; Balance: number; Withdrawn: number }>;
  schedule: SWPScheduleRow[];
}

/**
 * SWP Sustainability Engine.
 * Convention: Monthly compounding r = annualRate / 100 / 12 followed by end-of-month withdrawal
 * capped at available grown balance. Simulates up to 600 months (50 years).
 * Excludes exit loads, capital gains taxes, and sequence-of-returns volatility.
 */
export function calculateSWP(
  corpus: number,
  withdrawal: number,
  annualRate: number
): SWPResult {
  const safeCorpus = Number.isFinite(corpus) && corpus > 0 ? corpus : 0;
  const safeWithdrawal = Number.isFinite(withdrawal) && withdrawal > 0 ? withdrawal : 0;
  const safeRate = Number.isFinite(annualRate) ? Math.max(-100, Math.min(100, annualRate)) : 0;

  if (safeCorpus === 0) {
    return {
      remainingBalance: 0,
      totalWithdrawn: 0,
      monthsActive: 0,
      yearsActive: 0,
      remainingMonthsActive: 0,
      isSustainableIndefinitely: false,
      reachedMaxHorizon: false,
      chartData: [],
      schedule: [],
    };
  }

  const r = safeRate / 100 / 12;
  const monthlyFactor = Math.max(0, 1 + r);
  const maxMonths = 600; // 50-year simulation cap

  if (safeWithdrawal === 0) {
    const finalBalance = safeCorpus * Math.pow(monthlyFactor, maxMonths);
    const schedule: SWPScheduleRow[] = [];
    for (let y = 1; y <= 50; y++) {
      schedule.push({
        period: `Yr ${y}`,
        periodWithdrawn: 0,
        cumulativeWithdrawn: 0,
        remainingBalance: Math.round(safeCorpus * Math.pow(monthlyFactor, y * 12)),
      });
    }
    return {
      remainingBalance: finalBalance,
      totalWithdrawn: 0,
      monthsActive: maxMonths,
      yearsActive: 50,
      remainingMonthsActive: 0,
      isSustainableIndefinitely: r >= 0,
      reachedMaxHorizon: true,
      chartData: [
        { name: 'Start', Balance: Math.round(safeCorpus), Withdrawn: 0 },
        { name: 'Yr 50', Balance: Math.round(finalBalance), Withdrawn: 0 },
      ],
      schedule,
    };
  }

  let balance = safeCorpus;
  let totalWithdrawn = 0;
  let months = 0;

  const monthlyHistory: Array<{ month: number; balance: number; withdrawn: number }> = [];

  while (balance > 1e-6 && months < maxMonths) {
    const grownBalance = Math.max(0, balance * monthlyFactor);
    const actualWithdrawal = Math.min(grownBalance, safeWithdrawal);
    balance = Math.max(0, grownBalance - actualWithdrawal);
    totalWithdrawn += actualWithdrawal;
    months++;
    monthlyHistory.push({ month: months, balance, withdrawn: totalWithdrawn });
  }

  const exhausted = balance <= 1e-6;
  const reachedMaxHorizon = !exhausted && months === maxMonths;
  // Truly sustainable indefinitely only if initial monthly interest return >= monthly withdrawal
  const monthlyYieldAtStart = safeCorpus * r;
  const isSustainableIndefinitely =
    !exhausted && monthlyYieldAtStart >= safeWithdrawal - 1e-6;

  const yearsActive = Math.floor(months / 12);
  const remainingMonthsActive = months % 12;

  const chartData: Array<{ name: string; Balance: number; Withdrawn: number }> = [
    { name: 'Start', Balance: Math.round(safeCorpus), Withdrawn: 0 },
  ];

  const totalYearsSimulated = Math.max(1, Math.ceil(months / 12));
  const step = totalYearsSimulated <= 10 ? 1 : totalYearsSimulated <= 20 ? 2 : 5;

  for (let y = step; y <= Math.floor(months / 12); y += step) {
    const point = monthlyHistory[y * 12 - 1];
    if (point) {
      chartData.push({
        name: `Yr ${y}`,
        Balance: Math.round(point.balance),
        Withdrawn: Math.round(point.withdrawn),
      });
    }
  }

  const finalPoint = monthlyHistory[monthlyHistory.length - 1];
  const finalLabel = remainingMonthsActive > 0 ? `Yr ${yearsActive}m${remainingMonthsActive}` : `Yr ${yearsActive}`;
  if (finalPoint && (months % (step * 12) !== 0 || yearsActive === 0)) {
    chartData.push({
      name: finalLabel,
      Balance: Math.round(finalPoint.balance),
      Withdrawn: Math.round(finalPoint.withdrawn),
    });
  }

  const schedule: SWPScheduleRow[] = [];
  let prevWithdrawn = 0;
  for (let y = 1; y <= yearsActive; y++) {
    const point = monthlyHistory[y * 12 - 1];
    if (point) {
      schedule.push({
        period: `Yr ${y}`,
        periodWithdrawn: Math.round(point.withdrawn - prevWithdrawn),
        cumulativeWithdrawn: Math.round(point.withdrawn),
        remainingBalance: Math.round(point.balance),
      });
      prevWithdrawn = point.withdrawn;
    }
  }
  if (finalPoint && remainingMonthsActive > 0) {
    schedule.push({
      period: yearsActive === 0 ? `${remainingMonthsActive}m` : `Yr ${yearsActive}m${remainingMonthsActive}`,
      periodWithdrawn: Math.round(finalPoint.withdrawn - prevWithdrawn),
      cumulativeWithdrawn: Math.round(finalPoint.withdrawn),
      remainingBalance: Math.round(finalPoint.balance),
    });
  }

  return {
    remainingBalance: balance,
    totalWithdrawn,
    monthsActive: months,
    yearsActive,
    remainingMonthsActive,
    isSustainableIndefinitely,
    reachedMaxHorizon,
    chartData,
    schedule,
  };
}

export interface STPResult {
  sourceFundRemaining: number;
  targetFundFinal: number;
  totalTransferred: number;
  monthsActive: number;
  yearsActive: number;
  remainingMonthsActive: number;
  chartData: Array<{ name: string; 'Source Fund': number; 'Target Fund': number; 'Total Portfolio': number }>;
}

/**
 * STP Phased Transfer Engine.
 * Convention: Each month source balance grows by sRate = sourceAnnualRate / 100 / 12,
 * transfers min(srcGrown, transferAmount) to target fund, and target balance + transferred installment
 * grows for the month by tRate = targetAnnualRate / 100 / 12. Capped at 600 months (50 years).
 * Excludes exit loads and capital gains taxes triggered on source redemptions.
 */
export function calculateSTP(
  lumpSum: number,
  transferAmount: number,
  sourceAnnualRate: number,
  targetAnnualRate: number
): STPResult {
  const safeLump = Number.isFinite(lumpSum) && lumpSum > 0 ? lumpSum : 0;
  const safeTransfer = Number.isFinite(transferAmount) && transferAmount > 0 ? transferAmount : 0;
  const safeSourceRate = Number.isFinite(sourceAnnualRate) ? Math.max(-100, Math.min(100, sourceAnnualRate)) : 0;
  const safeTargetRate = Number.isFinite(targetAnnualRate) ? Math.max(-100, Math.min(100, targetAnnualRate)) : 0;

  if (safeLump === 0 || safeTransfer === 0) {
    return {
      sourceFundRemaining: safeLump,
      targetFundFinal: 0,
      totalTransferred: 0,
      monthsActive: 0,
      yearsActive: 0,
      remainingMonthsActive: 0,
      chartData: [
        {
          name: 'Start',
          'Source Fund': Math.round(safeLump),
          'Target Fund': 0,
          'Total Portfolio': Math.round(safeLump),
        },
      ],
    };
  }

  const sFactor = Math.max(0, 1 + safeSourceRate / 100 / 12);
  const tFactor = Math.max(0, 1 + safeTargetRate / 100 / 12);
  const maxMonths = 600;

  let srcBalance = safeLump;
  let tgtBalance = 0;
  let totalTransferred = 0;
  let months = 0;
  const monthlyHistory: Array<{ month: number; src: number; tgt: number }> = [];

  while (srcBalance > 1e-6 && months < maxMonths) {
    const srcGrown = Math.max(0, srcBalance * sFactor);
    const actualTransfer = Math.min(srcGrown, safeTransfer);
    srcBalance = Math.max(0, srcGrown - actualTransfer);
    tgtBalance = Math.max(0, (tgtBalance + actualTransfer) * tFactor);
    totalTransferred += actualTransfer;
    months++;
    monthlyHistory.push({ month: months, src: srcBalance, tgt: tgtBalance });
  }

  const yearsActive = Math.floor(months / 12);
  const remainingMonthsActive = months % 12;

  const chartData: Array<{ name: string; 'Source Fund': number; 'Target Fund': number; 'Total Portfolio': number }> = [
    {
      name: 'Start',
      'Source Fund': Math.round(safeLump),
      'Target Fund': 0,
      'Total Portfolio': Math.round(safeLump),
    },
  ];

  const totalYears = Math.max(1, Math.ceil(months / 12));
  const step = totalYears <= 10 ? 1 : totalYears <= 20 ? 2 : 5;

  for (let y = step; y <= Math.floor(months / 12); y += step) {
    const point = monthlyHistory[y * 12 - 1];
    if (point) {
      chartData.push({
        name: `Yr ${y}`,
        'Source Fund': Math.round(point.src),
        'Target Fund': Math.round(point.tgt),
        'Total Portfolio': Math.round(point.src + point.tgt),
      });
    }
  }

  const finalPoint = monthlyHistory[monthlyHistory.length - 1];
  const finalLabel = remainingMonthsActive > 0 ? `Yr ${yearsActive}m${remainingMonthsActive}` : `Yr ${yearsActive}`;
  if (finalPoint && (months % (step * 12) !== 0 || yearsActive === 0)) {
    chartData.push({
      name: finalLabel,
      'Source Fund': Math.round(finalPoint.src),
      'Target Fund': Math.round(finalPoint.tgt),
      'Total Portfolio': Math.round(finalPoint.src + finalPoint.tgt),
    });
  }

  return {
    sourceFundRemaining: srcBalance,
    targetFundFinal: tgtBalance,
    totalTransferred,
    monthsActive: months,
    yearsActive,
    remainingMonthsActive,
    chartData,
  };
}

export interface RetirementScheduleRow {
  period: string;
  age: number;
  annualContribution: number;
  cumulativeInvested: number;
  periodGrowth: number;
  closingBalance: number;
}

export interface RetirementResult {
  yearsToRetire: number;
  corpusRequired: number;
  existingSavings: number;
  existingSavingsFutureValue: number;
  corpusShortfall: number;
  projectedCorpusAtRetire: number;
  monthlySavingsRequired: number;
  monthlyExpensesAtRetire: number;
  investedCapital: number;
  estimatedReturnGrowth: number;
  chartData: Array<{ name: string; Invested: number; Value: number }>;
  schedule: RetirementScheduleRow[];
}

/**
 * Retirement Corpus & SIP Planner.
 * Convention: Inflates current expenses to retirement age using (1 + inflation/100)^yearsToRetire.
 * Computes retirement corpus using real return r_real = (1 + postRate) / (1 + inf) - 1
 * over retirementYears under an ordinary annuity present-value model.
 * Compounds optional existingSavings over yearsToRetire at pre-retirement monthly rate r,
 * and solves required beginning-of-month pre-retirement SIP on any remaining corpus shortfall.
 */
export function calculateRetirement(
  currentAge: number,
  retireAge: number,
  currentExpenses: number,
  inflationRate: number,
  preRetireReturnRate: number,
  postRetireReturnRate = 8,
  retirementYears = 25,
  existingSavings = 0
): RetirementResult {
  const safeCurrentAge = Number.isFinite(currentAge) ? Math.max(0, Math.round(currentAge)) : 30;
  const safeRetireAge = Number.isFinite(retireAge)
    ? Math.max(safeCurrentAge + 1, Math.round(retireAge))
    : safeCurrentAge + 1;
  const yearsToRetire = Math.min(MAX_HORIZON_YEARS, Math.max(1, safeRetireAge - safeCurrentAge));
  const payoutYears = Number.isFinite(retirementYears)
    ? Math.min(MAX_HORIZON_YEARS, Math.max(1, Math.round(retirementYears)))
    : 25;
  const safeExpenses = Number.isFinite(currentExpenses) && currentExpenses > 0 ? currentExpenses : 0;
  const safeInflation = Number.isFinite(inflationRate) ? Math.max(-99, Math.min(100, inflationRate)) : 0;
  const safePreRate = Number.isFinite(preRetireReturnRate) ? Math.max(-99, Math.min(100, preRetireReturnRate)) : 0;
  const safePostRate = Number.isFinite(postRetireReturnRate) ? Math.max(-99, Math.min(100, postRetireReturnRate)) : 0;
  const safeExisting = Number.isFinite(existingSavings) && existingSavings > 0 ? existingSavings : 0;

  const monthlyExpensesAtRetire =
    safeExpenses * Math.pow(1 + safeInflation / 100, yearsToRetire);
  const annualExpensesAtRetire = monthlyExpensesAtRetire * 12;

  const realRate = (1 + safePostRate / 100) / (1 + safeInflation / 100) - 1;

  const corpusRequired =
    Math.abs(realRate) < 1e-7
      ? annualExpensesAtRetire * payoutYears
      : annualExpensesAtRetire * ((1 - Math.pow(1 + realRate, -payoutYears)) / realRate);

  const r = safePreRate / 100 / 12;
  const n = yearsToRetire * 12;
  const monthlyFactor = Math.max(0, 1 + r);

  const existingSavingsFutureValue = safeExisting * Math.pow(monthlyFactor, n);
  const corpusShortfall = Math.max(0, corpusRequired - existingSavingsFutureValue);

  const monthlySavingsRequired =
    corpusShortfall === 0
      ? 0
      : Math.abs(r) < 1e-10
        ? corpusShortfall / n
        : corpusShortfall / (((Math.pow(1 + r, n) - 1) / r) * (1 + r));

  const investedCapital = safeExisting + monthlySavingsRequired * n;
  const projectedCorpusAtRetire = Math.max(corpusRequired, existingSavingsFutureValue);
  const estimatedReturnGrowth = projectedCorpusAtRetire - investedCapital;

  const chartData: Array<{ name: string; Invested: number; Value: number }> = [];
  const schedule: RetirementScheduleRow[] = [];
  const step = yearsToRetire <= 10 ? 1 : yearsToRetire <= 20 ? 2 : 5;

  let prevBalance = safeExisting;
  const annualSipContribution = monthlySavingsRequired * 12;

  for (let y = 1; y <= yearsToRetire; y++) {
    const m = y * 12;
    const existingAtM = safeExisting * Math.pow(monthlyFactor, m);
    const sipInvestedAtM = monthlySavingsRequired * m;
    const sipValueAtM =
      monthlySavingsRequired === 0
        ? 0
        : Math.abs(r) < 1e-10
          ? sipInvestedAtM
          : monthlySavingsRequired * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);

    const cumulativeInvested = safeExisting + sipInvestedAtM;
    const progressValue = existingAtM + sipValueAtM;
    const periodGrowth = progressValue - prevBalance - annualSipContribution;

    schedule.push({
      period: `Yr ${y}`,
      age: safeCurrentAge + y,
      annualContribution: Math.round(annualSipContribution),
      cumulativeInvested: Math.round(cumulativeInvested),
      periodGrowth: Math.round(periodGrowth),
      closingBalance: Math.round(progressValue),
    });

    if ((y % step === 0 && y < yearsToRetire) || y === yearsToRetire) {
      chartData.push({
        name: `Age ${safeCurrentAge + y}`,
        Invested: Math.round(cumulativeInvested),
        Value: Math.round(progressValue),
      });
    }

    prevBalance = progressValue;
  }

  return {
    yearsToRetire,
    corpusRequired,
    existingSavings: safeExisting,
    existingSavingsFutureValue,
    corpusShortfall,
    projectedCorpusAtRetire,
    monthlySavingsRequired,
    monthlyExpensesAtRetire,
    investedCapital,
    estimatedReturnGrowth,
    chartData,
    schedule,
  };
}

export interface EMIResult {
  monthlyEMI: number;
  totalPayment: number;
  totalInterest: number;
  interestPercentage: number;
  chartData: Array<{ name: string; 'Principal Paid': number; Balance: number }>;
}

/**
 * Reducing-Balance Loan EMI & Amortization Engine.
 * Convention: Standard monthly EMI = P * r * (1+r)^n / ((1+r)^n - 1),
 * falling back to P / n at 0% interest.
 */
export function calculateEMI(
  loanAmount: number,
  annualRate: number,
  tenureYears: number
): EMIResult {
  const safePrincipal = Number.isFinite(loanAmount) && loanAmount > 0 ? loanAmount : 0;
  const rawMonths =
    Number.isFinite(tenureYears) && tenureYears > 0
      ? Math.round(tenureYears * 12)
      : 12;
  const n = Math.min(MAX_HORIZON_YEARS * 12, Math.max(1, rawMonths));
  const safeYears = n / 12;
  const safeAnnualRate = Number.isFinite(annualRate) && annualRate > 0 ? Math.min(100, annualRate) : 0;
  const r = safeAnnualRate / 12 / 100;

  const monthlyEMI =
    Math.abs(r) < 1e-10
      ? safePrincipal / n
      : (safePrincipal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  const totalPayment = monthlyEMI * n;
  const totalInterest = Math.max(0, totalPayment - safePrincipal);
  const interestPercentage = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  const chartData: Array<{ name: string; 'Principal Paid': number; Balance: number }> = [
    {
      name: 'Start',
      'Principal Paid': 0,
      Balance: Math.round(safePrincipal),
    },
  ];
  const fullYears = Math.floor(safeYears);
  const step = safeYears <= 10 ? 1 : safeYears <= 20 ? 2 : 5;

  for (let y = step; y <= fullYears; y += step) {
    const m = y * 12;
    const remainingBalance =
      Math.abs(r) < 1e-10
        ? safePrincipal * (1 - m / n)
        : (safePrincipal * (Math.pow(1 + r, n) - Math.pow(1 + r, m))) / (Math.pow(1 + r, n) - 1);

    const clampedBalance = Math.max(0, remainingBalance);
    const principalPaid = safePrincipal - clampedBalance;

    chartData.push({
      name: `Yr ${y}`,
      'Principal Paid': Math.round(principalPaid),
      Balance: Math.round(clampedBalance),
    });
  }

  if (n !== fullYears * 12 || fullYears % step !== 0) {
    const endLabel =
      n % 12 === 0 ? `Yr ${n / 12}` : `${Math.floor(n / 12)}y ${n % 12}m`;
    chartData.push({
      name: endLabel,
      'Principal Paid': Math.round(safePrincipal),
      Balance: 0,
    });
  }

  return {
    monthlyEMI,
    totalPayment,
    totalInterest,
    interestPercentage,
    chartData,
  };
}

export interface GoalResult {
  adjustedTargetAmount: number;
  existingSavings: number;
  existingSavingsFutureValue: number;
  goalShortfall: number;
  projectedGoalValue: number;
  monthlySavingsNeeded: number;
  totalSavingsInvested: number;
  estimatedGrowthReturns: number;
  chartData: Array<{ name: string; Invested: number; Value: number }>;
}

/**
 * Goal-Based SIP Planner.
 * Convention: Adjusts today's target goal cost by (1 + inflationRate/100)^years,
 * compounds optional existingSavings over the goal horizon at monthly rate r,
 * and solves the required beginning-of-month SIP for any remaining shortfall.
 */
export function calculateGoal(
  targetAmount: number,
  years: number,
  expectedReturnRate: number,
  inflationRate = 0,
  existingSavings = 0
): GoalResult {
  const safeTarget = Number.isFinite(targetAmount) && targetAmount > 0 ? targetAmount : 0;
  const safeYears =
    Number.isFinite(years) && years > 0
      ? Math.min(MAX_HORIZON_YEARS, Math.floor(years))
      : 1;
  const safeReturnRate = Number.isFinite(expectedReturnRate) ? Math.max(-99, Math.min(100, expectedReturnRate)) : 0;
  const safeInflation = Number.isFinite(inflationRate) ? Math.max(-99, Math.min(100, inflationRate)) : 0;
  const safeExisting = Number.isFinite(existingSavings) && existingSavings > 0 ? existingSavings : 0;

  const adjustedTargetAmount = safeTarget * Math.pow(Math.max(0, 1 + safeInflation / 100), safeYears);

  const r = safeReturnRate / 100 / 12;
  const n = safeYears * 12;
  const monthlyFactor = Math.max(0, 1 + r);

  const existingSavingsFutureValue = safeExisting * Math.pow(monthlyFactor, n);
  const goalShortfall = Math.max(0, adjustedTargetAmount - existingSavingsFutureValue);

  const monthlySavingsNeeded =
    goalShortfall === 0
      ? 0
      : Math.abs(r) < 1e-10
        ? goalShortfall / n
        : goalShortfall / (((Math.pow(1 + r, n) - 1) / r) * (1 + r));

  const totalSavingsInvested = safeExisting + monthlySavingsNeeded * n;
  const projectedGoalValue = Math.max(adjustedTargetAmount, existingSavingsFutureValue);
  const estimatedGrowthReturns = projectedGoalValue - totalSavingsInvested;

  const chartData: Array<{ name: string; Invested: number; Value: number }> = [];
  const isShortHorizon = safeYears <= 2;
  const limit = isShortHorizon ? n : safeYears;

  for (let i = 1; i <= limit; i++) {
    const m = isShortHorizon ? i : i * 12;
    const existingAtM = safeExisting * Math.pow(monthlyFactor, m);
    const sipInvested = monthlySavingsNeeded * m;
    const sipValue =
      monthlySavingsNeeded === 0
        ? 0
        : Math.abs(r) < 1e-10
          ? sipInvested
          : monthlySavingsNeeded * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);

    chartData.push({
      name: isShortHorizon ? `Mo ${m}` : `Yr ${i}`,
      Invested: Math.round(safeExisting + sipInvested),
      Value: Math.round(existingAtM + sipValue),
    });
  }

  return {
    adjustedTargetAmount,
    existingSavings: safeExisting,
    existingSavingsFutureValue,
    goalShortfall,
    projectedGoalValue,
    monthlySavingsNeeded,
    totalSavingsInvested,
    estimatedGrowthReturns,
    chartData,
  };
}

export interface EPFResult {
  finalCorpus: number;
  totalEmployeeContribution: number;
  totalEmployerContribution: number;
  existingBalance: number;
  totalContributions: number;
  totalInterestEarned: number;
  chartData: Array<{ name: string; Contributions: number; 'Total Corpus': number }>;
}

/**
 * Calculates illustrative Employees' Provident Fund (EPF) accumulation.
 * EPFO accrues interest on monthly running balances (at annualRate / 12) and credits it annually.
 * Default 8.25% reflects the latest notified FY 2025-26 EPFO rate; statutory wage ceiling
 * enhanced to ₹25,000/month effective Sept 17, 2026 (S.O. 5109(E)).
 */
export function calculateEPF(
  monthlyBasicPlusDA: number,
  yearsToRetire: number,
  annualInterestRate = 8.25,
  employeePercent = 12,
  employerEpfPercent = 3.67,
  annualSalaryGrowth = 5,
  existingBalance = 0
): EPFResult {
  const safeBasic = Number.isFinite(monthlyBasicPlusDA) && monthlyBasicPlusDA > 0 ? monthlyBasicPlusDA : 0;
  const safeYears =
    Number.isFinite(yearsToRetire) && yearsToRetire > 0
      ? Math.min(MAX_HORIZON_YEARS, Math.floor(yearsToRetire))
      : 0;
  const safeRate = Number.isFinite(annualInterestRate) && annualInterestRate >= 0 ? Math.min(50, annualInterestRate) : 0;
  const safeEmpPct = Number.isFinite(employeePercent) && employeePercent >= 0 ? Math.min(100, employeePercent) : 0;
  const safeEmprPct = Number.isFinite(employerEpfPercent) && employerEpfPercent >= 0 ? Math.min(100, employerEpfPercent) : 0;
  const safeGrowth = Number.isFinite(annualSalaryGrowth) && annualSalaryGrowth >= 0 ? Math.min(50, annualSalaryGrowth) : 0;
  const safeExisting = Number.isFinite(existingBalance) && existingBalance > 0 ? existingBalance : 0;

  if (safeYears === 0 || (safeBasic === 0 && safeExisting === 0)) {
    return {
      finalCorpus: safeExisting,
      totalEmployeeContribution: 0,
      totalEmployerContribution: 0,
      existingBalance: safeExisting,
      totalContributions: safeExisting,
      totalInterestEarned: 0,
      chartData: safeExisting > 0 ? [{ name: 'Start', Contributions: Math.round(safeExisting), 'Total Corpus': Math.round(safeExisting) }] : [],
    };
  }

  let balance = safeExisting;
  let totalEmployeeContribution = 0;
  let totalEmployerContribution = 0;
  let currentBasic = safeBasic;

  const yearlySnapshots: Array<{ year: number; contributions: number; corpus: number }> = [];
  const monthlyRate = safeRate / 100 / 12;

  for (let y = 1; y <= safeYears; y++) {
    const monthlyEmp = currentBasic * (safeEmpPct / 100);
    const monthlyEmpr = currentBasic * (safeEmprPct / 100);
    const monthlyTotal = monthlyEmp + monthlyEmpr;

    let annualInterest = 0;
    for (let m = 1; m <= 12; m++) {
      balance += monthlyTotal;
      annualInterest += balance * monthlyRate;
    }

    balance += annualInterest;
    totalEmployeeContribution += monthlyEmp * 12;
    totalEmployerContribution += monthlyEmpr * 12;

    const cumulativeContrib = safeExisting + totalEmployeeContribution + totalEmployerContribution;
    yearlySnapshots.push({
      year: y,
      contributions: cumulativeContrib,
      corpus: balance,
    });

    currentBasic *= 1 + safeGrowth / 100;
  }

  const totalContributions = safeExisting + totalEmployeeContribution + totalEmployerContribution;
  const totalInterestEarned = Math.max(0, balance - totalContributions);

  const step = safeYears <= 10 ? 1 : safeYears <= 20 ? 2 : 5;
  const chartData: Array<{ name: string; Contributions: number; 'Total Corpus': number }> = [
    {
      name: 'Start',
      Contributions: Math.round(safeExisting),
      'Total Corpus': Math.round(safeExisting),
    },
  ];

  for (const snap of yearlySnapshots) {
    if (snap.year % step === 0 || snap.year === safeYears) {
      chartData.push({
        name: `Yr ${snap.year}`,
        Contributions: Math.round(snap.contributions),
        'Total Corpus': Math.round(snap.corpus),
      });
    }
  }

  return {
    finalCorpus: balance,
    totalEmployeeContribution,
    totalEmployerContribution,
    existingBalance: safeExisting,
    totalContributions,
    totalInterestEarned,
    chartData,
  };
}

export type TaxFinancialYear = '2025-26' | '2026-27';

export interface RegimeTaxBreakdown {
  standardDeduction: number;
  chapter6ADeductions: number;
  taxableIncome: number;
  slabTax: number;
  rebate87A: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
  netTakeHome: number;
}

export interface IncomeTaxResult {
  financialYear: TaxFinancialYear;
  assessmentYear: string;
  grossIncome: number;
  newRegime: RegimeTaxBreakdown;
  oldRegime: RegimeTaxBreakdown;
  recommendedRegime: 'new' | 'old' | 'equal';
  taxSavings: number;
  chartData: Array<{ name: string; 'New Regime': number; 'Old Regime': number }>;
}

const NEW_REGIME_SLABS = [
  { limit: 400000, rate: 0 },
  { limit: 800000, rate: 0.05 },
  { limit: 1200000, rate: 0.1 },
  { limit: 1600000, rate: 0.15 },
  { limit: 2000000, rate: 0.2 },
  { limit: 2400000, rate: 0.25 },
  { limit: Infinity, rate: 0.3 },
];

const OLD_REGIME_SLABS = [
  { limit: 250000, rate: 0 },
  { limit: 500000, rate: 0.05 },
  { limit: 1000000, rate: 0.2 },
  { limit: Infinity, rate: 0.3 },
];

interface SurchargeTier {
  threshold: number;
  rate: number;
  prevRate: number;
}

const SURCHARGE_TIERS_NEW: SurchargeTier[] = [
  { threshold: 5000000, rate: 0.1, prevRate: 0 },
  { threshold: 10000000, rate: 0.15, prevRate: 0.1 },
  { threshold: 20000000, rate: 0.25, prevRate: 0.15 },
  { threshold: 50000000, rate: 0.25, prevRate: 0.25 },
];

const SURCHARGE_TIERS_OLD: SurchargeTier[] = [
  { threshold: 5000000, rate: 0.1, prevRate: 0 },
  { threshold: 10000000, rate: 0.15, prevRate: 0.1 },
  { threshold: 20000000, rate: 0.25, prevRate: 0.15 },
  { threshold: 50000000, rate: 0.37, prevRate: 0.25 },
];

function computeProgressiveSlabs(
  taxableIncome: number,
  slabs: Array<{ limit: number; rate: number }>
): number {
  let tax = 0;
  let prevLimit = 0;
  for (const slab of slabs) {
    if (taxableIncome <= prevLimit) break;
    const taxableInBand = Math.min(taxableIncome, slab.limit) - prevLimit;
    tax += taxableInBand * slab.rate;
    prevLimit = slab.limit;
  }
  return tax;
}

function computeSurchargeWithMarginalRelief(
  taxableIncome: number,
  taxAfterRebate: number,
  slabs: Array<{ limit: number; rate: number }>,
  tiers: SurchargeTier[]
): number {
  if (taxableIncome <= 5000000 || taxAfterRebate <= 0) return 0;

  let activeTier = tiers[0];
  for (const tier of tiers) {
    if (taxableIncome > tier.threshold) {
      activeTier = tier;
    }
  }

  const rawSurcharge = taxAfterRebate * activeTier.rate;
  const taxAtThreshold = computeProgressiveSlabs(activeTier.threshold, slabs);
  const taxPlusSurchargeAtThreshold = taxAtThreshold * (1 + activeTier.prevRate);
  const marginalReliefCap =
    taxPlusSurchargeAtThreshold + (taxableIncome - activeTier.threshold);

  const cappedTaxPlusSurcharge = Math.min(
    taxAfterRebate + rawSurcharge,
    marginalReliefCap
  );

  return Math.max(0, cappedTaxPlusSurcharge - taxAfterRebate);
}

/**
 * Illustrative Indian Income Tax comparison (Old vs. New Regime) for FY 2025-26 (AY 2026-27)
 * and FY 2026-27 / Tax Year 2026-27 (AY 2027-28 under Finance Act 2026 & Income-tax Act, 2025).
 * Scope: Resident individuals below 60 years of age with normal slab-rate income.
 * Includes Section 87A / Sec 156 rebate (with New Regime marginal relief above ₹12L),
 * statutory surcharge tiers with marginal relief (>₹50L), and 4% Health & Education Cess.
 * Excludes senior citizen age exemptions, HUF/NRI rules, and special-rate capital gains (111A/112A).
 */
export function calculateIncomeTax(
  grossAnnualIncome: number,
  section80C = 0,
  section80D = 0,
  otherDeductions = 0,
  isSalaried = true,
  financialYear: TaxFinancialYear = '2026-27'
): IncomeTaxResult {
  const safeGross =
    Number.isFinite(grossAnnualIncome) && grossAnnualIncome > 0 ? grossAnnualIncome : 0;
  const safe80C = Math.min(150000, Math.max(0, Number.isFinite(section80C) ? section80C : 0));
  const safe80D = Math.max(0, Number.isFinite(section80D) ? section80D : 0);
  const safeOther = Math.max(0, Number.isFinite(otherDeductions) ? otherDeductions : 0);
  const assessmentYear = financialYear === '2025-26' ? 'AY 2026-27' : 'AY 2027-28';

  // New Regime (FY 2025-26 & FY 2026-27 per Finance Act 2026): ₹75,000 salaried std deduction,
  // 87A / Sec 156 rebate up to ₹12L taxable (₹60,000 max) with marginal relief above ₹12L
  const newStdDed = isSalaried ? Math.min(safeGross, 75000) : 0;
  const newTaxable = Math.max(0, safeGross - newStdDed);
  const newSlabTax = computeProgressiveSlabs(newTaxable, NEW_REGIME_SLABS);

  let newTaxAfterRebate = newSlabTax;
  let newRebate = 0;
  if (newTaxable <= 1200000) {
    newRebate = Math.min(newSlabTax, 60000);
    newTaxAfterRebate = Math.max(0, newSlabTax - newRebate);
  } else {
    // Marginal relief so tax before surcharge & cess never exceeds income above ₹12,00,000
    const excessOver12L = newTaxable - 1200000;
    if (newSlabTax > excessOver12L) {
      newRebate = newSlabTax - excessOver12L;
      newTaxAfterRebate = excessOver12L;
    }
  }
  const newSurcharge = computeSurchargeWithMarginalRelief(
    newTaxable,
    newTaxAfterRebate,
    NEW_REGIME_SLABS,
    SURCHARGE_TIERS_NEW
  );
  const newCess = (newTaxAfterRebate + newSurcharge) * 0.04;
  const newTotalTax = newTaxAfterRebate + newSurcharge + newCess;

  // Old Regime (<60 yrs): ₹50,000 std deduction + 80C + 80D + HRA/NPS/24(b), 87A up to ₹5L taxable
  const oldStdDed = isSalaried ? Math.min(safeGross, 50000) : 0;
  const oldChapter6A = safe80C + safe80D + safeOther;
  const oldTaxable = Math.max(0, safeGross - oldStdDed - oldChapter6A);
  const oldSlabTax = computeProgressiveSlabs(oldTaxable, OLD_REGIME_SLABS);

  const oldRebate = oldTaxable <= 500000 ? Math.min(oldSlabTax, 12500) : 0;
  const oldTaxAfterRebate = Math.max(0, oldSlabTax - oldRebate);
  const oldSurcharge = computeSurchargeWithMarginalRelief(
    oldTaxable,
    oldTaxAfterRebate,
    OLD_REGIME_SLABS,
    SURCHARGE_TIERS_OLD
  );
  const oldCess = (oldTaxAfterRebate + oldSurcharge) * 0.04;
  const oldTotalTax = oldTaxAfterRebate + oldSurcharge + oldCess;

  const recommendedRegime: 'new' | 'old' | 'equal' =
    Math.abs(newTotalTax - oldTotalTax) < 1
      ? 'equal'
      : newTotalTax < oldTotalTax
        ? 'new'
        : 'old';

  const taxSavings = Math.abs(newTotalTax - oldTotalTax);

  return {
    financialYear,
    assessmentYear,
    grossIncome: safeGross,
    newRegime: {
      standardDeduction: newStdDed,
      chapter6ADeductions: 0,
      taxableIncome: newTaxable,
      slabTax: newSlabTax,
      rebate87A: newRebate,
      surcharge: newSurcharge,
      cess: newCess,
      totalTax: newTotalTax,
      effectiveRate: safeGross > 0 ? (newTotalTax / safeGross) * 100 : 0,
      netTakeHome: Math.max(0, safeGross - newTotalTax),
    },
    oldRegime: {
      standardDeduction: oldStdDed,
      chapter6ADeductions: oldChapter6A,
      taxableIncome: oldTaxable,
      slabTax: oldSlabTax,
      rebate87A: oldRebate,
      surcharge: oldSurcharge,
      cess: oldCess,
      totalTax: oldTotalTax,
      effectiveRate: safeGross > 0 ? (oldTotalTax / safeGross) * 100 : 0,
      netTakeHome: Math.max(0, safeGross - oldTotalTax),
    },
    recommendedRegime,
    taxSavings,
    chartData: [
      {
        name: 'Taxable Income',
        'New Regime': Math.round(newTaxable),
        'Old Regime': Math.round(oldTaxable),
      },
      {
        name: 'Total Tax',
        'New Regime': Math.round(newTotalTax),
        'Old Regime': Math.round(oldTotalTax),
      },
      {
        name: 'Net Take-Home',
        'New Regime': Math.round(Math.max(0, safeGross - newTotalTax)),
        'Old Regime': Math.round(Math.max(0, safeGross - oldTotalTax)),
      },
    ],
  };
}

export interface TaxBracketComparisonPoint {
  name: string;
  grossIncome: number;
  'New Regime': number;
  'Old Regime': number;
  recommendedRegime: 'new' | 'old' | 'equal';
  taxSavings: number;
}

export const INCOME_TAX_BRACKET_SAMPLES = [
  500000,
  800000,
  1000000,
  1200000,
  1500000,
  2000000,
  2500000,
  3500000,
  5000000,
] as const;

export function calculateIncomeTaxBracketComparison(
  section80C = 0,
  section80D = 0,
  otherDeductions = 0,
  isSalaried = true,
  incomes: ReadonlyArray<number> = INCOME_TAX_BRACKET_SAMPLES,
  financialYear: TaxFinancialYear = '2026-27'
): TaxBracketComparisonPoint[] {
  return incomes.map((income) => {
    const res = calculateIncomeTax(
      income,
      section80C,
      section80D,
      otherDeductions,
      isSalaried,
      financialYear
    );
    const lakhs = income / 100000;
    const label = Number.isInteger(lakhs) ? `₹${lakhs}L` : `₹${lakhs.toFixed(1)}L`;
    return {
      name: label,
      grossIncome: income,
      'New Regime': Math.round(res.newRegime.totalTax),
      'Old Regime': Math.round(res.oldRegime.totalTax),
      recommendedRegime: res.recommendedRegime,
      taxSavings: Math.round(res.taxSavings),
    };
  });
}

// ============================================================================
// PHASE 5 ADDITIONS: FD, RD, PPF, GST, CAGR, HLV, INFLATION, EMERGENCY FUND, STEP-UP SIP
// ============================================================================

export type DurationUnit = 'years' | 'months';
export type CompoundingFrequency = 'monthly' | 'quarterly' | 'half-yearly' | 'annually';

const COMPOUNDING_PERIODS_PER_YEAR: Record<CompoundingFrequency, number> = {
  monthly: 12,
  quarterly: 4,
  'half-yearly': 2,
  annually: 1,
};

export interface FDScheduleRow {
  period: string;
  openingBalance: number;
  periodInterest: number;
  cumulativeInterest: number;
  closingBalance: number;
}

export interface FDResult {
  principal: number;
  annualRate: number;
  totalMonths: number;
  totalYears: number;
  compounding: CompoundingFrequency;
  totalInterest: number;
  maturityAmount: number;
  effectiveAnnualYieldPct: number;
  chartData: Array<{ name: string; Principal: number; Value: number }>;
  schedule: FDScheduleRow[];
}

/**
 * Fixed Deposit (FD) Compound Interest Engine.
 * Formula: A = P * (1 + r / (100 * k))^(k * t), where k = compounding periods/year,
 * t = total tenure in years (supporting both exact months and years inputs).
 * Excludes TDS deductions, income slab taxation, and premature withdrawal penalties.
 */
export function calculateFD(
  principal: number,
  annualRate: number,
  durationValue: number,
  durationUnit: DurationUnit = 'years',
  compounding: CompoundingFrequency = 'quarterly'
): FDResult {
  const safePrincipal = Number.isFinite(principal) && principal > 0 ? principal : 0;
  const safeRate = Number.isFinite(annualRate) ? Math.max(0, Math.min(50, annualRate)) : 0;
  const rawDuration = Number.isFinite(durationValue) && durationValue > 0 ? durationValue : 0;
  const totalMonths =
    durationUnit === 'months'
      ? Math.min(MAX_HORIZON_YEARS * 12, Math.round(rawDuration))
      : Math.min(MAX_HORIZON_YEARS * 12, Math.round(rawDuration * 12));
  const totalYears = totalMonths / 12;

  if (safePrincipal === 0 || totalMonths === 0) {
    return {
      principal: safePrincipal,
      annualRate: safeRate,
      totalMonths: 0,
      totalYears: 0,
      compounding,
      totalInterest: 0,
      maturityAmount: safePrincipal,
      effectiveAnnualYieldPct: 0,
      chartData: [],
      schedule: [],
    };
  }

  const k = COMPOUNDING_PERIODS_PER_YEAR[compounding];
  const periodRate = safeRate / 100 / k;
  const valueAtMonth = (m: number): number => {
    const t = m / 12;
    const val = safePrincipal * Math.pow(1 + periodRate, k * t);
    return Number.isFinite(val) ? val : Number.MAX_SAFE_INTEGER;
  };

  const maturityAmount = valueAtMonth(totalMonths);
  const totalInterest = Math.max(0, maturityAmount - safePrincipal);
  const effectiveAnnualYieldPct =
    safeRate > 0 ? (Math.pow(1 + periodRate, k) - 1) * 100 : 0;

  const isMonthlyGranularity = totalMonths <= 24;
  const checkpoints: Array<{ month: number; label: string }> = [];
  if (isMonthlyGranularity) {
    for (let m = 1; m <= totalMonths; m++) {
      checkpoints.push({ month: m, label: `Mo ${m}` });
    }
  } else {
    const fullYears = Math.floor(totalMonths / 12);
    for (let y = 1; y <= fullYears; y++) {
      checkpoints.push({ month: y * 12, label: `Yr ${y}` });
    }
    const remMonths = totalMonths % 12;
    if (remMonths > 0) {
      checkpoints.push({
        month: totalMonths,
        label: `${fullYears}y ${remMonths}m`,
      });
    }
  }

  const schedule: FDScheduleRow[] = [];
  const chartData: Array<{ name: string; Principal: number; Value: number }> = [];
  let prevVal = safePrincipal;

  for (const cp of checkpoints) {
    const closing = valueAtMonth(cp.month);
    const periodInt = closing - prevVal;
    const cumInt = closing - safePrincipal;
    schedule.push({
      period: cp.label,
      openingBalance: Math.round(prevVal),
      periodInterest: Math.round(periodInt),
      cumulativeInterest: Math.round(cumInt),
      closingBalance: Math.round(closing),
    });
    chartData.push({
      name: cp.label,
      Principal: Math.round(safePrincipal),
      Value: Math.round(closing),
    });
    prevVal = closing;
  }

  return {
    principal: safePrincipal,
    annualRate: safeRate,
    totalMonths,
    totalYears,
    compounding,
    totalInterest,
    maturityAmount,
    effectiveAnnualYieldPct,
    chartData,
    schedule,
  };
}

export interface RDScheduleRow {
  period: string;
  periodDeposit: number;
  cumulativeDeposits: number;
  periodInterest: number;
  cumulativeInterest: number;
  closingBalance: number;
}

export interface RDResult {
  monthlyDeposit: number;
  annualRate: number;
  totalMonths: number;
  compoundingConvention: 'quarterly';
  totalDeposits: number;
  totalInterest: number;
  maturityValue: number;
  chartData: Array<{ name: string; Deposited: number; Value: number }>;
  schedule: RDScheduleRow[];
}

/**
 * Recurring Deposit (RD) Calculator Engine.
 * Convention: Standard Indian Scheduled Bank / Post Office RD quarterly compounding.
 * Each monthly installment P deposited at the start of month m earns nominal annual rate r%
 * compounded quarterly over remaining quarters (totalMonths - m + 1) / 3:
 * M = sum_{m=1}^{N} P * (1 + r / 400)^((N - m + 1) / 3).
 * Excludes TDS, slab taxation, delayed installment penalties, and premature closure deductions.
 */
export function calculateRD(
  monthlyDeposit: number,
  annualRate: number,
  durationValue: number,
  durationUnit: DurationUnit = 'months'
): RDResult {
  const safeMonthly = Number.isFinite(monthlyDeposit) && monthlyDeposit > 0 ? monthlyDeposit : 0;
  const safeRate = Number.isFinite(annualRate) ? Math.max(0, Math.min(40, annualRate)) : 0;
  const rawDuration = Number.isFinite(durationValue) && durationValue > 0 ? durationValue : 0;
  const totalMonths =
    durationUnit === 'years'
      ? Math.min(MAX_HORIZON_YEARS * 12, Math.round(rawDuration * 12))
      : Math.min(MAX_HORIZON_YEARS * 12, Math.round(rawDuration));

  if (safeMonthly === 0 || totalMonths === 0) {
    return {
      monthlyDeposit: safeMonthly,
      annualRate: safeRate,
      totalMonths: 0,
      compoundingConvention: 'quarterly',
      totalDeposits: 0,
      totalInterest: 0,
      maturityValue: 0,
      chartData: [],
      schedule: [],
    };
  }

  const qRate = safeRate / 400; // quarterly decimal rate
  const balanceAtMonth = (monthsElapsed: number): number => {
    if (monthsElapsed <= 0) return 0;
    if (qRate === 0) return safeMonthly * monthsElapsed;
    let total = 0;
    for (let m = 1; m <= monthsElapsed; m++) {
      const remainingQuarters = (monthsElapsed - m + 1) / 3;
      total += safeMonthly * Math.pow(1 + qRate, remainingQuarters);
    }
    return total;
  };

  const maturityValue = balanceAtMonth(totalMonths);
  const totalDeposits = safeMonthly * totalMonths;
  const totalInterest = Math.max(0, maturityValue - totalDeposits);

  const isMonthlyGranularity = totalMonths <= 24;
  const checkpoints: Array<{ month: number; label: string }> = [];
  if (isMonthlyGranularity) {
    for (let m = 1; m <= totalMonths; m++) {
      checkpoints.push({ month: m, label: `Mo ${m}` });
    }
  } else {
    const fullYears = Math.floor(totalMonths / 12);
    for (let y = 1; y <= fullYears; y++) {
      checkpoints.push({ month: y * 12, label: `Yr ${y}` });
    }
    const remMonths = totalMonths % 12;
    if (remMonths > 0) {
      checkpoints.push({
        month: totalMonths,
        label: `${fullYears}y ${remMonths}m`,
      });
    }
  }

  const schedule: RDScheduleRow[] = [];
  const chartData: Array<{ name: string; Deposited: number; Value: number }> = [];
  let prevMonth = 0;
  let prevBal = 0;

  for (const cp of checkpoints) {
    const closing = balanceAtMonth(cp.month);
    const monthsDelta = cp.month - prevMonth;
    const periodDeposit = safeMonthly * monthsDelta;
    const cumDeposits = safeMonthly * cp.month;
    const periodInt = Math.max(0, closing - prevBal - periodDeposit);
    const cumInt = Math.max(0, closing - cumDeposits);

    schedule.push({
      period: cp.label,
      periodDeposit: Math.round(periodDeposit),
      cumulativeDeposits: Math.round(cumDeposits),
      periodInterest: Math.round(periodInt),
      cumulativeInterest: Math.round(cumInt),
      closingBalance: Math.round(closing),
    });
    chartData.push({
      name: cp.label,
      Deposited: Math.round(cumDeposits),
      Value: Math.round(closing),
    });
    prevMonth = cp.month;
    prevBal = closing;
  }

  return {
    monthlyDeposit: safeMonthly,
    annualRate: safeRate,
    totalMonths,
    compoundingConvention: 'quarterly',
    totalDeposits,
    totalInterest,
    maturityValue,
    chartData,
    schedule,
  };
}

export const PPF_ANNUAL_MIN = 500;
export const PPF_ANNUAL_MAX = 150000;
export const PPF_DEFAULT_RATE = 7.1; // Verified Ministry of Finance (DEA) small savings rate
export const PPF_DEFAULT_OPENING_FY = 2026; // FY 2026-27
export const PPF_RATE_EFFECTIVE_PERIOD = 'Q3 FY 2026-27 (Oct 1 - Dec 31, 2026)';
export const PPF_RATE_VERIFIED_DATE = '2026-12-16';
export const PPF_RATE_SOURCE = 'Ministry of Finance (DEA) / National Savings Institute';

export function formatFinancialYearLabel(startYear: number): string {
  const safeYear = Number.isFinite(startYear) ? Math.round(startYear) : PPF_DEFAULT_OPENING_FY;
  const nextShort = String((safeYear + 1) % 100).padStart(2, '0');
  return `FY ${safeYear}-${nextShort}`;
}

export const PPF_OPENING_MONTH_OPTIONS: ReadonlyArray<{
  value: number;
  label: string;
  shortLabel: string;
  qualifyingMonths: number;
}> = [
  { value: 4, label: 'April (12 mos in Opening FY)', shortLabel: 'Apr', qualifyingMonths: 12 },
  { value: 5, label: 'May (11 mos in Opening FY)', shortLabel: 'May', qualifyingMonths: 11 },
  { value: 6, label: 'June (10 mos in Opening FY)', shortLabel: 'Jun', qualifyingMonths: 10 },
  { value: 7, label: 'July (9 mos in Opening FY)', shortLabel: 'Jul', qualifyingMonths: 9 },
  { value: 8, label: 'August (8 mos in Opening FY)', shortLabel: 'Aug', qualifyingMonths: 8 },
  { value: 9, label: 'September (7 mos in Opening FY)', shortLabel: 'Sep', qualifyingMonths: 7 },
  { value: 10, label: 'October (6 mos in Opening FY)', shortLabel: 'Oct', qualifyingMonths: 6 },
  { value: 11, label: 'November (5 mos in Opening FY)', shortLabel: 'Nov', qualifyingMonths: 5 },
  { value: 12, label: 'December (4 mos in Opening FY)', shortLabel: 'Dec', qualifyingMonths: 4 },
  { value: 1, label: 'January (3 mos in Opening FY)', shortLabel: 'Jan', qualifyingMonths: 3 },
  { value: 2, label: 'February (2 mos in Opening FY)', shortLabel: 'Feb', qualifyingMonths: 2 },
  { value: 3, label: 'March (1 mo in Opening FY)', shortLabel: 'Mar', qualifyingMonths: 1 },
];

export type PPFContributionMode = 'annual' | 'monthly';
export type PPFContributionTiming = 'before-5th' | 'after-5th';

export interface PPFScheduleRow {
  fyIndex: number;
  year: number;
  period: string;
  phase: 'Opening FY' | 'Initial 15Y Block' | 'Extension Block';
  annualContribution: number;
  cumulativeContributions: number;
  interestEarned: number;
  cumulativeInterest: number;
  closingBalance: number;
}

export interface PPFResult {
  isValid: boolean;
  isZeroContribution: boolean;
  isBelowMinimum: boolean;
  isExceedingAnnualCap: boolean;
  isInvalidExtensionBlock: boolean;
  validationMessage: string | null;
  contributionMode: PPFContributionMode;
  contributionTiming: PPFContributionTiming;
  openingFinancialYear: number;
  openingMonth: number;
  openingMonthLabel: string;
  openingFYQualifyingMonths: number;
  openingFYLabel: string;
  statutoryMaturityFYLabel: string;
  statutoryMaturityDateLabel: string;
  finalProjectedFYLabel: string;
  projectedWithdrawalDateLabel: string;
  completePostOpeningYears: number;
  projectedPeriodsCount: number;
  extensionYears: number;
  extensionBlocks: number;
  intendedAnnualDeposit: number;
  qualifyingAnnualDeposit: number;
  annualRate: number;
  years: number;
  extendWithContribution: boolean;
  rateEffectivePeriod: string;
  rateVerifiedDate: string;
  rateSource: string;
  totalContributions: number;
  totalInterest: number;
  maturityCorpus: number;
  chartData: Array<{ name: string; Contributed: number; Value: number }>;
  schedule: PPFScheduleRow[];
}

/**
 * Public Provident Fund (PPF) Calculator Engine.
 * Statutory Rules (Public Provident Fund Scheme, 2019 — Ministry of Finance DEA / NSI):
 * - Account maturity: 15 complete financial years from the END of the financial year in which
 *   the account was opened (i.e., Opening FY + 15 subsequent complete FYs = 16 FY periods total,
 *   maturing on April 1 after the 15th complete post-opening FY).
 * - Opening month handling: Accounts opened mid-year (May–Mar) accrue interest only for remaining
 *   qualifying calendar months in the Opening FY while still maturing at Opening FY + 15 complete FYs.
 * - Extension blocks: Strictly in blocks of 5 years beyond initial maturity (0, 5, 10, 15, 20...),
 *   with or without fresh contributions (Form-4 election within 1 year of maturity).
 * - Deposit floor & ceiling: Rs. 500 minimum and Rs. 1,50,000 maximum per financial year.
 *   Zero or sub-Rs. 500 annual deposits invalidate active projection (defaulted account status);
 *   excess above Rs. 1,50,000 earns 0% interest and is excluded from active compounding.
 * - Monthly interest computed at annualRate / 12 on the lowest balance between close of 5th day
 *   and last day of each month, credited annually on March 31.
 */
export function calculatePPF(
  contributionAmount: number,
  contributionMode: PPFContributionMode = 'annual',
  annualRate: number = PPF_DEFAULT_RATE,
  years = 15,
  contributionTiming: PPFContributionTiming = 'before-5th',
  extendWithContribution = true,
  openingFinancialYear: number = PPF_DEFAULT_OPENING_FY,
  openingMonth = 4
): PPFResult {
  const safeInput =
    Number.isFinite(contributionAmount) && contributionAmount > 0 ? contributionAmount : 0;
  const safeRate = Number.isFinite(annualRate)
    ? Math.max(0, Math.min(20, annualRate))
    : PPF_DEFAULT_RATE;
  const safeOpeningFY = Number.isFinite(openingFinancialYear)
    ? Math.max(2000, Math.min(2060, Math.round(openingFinancialYear)))
    : PPF_DEFAULT_OPENING_FY;
  const safeOpeningMonth =
    Number.isFinite(openingMonth) && openingMonth >= 1 && openingMonth <= 12
      ? Math.round(openingMonth)
      : 4;
  const monthMeta =
    PPF_OPENING_MONTH_OPTIONS.find((m) => m.value === safeOpeningMonth) ??
    PPF_OPENING_MONTH_OPTIONS[0];
  const openingFYQualifyingMonths = monthMeta.qualifyingMonths;
  const openingMonthLabel = monthMeta.shortLabel;

  const rawYears = Number.isFinite(years) ? Math.round(years) : 15;

  const isInvalidExtensionBlock =
    rawYears < 15 || rawYears > 45 || (rawYears - 15) % 5 !== 0;
  const completePostOpeningYears = isInvalidExtensionBlock
    ? Math.max(15, Math.min(45, rawYears))
    : rawYears;
  const extensionYears = Math.max(0, completePostOpeningYears - 15);
  const extensionBlocks = isInvalidExtensionBlock ? 0 : extensionYears / 5;
  const projectedPeriodsCount = 1 + completePostOpeningYears; // 1 Opening FY + complete post-opening FYs

  const openingFYLabel = formatFinancialYearLabel(safeOpeningFY);
  const statutoryMaturityFYLabel = formatFinancialYearLabel(safeOpeningFY + 15);
  const statutoryMaturityDateLabel = `01 Apr ${safeOpeningFY + 16}`;
  const finalProjectedFYLabel = formatFinancialYearLabel(
    safeOpeningFY + completePostOpeningYears
  );
  const projectedWithdrawalDateLabel = `01 Apr ${safeOpeningFY + completePostOpeningYears + 1}`;

  const intendedAnnualDeposit =
    contributionMode === 'monthly' ? safeInput * 12 : safeInput;
  const intendedOpeningYearDeposit =
    contributionMode === 'monthly'
      ? safeInput * openingFYQualifyingMonths
      : safeInput;
  const isZeroContribution = intendedAnnualDeposit === 0;
  const isBelowMinimum =
    intendedAnnualDeposit > 0 &&
    (intendedAnnualDeposit < PPF_ANNUAL_MIN ||
      intendedOpeningYearDeposit < PPF_ANNUAL_MIN);
  const isExceedingAnnualCap = intendedAnnualDeposit > PPF_ANNUAL_MAX;

  let validationMessage: string | null = null;
  if (isZeroContribution) {
    validationMessage =
      'Annual PPF contribution cannot be ₹0. Statutory minimum deposit is ₹500 per financial year to avoid account default (₹50/yr penalty + ₹500/yr arrear to regularize).';
  } else if (isBelowMinimum) {
    const failedAmount =
      intendedOpeningYearDeposit < PPF_ANNUAL_MIN
        ? intendedOpeningYearDeposit
        : intendedAnnualDeposit;
    validationMessage = `Projected deposit (₹${Math.round(failedAmount).toLocaleString('en-IN')}) falls below the statutory ₹${PPF_ANNUAL_MIN}/FY minimum (including Opening FY). Under-funded accounts are treated as discontinued until regularized.`;
  } else if (isInvalidExtensionBlock) {
    validationMessage =
      'PPF initial maturity requires 15 complete financial years after the opening FY, and extensions are permitted strictly in 5-year blocks (15, 20, 25, 30, 35, or 40 post-opening years).';
  }

  const isValid = !isZeroContribution && !isBelowMinimum && !isInvalidExtensionBlock;
  const qualifyingAnnualDeposit = isValid
    ? Math.min(PPF_ANNUAL_MAX, intendedAnnualDeposit)
    : 0;

  if (!isValid) {
    return {
      isValid: false,
      isZeroContribution,
      isBelowMinimum,
      isExceedingAnnualCap,
      isInvalidExtensionBlock,
      validationMessage,
      contributionMode,
      contributionTiming,
      openingFinancialYear: safeOpeningFY,
      openingMonth: safeOpeningMonth,
      openingMonthLabel,
      openingFYQualifyingMonths,
      openingFYLabel,
      statutoryMaturityFYLabel,
      statutoryMaturityDateLabel,
      finalProjectedFYLabel,
      projectedWithdrawalDateLabel,
      completePostOpeningYears,
      projectedPeriodsCount,
      extensionYears,
      extensionBlocks,
      intendedAnnualDeposit,
      qualifyingAnnualDeposit: 0,
      annualRate: safeRate,
      years: completePostOpeningYears,
      extendWithContribution,
      rateEffectivePeriod: PPF_RATE_EFFECTIVE_PERIOD,
      rateVerifiedDate: PPF_RATE_VERIFIED_DATE,
      rateSource: PPF_RATE_SOURCE,
      totalContributions: 0,
      totalInterest: 0,
      maturityCorpus: 0,
      chartData: [],
      schedule: [],
    };
  }

  const monthlyRate = safeRate / 100 / 12;
  let runningBalance = 0;
  let totalContributions = 0;
  let totalInterest = 0;
  const schedule: PPFScheduleRow[] = [];
  const chartData: Array<{ name: string; Contributed: number; Value: number }> = [];

  for (let i = 0; i <= completePostOpeningYears; i++) {
    const isOpeningFY = i === 0;
    const isExtensionPhase = i > 15;
    const canContributeThisYear = !isExtensionPhase || extendWithContribution;
    const activeMonthsInFY = isOpeningFY ? openingFYQualifyingMonths : 12;

    const monthlyDeposit = qualifyingAnnualDeposit / 12;
    const yearDeposit = canContributeThisYear
      ? contributionMode === 'monthly'
        ? Math.min(PPF_ANNUAL_MAX, monthlyDeposit * activeMonthsInFY)
        : qualifyingAnnualDeposit
      : 0;
    const perActiveMonthDeposit =
      activeMonthsInFY > 0 ? yearDeposit / activeMonthsInFY : 0;

    let yearInterest = 0;
    let monthRunning = runningBalance;

    if (contributionMode === 'annual') {
      // Annual lumpsum deposited in openingMonth (Opening FY) or April (subsequent FYs):
      // before-5th -> qualifies across all remaining activeMonthsInFY months
      // after-5th -> misses deposit month, qualifies across (activeMonthsInFY - 1) months
      if (contributionTiming === 'before-5th') {
        monthRunning += yearDeposit;
        for (let m = 1; m <= activeMonthsInFY; m++) {
          yearInterest += monthRunning * monthlyRate;
        }
      } else {
        yearInterest += monthRunning * monthlyRate;
        monthRunning += yearDeposit;
        for (let m = 2; m <= activeMonthsInFY; m++) {
          yearInterest += monthRunning * monthlyRate;
        }
      }
    } else {
      for (let m = 1; m <= activeMonthsInFY; m++) {
        if (contributionTiming === 'before-5th') {
          monthRunning += perActiveMonthDeposit;
          yearInterest += monthRunning * monthlyRate;
        } else {
          yearInterest += monthRunning * monthlyRate;
          monthRunning += perActiveMonthDeposit;
        }
      }
    }

    totalContributions += yearDeposit;
    totalInterest += yearInterest;
    runningBalance = monthRunning + yearInterest;

    const fyLabel = formatFinancialYearLabel(safeOpeningFY + i);
    const phase: PPFScheduleRow['phase'] = isOpeningFY
      ? 'Opening FY'
      : isExtensionPhase
        ? 'Extension Block'
        : 'Initial 15Y Block';

    schedule.push({
      fyIndex: i + 1,
      year: i,
      period: fyLabel,
      phase,
      annualContribution: Math.round(yearDeposit),
      cumulativeContributions: Math.round(totalContributions),
      interestEarned: Math.round(yearInterest),
      cumulativeInterest: Math.round(totalInterest),
      closingBalance: Math.round(runningBalance),
    });

    chartData.push({
      name: fyLabel,
      Contributed: Math.round(totalContributions),
      Value: Math.round(runningBalance),
    });
  }

  return {
    isValid: true,
    isZeroContribution: false,
    isBelowMinimum: false,
    isExceedingAnnualCap,
    isInvalidExtensionBlock: false,
    validationMessage: null,
    contributionMode,
    contributionTiming,
    openingFinancialYear: safeOpeningFY,
    openingMonth: safeOpeningMonth,
    openingMonthLabel,
    openingFYQualifyingMonths,
    openingFYLabel,
    statutoryMaturityFYLabel,
    statutoryMaturityDateLabel,
    finalProjectedFYLabel,
    projectedWithdrawalDateLabel,
    completePostOpeningYears,
    projectedPeriodsCount,
    extensionYears,
    extensionBlocks,
    intendedAnnualDeposit,
    qualifyingAnnualDeposit,
    annualRate: safeRate,
    years: completePostOpeningYears,
    extendWithContribution,
    rateEffectivePeriod: PPF_RATE_EFFECTIVE_PERIOD,
    rateVerifiedDate: PPF_RATE_VERIFIED_DATE,
    rateSource: PPF_RATE_SOURCE,
    totalContributions,
    totalInterest,
    maturityCorpus: runningBalance,
    chartData,
    schedule,
  };
}

export type GSTMode = 'exclusive' | 'inclusive';
export type GSTSupplyType = 'intra-state' | 'inter-state';

/**
 * CBIC / 56th GST Council notified GST 2.0 rate slabs (effective Sept 22, 2025):
 * 0% (Exempt), 0.25% (Rough diamonds), 3% (Gold/silver/bullion), 5% (Merit),
 * 18% (Standard), 40% (Luxury/sin). Legacy 12%/28% remain supported via custom input.
 */
export const GST_STANDARD_SLABS = [0, 0.25, 3, 5, 18, 40] as const;
export const GST_LEGACY_SLABS = [12, 28] as const;

export interface GSTResult {
  isValid: boolean;
  validationMessage: string | null;
  inputAmount: number;
  gstRatePct: number;
  mode: GSTMode;
  supplyType: GSTSupplyType;
  taxableAmount: number;
  totalGstAmount: number;
  cgstRatePct: number;
  cgstAmount: number;
  sgstRatePct: number;
  sgstAmount: number;
  igstRatePct: number;
  igstAmount: number;
  finalInvoiceAmount: number;
  isReconciled: boolean;
}

/**
 * GST Calculation Engine (Exclusive & Inclusive) with exact integer-paise reconciliation.
 * Guarantees that after rounding to 2 decimal places:
 * - cgstAmount + sgstAmount + igstAmount === totalGstAmount
 * - taxableAmount + totalGstAmount === finalInvoiceAmount
 * - cgstAmount === sgstAmount (intra-state) and igstAmount === 0, or vice versa (inter-state).
 */
export function calculateGST(
  amount: number,
  gstRatePct: number,
  mode: GSTMode = 'exclusive',
  supplyType: GSTSupplyType = 'intra-state'
): GSTResult {
  const roundedPaise = Number.isFinite(amount) ? Math.round(amount * 100) : 0;
  const isValidAmount = roundedPaise >= 1;
  const safeAmount = isValidAmount ? roundedPaise / 100 : 0;
  const safeRate = Number.isFinite(gstRatePct) ? Math.max(0, Math.min(100, gstRatePct)) : 0;
  const isIntra = supplyType === 'intra-state';

  const cgstRatePct = isIntra ? safeRate / 2 : 0;
  const sgstRatePct = isIntra ? safeRate / 2 : 0;
  const igstRatePct = isIntra ? 0 : safeRate;

  if (!isValidAmount) {
    return {
      isValid: false,
      validationMessage: 'Enter a valid amount of at least ₹0.01 (1 paisa) to compute exact GST.',
      inputAmount: 0,
      gstRatePct: safeRate,
      mode,
      supplyType,
      taxableAmount: 0,
      totalGstAmount: 0,
      cgstRatePct,
      cgstAmount: 0,
      sgstRatePct,
      sgstAmount: 0,
      igstRatePct,
      igstAmount: 0,
      finalInvoiceAmount: 0,
      isReconciled: true,
    };
  }

  const inputPaise = roundedPaise;
  let taxablePaise = inputPaise;
  let totalGstPaise = 0;
  let cgstPaise = 0;
  let sgstPaise = 0;
  let igstPaise = 0;
  let finalPaise = inputPaise;

  if (mode === 'exclusive') {
    taxablePaise = inputPaise;
    if (isIntra) {
      cgstPaise = Math.round(taxablePaise * (safeRate / 200));
      sgstPaise = cgstPaise;
      totalGstPaise = cgstPaise + sgstPaise;
    } else {
      igstPaise = Math.round(taxablePaise * (safeRate / 100));
      totalGstPaise = igstPaise;
    }
    finalPaise = taxablePaise + totalGstPaise;
  } else {
    finalPaise = inputPaise;
    if (safeRate === 0) {
      taxablePaise = finalPaise;
      totalGstPaise = 0;
    } else if (isIntra) {
      cgstPaise = Math.round((finalPaise * safeRate) / (2 * (100 + safeRate)));
      sgstPaise = cgstPaise;
      totalGstPaise = cgstPaise + sgstPaise;
      taxablePaise = finalPaise - totalGstPaise;
    } else {
      taxablePaise = Math.round(finalPaise / (1 + safeRate / 100));
      totalGstPaise = finalPaise - taxablePaise;
      igstPaise = totalGstPaise;
    }
  }

  return {
    isValid: true,
    validationMessage: null,
    inputAmount: inputPaise / 100,
    gstRatePct: safeRate,
    mode,
    supplyType,
    taxableAmount: taxablePaise / 100,
    totalGstAmount: totalGstPaise / 100,
    cgstRatePct,
    cgstAmount: cgstPaise / 100,
    sgstRatePct,
    sgstAmount: sgstPaise / 100,
    igstRatePct,
    igstAmount: igstPaise / 100,
    finalInvoiceAmount: finalPaise / 100,
    isReconciled:
      cgstPaise + sgstPaise + igstPaise === totalGstPaise &&
      taxablePaise + totalGstPaise === finalPaise,
  };
}

export interface CAGRScheduleRow {
  period: string;
  yearFraction: number;
  annualizedValue: number;
  yearlyGain: number;
}

export interface CAGRResult {
  isValid: boolean;
  validationMessage: string | null;
  initialValue: number;
  finalValue: number;
  years: number;
  cagrPct: number;
  absoluteGrowth: number;
  totalGrowthPct: number;
  chartData: Array<{ name: string; Baseline: number; Trajectory: number }>;
  schedule: CAGRScheduleRow[];
}

/**
 * Compound Annual Growth Rate (CAGR) Calculator Engine.
 * Formula: CAGR = ((Final / Initial)^(1 / Years) - 1) * 100.
 * Measures point-to-point annualized growth without intermediate cash flows (not XIRR).
 */
export function calculateCAGR(
  initialValue: number,
  finalValue: number,
  durationValue: number,
  durationUnit: DurationUnit = 'years'
): CAGRResult {
  const safeDuration = Number.isFinite(durationValue) ? durationValue : 0;
  const years =
    durationUnit === 'months' ? safeDuration / 12 : safeDuration;

  if (!Number.isFinite(initialValue) || initialValue <= 0) {
    return {
      isValid: false,
      validationMessage: 'Initial investment value must be greater than ₹0 to calculate CAGR.',
      initialValue: Number.isFinite(initialValue) ? initialValue : 0,
      finalValue: Number.isFinite(finalValue) ? finalValue : 0,
      years: Math.max(0, years),
      cagrPct: 0,
      absoluteGrowth: 0,
      totalGrowthPct: 0,
      chartData: [],
      schedule: [],
    };
  }

  if (!Number.isFinite(finalValue) || finalValue < 0) {
    return {
      isValid: false,
      validationMessage: 'Final value must be ₹0 or greater to compute point-to-point CAGR.',
      initialValue,
      finalValue: 0,
      years: Math.max(0, years),
      cagrPct: 0,
      absoluteGrowth: -initialValue,
      totalGrowthPct: -100,
      chartData: [],
      schedule: [],
    };
  }

  if (!Number.isFinite(years) || years <= 0 || years > MAX_HORIZON_YEARS) {
    return {
      isValid: false,
      validationMessage:
        years > MAX_HORIZON_YEARS
          ? `Duration must not exceed ${MAX_HORIZON_YEARS} years.`
          : 'Duration must be greater than 0 to annualize growth.',
      initialValue,
      finalValue,
      years: 0,
      cagrPct: 0,
      absoluteGrowth: finalValue - initialValue,
      totalGrowthPct: ((finalValue - initialValue) / initialValue) * 100,
      chartData: [],
      schedule: [],
    };
  }

  const ratio = finalValue / initialValue;
  const cagrDecimal = finalValue === 0 ? -1 : Math.pow(ratio, 1 / years) - 1;
  const cagrPct = cagrDecimal * 100;
  const absoluteGrowth = finalValue - initialValue;
  const totalGrowthPct = (ratio - 1) * 100;

  if (
    !Number.isFinite(cagrDecimal) ||
    !Number.isFinite(cagrPct) ||
    cagrPct > 100000
  ) {
    return {
      isValid: false,
      validationMessage:
        'Duration is too short or growth ratio too extreme to compute a finite annualized CAGR within safe numeric bounds.',
      initialValue,
      finalValue,
      years,
      cagrPct: 0,
      absoluteGrowth: Number.isFinite(absoluteGrowth) ? absoluteGrowth : 0,
      totalGrowthPct: Number.isFinite(totalGrowthPct) ? totalGrowthPct : 0,
      chartData: [],
      schedule: [],
    };
  }

  const chartData: Array<{ name: string; Baseline: number; Trajectory: number }> = [
    { name: 'Start', Baseline: Math.round(initialValue), Trajectory: Math.round(initialValue) },
  ];
  const schedule: CAGRScheduleRow[] = [];

  const fullYears = Math.floor(years);
  let prevVal = initialValue;

  for (let y = 1; y <= fullYears; y++) {
    const val = finalValue === 0 ? 0 : initialValue * Math.pow(1 + cagrDecimal, y);
    const gain = val - prevVal;
    const label = `Yr ${y}`;
    schedule.push({
      period: label,
      yearFraction: y,
      annualizedValue: Math.round(val),
      yearlyGain: Math.round(gain),
    });
    chartData.push({
      name: label,
      Baseline: Math.round(initialValue),
      Trajectory: Math.round(val),
    });
    prevVal = val;
  }

  if (Math.abs(years - fullYears) > 1e-4) {
    const gain = finalValue - prevVal;
    const label = years < 1 ? `${Math.round(years * 12)}m` : `${years.toFixed(1)}y`;
    schedule.push({
      period: label,
      yearFraction: Number(years.toFixed(2)),
      annualizedValue: Math.round(finalValue),
      yearlyGain: Math.round(gain),
    });
    chartData.push({
      name: label,
      Baseline: Math.round(initialValue),
      Trajectory: Math.round(finalValue),
    });
  }

  return {
    isValid: true,
    validationMessage: null,
    initialValue,
    finalValue,
    years,
    cagrPct,
    absoluteGrowth,
    totalGrowthPct,
    chartData,
    schedule,
  };
}

export interface HLVScheduleRow {
  year: number;
  period: string;
  age: number;
  projectedNetContribution: number;
  presentValueContribution: number;
  cumulativePv: number;
}

export interface HLVResult {
  currentAge: number;
  retireAge: number;
  workingYears: number;
  effectiveDependencyYears: number;
  annualIncome: number;
  personalExpenses: number;
  netAnnualContribution: number;
  incomeGrowthRate: number;
  discountRate: number;
  existingLiabilities: number;
  existingFinancialAssets: number;
  existingLifeCover: number;
  pvOfFutureContributions: number;
  grossProtectionNeed: number;
  totalProtectionRequirement: number;
  estimatedProtectionGap: number;
  coverageSurplus: number;
  chartData: Array<{ name: string; 'Cumulative PV': number; 'Net Need': number }>;
  schedule: HLVScheduleRow[];
}

/**
 * Human Life Value (HLV) Educational Protection Estimator.
 * Economic / Income-Replacement Present Value Method (Strictly avoids double-counting):
 * - Net Annual Family Contribution = max(0, Annual Income - Annual Personal Self-Expenses)
 *   (Dependent living needs are funded from this stream—so annual household expenses are NOT
 *   added a second time on top of replaced net income).
 * - PV = sum_{t=1}^{T} (NetContribution * (1 + g)^(t - 1)) / (1 + d)^t over effective horizon T.
 * - Gross Need = PV + Existing Liabilities (outstanding loans settled separately).
 * - Total Protection Requirement = max(0, Gross Need - Existing Financial Assets for Dependents).
 * - Estimated Protection Gap = max(0, Total Protection Requirement - Existing Life Cover).
 */
export function calculateHLV(
  currentAge: number,
  retireAge: number,
  annualIncome: number,
  personalExpenses: number,
  dependencyYears: number,
  incomeGrowthRate: number,
  discountRate: number,
  existingLiabilities = 0,
  existingFinancialAssets = 0,
  existingLifeCover = 0
): HLVResult {
  const safeCurrentAge = Number.isFinite(currentAge)
    ? Math.max(18, Math.min(70, Math.round(currentAge)))
    : 30;
  const safeRetireAge = Number.isFinite(retireAge)
    ? Math.max(safeCurrentAge + 1, Math.min(80, Math.round(retireAge)))
    : Math.max(safeCurrentAge + 1, 60);
  const workingYears = Math.max(1, safeRetireAge - safeCurrentAge);

  const rawDep = Number.isFinite(dependencyYears) && dependencyYears > 0 ? Math.round(dependencyYears) : workingYears;
  const effectiveDependencyYears = Math.max(1, Math.min(workingYears, rawDep));

  const safeIncome = Number.isFinite(annualIncome) && annualIncome > 0 ? annualIncome : 0;
  const safePersonalExp = Number.isFinite(personalExpenses) && personalExpenses > 0
    ? Math.min(safeIncome, personalExpenses)
    : 0;
  const netAnnualContribution = Math.max(0, safeIncome - safePersonalExp);

  const safeGrowth = Number.isFinite(incomeGrowthRate) ? Math.max(0, Math.min(25, incomeGrowthRate)) : 0;
  const safeDiscount = Number.isFinite(discountRate) ? Math.max(0, Math.min(25, discountRate)) : 0;
  const safeLiabilities =
    Number.isFinite(existingLiabilities) && existingLiabilities > 0 ? existingLiabilities : 0;
  const safeAssets =
    Number.isFinite(existingFinancialAssets) && existingFinancialAssets > 0
      ? existingFinancialAssets
      : 0;
  const safeCover =
    Number.isFinite(existingLifeCover) && existingLifeCover > 0 ? existingLifeCover : 0;

  const g = safeGrowth / 100;
  const d = safeDiscount / 100;

  let pvOfFutureContributions = 0;
  const schedule: HLVScheduleRow[] = [];
  const chartData: Array<{ name: string; 'Cumulative PV': number; 'Net Need': number }> = [];

  for (let t = 1; t <= effectiveDependencyYears; t++) {
    const projectedNetContribution = netAnnualContribution * Math.pow(1 + g, t - 1);
    const presentValueContribution = projectedNetContribution / Math.pow(1 + d, t);
    pvOfFutureContributions += presentValueContribution;

    const netNeedPoint = Math.max(0, pvOfFutureContributions + safeLiabilities - safeAssets);
    schedule.push({
      year: t,
      period: `Yr ${t}`,
      age: safeCurrentAge + t,
      projectedNetContribution: Math.round(projectedNetContribution),
      presentValueContribution: Math.round(presentValueContribution),
      cumulativePv: Math.round(pvOfFutureContributions),
    });
    chartData.push({
      name: `Age ${safeCurrentAge + t}`,
      'Cumulative PV': Math.round(pvOfFutureContributions),
      'Net Need': Math.round(netNeedPoint),
    });
  }

  const grossProtectionNeed = pvOfFutureContributions + safeLiabilities;
  const totalProtectionRequirement = Math.max(0, grossProtectionNeed - safeAssets);
  const estimatedProtectionGap = Math.max(0, totalProtectionRequirement - safeCover);
  const coverageSurplus = Math.max(0, safeCover - totalProtectionRequirement);

  return {
    currentAge: safeCurrentAge,
    retireAge: safeRetireAge,
    workingYears,
    effectiveDependencyYears,
    annualIncome: safeIncome,
    personalExpenses: safePersonalExp,
    netAnnualContribution,
    incomeGrowthRate: safeGrowth,
    discountRate: safeDiscount,
    existingLiabilities: safeLiabilities,
    existingFinancialAssets: safeAssets,
    existingLifeCover: safeCover,
    pvOfFutureContributions,
    grossProtectionNeed,
    totalProtectionRequirement,
    estimatedProtectionGap,
    coverageSurplus,
    chartData,
    schedule,
  };
}

export type InflationMode = 'future-cost' | 'present-purchasing-power';

export interface InflationScheduleRow {
  year: number;
  period: string;
  inflatedCost: number;
  realPurchasingPower: number;
  purchasingPowerLossPct: number;
}

export interface InflationResult {
  mode: InflationMode;
  amount: number;
  annualInflationRate: number;
  years: number;
  futureCost: number;
  presentPurchasingPower: number;
  costIncreaseAmount: number;
  costIncreasePct: number;
  purchasingPowerReductionPct: number;
  chartData: Array<{ name: string; 'Today / Nominal': number; 'Adjusted Value': number }>;
  schedule: InflationScheduleRow[];
}

/**
 * Inflation & Purchasing Power Calculator Engine.
 * - Future Cost of a Current Expense: Amount * (1 + i)^t
 * - Present Purchasing Power of a Future Sum: Amount / (1 + i)^t
 */
export function calculateInflation(
  amount: number,
  annualInflationRate: number,
  years: number,
  mode: InflationMode = 'future-cost'
): InflationResult {
  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0;
  const safeRate = Number.isFinite(annualInflationRate)
    ? Math.max(0, Math.min(35, annualInflationRate))
    : 0;
  const safeYears =
    Number.isFinite(years) && years > 0 ? Math.min(MAX_HORIZON_YEARS, Math.round(years)) : 0;

  if (safeAmount === 0 || safeYears === 0) {
    return {
      mode,
      amount: safeAmount,
      annualInflationRate: safeRate,
      years: 0,
      futureCost: safeAmount,
      presentPurchasingPower: safeAmount,
      costIncreaseAmount: 0,
      costIncreasePct: 0,
      purchasingPowerReductionPct: 0,
      chartData: [],
      schedule: [],
    };
  }

  const r = safeRate / 100;
  const rawFutureCost = safeAmount * Math.pow(1 + r, safeYears);
  const futureCost = Number.isFinite(rawFutureCost) ? rawFutureCost : Number.MAX_SAFE_INTEGER;
  const rawRealPower = safeAmount / Math.pow(1 + r, safeYears);
  const presentPurchasingPower = Number.isFinite(rawRealPower) ? rawRealPower : 0;
  const costIncreaseAmount = futureCost - safeAmount;
  const costIncreasePct = (costIncreaseAmount / safeAmount) * 100;
  const purchasingPowerReductionPct =
    ((safeAmount - presentPurchasingPower) / safeAmount) * 100;

  const schedule: InflationScheduleRow[] = [];
  const chartData: Array<{ name: string; 'Today / Nominal': number; 'Adjusted Value': number }> = [];

  for (let y = 1; y <= safeYears; y++) {
    const infCost = safeAmount * Math.pow(1 + r, y);
    const realPower = safeAmount / Math.pow(1 + r, y);
    const lossPct = ((safeAmount - realPower) / safeAmount) * 100;
    schedule.push({
      year: y,
      period: `Yr ${y}`,
      inflatedCost: Math.round(infCost),
      realPurchasingPower: Math.round(realPower),
      purchasingPowerLossPct: Number(lossPct.toFixed(1)),
    });
    chartData.push({
      name: `Yr ${y}`,
      'Today / Nominal': Math.round(safeAmount),
      'Adjusted Value': Math.round(mode === 'future-cost' ? infCost : realPower),
    });
  }

  return {
    mode,
    amount: safeAmount,
    annualInflationRate: safeRate,
    years: safeYears,
    futureCost,
    presentPurchasingPower,
    costIncreaseAmount,
    costIncreasePct,
    purchasingPowerReductionPct,
    chartData,
    schedule,
  };
}

export const EMERGENCY_FUND_SCHEDULE_LIMIT_MONTHS = 120;

export interface EmergencyFundScheduleRow {
  month: number;
  period: string;
  monthlyContribution: number;
  cumulativeReserve: number;
  remainingGap: number;
  monthsCovered: number;
}

export interface EmergencyFundResult {
  isValid: boolean;
  validationMessage: string | null;
  monthlyHouseholdExpenses: number;
  monthlyLoanEmis: number;
  otherMonthlyObligations: number;
  totalMonthlyOutflow: number;
  coverageMonths: number;
  requiredEmergencyFund: number;
  existingLiquidSavings: number;
  remainingGap: number;
  surplusAmount: number;
  coverageProgressPct: number;
  currentlyCoveredMonths: number;
  monthlySavingsContribution: number;
  estimatedMonthsToGoal: number | null;
  estimatedYearsToGoal: number | null;
  scheduleLimitMonths: number;
  isScheduleTruncated: boolean;
  isChartTruncated: boolean;
  chartData: Array<{ name: string; Target: number; Reserve: number }>;
  schedule: EmergencyFundScheduleRow[];
}

/**
 * Emergency Fund / Contingency Buffer Calculator Engine.
 * Separates household expenses, monthly loan EMIs, and other essential commitments explicitly
 * so users never double-count EMIs inside living expenses.
 */
export function calculateEmergencyFund(
  monthlyHouseholdExpenses: number,
  monthlyLoanEmis: number,
  otherMonthlyObligations: number,
  coverageMonths = 6,
  existingLiquidSavings = 0,
  monthlySavingsContribution = 0
): EmergencyFundResult {
  const safeHousehold =
    Number.isFinite(monthlyHouseholdExpenses) && monthlyHouseholdExpenses > 0
      ? monthlyHouseholdExpenses
      : 0;
  const safeEmi =
    Number.isFinite(monthlyLoanEmis) && monthlyLoanEmis > 0 ? monthlyLoanEmis : 0;
  const safeOther =
    Number.isFinite(otherMonthlyObligations) && otherMonthlyObligations > 0
      ? otherMonthlyObligations
      : 0;
  const totalMonthlyOutflow = safeHousehold + safeEmi + safeOther;

  const safeMonths =
    Number.isFinite(coverageMonths) && coverageMonths > 0
      ? Math.min(60, Math.round(coverageMonths))
      : 0;
  const safeExisting =
    Number.isFinite(existingLiquidSavings) && existingLiquidSavings > 0
      ? existingLiquidSavings
      : 0;
  const safeContribution =
    Number.isFinite(monthlySavingsContribution) && monthlySavingsContribution > 0
      ? monthlySavingsContribution
      : 0;

  if (totalMonthlyOutflow === 0 || safeMonths === 0) {
    return {
      isValid: false,
      validationMessage:
        totalMonthlyOutflow === 0
          ? 'Total monthly essential outflow must be greater than ₹0 to calculate an emergency fund target.'
          : 'Target coverage months must be at least 1 month.',
      monthlyHouseholdExpenses: safeHousehold,
      monthlyLoanEmis: safeEmi,
      otherMonthlyObligations: safeOther,
      totalMonthlyOutflow,
      coverageMonths: safeMonths,
      requiredEmergencyFund: 0,
      existingLiquidSavings: safeExisting,
      remainingGap: 0,
      surplusAmount: safeExisting,
      coverageProgressPct: 0,
      currentlyCoveredMonths: 0,
      monthlySavingsContribution: safeContribution,
      estimatedMonthsToGoal: null,
      estimatedYearsToGoal: null,
      scheduleLimitMonths: EMERGENCY_FUND_SCHEDULE_LIMIT_MONTHS,
      isScheduleTruncated: false,
      isChartTruncated: false,
      chartData: [],
      schedule: [],
    };
  }

  const requiredEmergencyFund = totalMonthlyOutflow * safeMonths;
  const remainingGap = Math.max(0, requiredEmergencyFund - safeExisting);
  const surplusAmount = Math.max(0, safeExisting - requiredEmergencyFund);
  const coverageProgressPct = Math.min(100, (safeExisting / requiredEmergencyFund) * 100);
  const currentlyCoveredMonths = safeExisting / totalMonthlyOutflow;

  const estimatedMonthsToGoal =
    remainingGap === 0
      ? 0
      : safeContribution > 0
        ? Math.ceil(remainingGap / safeContribution)
        : null;
  const estimatedYearsToGoal =
    estimatedMonthsToGoal !== null ? Number((estimatedMonthsToGoal / 12).toFixed(2)) : null;

  const schedule: EmergencyFundScheduleRow[] = [];
  const chartData: Array<{ name: string; Target: number; Reserve: number }> = [];
  let isScheduleTruncated = false;
  let isChartTruncated = false;

  if (remainingGap === 0) {
    schedule.push({
      month: 0,
      period: 'Now',
      monthlyContribution: 0,
      cumulativeReserve: Math.round(safeExisting),
      remainingGap: 0,
      monthsCovered: Number(currentlyCoveredMonths.toFixed(1)),
    });
    chartData.push({
      name: 'Now',
      Target: Math.round(requiredEmergencyFund),
      Reserve: Math.round(safeExisting),
    });
  } else if (safeContribution > 0 && estimatedMonthsToGoal !== null) {
    const simLimit = Math.min(EMERGENCY_FUND_SCHEDULE_LIMIT_MONTHS, estimatedMonthsToGoal);
    isScheduleTruncated = estimatedMonthsToGoal > EMERGENCY_FUND_SCHEDULE_LIMIT_MONTHS;
    isChartTruncated = estimatedMonthsToGoal > EMERGENCY_FUND_SCHEDULE_LIMIT_MONTHS;
    let reserve = safeExisting;
    for (let m = 1; m <= simLimit; m++) {
      const prevReserve = reserve;
      reserve = Math.min(requiredEmergencyFund, reserve + safeContribution);
      const actualAdded = Math.max(0, reserve - prevReserve);
      const gapLeft = Math.max(0, requiredEmergencyFund - reserve);
      const covMonths = reserve / totalMonthlyOutflow;
      const label = `Mo ${m}`;
      schedule.push({
        month: m,
        period: label,
        monthlyContribution: Math.round(actualAdded),
        cumulativeReserve: Math.round(reserve),
        remainingGap: Math.round(gapLeft),
        monthsCovered: Number(covMonths.toFixed(1)),
      });
      chartData.push({
        name: label,
        Target: Math.round(requiredEmergencyFund),
        Reserve: Math.round(reserve),
      });
    }
  } else {
    // Static baseline snapshot so chart still visualizes current vs required target
    chartData.push(
      {
        name: 'Current Reserve',
        Target: Math.round(requiredEmergencyFund),
        Reserve: Math.round(safeExisting),
      },
      {
        name: `${safeMonths}m Target`,
        Target: Math.round(requiredEmergencyFund),
        Reserve: Math.round(requiredEmergencyFund),
      }
    );
  }

  return {
    isValid: true,
    validationMessage: null,
    monthlyHouseholdExpenses: safeHousehold,
    monthlyLoanEmis: safeEmi,
    otherMonthlyObligations: safeOther,
    totalMonthlyOutflow,
    coverageMonths: safeMonths,
    requiredEmergencyFund,
    existingLiquidSavings: safeExisting,
    remainingGap,
    surplusAmount,
    coverageProgressPct,
    currentlyCoveredMonths,
    monthlySavingsContribution: safeContribution,
    estimatedMonthsToGoal,
    estimatedYearsToGoal,
    scheduleLimitMonths: EMERGENCY_FUND_SCHEDULE_LIMIT_MONTHS,
    isScheduleTruncated,
    isChartTruncated,
    chartData,
    schedule,
  };
}

export interface StepUpSIPComparisonResult {
  stepUpResult: SIPResult;
  flatResult: SIPResult;
  additionalCorpusFromStepUp: number;
  additionalInvestedFromStepUp: number;
  additionalGainFromStepUp: number;
  comparisonChartData: Array<{
    name: string;
    'Standard SIP': number;
    'Step-up SIP': number;
  }>;
}

/**
 * Dedicated Step-up SIP Comparison Engine.
 * Strictly reuses `calculateSIP` for both the stepped-up series and the flat standard baseline
 * so there is zero duplicated compounding logic.
 */
export function calculateStepUpSIPComparison(
  monthlyAmount: number,
  annualRate: number,
  years: number,
  timing: SIPTiming = 'beginning',
  stepUpValue = 10,
  stepUpType: SIPStepUpType = 'percentage'
): StepUpSIPComparisonResult {
  const stepUpResult = calculateSIP(
    monthlyAmount,
    annualRate,
    years,
    timing,
    stepUpValue,
    stepUpType
  );
  const flatResult = calculateSIP(monthlyAmount, annualRate, years, timing, 0, stepUpType);

  const additionalCorpusFromStepUp = stepUpResult.futureValue - flatResult.futureValue;
  const additionalInvestedFromStepUp = stepUpResult.totalInvested - flatResult.totalInvested;
  const additionalGainFromStepUp = additionalCorpusFromStepUp - additionalInvestedFromStepUp;

  const comparisonChartData = stepUpResult.chartData.map((pt, idx) => ({
    name: pt.name,
    'Standard SIP': flatResult.chartData[idx]?.Value ?? 0,
    'Step-up SIP': pt.Value,
  }));

  return {
    stepUpResult,
    flatResult,
    additionalCorpusFromStepUp,
    additionalInvestedFromStepUp,
    additionalGainFromStepUp,
    comparisonChartData,
  };
}

