import { describe, it, expect } from 'vitest';
import {
  calculateSIP,
  calculateLumpsum,
  calculateELSS,
  SECTION_80C_LIMIT,
  calculateSWP,
  calculateSTP,
  calculateRetirement,
  calculateEMI,
  calculateGoal,
  calculateEPF,
  calculateIncomeTax,
  calculateIncomeTaxBracketComparison,
  INCOME_TAX_BRACKET_SAMPLES,
} from '../calculatorMath';
import { formatCurrency, formatCurrencyShort } from '../utils';

describe('Currency formatting utilities', () => {
  it('handles zero, non-finite, and negative currency formatting cleanly', () => {
    expect(formatCurrency(0)).toBe('₹0');
    expect(formatCurrency(NaN)).toBe('₹0');
    expect(formatCurrency(Infinity)).toBe('₹0');
    expect(formatCurrency(-25000)).toBe('-₹25,000');
    expect(formatCurrency(-150000)).toBe('-₹1.50 L');
    expect(formatCurrency(25000000)).toBe('₹2.50 Cr');
    expect(formatCurrencyShort(-150000)).toBe('-1.5L');
    expect(formatCurrencyShort(-1500000)).toBe('-15.0L');
    expect(formatCurrencyShort(NaN)).toBe('0');
  });
});

describe('calculateSIP', () => {
  it('matches closed-form annuity-due and ordinary-annuity math independently', () => {
    // P = 10,000, r = 12%/12 = 0.01, n = 120 months
    // FV_end = 10000 * ((1.01^120 - 1) / 0.01) = 2300386.89457...
    // FV_begin = FV_end * 1.01 = 2323390.76351...
    const expectedEnd = 10000 * ((Math.pow(1.01, 120) - 1) / 0.01);
    const expectedBegin = expectedEnd * 1.01;

    const beginRes = calculateSIP(10000, 12, 10, 'beginning');
    const endRes = calculateSIP(10000, 12, 10, 'end');

    expect(beginRes.totalInvested).toBe(1200000);
    expect(beginRes.futureValue).toBeCloseTo(expectedBegin, 2);
    expect(beginRes.estimatedReturns).toBeCloseTo(expectedBegin - 1200000, 2);
    expect(beginRes.chartData).toHaveLength(10);

    expect(endRes.futureValue).toBeCloseTo(expectedEnd, 2);
  });

  it('handles 0% and negative returns without clamping estimatedReturns to 0', () => {
    const zeroRate = calculateSIP(5000, 0, 5);
    expect(zeroRate.futureValue).toBe(300000);
    expect(zeroRate.totalInvested).toBe(300000);
    expect(zeroRate.estimatedReturns).toBe(0);

    // Negative return independent formula: r = -12%/12 = -0.01, n = 60, beginning
    const rNeg = -0.01;
    const expectedNegFv = 5000 * ((Math.pow(1 + rNeg, 60) - 1) / rNeg) * (1 + rNeg);
    const negRes = calculateSIP(5000, -12, 5, 'beginning');
    expect(negRes.totalInvested).toBe(300000);
    expect(negRes.futureValue).toBeCloseTo(expectedNegFv, 2);
    expect(negRes.estimatedReturns).toBeCloseTo(expectedNegFv - 300000, 2);
    expect(negRes.estimatedReturns).toBeLessThan(0);
  });

  it('sanitizes zero, negative, NaN, Infinity, and caps extreme duration at 100 years', () => {
    expect(calculateSIP(0, 12, 10).futureValue).toBe(0);
    expect(calculateSIP(NaN, 12, 5).futureValue).toBe(0);
    // Infinity rate safely sanitizes to 0% linear return
    expect(calculateSIP(10000, Infinity, 5).futureValue).toBe(600000);
    expect(calculateSIP(10000, 12, NaN).futureValue).toBe(0);

    const capped = calculateSIP(10000, 10, 500);
    expect(capped.schedule).toHaveLength(100);
    expect(capped.totalInvested).toBe(10000 * 12 * 100);
  });

  it('matches an independent month-by-month simulation for % and fixed ₹ step-up SIPs', () => {
    // Independent month-by-month verification for 5 yrs, 12% p.a., 10% step-up (beginning)
    let simBalance = 0;
    let simInvested = 0;
    const monthlyRate = 0.01;
    for (let m = 1; m <= 60; m++) {
      const completedYears = Math.floor((m - 1) / 12);
      const sip = 10000 * Math.pow(1.1, completedYears);
      simInvested += sip;
      simBalance = (simBalance + sip) * (1 + monthlyRate);
    }

    const res = calculateSIP(10000, 12, 5, 'beginning', 10, 'percentage');
    expect(res.totalInvested).toBeCloseTo(simInvested, 2);
    expect(res.futureValue).toBeCloseTo(simBalance, 2);
    expect(res.finalMonthlySip).toBeCloseTo(10000 * Math.pow(1.1, 4), 2);
    expect(res.schedule[4].value).toBe(Math.round(simBalance));

    // Independent verification for 3 yrs fixed rupee step-up (+₹1,500/yr at 0%)
    const threeYrAmount = calculateSIP(10000, 0, 3, 'beginning', 1500, 'amount');
    // Yr1: 12*10,000 = 120,000; Yr2: 12*11,500 = 138,000; Yr3: 12*13,000 = 156,000 => 414,000
    expect(threeYrAmount.totalInvested).toBe(414000);
    expect(threeYrAmount.futureValue).toBe(414000);
    expect(threeYrAmount.finalMonthlySip).toBe(13000);

    // Negative / NaN step-up safely treated as 0
    const negStep = calculateSIP(10000, 12, 5, 'beginning', -10);
    const flat = calculateSIP(10000, 12, 5, 'beginning', 0);
    expect(negStep.futureValue).toBeCloseTo(flat.futureValue, 2);
  });
});

describe('calculateLumpsum', () => {
  it('computes annual compounding accurately and handles short/fractional and invalid inputs', () => {
    // 500000 * 1.12^10 = 1552924.1041...
    const expected10Yr = 500000 * Math.pow(1.12, 10);
    const res = calculateLumpsum(500000, 12, 10);
    expect(res.totalInvested).toBe(500000);
    expect(res.futureValue).toBeCloseTo(expected10Yr, 2);
    expect(res.estimatedReturns).toBeCloseTo(expected10Yr - 500000, 2);
    expect(res.schedule).toHaveLength(10);
    expect(res.schedule[9].closingBalance).toBe(Math.round(expected10Yr));

    // 2-year horizon uses monthly schedule (24 months) with fractional m/12 compounding
    const shortRes = calculateLumpsum(100000, 10, 2);
    expect(shortRes.schedule).toHaveLength(24);
    expect(shortRes.schedule[0].closingBalance).toBe(Math.round(100000 * Math.pow(1.1, 1 / 12)));
    expect(shortRes.futureValue).toBeCloseTo(100000 * Math.pow(1.1, 2), 2);
    expect(shortRes.schedule[23].closingBalance).toBe(Math.round(100000 * Math.pow(1.1, 2)));

    expect(calculateLumpsum(0, 12, 5).futureValue).toBe(0);
    expect(calculateLumpsum(NaN, 12, 5).futureValue).toBe(0);
    expect(calculateLumpsum(100000, Infinity, 5).futureValue).toBe(100000);
  });
});

describe('calculateELSS', () => {
  it('applies Old Regime Section 80C ₹1.5L cap, headroom, 4% cess, and clamps slab', () => {
    // 12,500/mo = 1,50,000/yr; 30% + 4% cess = 31.2%; 1,50,000 * 0.312 = 46,800/yr; 5 yrs = 2,34,000
    const res = calculateELSS(12500, 12, 5, 'sip', 30, 0);
    const expectedSipFv = 12500 * ((Math.pow(1.01, 60) - 1) / 0.01) * 1.01;

    expect(res.annualContribution).toBe(150000);
    expect(res.eligible80CAmount).toBe(SECTION_80C_LIMIT);
    expect(res.effectiveTaxRateWithCess).toBeCloseTo(31.2, 2);
    expect(res.annualTaxSaved).toBeCloseTo(46800, 2);
    expect(res.totalTaxSaved).toBeCloseTo(234000, 2);
    expect(res.totalInvested).toBe(750000);
    expect(res.effectiveNetInvested).toBeCloseTo(516000, 2);
    expect(res.futureValue).toBeCloseTo(expectedSipFv, 2);
    expect(res.totalValueWithTaxSavings).toBeCloseTo(expectedSipFv + 234000, 2);
    expect(res.lockInYears).toBe(3);

    // Partial headroom: 60k already used -> 90k eligible; 20% + 4% cess = 20.8%; 90k * 0.208 = 18,720
    const lumpRes = calculateELSS(150000, 12, 3, 'lumpsum', 20, 60000);
    expect(lumpRes.remaining80CHeadroom).toBe(90000);
    expect(lumpRes.eligible80CAmount).toBe(90000);
    expect(lumpRes.annualTaxSaved).toBeCloseTo(18720, 2);
    expect(lumpRes.totalTaxSaved).toBeCloseTo(18720, 2);
    expect(lumpRes.futureValue).toBeCloseTo(150000 * Math.pow(1.12, 3), 2);

    // Slab clamped to <= 30%
    const clampedSlab = calculateELSS(100000, 12, 3, 'lumpsum', 45, 0);
    expect(clampedSlab.effectiveTaxRateWithCess).toBeCloseTo(31.2, 2);

    // Zero / NaN inputs
    expect(calculateELSS(0, 12, 5, 'sip', 30, 0).futureValue).toBe(0);
    expect(calculateELSS(NaN, 12, 5, 'sip', 30, 0).totalTaxSaved).toBe(0);
  });
});

describe('calculateSWP', () => {
  it('matches hand-verified compounding + partial final withdrawal math', () => {
    // 100,000 corpus, 30,000/mo withdrawal, 12% p.a. (1%/mo):
    // M1: 100000*1.01 - 30000 = 71000
    // M2: 71000*1.01 - 30000 = 41710
    // M3: 41710*1.01 - 30000 = 12127.10
    // M4: 12127.10*1.01 = 12248.371 -> depleted; totalWithdrawn = 90000 + 12248.371 = 102248.371
    const res = calculateSWP(100000, 30000, 12);
    expect(res.monthsActive).toBe(4);
    expect(res.remainingBalance).toBe(0);
    expect(res.totalWithdrawn).toBeCloseTo(102248.371, 2);
    expect(res.isSustainableIndefinitely).toBe(false);

    // 0% return exact depletion
    const zeroRate = calculateSWP(100000, 30000, 0);
    expect(zeroRate.monthsActive).toBe(4);
    expect(zeroRate.totalWithdrawn).toBe(100000);
    expect(zeroRate.remainingBalance).toBe(0);
  });

  it('distinguishes >50-yr depletion from true perpetual yield and guards extreme negative rates', () => {
    const depletesAfter50 = calculateSWP(1000000, 2000, 1);
    expect(depletesAfter50.reachedMaxHorizon).toBe(true);
    expect(depletesAfter50.isSustainableIndefinitely).toBe(false);
    expect(depletesAfter50.remainingBalance).toBeLessThan(1000000);

    const perpetual = calculateSWP(1000000, 8000, 12); // yield ₹10k/mo > ₹8k withdrawal
    expect(perpetual.isSustainableIndefinitely).toBe(true);
    expect(perpetual.remainingBalance).toBeGreaterThan(1000000);

    // Zero withdrawal with -2000% rate (clamped to -100%/12 per month for 600 months) stays bounded & finite
    const extremeNegZeroWithdrawal = calculateSWP(100000, 0, -2000);
    expect(Number.isFinite(extremeNegZeroWithdrawal.remainingBalance)).toBe(true);
    expect(extremeNegZeroWithdrawal.remainingBalance).toBeCloseTo(
      100000 * Math.pow(1 - 1 / 12, 600),
      8
    );
  });
});

describe('calculateSTP', () => {
  it('matches hand-calculated 2-month source/target balances and totalTransferred', () => {
    // lump = 100,000, transfer = 60,000, srcRate = 12% (1%/mo), tgtRate = 24% (2%/mo)
    // M1: src grows to 101,000; transfers 60,000 -> src = 41,000, tgt = (0 + 60,000)*1.02 = 61,200
    // M2: src grows to 41,410; transfers 41,410 -> src = 0, tgt = (61,200 + 41,410)*1.02 = 104,662.20
    const res = calculateSTP(100000, 60000, 12, 24);
    expect(res.monthsActive).toBe(2);
    expect(res.sourceFundRemaining).toBe(0);
    expect(res.totalTransferred).toBeCloseTo(101410, 2);
    expect(res.targetFundFinal).toBeCloseTo(104662.2, 2);
    expect(res.chartData[res.chartData.length - 1]['Target Fund']).toBe(104662);
  });

  it('handles zero transfer and non-finite or extreme negative rates safely', () => {
    const zeroTransfer = calculateSTP(500000, 0, 7, 12);
    expect(zeroTransfer.monthsActive).toBe(0);
    expect(zeroTransfer.sourceFundRemaining).toBe(500000);
    expect(zeroTransfer.targetFundFinal).toBe(0);

    const badRates = calculateSTP(100000, 20000, NaN, Infinity);
    expect(Number.isFinite(badRates.targetFundFinal)).toBe(true);
    expect(badRates.monthsActive).toBe(5);
    expect(badRates.targetFundFinal).toBe(100000);
  });
});

describe('calculateRetirement', () => {
  it('matches independent discounted PV annuity summation for positive, zero, and negative real returns', () => {
    const helperExpectedCorpus = (
      expenses: number,
      inflation: number,
      preYears: number,
      postRate: number,
      payoutYears: number
    ) => {
      const mExpRetire = expenses * Math.pow(1 + inflation / 100, preYears);
      const aExpRetire = mExpRetire * 12;
      const rReal = (1 + postRate / 100) / (1 + inflation / 100) - 1;
      let pvSum = 0;
      for (let k = 1; k <= payoutYears; k++) {
        pvSum += aExpRetire / Math.pow(1 + rReal, k);
      }
      return { mExpRetire, pvSum };
    };

    // 1. Positive real return (post 8% > inflation 6%)
    const pos = calculateRetirement(30, 60, 50000, 6, 12, 8, 25);
    const expPos = helperExpectedCorpus(50000, 6, 30, 8, 25);
    expect(pos.monthlyExpensesAtRetire).toBeCloseTo(expPos.mExpRetire, 2);
    expect(pos.corpusRequired).toBeCloseTo(expPos.pvSum, 0);

    // 2. Zero real return (post 6% == inflation 6%)
    const zeroReal = calculateRetirement(30, 50, 40000, 6, 10, 6, 20);
    const expZero = helperExpectedCorpus(40000, 6, 20, 6, 20);
    expect(zeroReal.corpusRequired).toBeCloseTo(expZero.pvSum, 2);

    // 3. Negative real return (post 4% < inflation 6%)
    const negReal = calculateRetirement(35, 60, 50000, 6, 10, 4, 25);
    const expNeg = helperExpectedCorpus(50000, 6, 25, 4, 25);
    expect(negReal.corpusRequired).toBeCloseTo(expNeg.pvSum, 0);
    expect(negReal.corpusRequired).toBeGreaterThan(negReal.monthlyExpensesAtRetire * 12 * 25);

    // Guards invalid / inverted ages & NaN safely
    const invertedAge = calculateRetirement(55, 50, 40000, NaN, NaN, NaN, NaN);
    expect(invertedAge.yearsToRetire).toBe(1);
    expect(Number.isFinite(invertedAge.corpusRequired)).toBe(true);
  });

  it('compounds existing retirement savings, lowers required SIP on partial shortfall, and returns 0 SIP when surplus is reached', () => {
    const base = calculateRetirement(30, 60, 50000, 6, 12, 8, 25, 0);
    const existing = 1000000;
    const partial = calculateRetirement(30, 60, 50000, 6, 12, 8, 25, existing);

    const r = 0.12 / 12;
    const n = 30 * 12;
    const expectedExistingFv = existing * Math.pow(1 + r, n);
    const expectedShortfall = base.corpusRequired - expectedExistingFv;
    const expectedSip = expectedShortfall / (((Math.pow(1 + r, n) - 1) / r) * (1 + r));

    expect(partial.existingSavings).toBe(existing);
    expect(partial.existingSavingsFutureValue).toBeCloseTo(expectedExistingFv, 2);
    expect(partial.corpusShortfall).toBeCloseTo(expectedShortfall, 2);
    expect(partial.monthlySavingsRequired).toBeCloseTo(expectedSip, 2);
    expect(partial.monthlySavingsRequired).toBeLessThan(base.monthlySavingsRequired);
    expect(partial.projectedCorpusAtRetire).toBeCloseTo(base.corpusRequired, 0);
    expect(partial.schedule).toHaveLength(30);
    expect(partial.schedule[29].closingBalance).toBe(Math.round(partial.projectedCorpusAtRetire));

    // Full surplus: existing savings compound past required corpus -> 0 monthly SIP needed
    const surplus = calculateRetirement(30, 60, 50000, 6, 12, 8, 25, 5000000);
    expect(surplus.corpusShortfall).toBe(0);
    expect(surplus.monthlySavingsRequired).toBe(0);
    expect(surplus.projectedCorpusAtRetire).toBeCloseTo(surplus.existingSavingsFutureValue, 2);
    expect(surplus.investedCapital).toBe(5000000);
    expect(surplus.schedule[29].annualContribution).toBe(0);

    // Negative / NaN existingSavings safely clamped to 0
    const badExisting = calculateRetirement(30, 60, 50000, 6, 12, 8, 25, -50000);
    expect(badExisting.existingSavings).toBe(0);
    expect(badExisting.monthlySavingsRequired).toBeCloseTo(base.monthlySavingsRequired, 2);
  });
});

describe('calculateEMI', () => {
  it('matches standard reducing-balance EMI formula, 0% interest, fractional tenure, and NaN guards', () => {
    // P = 10,00,000, r = 8.5%/12, n = 240
    const r = 8.5 / 12 / 100;
    const expectedEmi = (1000000 * r * Math.pow(1 + r, 240)) / (Math.pow(1 + r, 240) - 1);
    const std = calculateEMI(1000000, 8.5, 20);
    expect(std.monthlyEMI).toBeCloseTo(expectedEmi, 4);
    expect(std.totalPayment).toBeCloseTo(expectedEmi * 240, 2);
    expect(std.totalInterest).toBeCloseTo(expectedEmi * 240 - 1000000, 2);

    // 0% loan
    const zeroInt = calculateEMI(1200000, 0, 10);
    expect(zeroInt.monthlyEMI).toBe(10000);
    expect(zeroInt.totalInterest).toBe(0);

    // Fractional 2.5-year (30-month) loan
    const frac = calculateEMI(300000, 0, 2.5);
    expect(frac.monthlyEMI).toBe(10000);
    expect(frac.chartData).toHaveLength(4);
    expect(frac.chartData[frac.chartData.length - 1].name).toBe('2y 6m');
    expect(frac.chartData[frac.chartData.length - 1].Balance).toBe(0);

    // Non-finite inputs
    expect(calculateEMI(NaN, 8.5, 20).monthlyEMI).toBe(0);
    expect(calculateEMI(1000000, Infinity, 20).monthlyEMI).toBeCloseTo(1000000 / 240, 2);
  });
});

describe('calculateGoal', () => {
  it('computes inflation-adjusted target and required annuity-due SIP independently', () => {
    const adjusted = 1000000 * Math.pow(1.06, 10);
    const r = 0.01;
    const annuityFactor = ((Math.pow(1 + r, 120) - 1) / r) * (1 + r);
    const expectedSip = adjusted / annuityFactor;

    const res = calculateGoal(1000000, 10, 12, 6);
    expect(res.adjustedTargetAmount).toBeCloseTo(adjusted, 2);
    expect(res.monthlySavingsNeeded).toBeCloseTo(expectedSip, 2);

    // 0% return + 0% inflation
    const linear = calculateGoal(600000, 5, 0, 0);
    expect(linear.adjustedTargetAmount).toBe(600000);
    expect(linear.monthlySavingsNeeded).toBe(10000);

    // NaN / extreme deflation (-200% clamped to -99%) safety
    expect(calculateGoal(NaN, 10, 12, 6).adjustedTargetAmount).toBe(0);
    expect(calculateGoal(100000, 5, 10, -200).adjustedTargetAmount).toBeCloseTo(
      100000 * Math.pow(0.01, 5),
      6
    );
  });

  it('offsets goal corpus using compounded existing savings and handles fully funded goals', () => {
    const base = calculateGoal(2000000, 10, 12, 6, 0);
    const existing = 500000;
    const partial = calculateGoal(2000000, 10, 12, 6, existing);

    const r = 0.01;
    const n = 120;
    const expectedExistingFv = existing * Math.pow(1 + r, n);
    const expectedShortfall = base.adjustedTargetAmount - expectedExistingFv;
    const expectedSip = expectedShortfall / (((Math.pow(1 + r, n) - 1) / r) * (1 + r));

    expect(partial.existingSavings).toBe(existing);
    expect(partial.existingSavingsFutureValue).toBeCloseTo(expectedExistingFv, 2);
    expect(partial.goalShortfall).toBeCloseTo(expectedShortfall, 2);
    expect(partial.monthlySavingsNeeded).toBeCloseTo(expectedSip, 2);
    expect(partial.projectedGoalValue).toBeCloseTo(base.adjustedTargetAmount, 2);

    // Existing savings already surpass inflation-adjusted goal -> 0 SIP required
    const surplus = calculateGoal(2000000, 10, 12, 6, 2000000);
    expect(surplus.goalShortfall).toBe(0);
    expect(surplus.monthlySavingsNeeded).toBe(0);
    expect(surplus.projectedGoalValue).toBeCloseTo(surplus.existingSavingsFutureValue, 2);
    expect(surplus.totalSavingsInvested).toBe(2000000);
  });
});

describe('calculateEPF', () => {
  it('matches independent EPFO monthly running-balance + annual interest credit simulation', () => {
    // 2-year simulation: basic = 50,000, rate = 8.25%, emp = 12%, er = 3.67%, salaryGrowth = 5%, existing = 100,000
    let balance = 100000;
    let totalCont = 100000;
    let monthlyBasic = 50000;
    const mRate = 8.25 / 100 / 12;
    for (let yr = 1; yr <= 2; yr++) {
      let yearlyInt = 0;
      for (let m = 1; m <= 12; m++) {
        const contrib = monthlyBasic * 0.12 + monthlyBasic * 0.0367;
        balance += contrib;
        totalCont += contrib;
        yearlyInt += balance * mRate;
      }
      balance += yearlyInt;
      monthlyBasic *= 1.05;
    }

    const res = calculateEPF(50000, 2, 8.25, 12, 3.67, 5, 100000);
    expect(res.totalContributions).toBeCloseTo(totalCont, 2);
    expect(res.finalCorpus).toBeCloseTo(balance, 2);
    expect(res.totalInterestEarned).toBeCloseTo(balance - totalCont, 2);

    // Zero tenure preserves existing balance cleanly
    const zeroYrs = calculateEPF(40000, 0, 8.25, 12, 3.67, 5, 50000);
    expect(zeroYrs.finalCorpus).toBe(50000);
    expect(zeroYrs.totalInterestEarned).toBe(0);

    // NaN inputs fail safely
    expect(Number.isFinite(calculateEPF(NaN, 10, NaN, 12, 3.67, 5, NaN).finalCorpus)).toBe(true);
  });
});

describe('calculateIncomeTax (FY 2025-26 & FY 2026-27)', () => {
  it('applies New Regime ₹12L rebate, Sec 87A/156 marginal relief, and Old Regime cliff accurately', () => {
    // Salaried ₹12,75,000 => ₹12,00,000 taxable => ₹0 tax in FY 2025-26 and FY 2026-27
    for (const fy of ['2025-26', '2026-27'] as const) {
      const zeroTax = calculateIncomeTax(1275000, 0, 0, 0, true, fy);
      expect(zeroTax.financialYear).toBe(fy);
      expect(zeroTax.assessmentYear).toBe(fy === '2026-27' ? 'AY 2027-28' : 'AY 2026-27');
      expect(zeroTax.newRegime.taxableIncome).toBe(1200000);
      expect(zeroTax.newRegime.rebate87A).toBe(60000);
      expect(zeroTax.newRegime.totalTax).toBe(0);

      // Marginal relief cliff: Salaried ₹12,85,000 => ₹12,10,000 taxable
      // Slab tax = 20,000 + 40,000 + 1,500 = 61,500; Excess over 12L = 10,000 => Tax before cess = 10,000; +4% cess = ₹10,400
      const cliff = calculateIncomeTax(1285000, 0, 0, 0, true, fy);
      expect(cliff.newRegime.taxableIncome).toBe(1210000);
      expect(cliff.newRegime.totalTax).toBeCloseTo(10400, 2);

      // Above marginal relief: Salaried ₹15,00,000 => ₹14,25,000 taxable
      // Slab tax = 20,000 + 40,000 + (2,25,000 * 15% = 33,750) = 93,750 => +4% cess = ₹97,500
      const aboveCliff = calculateIncomeTax(1500000, 0, 0, 0, true, fy);
      expect(aboveCliff.newRegime.taxableIncome).toBe(1425000);
      expect(aboveCliff.newRegime.totalTax).toBeCloseTo(97500, 2);
    }

    // Old Regime 87A boundary: Salaried ₹5,50,000 => ₹5,00,000 taxable => ₹0
    const oldZero = calculateIncomeTax(550000, 0, 0, 0, true, '2026-27');
    expect(oldZero.oldRegime.taxableIncome).toBe(500000);
    expect(oldZero.oldRegime.rebate87A).toBe(12500);
    expect(oldZero.oldRegime.totalTax).toBe(0);

    // Old Regime ₹5,51,000 => ₹5,01,000 taxable => No marginal relief on 87A!
    // Tax = 12,500 + 1,000*20% = 12,700 => +4% cess = ₹13,208
    const oldCliff = calculateIncomeTax(551000, 0, 0, 0, true, '2026-27');
    expect(oldCliff.oldRegime.rebate87A).toBe(0);
    expect(oldCliff.oldRegime.totalTax).toBeCloseTo(13208, 2);
  });

  it('computes statutory surcharge with marginal relief (>₹50L) and New Regime 25% surcharge cap (>₹5Cr)', () => {
    // Self-employed ₹50,10,000 (no deductions):
    // New Regime slab tax at 50L = 20k+40k+60k+80k+100k + 26L*30%(7.80L) = 10,80,000
    // New Regime slab tax at 50.10L = 10,83,000; 10% surcharge -> 11,91,300; Marginal relief cap = 10,80,000 + 10,000 = 10,90,000
    // +4% cess on 10,90,000 = ₹11,33,600
    const at50L10k = calculateIncomeTax(5010000, 0, 0, 0, false, '2026-27');
    expect(at50L10k.newRegime.surcharge).toBeCloseTo(7000, 2);
    expect(at50L10k.newRegime.totalTax).toBeCloseTo(1133600, 2);

    // At ₹6 Cr (self-employed, 0 deductions): New Regime surcharge capped at 25% vs Old Regime 37%
    const at6Cr = calculateIncomeTax(60000000, 0, 0, 0, false, '2026-27');
    // Old slab tax at 6Cr = 1,12,500 + 5.90Cr*30% = 1,78,12,500; with 37% surcharge = 2,44,03,125; +4% cess = 2,53,79,250
    // New slab tax at 6Cr = 3,00,000 + 5.76Cr*30% = 1,75,80,000; with 25% surcharge = 2,19,75,000; +4% cess = 2,28,54,000
    expect(at6Cr.oldRegime.totalTax).toBeCloseTo(25379250, 0);
    expect(at6Cr.newRegime.totalTax).toBeCloseTo(22854000, 0);
    expect(at6Cr.recommendedRegime).toBe('new');
  });

  it('compares Old vs New Regime across brackets cleanly for both financial years', () => {
    const highDed = calculateIncomeTaxBracketComparison(
      150000,
      50000,
      500000,
      true,
      INCOME_TAX_BRACKET_SAMPLES,
      '2026-27'
    );
    expect(highDed).toHaveLength(9);
    const fifteenLakh = highDed.find((pt) => pt.grossIncome === 1500000);
    const twentyFiveLakh = highDed.find((pt) => pt.grossIncome === 2500000);
    // At 15L salaried with 7L Ch VI-A: Old taxable = 15L - 50k - 7L = 7.5L => slab 12.5k + 50k = 62.5k => +4% cess = 65,000
    expect(fifteenLakh?.['Old Regime']).toBeCloseTo(65000, 2);
    expect(fifteenLakh?.['New Regime']).toBeCloseTo(97500, 2);
    expect(fifteenLakh?.recommendedRegime).toBe('old');
    expect(twentyFiveLakh?.recommendedRegime).toBe('new');
  });
});
