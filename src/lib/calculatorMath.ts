/**
 * FinAura Capital - Mathematical Calculation Engines
 * Illustrative financial planning calculators (SIP, Lumpsum, ELSS, SWP, STP, Retirement, EMI, Goal, EPF, Tax).
 * Figures shown are mathematical illustrations based on user inputs and do not represent guaranteed returns.
 */

export type CalcType = 'sip' | 'lumpsum' | 'elss' | 'swp' | 'stp' | 'retirement' | 'emi' | 'goal' | 'epf' | 'tax';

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
  const safeRate = Number.isFinite(annualRate) ? Math.max(-100, annualRate) : 0;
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

    const futureValue = safeAmount * sipFactor(n);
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
  const safeRate = Number.isFinite(annualRate) ? Math.max(-100, annualRate) : 0;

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
  const futureValue = safePrincipal * Math.pow(annualFactor, safeYears);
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
  const safeRate = Number.isFinite(annualRate) ? Math.max(-100, annualRate) : 0;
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
  const safeRate = Number.isFinite(annualRate) ? Math.max(-100, annualRate) : 0;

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
  const safeSourceRate = Number.isFinite(sourceAnnualRate) ? Math.max(-100, sourceAnnualRate) : 0;
  const safeTargetRate = Number.isFinite(targetAnnualRate) ? Math.max(-100, targetAnnualRate) : 0;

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
  const safeInflation = Number.isFinite(inflationRate) ? Math.max(-99, inflationRate) : 0;
  const safePreRate = Number.isFinite(preRetireReturnRate) ? Math.max(-99, preRetireReturnRate) : 0;
  const safePostRate = Number.isFinite(postRetireReturnRate) ? Math.max(-99, postRetireReturnRate) : 0;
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
  const safeAnnualRate = Number.isFinite(annualRate) && annualRate > 0 ? annualRate : 0;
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
  const safeReturnRate = Number.isFinite(expectedReturnRate) ? Math.max(-99, expectedReturnRate) : 0;
  const safeInflation = Number.isFinite(inflationRate) ? Math.max(-99, inflationRate) : 0;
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
  const safeRate = Number.isFinite(annualInterestRate) && annualInterestRate >= 0 ? annualInterestRate : 0;
  const safeEmpPct = Number.isFinite(employeePercent) && employeePercent >= 0 ? employeePercent : 0;
  const safeEmprPct = Number.isFinite(employerEpfPercent) && employerEpfPercent >= 0 ? employerEpfPercent : 0;
  const safeGrowth = Number.isFinite(annualSalaryGrowth) && annualSalaryGrowth >= 0 ? annualSalaryGrowth : 0;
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
