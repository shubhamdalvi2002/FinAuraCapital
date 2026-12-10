import { describe, it, expect } from 'vitest';
import {
  calculateSIP,
  calculateSWP,
  calculateSTP,
  calculateRetirement,
  calculateEMI,
  calculateGoal,
  calculateEPF,
  calculateIncomeTax,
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
  it('computes beginning-of-month (annuity due) compounding accurately', () => {
    const res = calculateSIP(10000, 12, 10, 'beginning');
    expect(res.totalInvested).toBe(1200000);
    expect(res.futureValue).toBeCloseTo(2323390.76, 0);
    expect(res.estimatedReturns).toBeCloseTo(res.futureValue - 1200000, 2);
    expect(res.chartData.length).toBe(10);
  });

  it('supports end-of-month (ordinary annuity) compounding', () => {
    const beginRes = calculateSIP(10000, 12, 10, 'beginning');
    const endRes = calculateSIP(10000, 12, 10, 'end');
    expect(beginRes.futureValue).toBeCloseTo(endRes.futureValue * 1.01, 2);
  });

  it('handles 0% return linearly', () => {
    const res = calculateSIP(5000, 0, 5);
    expect(res.futureValue).toBe(300000);
    expect(res.totalInvested).toBe(300000);
    expect(res.estimatedReturns).toBe(0);
  });

  it('allows negative returns without clamping estimatedReturns to 0', () => {
    const res = calculateSIP(5000, -12, 5);
    expect(res.totalInvested).toBe(300000);
    expect(res.futureValue).toBeLessThan(300000);
    expect(res.estimatedReturns).toBeLessThan(0);
    expect(res.estimatedReturns).toBeCloseTo(res.futureValue - res.totalInvested, 2);
  });

  it('handles invalid or zero inputs gracefully', () => {
    const zeroAmt = calculateSIP(0, 12, 10);
    expect(zeroAmt.futureValue).toBe(0);
    expect(zeroAmt.chartData).toHaveLength(0);

    const nanRes = calculateSIP(NaN, 12, 5);
    expect(nanRes.futureValue).toBe(0);
  });
});

describe('calculateSWP', () => {
  it('tracks exact final partial withdrawal instead of overcounting', () => {
    const res = calculateSWP(100000, 30000, 0);
    expect(res.monthsActive).toBe(4);
    expect(res.totalWithdrawn).toBeCloseTo(100000, 2);
    expect(res.remainingBalance).toBe(0);
    expect(res.isSustainableIndefinitely).toBe(false);
  });

  it('does not falsely claim indefinite sustainability when corpus depletes beyond 50 years', () => {
    const res = calculateSWP(1000000, 2000, 1);
    expect(res.reachedMaxHorizon).toBe(true);
    expect(res.isSustainableIndefinitely).toBe(false);
    expect(res.remainingBalance).toBeLessThan(1000000);
    expect(res.remainingBalance).toBeGreaterThan(0);
  });

  it('flags true indefinite sustainability when monthly yield >= monthly withdrawal', () => {
    const res = calculateSWP(1000000, 8000, 12);
    expect(res.isSustainableIndefinitely).toBe(true);
    expect(res.remainingBalance).toBeGreaterThan(1000000);
  });
});

describe('calculateSTP', () => {
  it('applies source growth consistently on final partial transfer and aligns chartData', () => {
    const res = calculateSTP(100000, 20000, 6, 12);
    expect(res.sourceFundRemaining).toBe(0);
    expect(res.targetFundFinal).toBeGreaterThan(100000);
    expect(res.monthsActive).toBe(6);

    const lastChartPoint = res.chartData[res.chartData.length - 1];
    expect(lastChartPoint['Target Fund']).toBe(Math.round(res.targetFundFinal));
    expect(lastChartPoint['Source Fund']).toBe(0);
  });

  it('handles zero transfer amount without infinite loops or division errors', () => {
    const res = calculateSTP(500000, 0, 7, 12);
    expect(res.monthsActive).toBe(0);
    expect(res.sourceFundRemaining).toBe(500000);
    expect(res.targetFundFinal).toBe(0);
  });
});

describe('calculateRetirement', () => {
  it('calculates inflation-adjusted expenses, required corpus, and custom post-retire rate', () => {
    const res25 = calculateRetirement(30, 60, 50000, 6, 12, 8, 25);
    const res20 = calculateRetirement(30, 60, 50000, 6, 12, 8, 20);

    expect(res25.yearsToRetire).toBe(30);
    expect(res25.monthlyExpensesAtRetire).toBeCloseTo(50000 * Math.pow(1.06, 30), 1);
    expect(res25.corpusRequired).toBeGreaterThan(res20.corpusRequired);
    expect(res25.monthlySavingsRequired).toBeGreaterThan(0);

    const lastPoint = res25.chartData[res25.chartData.length - 1];
    expect(lastPoint.Value).toBe(Math.round(res25.corpusRequired));
  });
});

describe('calculateEMI', () => {
  it('computes 0% interest loan accurately without NaN', () => {
    const res = calculateEMI(1200000, 0, 10);
    expect(res.monthlyEMI).toBeCloseTo(10000, 2);
    expect(res.totalPayment).toBeCloseTo(1200000, 2);
    expect(res.totalInterest).toBe(0);
    expect(res.interestPercentage).toBe(0);
  });

  it('computes standard interest EMI accurately', () => {
    const res = calculateEMI(1000000, 8.5, 20);
    expect(res.monthlyEMI).toBeCloseTo(8678.23, 1);
    expect(res.totalInterest).toBeCloseTo(res.totalPayment - 1000000, 1);
  });
});

describe('calculateGoal', () => {
  it('supports optional inflation adjustment', () => {
    const nominal = calculateGoal(1000000, 10, 12, 0);
    const inflationAdj = calculateGoal(1000000, 10, 12, 6);

    expect(nominal.adjustedTargetAmount).toBe(1000000);
    expect(inflationAdj.adjustedTargetAmount).toBeCloseTo(1000000 * Math.pow(1.06, 10), 1);
    expect(inflationAdj.monthlySavingsNeeded).toBeGreaterThan(nominal.monthlySavingsNeeded);
  });
});

describe('calculateEPF', () => {
  it('compounds employee, employer, and existing EPF balance over time', () => {
    const res = calculateEPF(50000, 20, 8.25, 12, 3.67, 5, 100000);
    expect(res.totalEmployeeContribution).toBeGreaterThan(0);
    expect(res.totalEmployerContribution).toBeGreaterThan(0);
    expect(res.totalInterestEarned).toBeGreaterThan(0);
    expect(res.finalCorpus).toBeGreaterThan(res.totalContributions);
    expect(res.chartData[res.chartData.length - 1]['Total Corpus']).toBe(Math.round(res.finalCorpus));
  });

  it('handles zero tenure safely', () => {
    const res = calculateEPF(40000, 0, 8.25, 12, 3.67, 5, 50000);
    expect(res.finalCorpus).toBe(50000);
    expect(res.totalInterestEarned).toBe(0);
  });
});

describe('calculateIncomeTax', () => {
  it('applies New Regime ₹12L rebate + ₹75k salaried standard deduction for zero tax up to ₹12.75L', () => {
    const res = calculateIncomeTax(1275000, 0, 0, 0, true);
    expect(res.newRegime.taxableIncome).toBe(1200000);
    expect(res.newRegime.totalTax).toBe(0);
    expect(res.oldRegime.totalTax).toBeGreaterThan(0);
    expect(res.recommendedRegime).toBe('new');
  });

  it('favors Old Regime when high Chapter VI-A deductions reduce taxable income sharply', () => {
    const res = calculateIncomeTax(1500000, 150000, 50000, 500000, true);
    expect(res.oldRegime.taxableIncome).toBe(750000);
    expect(res.oldRegime.totalTax).toBeLessThan(res.newRegime.totalTax);
    expect(res.recommendedRegime).toBe('old');
    expect(res.taxSavings).toBeGreaterThan(0);
  });
});
