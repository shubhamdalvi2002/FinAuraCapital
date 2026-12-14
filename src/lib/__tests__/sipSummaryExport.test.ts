import { describe, it, expect } from 'vitest';
import { calculateSIP, calculateSWP, calculateLumpsum, calculateELSS } from '../calculatorMath';
import {
  buildSipSummaryHtml,
  computeTrajectoryGeometry,
  getStepUpLabel,
} from '../sipSummaryExport';
import { createSipSummaryPdfDocument } from '../sipPdfExport';
import { buildSwpSummaryHtml } from '../swpSummaryExport';
import { createSwpSummaryPdfDocument } from '../swpPdfExport';
import { buildLumpsumSummaryHtml } from '../lumpsumSummaryExport';
import { createLumpsumSummaryPdfDocument } from '../lumpsumPdfExport';
import { buildElssSummaryHtml } from '../elssSummaryExport';
import { createElssSummaryPdfDocument } from '../elssPdfExport';
import {
  DEFAULT_CALCULATOR_PLANS_STATE,
  buildBulkSummarySections,
  createBulkSummaryPdfDocument,
} from '../bulkPdfExport';

describe('SIP summary export helpers', () => {
  it('computes SVG trajectory coordinates and paths for both single and multi-point series', () => {
    const res = calculateSIP(10000, 12, 5, 'beginning', 10, 'percentage');
    const geo = computeTrajectoryGeometry(res.chartData);

    expect(geo.yTicks).toHaveLength(5);
    expect(geo.xLabels.length).toBeGreaterThanOrEqual(2);
    expect(geo.investedPoints).toHaveLength(5);
    expect(geo.valuePoints).toHaveLength(5);
    expect(geo.valueLinePath.startsWith('M ')).toBe(true);
    expect(geo.valueAreaPath.endsWith(' Z')).toBe(true);

    const empty = computeTrajectoryGeometry([]);
    expect(empty.valuePoints).toHaveLength(0);
    expect(empty.valueLinePath).toBe('');
  });

  it('generates formatted standalone HTML summary sheet with charts, schedule, and disclosure', () => {
    const sip = calculateSIP(10000, 12, 5, 'beginning', 2000, 'amount');
    const payload = {
      monthlyAmount: 10000,
      annualRate: 12,
      years: 5,
      timing: 'beginning' as const,
      stepUpEnabled: true,
      stepUpType: 'amount' as const,
      stepUpPct: 10,
      stepUpAmount: 2000,
      totalInvested: sip.totalInvested,
      estimatedReturns: sip.estimatedReturns,
      futureValue: sip.futureValue,
      finalMonthlySip: sip.finalMonthlySip,
      chartType: 'area' as const,
      chartData: sip.chartData,
      schedule: sip.schedule,
      generatedAt: new Date('2026-12-13T00:00:00Z'),
    };

    expect(getStepUpLabel(payload)).toBe('+₹2,000 / year');
    const html = buildSipSummaryHtml(payload);

    expect(html).toContain('SIP Projection Summary Sheet');
    expect(html).toContain('ARN-353581');
    expect(html).toContain('<svg viewBox="0 0 192 192"');
    expect(html).toContain('<svg viewBox="0 0 640 230"');
    expect(html).toContain('Yr 1');
    expect(html).toContain('Yr 5');
    expect(html).toContain('Mutual fund investments are subject to market risks');
  });

  it('builds a valid vector PDF summary document including multi-page schedules and line chart view', async () => {
    const longSip = calculateSIP(10000, 12, 30, 'beginning', 10, 'percentage');
    const longDoc = await createSipSummaryPdfDocument({
      monthlyAmount: 10000,
      annualRate: 12,
      years: 30,
      timing: 'beginning',
      stepUpEnabled: true,
      stepUpType: 'percentage',
      stepUpPct: 10,
      stepUpAmount: 1000,
      totalInvested: longSip.totalInvested,
      estimatedReturns: longSip.estimatedReturns,
      futureValue: longSip.futureValue,
      finalMonthlySip: longSip.finalMonthlySip,
      chartType: 'area',
      chartData: longSip.chartData,
      schedule: longSip.schedule,
      generatedAt: new Date('2026-12-13T00:00:00Z'),
    });

    expect(longDoc.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const rawPdf = longDoc.output('arraybuffer');
    expect(rawPdf.byteLength).toBeGreaterThan(2000);
    const header = new TextDecoder().decode(new Uint8Array(rawPdf.slice(0, 5)));
    expect(header).toBe('%PDF-');

    const shortSip = calculateSIP(5000, 10, 2, 'end', 0, 'percentage');
    const shortDoc = await createSipSummaryPdfDocument({
      monthlyAmount: 5000,
      annualRate: 10,
      years: 2,
      timing: 'end',
      stepUpEnabled: false,
      stepUpType: 'percentage',
      stepUpPct: 10,
      stepUpAmount: 1000,
      totalInvested: shortSip.totalInvested,
      estimatedReturns: shortSip.estimatedReturns,
      futureValue: shortSip.futureValue,
      finalMonthlySip: shortSip.finalMonthlySip,
      chartType: 'line',
      chartData: shortSip.chartData,
      schedule: shortSip.schedule,
      generatedAt: new Date('2026-12-13T00:00:00Z'),
    });
    expect(shortDoc.getNumberOfPages()).toBeGreaterThanOrEqual(1);
  });
});

describe('SWP summary export helpers', () => {
  it('generates formatted SWP HTML summary sheet and multi-page vector PDF', async () => {
    const swp = calculateSWP(2000000, 15000, 8);
    expect(swp.schedule.length).toBeGreaterThan(10);

    const payload = {
      corpus: 2000000,
      monthlyWithdrawal: 15000,
      annualRate: 8,
      remainingBalance: swp.remainingBalance,
      totalWithdrawn: swp.totalWithdrawn,
      monthsActive: swp.monthsActive,
      durationDisplay: `${swp.yearsActive}y ${swp.remainingMonthsActive}m`,
      isSustainableIndefinitely: swp.isSustainableIndefinitely,
      reachedMaxHorizon: swp.reachedMaxHorizon,
      chartType: 'area' as const,
      chartData: swp.chartData,
      schedule: swp.schedule,
      generatedAt: new Date('2026-12-13T00:00:00Z'),
    };

    const html = buildSwpSummaryHtml(payload);
    expect(html).toContain('SWP Sustainability Summary Sheet');
    expect(html).toContain('ARN-353581');
    expect(html).toContain('<svg viewBox="0 0 192 192"');
    expect(html).toContain('<svg viewBox="0 0 640 230"');
    expect(html).toContain('Mutual fund investments are subject to market risks');

    const pdfDoc = await createSwpSummaryPdfDocument(payload);
    expect(pdfDoc.getNumberOfPages()).toBeGreaterThanOrEqual(1);
    const rawPdf = pdfDoc.output('arraybuffer');
    expect(rawPdf.byteLength).toBeGreaterThan(2000);
    const header = new TextDecoder().decode(new Uint8Array(rawPdf.slice(0, 5)));
    expect(header).toBe('%PDF-');
  });
});

describe('Lumpsum summary export helpers', () => {
  it('generates formatted Lumpsum HTML summary sheet and multi-page vector PDF', async () => {
    const lumpsum = calculateLumpsum(500000, 12, 30);
    expect(lumpsum.schedule).toHaveLength(30);

    const payload = {
      principal: 500000,
      annualRate: 12,
      years: 30,
      totalInvested: lumpsum.totalInvested,
      estimatedReturns: lumpsum.estimatedReturns,
      futureValue: lumpsum.futureValue,
      chartType: 'area' as const,
      chartData: lumpsum.chartData,
      schedule: lumpsum.schedule,
      generatedAt: new Date('2026-12-13T00:00:00Z'),
    };

    const html = buildLumpsumSummaryHtml(payload);
    expect(html).toContain('Lumpsum Projection Summary Sheet');
    expect(html).toContain('ARN-353581');
    expect(html).toContain('<svg viewBox="0 0 192 192"');
    expect(html).toContain('<svg viewBox="0 0 640 230"');
    expect(html).toContain('Yr 1');
    expect(html).toContain('Yr 30');
    expect(html).toContain('Mutual fund investments are subject to market risks');

    const pdfDoc = await createLumpsumSummaryPdfDocument(payload);
    expect(pdfDoc.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const rawPdf = pdfDoc.output('arraybuffer');
    expect(rawPdf.byteLength).toBeGreaterThan(2000);
    const header = new TextDecoder().decode(new Uint8Array(rawPdf.slice(0, 5)));
    expect(header).toBe('%PDF-');
  });
});

describe('ELSS summary export helpers', () => {
  it('generates formatted ELSS HTML summary sheet and multi-page vector PDF for SIP and Lumpsum', async () => {
    const elssSip = calculateELSS(12500, 12, 28, 'sip', 30, 25000);
    expect(elssSip.schedule).toHaveLength(28);

    const sipPayload = {
      mode: 'sip' as const,
      investmentAmount: 12500,
      annualRate: 12,
      years: 28,
      taxSlab: 30,
      effectiveTaxRateWithCess: elssSip.effectiveTaxRateWithCess,
      existing80C: 25000,
      eligible80CAmount: elssSip.eligible80CAmount,
      remaining80CHeadroom: elssSip.remaining80CHeadroom,
      annualTaxSaved: elssSip.annualTaxSaved,
      totalTaxSaved: elssSip.totalTaxSaved,
      totalInvested: elssSip.totalInvested,
      estimatedReturns: elssSip.estimatedReturns,
      futureValue: elssSip.futureValue,
      effectiveNetInvested: elssSip.effectiveNetInvested,
      totalValueWithTaxSavings: elssSip.totalValueWithTaxSavings,
      lockInYears: elssSip.lockInYears,
      chartType: 'area' as const,
      chartData: elssSip.chartData,
      schedule: elssSip.schedule,
      generatedAt: new Date('2026-12-14T00:00:00Z'),
    };

    const html = buildElssSummaryHtml(sipPayload);
    expect(html).toContain('ELSS SIP Tax-Saver Summary Sheet');
    expect(html).toContain('ARN-353581');
    expect(html).toContain('<svg viewBox="0 0 192 192"');
    expect(html).toContain('<svg viewBox="0 0 640 230"');
    expect(html).toContain('Cumulative 80C Tax Saved');
    expect(html).toContain('3-year lock-in');

    const sipPdf = await createElssSummaryPdfDocument(sipPayload);
    expect(sipPdf.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const rawSipPdf = sipPdf.output('arraybuffer');
    expect(rawSipPdf.byteLength).toBeGreaterThan(2000);
    expect(new TextDecoder().decode(new Uint8Array(rawSipPdf.slice(0, 5)))).toBe('%PDF-');

    const elssLump = calculateELSS(150000, 12, 5, 'lumpsum', 20, 0);
    const lumpPdf = await createElssSummaryPdfDocument({
      mode: 'lumpsum',
      investmentAmount: 150000,
      annualRate: 12,
      years: 5,
      taxSlab: 20,
      effectiveTaxRateWithCess: elssLump.effectiveTaxRateWithCess,
      existing80C: 0,
      eligible80CAmount: elssLump.eligible80CAmount,
      remaining80CHeadroom: elssLump.remaining80CHeadroom,
      annualTaxSaved: elssLump.annualTaxSaved,
      totalTaxSaved: elssLump.totalTaxSaved,
      totalInvested: elssLump.totalInvested,
      estimatedReturns: elssLump.estimatedReturns,
      futureValue: elssLump.futureValue,
      effectiveNetInvested: elssLump.effectiveNetInvested,
      totalValueWithTaxSavings: elssLump.totalValueWithTaxSavings,
      lockInYears: elssLump.lockInYears,
      chartType: 'line',
      chartData: elssLump.chartData,
      schedule: elssLump.schedule,
      generatedAt: new Date('2026-12-14T00:00:00Z'),
    });
    expect(lumpPdf.getNumberOfPages()).toBeGreaterThanOrEqual(1);
    const rawLumpPdf = lumpPdf.output('arraybuffer');
    expect(new TextDecoder().decode(new Uint8Array(rawLumpPdf.slice(0, 5)))).toBe('%PDF-');
  });
});

describe('Bulk PDF export helpers', () => {
  it('aggregates executive metrics and generates a multi-page PDF report for all 10 calculators and active subsets', async () => {
    const allTabs = [
      'sip',
      'lumpsum',
      'elss',
      'swp',
      'stp',
      'retirement',
      'emi',
      'goal',
      'epf',
      'tax',
    ] as const;

    const fullSummary = buildBulkSummarySections({
      plans: DEFAULT_CALCULATOR_PLANS_STATE,
      includedTabs: [...allTabs],
      generatedAt: new Date('2026-12-14T00:00:00Z'),
    });

    expect(fullSummary.totalSections).toBe(10);
    expect(fullSummary.totalProjectedWealthCorpus).toBeGreaterThan(0);
    expect(fullSummary.totalWealthInvested).toBeGreaterThan(0);
    expect(fullSummary.elssTaxSaved).toBeGreaterThan(0);
    expect(fullSummary.retirementCorpusTarget).toBeGreaterThan(0);
    expect(fullSummary.monthlyEmiOutflow).toBeGreaterThan(0);
    expect(fullSummary.recommendedTaxText).toContain('Regime');

    const fullPdf = await createBulkSummaryPdfDocument({
      plans: DEFAULT_CALCULATOR_PLANS_STATE,
      includedTabs: [...allTabs],
      generatedAt: new Date('2026-12-14T00:00:00Z'),
    });

    expect(fullPdf.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const fullBytes = fullPdf.output('arraybuffer');
    expect(fullBytes.byteLength).toBeGreaterThan(4000);
    expect(new TextDecoder().decode(new Uint8Array(fullBytes.slice(0, 5)))).toBe('%PDF-');

    const subsetPdf = await createBulkSummaryPdfDocument({
      plans: {
        ...DEFAULT_CALCULATOR_PLANS_STATE,
        sip: {
          ...DEFAULT_CALCULATOR_PLANS_STATE.sip,
          amount: 25000,
          stepUpEnabled: true,
        },
        emi: {
          ...DEFAULT_CALCULATOR_PLANS_STATE.emi,
          loanAmount: 5000000,
        },
      },
      includedTabs: ['sip', 'emi', 'tax'],
      generatedAt: new Date('2026-12-14T00:00:00Z'),
    });

    expect(subsetPdf.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const subsetBytes = subsetPdf.output('arraybuffer');
    expect(new TextDecoder().decode(new Uint8Array(subsetBytes.slice(0, 5)))).toBe('%PDF-');
  });
});
