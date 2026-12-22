import { describe, expect, it } from 'vitest';
import { jsPDF } from 'jspdf';
import {
  EMERGENCY_FUND_SCHEDULE_LIMIT_MONTHS,
  GST_LEGACY_SLABS,
  GST_STANDARD_SLABS,
  PPF_ANNUAL_MAX,
  PPF_ANNUAL_MIN,
  PPF_DEFAULT_OPENING_FY,
  PPF_DEFAULT_RATE,
  PPF_RATE_EFFECTIVE_PERIOD,
  PPF_RATE_SOURCE,
  PPF_RATE_VERIFIED_DATE,
  calculateCAGR,
  calculateEmergencyFund,
  calculateFD,
  calculateGST,
  calculateHLV,
  calculateInflation,
  calculatePPF,
  calculateRD,
  calculateSIP,
  calculateStepUpSIPComparison,
} from '../calculatorMath';
import { formatExactInr } from '../utils';
import { ALL_CALC_TABS, CALCULATOR_BY_ID } from '../calculatorRegistry';
import { AdvancedReportPayload, buildAdvancedSummaryHtml } from '../advancedSummaryExport';
import { createAdvancedSummaryPdfDocument } from '../advancedPdfExport';
import {
  DEFAULT_CALCULATOR_PLANS_STATE,
  buildBulkSummarySections,
  createBulkSummaryPdfDocument,
} from '../bulkPdfExport';

function decodePdfText(doc: jsPDF): string {
  return new TextDecoder('latin1').decode(new Uint8Array(doc.output('arraybuffer')));
}

function assertCorporateBrandingAndExclusions(rawContent: string, mode: 'pdf' | 'html'): void {
  const normalized =
    mode === 'html'
      ? rawContent.replace(/&amp;/g, '&')
      : rawContent.replace(/\)\s*Tj\s*T\*\s*\(/g, ' ');
  const lower = normalized.toLowerCase();

  expect(normalized).toContain('FinAura Capital');
  expect(normalized).toContain('Shubham Dalvi');
  expect(normalized).toContain('ARN-353581');
  expect(normalized).toContain('+91 72189 18236');
  expect(normalized).toContain('+91 94236 69236');
  expect(normalized).toContain('finnauracapital@gmail.com');
  expect(lower).toContain('business contact');

  for (const forbidden of [
    'advisory contact',
    'phone 1',
    'phone 2',
    'nj wealth',
    '103924',
    'njw.bz',
    'finauracapital.vercel.app',
    'finncap-in.vercel.app',
    'whatsapp',
    'instagram',
    'facebook',
    'linkedin',
    'investment adviser',
    'financial advisor',
    'wealth adviser',
  ]) {
    expect(lower).not.toContain(forbidden);
  }
}

describe('calculateFD (Fixed Deposit)', () => {
  it('computes exact compound maturity across all 4 compounding frequencies and months/years parity', () => {
    const p = 500000;
    const rate = 7.25;
    const years = 3;

    const quarterly = calculateFD(p, rate, years, 'years', 'quarterly');
    const expectedQuarterly = p * Math.pow(1 + rate / 400, 4 * years);
    expect(quarterly.maturityAmount).toBeCloseTo(expectedQuarterly, 2);
    expect(quarterly.totalInterest).toBeCloseTo(expectedQuarterly - p, 2);
    expect(quarterly.effectiveAnnualYieldPct).toBeCloseTo(
      (Math.pow(1 + rate / 400, 4) - 1) * 100,
      4
    );

    const monthsEquivalent = calculateFD(p, rate, 36, 'months', 'quarterly');
    expect(monthsEquivalent.maturityAmount).toBeCloseTo(quarterly.maturityAmount, 6);

    const monthly = calculateFD(p, rate, years, 'years', 'monthly');
    const halfYearly = calculateFD(p, rate, years, 'years', 'half-yearly');
    const annually = calculateFD(p, rate, years, 'years', 'annually');

    expect(monthly.maturityAmount).toBeGreaterThan(quarterly.maturityAmount);
    expect(quarterly.maturityAmount).toBeGreaterThan(halfYearly.maturityAmount);
    expect(halfYearly.maturityAmount).toBeGreaterThan(annually.maturityAmount);
    expect(annually.maturityAmount).toBeCloseTo(p * Math.pow(1 + rate / 100, years), 2);
  });

  it('handles 0% interest and invalid/zero inputs safely', () => {
    const zeroRate = calculateFD(100000, 0, 24, 'months', 'quarterly');
    expect(zeroRate.maturityAmount).toBe(100000);
    expect(zeroRate.totalInterest).toBe(0);
    expect(zeroRate.schedule).toHaveLength(24);

    const zeroPrincipal = calculateFD(0, 7, 5, 'years', 'quarterly');
    expect(zeroPrincipal.maturityAmount).toBe(0);
    expect(Number.isFinite(calculateFD(NaN, NaN, NaN).maturityAmount)).toBe(true);
  });
});

describe('calculateRD (Recurring Deposit)', () => {
  it('matches standard Indian bank quarterly compounding summation independently', () => {
    const monthly = 10000;
    const rate = 7.0;
    const months = 24;
    const qRate = rate / 400;

    let expected = 0;
    for (let m = 1; m <= months; m++) {
      expected += monthly * Math.pow(1 + qRate, (months - m + 1) / 3);
    }

    const resMonths = calculateRD(monthly, rate, months, 'months');
    const resYears = calculateRD(monthly, rate, 2, 'years');

    expect(resMonths.totalDeposits).toBe(240000);
    expect(resMonths.maturityValue).toBeCloseTo(expected, 2);
    expect(resMonths.totalInterest).toBeCloseTo(expected - 240000, 2);
    expect(resMonths.schedule).toHaveLength(24);
    expect(resYears.maturityValue).toBeCloseTo(resMonths.maturityValue, 4);
  });

  it('handles 0% rate and invalid values gracefully', () => {
    const zeroRate = calculateRD(5000, 0, 12, 'months');
    expect(zeroRate.totalDeposits).toBe(60000);
    expect(zeroRate.maturityValue).toBe(60000);
    expect(zeroRate.totalInterest).toBe(0);

    expect(calculateRD(NaN, 7, 12, 'months').maturityValue).toBe(0);
  });
});

describe('calculatePPF (Public Provident Fund)', () => {
  it('models Scheme 2019 opening FY + 15 complete FYs, enforces statutory limits, and verifies GoI metadata', () => {
    expect(PPF_ANNUAL_MIN).toBe(500);
    expect(PPF_ANNUAL_MAX).toBe(150000);
    expect(PPF_DEFAULT_RATE).toBe(7.1);
    expect(PPF_DEFAULT_OPENING_FY).toBe(2026);
    expect(PPF_RATE_EFFECTIVE_PERIOD).toContain('Q3 FY 2026-27');
    expect(PPF_RATE_VERIFIED_DATE).toBe('2026-12-16');
    expect(PPF_RATE_SOURCE).toContain('Ministry of Finance');

    // Over-cap enforcement + 1 Opening FY + 15 subsequent complete FYs = 16 FY periods
    const overCap = calculatePPF(250000, 'annual', 7.1, 15, 'before-5th', true);
    const exactCap = calculatePPF(150000, 'annual', 7.1, 15, 'before-5th', true);
    expect(overCap.isValid).toBe(true);
    expect(overCap.isExceedingAnnualCap).toBe(true);
    expect(overCap.qualifyingAnnualDeposit).toBe(150000);
    expect(overCap.maturityCorpus).toBeCloseTo(exactCap.maturityCorpus, 2);
    expect(overCap.projectedPeriodsCount).toBe(16);
    expect(overCap.schedule).toHaveLength(16);
    expect(overCap.schedule[0].phase).toBe('Opening FY');
    expect(overCap.schedule[1].phase).toBe('Initial 15Y Block');
    expect(overCap.openingFYLabel).toBe('FY 2026-27');
    expect(overCap.statutoryMaturityFYLabel).toBe('FY 2041-42');
    expect(overCap.statutoryMaturityDateLabel).toBe('01 Apr 2042');
    expect(overCap.totalContributions).toBe(150000 * 16);

    // Custom opening FY shifts maturity date consistently
    const fy2024 = calculatePPF(150000, 'annual', 7.1, 15, 'before-5th', true, 2024);
    expect(fy2024.openingFYLabel).toBe('FY 2024-25');
    expect(fy2024.statutoryMaturityDateLabel).toBe('01 Apr 2040');

    // Zero & below-minimum deposits fail statutory validation cleanly
    const zeroDeposit = calculatePPF(0, 'annual', 7.1, 15, 'before-5th', true);
    expect(zeroDeposit.isValid).toBe(false);
    expect(zeroDeposit.isZeroContribution).toBe(true);
    expect(zeroDeposit.maturityCorpus).toBe(0);
    expect(zeroDeposit.schedule).toHaveLength(0);

    const lowDeposit = calculatePPF(300, 'annual', 7.1, 15, 'before-5th', true);
    expect(lowDeposit.isValid).toBe(false);
    expect(lowDeposit.isBelowMinimum).toBe(true);
    expect(lowDeposit.validationMessage).toBeTruthy();

    // Non-5-year extension tenure fails validation
    const invalidExtension = calculatePPF(150000, 'annual', 7.1, 17, 'before-5th', true);
    expect(invalidExtension.isValid).toBe(false);
    expect(invalidExtension.isInvalidExtensionBlock).toBe(true);

    // Before-5th rule gives strictly higher interest than after-5th for both annual & monthly modes
    const after5thAnnual = calculatePPF(150000, 'annual', 7.1, 15, 'after-5th', true);
    expect(exactCap.maturityCorpus).toBeGreaterThan(after5thAnnual.maturityCorpus);
    expect(exactCap.schedule[0].interestEarned).toBe(Math.round(150000 * 0.071));
    expect(after5thAnnual.schedule[0].interestEarned).toBe(
      Math.round(150000 * (0.071 / 12) * 11)
    );

    const before5thMonthly = calculatePPF(12500, 'monthly', 7.1, 15, 'before-5th', true);
    const after5thMonthly = calculatePPF(12500, 'monthly', 7.1, 15, 'after-5th', true);
    expect(before5thMonthly.maturityCorpus).toBeGreaterThan(after5thMonthly.maturityCorpus);
  });

  it('models permitted 5-year extension blocks accurately with vs without fresh contributions', () => {
    const withContrib = calculatePPF(150000, 'annual', 7.1, 20, 'before-5th', true);
    const withoutContrib = calculatePPF(150000, 'annual', 7.1, 20, 'before-5th', false);

    expect(withContrib.isValid).toBe(true);
    expect(withContrib.extensionBlocks).toBe(1);
    expect(withContrib.schedule).toHaveLength(21);
    expect(withoutContrib.schedule).toHaveLength(21);
    expect(withContrib.totalContributions).toBe(150000 * 21);
    expect(withoutContrib.totalContributions).toBe(150000 * 16);
    expect(withoutContrib.schedule[15].phase).toBe('Initial 15Y Block');
    expect(withoutContrib.schedule[16].annualContribution).toBe(0);
    expect(withoutContrib.schedule[16].phase).toBe('Extension Block');
    expect(withContrib.statutoryMaturityDateLabel).toBe('01 Apr 2042');
    expect(withContrib.projectedWithdrawalDateLabel).toBe('01 Apr 2047');
    expect(withContrib.maturityCorpus).toBeGreaterThan(withoutContrib.maturityCorpus);
  });

  it('prorates Opening FY interest accurately by openingMonth under Scheme 2019 without shifting statutory maturity', () => {
    const aprilOpen = calculatePPF(150000, 'annual', 7.1, 15, 'before-5th', true, 2026, 4);
    const octOpen = calculatePPF(150000, 'annual', 7.1, 15, 'before-5th', true, 2026, 10);
    const marAfter5 = calculatePPF(150000, 'annual', 7.1, 15, 'after-5th', true, 2026, 3);

    expect(octOpen.isValid).toBe(true);
    expect(octOpen.openingFYQualifyingMonths).toBe(6);
    expect(octOpen.openingMonthLabel).toBe('Oct');
    expect(octOpen.statutoryMaturityDateLabel).toBe(aprilOpen.statutoryMaturityDateLabel);
    expect(octOpen.schedule[0].interestEarned).toBe(Math.round(150000 * (0.071 / 12) * 6));
    expect(aprilOpen.maturityCorpus).toBeGreaterThan(octOpen.maturityCorpus);

    // Depositing after 5th of March earns 0 interest in Opening FY, while deposit contributes to Year 1
    expect(marAfter5.openingFYQualifyingMonths).toBe(1);
    expect(marAfter5.schedule[0].interestEarned).toBe(0);
    expect(marAfter5.schedule[0].closingBalance).toBe(150000);

    // Monthly contributions opened mid-year only contribute remaining months in Opening FY
    const monthlyOct = calculatePPF(12500, 'monthly', 7.1, 15, 'before-5th', true, 2026, 10);
    expect(monthlyOct.schedule[0].annualContribution).toBe(12500 * 6);
    expect(monthlyOct.schedule[1].annualContribution).toBe(150000);
  });
});

describe('calculateGST & exact 2-decimal INR formatting', () => {
  it('exposes GST 2.0 rate slabs and formats exact 2-decimal INR without L/Cr abbreviation', () => {
    expect(GST_STANDARD_SLABS).toEqual([0, 0.25, 3, 5, 18, 40]);
    expect(GST_LEGACY_SLABS).toEqual([12, 28]);

    expect(formatExactInr(1000000)).toBe('₹10,00,000.00');
    expect(formatExactInr(20000000)).toBe('₹2,00,00,000.00');
    expect(formatExactInr(118000, 'Rs. ')).toBe('Rs. 1,18,000.00');
    expect(formatExactInr(NaN)).toBe('₹0.00');
  });

  it('guarantees paise-level reconciliation and separates Intra vs Inter-state taxes across all slabs', () => {
    for (const slab of [0, 0.25, 3, 5, 12, 18, 28, 40]) {
      const exclIntra = calculateGST(10000, slab, 'exclusive', 'intra-state');
      expect(exclIntra.isValid).toBe(true);
      expect(exclIntra.isReconciled).toBe(true);
      expect(exclIntra.taxableAmount).toBe(10000);
      expect(exclIntra.cgstAmount + exclIntra.sgstAmount + exclIntra.igstAmount).toBeCloseTo(
        exclIntra.totalGstAmount,
        2
      );
      expect(exclIntra.taxableAmount + exclIntra.totalGstAmount).toBeCloseTo(
        exclIntra.finalInvoiceAmount,
        2
      );
      expect(exclIntra.igstAmount).toBe(0);
      expect(exclIntra.igstRatePct).toBe(0);

      // Odd inclusive amount tests exact paise reconciliation
      const inclOddIntra = calculateGST(1234.57, slab, 'inclusive', 'intra-state');
      expect(inclOddIntra.isValid).toBe(true);
      expect(inclOddIntra.isReconciled).toBe(true);
      expect(
        Number((inclOddIntra.cgstAmount + inclOddIntra.sgstAmount).toFixed(2))
      ).toBe(inclOddIntra.totalGstAmount);
      expect(
        Number((inclOddIntra.taxableAmount + inclOddIntra.totalGstAmount).toFixed(2))
      ).toBe(inclOddIntra.finalInvoiceAmount);

      const exclInter = calculateGST(1234.57, slab, 'exclusive', 'inter-state');
      expect(exclInter.isReconciled).toBe(true);
      expect(exclInter.cgstAmount).toBe(0);
      expect(exclInter.sgstAmount).toBe(0);
      expect(exclInter.igstAmount).toBe(exclInter.totalGstAmount);
      expect(
        Number((exclInter.taxableAmount + exclInter.totalGstAmount).toFixed(2))
      ).toBe(exclInter.finalInvoiceAmount);
    }

    const zeroAmt = calculateGST(0, 18, 'exclusive', 'intra-state');
    expect(zeroAmt.isValid).toBe(false);
    expect(zeroAmt.validationMessage).toBeTruthy();

    // Sub-paise amounts that round to ₹0.00 must be rejected cleanly
    const subPaisaAmt = calculateGST(0.004, 18, 'exclusive', 'intra-state');
    expect(subPaisaAmt.isValid).toBe(false);
    expect(subPaisaAmt.inputAmount).toBe(0);
    expect(subPaisaAmt.validationMessage).toBeTruthy();
  });
});

describe('calculateCAGR', () => {
  it('calculates exact annualized growth, negative growth, total loss, and invalid bounds', () => {
    // 1L -> 2L in 5 yrs => (2^(1/5) - 1)*100 = 14.8698%
    const res = calculateCAGR(100000, 200000, 5, 'years');
    expect(res.isValid).toBe(true);
    expect(res.cagrPct).toBeCloseTo((Math.pow(2, 1 / 5) - 1) * 100, 4);
    expect(res.totalGrowthPct).toBeCloseTo(100, 4);
    expect(res.schedule).toHaveLength(5);

    // 18 months = 1.5 years
    const monthsRes = calculateCAGR(100000, 121000, 18, 'months');
    expect(monthsRes.isValid).toBe(true);
    expect(monthsRes.cagrPct).toBeCloseTo((Math.pow(1.21, 1 / 1.5) - 1) * 100, 4);

    // Negative CAGR
    const loss = calculateCAGR(100000, 80000, 2, 'years');
    expect(loss.isValid).toBe(true);
    expect(loss.cagrPct).toBeLessThan(0);

    // Total wipeout finalValue=0
    const zeroFinal = calculateCAGR(100000, 0, 3, 'years');
    expect(zeroFinal.isValid).toBe(true);
    expect(zeroFinal.cagrPct).toBe(-100);

    // Invalid inputs avoid NaN / Infinity
    const invalidInit = calculateCAGR(0, 200000, 5, 'years');
    expect(invalidInit.isValid).toBe(false);
    expect(invalidInit.validationMessage).toBeTruthy();

    const invalidDur = calculateCAGR(100000, 200000, 0, 'years');
    expect(invalidDur.isValid).toBe(false);

    // Extreme growth / tiny duration overflow is rejected cleanly instead of returning Infinity
    const overflowCagr = calculateCAGR(1, 1e9, 0.02, 'years');
    expect(overflowCagr.isValid).toBe(false);
    expect(Number.isFinite(overflowCagr.cagrPct)).toBe(true);
    expect(overflowCagr.validationMessage).toBeTruthy();
  });
});

describe('calculateHLV (Human Life Value)', () => {
  it('avoids double-counting household expenses and offsets existing assets + life cover accurately', () => {
    const res = calculateHLV(30, 55, 1800000, 300000, 20, 6, 8, 2500000, 1500000, 5000000);
    // Net annual contribution = 18L - 3L = 15L
    expect(res.netAnnualContribution).toBe(1500000);

    let manualPv = 0;
    for (let t = 1; t <= 20; t++) {
      manualPv += (1500000 * Math.pow(1.06, t - 1)) / Math.pow(1.08, t);
    }
    expect(res.pvOfFutureContributions).toBeCloseTo(manualPv, 2);
    expect(res.grossProtectionNeed).toBeCloseTo(manualPv + 2500000, 2);
    expect(res.totalProtectionRequirement).toBeCloseTo(manualPv + 2500000 - 1500000, 2);
    expect(res.estimatedProtectionGap).toBeCloseTo(
      manualPv + 2500000 - 1500000 - 5000000,
      2
    );
    expect(res.coverageSurplus).toBe(0);

    // Over-covered scenario reports 0 gap and positive surplus
    const surplusRes = calculateHLV(30, 55, 1200000, 300000, 10, 0, 8, 0, 5000000, 10000000);
    expect(surplusRes.estimatedProtectionGap).toBe(0);
    expect(surplusRes.coverageSurplus).toBeGreaterThan(0);
  });
});

describe('calculateInflation', () => {
  it('models both future cost and present purchasing power as exact mathematical inverses', () => {
    const costMode = calculateInflation(100000, 6, 10, 'future-cost');
    const powerMode = calculateInflation(costMode.futureCost, 6, 10, 'present-purchasing-power');

    expect(costMode.futureCost).toBeCloseTo(100000 * Math.pow(1.06, 10), 2);
    expect(costMode.presentPurchasingPower).toBeCloseTo(100000 / Math.pow(1.06, 10), 2);
    expect(powerMode.presentPurchasingPower).toBeCloseTo(100000, 2);
    expect(costMode.schedule).toHaveLength(10);
  });
});

describe('calculateEmergencyFund', () => {
  it('records exact final partial-month savings, handles zero outflow/contribution, and discloses >120m truncation', () => {
    const res = calculateEmergencyFund(45000, 25000, 10000, 6, 180000, 25000);
    // Outflow = 80k/mo; 6m = 4,80,000; Gap = 3,00,000; Build = 3,00,000 / 25,000 = 12 months
    expect(res.isValid).toBe(true);
    expect(res.totalMonthlyOutflow).toBe(80000);
    expect(res.requiredEmergencyFund).toBe(480000);
    expect(res.remainingGap).toBe(300000);
    expect(res.surplusAmount).toBe(0);
    expect(res.estimatedMonthsToGoal).toBe(12);
    expect(res.isScheduleTruncated).toBe(false);
    expect(res.schedule).toHaveLength(12);

    // Partial final month: Target = 3,00,000, Existing = 2,60,000, Monthly = 25,000 => Mo 1: 25k, Mo 2: 15k
    const partialRes = calculateEmergencyFund(40000, 10000, 0, 6, 260000, 25000);
    expect(partialRes.remainingGap).toBe(40000);
    expect(partialRes.estimatedMonthsToGoal).toBe(2);
    expect(partialRes.schedule[0].monthlyContribution).toBe(25000);
    expect(partialRes.schedule[1].monthlyContribution).toBe(15000);
    expect(partialRes.schedule[1].remainingGap).toBe(0);

    // Zero outflow invalidation
    const zeroOutflow = calculateEmergencyFund(0, 0, 0, 6, 50000, 10000);
    expect(zeroOutflow.isValid).toBe(false);
    expect(zeroOutflow.coverageProgressPct).toBe(0);
    expect(zeroOutflow.validationMessage).toBeTruthy();

    // Zero monthly savings leaves estimatedMonthsToGoal = null with static baseline chart
    const zeroSave = calculateEmergencyFund(50000, 0, 0, 6, 100000, 0);
    expect(zeroSave.isValid).toBe(true);
    expect(zeroSave.estimatedMonthsToGoal).toBeNull();
    expect(zeroSave.chartData).toHaveLength(2);

    // >120 month horizon triggers explicit schedule/chart truncation flag
    const longBuild = calculateEmergencyFund(50000, 0, 0, 12, 0, 2000); // 6,00,000 / 2,000 = 300 months
    expect(longBuild.estimatedMonthsToGoal).toBe(300);
    expect(longBuild.isScheduleTruncated).toBe(true);
    expect(longBuild.isChartTruncated).toBe(true);
    expect(longBuild.schedule).toHaveLength(EMERGENCY_FUND_SCHEDULE_LIMIT_MONTHS);

    // Surplus when liquid reserve exceeds target
    const funded = calculateEmergencyFund(40000, 0, 10000, 6, 400000, 10000);
    expect(funded.remainingGap).toBe(0);
    expect(funded.surplusAmount).toBe(100000);
    expect(funded.estimatedMonthsToGoal).toBe(0);
  });
});

describe('calculateStepUpSIPComparison', () => {
  it('strictly reuses calculateSIP for both stepped-up and flat series', () => {
    const directStep = calculateSIP(10000, 12, 15, 'beginning', 10, 'percentage');
    const directFlat = calculateSIP(10000, 12, 15, 'beginning', 0, 'percentage');
    const comp = calculateStepUpSIPComparison(10000, 12, 15, 'beginning', 10, 'percentage');

    expect(comp.stepUpResult.futureValue).toBeCloseTo(directStep.futureValue, 6);
    expect(comp.stepUpResult.totalInvested).toBeCloseTo(directStep.totalInvested, 6);
    expect(comp.flatResult.futureValue).toBeCloseTo(directFlat.futureValue, 6);
    expect(comp.flatResult.totalInvested).toBeCloseTo(directFlat.totalInvested, 6);
    expect(comp.additionalCorpusFromStepUp).toBeCloseTo(
      directStep.futureValue - directFlat.futureValue,
      6
    );
  });
});

describe('Phase 5 PDF, HTML Summary Sheets & 19-Module Bulk Export', () => {
  it('renders branded PDF and HTML summary reports for Phase 5 calculators with strict compliance', async () => {
    const fd = calculateFD(500000, 7.25, 5, 'years', 'quarterly');
    const fdPayload: AdvancedReportPayload = {
      id: 'fd',
      filename: 'FinAura-FD-Test',
      reportTitle: 'Fixed Deposit (FD) Summary Report',
      metaRight: 'Quarterly Compounding',
      assumptions: [
        { label: 'Deposit Principal', value: '₹5,00,000' },
        { label: 'Interest Rate', value: '7.25% p.a.' },
        { label: 'Duration', value: '5 Years' },
      ],
      metrics: [
        { label: 'Principal', value: '₹5,00,000' },
        { label: 'Total Interest', value: '₹2,16,320' },
        { label: 'Maturity Amount', value: '₹7,16,320', highlight: true },
      ],
      donut: {
        title: 'Maturity Breakup',
        primaryLabel: 'Principal',
        primaryValue: fd.principal,
        secondaryLabel: 'Interest',
        secondaryValue: fd.totalInterest,
        centerLabel: 'Maturity',
        centerValueText: '₹7.16L',
      },
      trajectory: {
        title: 'FD Growth Curve',
        seriesALabel: 'Principal',
        seriesBLabel: 'Maturity Value',
        chartData: fd.chartData.map((d) => ({
          name: d.name,
          seriesA: d.Principal,
          seriesB: d.Value,
        })),
      },
      table: {
        title: 'Period-wise Schedule',
        columns: [
          { header: 'Period', align: 'left', accent: 'bold' },
          { header: 'Interest', align: 'right', accent: 'positive' },
          { header: 'Closing', align: 'right', accent: 'bold' },
        ],
        rows: fd.schedule.map((r) => [r.period, `₹${r.periodInterest}`, `₹${r.closingBalance}`]),
      },
      disclaimer: CALCULATOR_BY_ID.fd.disclosure,
      generatedAt: new Date('2026-12-15T00:00:00Z'),
    };

    const html = buildAdvancedSummaryHtml(fdPayload);
    assertCorporateBrandingAndExclusions(html, 'html');
    expect(html).toContain('Fixed Deposit (FD) Summary Report');

    const pdf = await createAdvancedSummaryPdfDocument(fdPayload);
    expect(pdf.getNumberOfPages()).toBeGreaterThanOrEqual(1);
    const pdfText = decodePdfText(pdf);
    assertCorporateBrandingAndExclusions(pdfText, 'pdf');
    expect(pdfText).toContain('Fixed Deposit \\(FD\\) Summary Report');

    // GST exact 2-decimal HTML & PDF with large values (no L/Cr abbreviation) + Emergency Fund truncation note
    const gstLarge = calculateGST(20000000, 18, 'exclusive', 'intra-state');
    const efTruncated = calculateEmergencyFund(50000, 0, 0, 12, 0, 2000);
    const gstPayload: AdvancedReportPayload = {
      id: 'gst',
      filename: 'FinAura-GST-Test',
      reportTitle: 'GST Tax Breakdown Summary',
      metaRight: '18% GST · Intra-State',
      assumptions: [
        { label: 'Entered Amount', value: formatExactInr(gstLarge.inputAmount) },
        { label: 'Taxable Base', value: formatExactInr(gstLarge.taxableAmount) },
      ],
      metrics: [
        { label: 'Taxable Amount', value: formatExactInr(gstLarge.taxableAmount) },
        { label: 'Total GST', value: formatExactInr(gstLarge.totalGstAmount) },
        { label: 'Final Invoice', value: formatExactInr(gstLarge.finalInvoiceAmount), highlight: true },
      ],
      table: {
        title: 'Tax & Reserve Check',
        columns: [
          { header: 'Component', align: 'left' },
          { header: 'Value', align: 'right' },
        ],
        rows: [
          ['Final Invoice', formatExactInr(gstLarge.finalInvoiceAmount)],
          ['CGST (9%)', formatExactInr(gstLarge.cgstAmount)],
        ],
        truncationNote: `Emergency schedule truncated to ${efTruncated.scheduleLimitMonths} months of ${efTruncated.estimatedMonthsToGoal}.`,
      },
      disclaimer: CALCULATOR_BY_ID.gst.disclosure,
      generatedAt: new Date('2026-12-16T00:00:00Z'),
    };
    const gstHtml = buildAdvancedSummaryHtml(gstPayload);
    expect(gstHtml).toContain('₹2,36,00,000.00');
    expect(gstHtml).not.toContain('2.36 Cr');
    expect(gstHtml).toContain('truncated to 120 months of 300');

    const gstPdf = await createAdvancedSummaryPdfDocument(gstPayload);
    const gstPdfText = decodePdfText(gstPdf);
    assertCorporateBrandingAndExclusions(gstPdfText, 'pdf');
    expect(gstPdfText).toContain('Rs. 2,36,00,000.00');
    expect(gstPdfText).toContain('truncated to 120 months of 300');
  });

  it('builds 19-module executive bulk PDF preserving all Phase 1-5.1 calculators and corporate disclosures', async () => {
    const bulkSummary = buildBulkSummarySections({
      plans: DEFAULT_CALCULATOR_PLANS_STATE,
      includedTabs: [...ALL_CALC_TABS],
      generatedAt: new Date('2026-12-16T00:00:00Z'),
    });

    expect(bulkSummary.totalSections).toBe(19);
    expect(bulkSummary.sections).toHaveLength(19);
    expect(bulkSummary.totalEmergencyTarget).toBeGreaterThan(0);

    const bulkPdf = await createBulkSummaryPdfDocument({
      plans: DEFAULT_CALCULATOR_PLANS_STATE,
      includedTabs: [...ALL_CALC_TABS],
      generatedAt: new Date('2026-12-16T00:00:00Z'),
    });

    expect(bulkPdf.getNumberOfPages()).toBeGreaterThanOrEqual(4);
    const raw = bulkPdf.output('arraybuffer');
    expect(new TextDecoder().decode(new Uint8Array(raw.slice(0, 5)))).toBe('%PDF-');
    const text = decodePdfText(bulkPdf);
    assertCorporateBrandingAndExclusions(text, 'pdf');
    expect(text).toContain('Fixed Deposit \\(FD\\)');
    expect(text).toContain('Recurring Deposit \\(RD\\)');
    expect(text).toContain('Public Provident Fund \\(PPF\\)');
    expect(text).toContain('Human Life Value \\(HLV\\)');
    expect(text).toContain('Emergency Fund Calculator');
    expect(text).toContain('Standard SIP Corpus');
    expect(text).toContain('Additional Est. Gains');
    expect(text).toContain('Rs. 1,18,000.00');
    expect(text).toContain(`Page 1 of ${bulkPdf.getNumberOfPages()}`);
  });

  it('never emits NaN or Infinity across NaN/extreme edge inputs in all Phase 5 engines', () => {
    const checks = [
      calculateFD(NaN, Infinity, -5).maturityAmount,
      calculateRD(NaN, 1e6, 0).maturityValue,
      calculatePPF(NaN, 'annual', Infinity, 15).maturityCorpus,
      calculateGST(NaN, Infinity, 'inclusive', 'intra-state').finalInvoiceAmount,
      calculateCAGR(NaN, Infinity, -2).cagrPct,
      calculateHLV(NaN, NaN, Infinity, -100, 0, Infinity, -5).estimatedProtectionGap,
      calculateInflation(NaN, Infinity, 50).futureCost,
      calculateEmergencyFund(NaN, NaN, NaN, 6, Infinity, NaN).requiredEmergencyFund,
      calculateStepUpSIPComparison(NaN, Infinity, 15, 'beginning', 10, 'percentage').stepUpResult
        .futureValue,
    ];
    for (const val of checks) {
      expect(Number.isFinite(val)).toBe(true);
    }
  });
});
