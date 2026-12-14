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

  it('applies annual step-up percentage cleanly across completed 12-month years', () => {
    const twoYrLinear = calculateSIP(10000, 0, 2, 'beginning', 10);
    expect(twoYrLinear.totalInvested).toBe(252000); // Yr1: 120k, Yr2: 132k
    expect(twoYrLinear.futureValue).toBe(252000);
    expect(twoYrLinear.finalMonthlySip).toBe(11000);
    expect(twoYrLinear.chartData).toHaveLength(24);

    const oneYrLinear = calculateSIP(10000, 0, 1, 'beginning', 15);
    expect(oneYrLinear.totalInvested).toBe(120000);
    expect(oneYrLinear.finalMonthlySip).toBe(10000);
  });

  it('compares beginning vs end timing accurately with annual step-up and aligns final chart point', () => {
    const flat = calculateSIP(10000, 12, 10, 'beginning', 0);
    const beginStep = calculateSIP(10000, 12, 10, 'beginning', 10);
    const endStep = calculateSIP(10000, 12, 10, 'end', 10);

    expect(beginStep.totalInvested).toBeGreaterThan(flat.totalInvested);
    expect(beginStep.futureValue).toBeGreaterThan(flat.futureValue);
    expect(beginStep.finalMonthlySip).toBeCloseTo(10000 * Math.pow(1.1, 9), 2);
    expect(beginStep.futureValue).toBeCloseTo(endStep.futureValue * 1.01, 2);

    const lastPoint = beginStep.chartData[beginStep.chartData.length - 1];
    expect(lastPoint.Invested).toBe(Math.round(beginStep.totalInvested));
    expect(lastPoint.Value).toBe(Math.round(beginStep.futureValue));
  });

  it('sanitizes negative or non-finite annual step-up percentages to 0%', () => {
    const baseline = calculateSIP(10000, 12, 5, 'beginning', 0);
    const negStep = calculateSIP(10000, 12, 5, 'beginning', -10);
    const nanStep = calculateSIP(10000, 12, 5, 'beginning', NaN);

    expect(negStep.futureValue).toBeCloseTo(baseline.futureValue, 2);
    expect(nanStep.futureValue).toBeCloseTo(baseline.futureValue, 2);
    expect(negStep.finalMonthlySip).toBe(10000);
  });

  it('applies custom fixed rupee annual top-up amount accurately', () => {
    const threeYrAmount = calculateSIP(10000, 0, 3, 'beginning', 1500, 'amount');
    // Yr1: 12*10,000 = 120,000; Yr2: 12*11,500 = 138,000; Yr3: 12*13,000 = 156,000
    expect(threeYrAmount.totalInvested).toBe(414000);
    expect(threeYrAmount.futureValue).toBe(414000);
    expect(threeYrAmount.finalMonthlySip).toBe(13000);
    expect(threeYrAmount.chartData).toHaveLength(3);

    const beginAmt = calculateSIP(10000, 12, 5, 'beginning', 2000, 'amount');
    const endAmt = calculateSIP(10000, 12, 5, 'end', 2000, 'amount');
    expect(beginAmt.finalMonthlySip).toBe(18000);
    expect(beginAmt.futureValue).toBeCloseTo(endAmt.futureValue * 1.01, 2);

    const negAmt = calculateSIP(10000, 12, 5, 'beginning', -500, 'amount');
    const flat = calculateSIP(10000, 12, 5, 'beginning', 0, 'amount');
    expect(negAmt.futureValue).toBeCloseTo(flat.futureValue, 2);
  });

  it('produces complete period-by-period schedule rows matching chartData', () => {
    const res = calculateSIP(10000, 12, 5, 'beginning', 10, 'percentage');
    expect(res.schedule).toHaveLength(5);
    expect(res.schedule[0].period).toBe('Yr 1');
    expect(res.schedule[0].monthlySip).toBe(10000);
    expect(res.schedule[1].monthlySip).toBe(11000);
    expect(res.schedule[4].value).toBe(res.chartData[4].Value);
  });
});

describe('calculateLumpsum', () => {
  it('computes annual compounding and aligns schedule/chart endpoints accurately', () => {
    const res = calculateLumpsum(500000, 12, 10);
    expect(res.totalInvested).toBe(500000);
    expect(res.futureValue).toBeCloseTo(500000 * Math.pow(1.12, 10), 2);
    expect(res.estimatedReturns).toBeCloseTo(res.futureValue - 500000, 2);
    expect(res.chartData).toHaveLength(10);
    expect(res.schedule).toHaveLength(10);
    expect(res.schedule[9].closingBalance).toBe(res.chartData[9].Value);
  });

  it('uses monthly granularity for <= 2 years and handles zero/invalid inputs safely', () => {
    const shortRes = calculateLumpsum(100000, 10, 2);
    expect(shortRes.chartData).toHaveLength(24);
    expect(shortRes.schedule[0].period).toBe('Mo 1');
    expect(shortRes.schedule[23].closingBalance).toBe(Math.round(shortRes.futureValue));

    const zeroPrincipal = calculateLumpsum(0, 12, 5);
    expect(zeroPrincipal.futureValue).toBe(0);
    expect(zeroPrincipal.schedule).toHaveLength(0);
  });
});

describe('calculateELSS', () => {
  it('computes SIP wealth accumulation and Section 80C tax savings with 4% cess', () => {
    const res = calculateELSS(12500, 12, 5, 'sip', 30, 0);
    expect(res.annualContribution).toBe(150000);
    expect(res.eligible80CAmount).toBe(SECTION_80C_LIMIT);
    expect(res.effectiveTaxRateWithCess).toBeCloseTo(31.2, 2);
    expect(res.annualTaxSaved).toBeCloseTo(46800, 2);
    expect(res.totalTaxSaved).toBeCloseTo(234000, 2);
    expect(res.totalInvested).toBe(750000);
    expect(res.effectiveNetInvested).toBeCloseTo(750000 - 234000, 2);
    expect(res.futureValue).toBeGreaterThan(res.totalInvested);
    expect(res.totalValueWithTaxSavings).toBeCloseTo(res.futureValue + res.totalTaxSaved, 2);
    expect(res.schedule).toHaveLength(5);
    expect(res.schedule[4].cumulativeTaxSaved).toBe(Math.round(res.totalTaxSaved));
  });

  it('caps Section 80C tax benefit by remaining headroom after existing 80C deductions', () => {
    const res = calculateELSS(150000, 12, 3, 'lumpsum', 20, 60000);
    expect(res.remaining80CHeadroom).toBe(90000);
    expect(res.eligible80CAmount).toBe(90000);
    expect(res.effectiveTaxRateWithCess).toBeCloseTo(20.8, 2);
    expect(res.annualTaxSaved).toBeCloseTo(18720, 2);
    expect(res.totalTaxSaved).toBeCloseTo(18720, 2);
    expect(res.futureValue).toBeCloseTo(150000 * Math.pow(1.12, 3), 2);
  });

  it('handles zero existing headroom and zero/invalid inputs cleanly', () => {
    const maxed80C = calculateELSS(10000, 12, 3, 'sip', 30, 200000);
    expect(maxed80C.remaining80CHeadroom).toBe(0);
    expect(maxed80C.annualTaxSaved).toBe(0);
    expect(maxed80C.totalTaxSaved).toBe(0);
    expect(maxed80C.futureValue).toBeGreaterThan(360000);

    const zeroAmt = calculateELSS(0, 12, 5, 'sip', 30, 0);
    expect(zeroAmt.futureValue).toBe(0);
    expect(zeroAmt.totalTaxSaved).toBe(0);
    expect(zeroAmt.chartData).toHaveLength(0);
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

  it('computes side-by-side Old vs. New Regime tax across standard income brackets', () => {
    const zeroDed = calculateIncomeTaxBracketComparison(0, 0, 0, true);
    expect(zeroDed).toHaveLength(9);
    expect(zeroDed[0].name).toBe('₹5L');
    expect(zeroDed[3]['New Regime']).toBe(0); // ₹12L gross - ₹75k std ded <= ₹12L 87A rebate
    expect(zeroDed[3]['Old Regime']).toBeGreaterThan(0);
    expect(zeroDed[zeroDed.length - 1].name).toBe('₹50L');
    expect(zeroDed.every((pt) => pt.recommendedRegime === 'new' || pt.recommendedRegime === 'equal')).toBe(
      true
    );

    const highDed = calculateIncomeTaxBracketComparison(150000, 50000, 500000, true);
    const fifteenLakh = highDed.find((pt) => pt.grossIncome === 1500000);
    const twentyFiveLakh = highDed.find((pt) => pt.grossIncome === 2500000);
    expect(fifteenLakh?.recommendedRegime).toBe('old');
    expect(fifteenLakh?.['Old Regime']).toBeLessThan(fifteenLakh!['New Regime']);
    expect(twentyFiveLakh?.recommendedRegime).toBe('new');
    expect(twentyFiveLakh?.['New Regime']).toBeLessThan(twentyFiveLakh!['Old Regime']);
  });
});
