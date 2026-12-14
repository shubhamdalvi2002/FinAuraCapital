import { describe, it, expect } from 'vitest';
import { jsPDF } from 'jspdf';
import { calculateSIP, calculateSWP, calculateLumpsum, calculateELSS } from '../calculatorMath';
import {
  REPORT_BRAND_INFO,
  PDF_LAYOUT,
  calculateAvailableContentArea,
  loadCompanyLogo,
  renderBrandedPdfHeader,
  renderCompactPdfHeader,
  renderPdfFooters,
  resetCachedCompanyLogoForTests,
} from '../pdfBranding';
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

const REQUIRED_REPORT_STRINGS = [
  'FinAura Capital',
  'Grow With Clarity, Invest With Confidence',
  'Shubham Dalvi',
  'Founder & Mutual Fund Distributor',
  'NISM Series V-A Certified',
  'ARN-353581',
  '+91 72189 18236',
  '+91 94236 69236',
  'finnauracapital@gmail.com',
];

const EXCLUDED_REPORT_STRINGS = [
  'nj wealth',
  '103924',
  'njw.bz',
  'finncap-in.vercel.app',
  'whatsapp',
  'instagram',
  'facebook',
  'linkedin',
];

function decodePdfText(doc: jsPDF): string {
  return new TextDecoder('latin1').decode(new Uint8Array(doc.output('arraybuffer')));
}

function assertReportBrandingCompliance(content: string, format: 'pdf' | 'html' = 'pdf'): void {
  const normalized = format === 'html' ? content.replace(/&amp;/g, '&') : content;
  for (const required of REQUIRED_REPORT_STRINGS) {
    expect(normalized).toContain(required);
  }
  const lower = normalized.toLowerCase();
  for (const forbidden of EXCLUDED_REPORT_STRINGS) {
    expect(lower).not.toContain(forbidden);
  }
}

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

describe('PDF branding utility and cross-report header compliance', () => {
  it('exposes official FinAura Capital metadata, calculates header layout metrics, and handles headless logo loading safely', async () => {
    expect(REPORT_BRAND_INFO.businessName).toBe('FinAura Capital');
    expect(REPORT_BRAND_INFO.tagline).toBe('Grow With Clarity, Invest With Confidence');
    expect(REPORT_BRAND_INFO.founderName).toBe('Shubham Dalvi');
    expect(REPORT_BRAND_INFO.designation).toBe('Founder & Mutual Fund Distributor');
    expect(REPORT_BRAND_INFO.certification).toBe('NISM Series V-A Certified');
    expect(REPORT_BRAND_INFO.amfiArn).toBe('ARN-353581');
    expect(REPORT_BRAND_INFO.contactNumber1).toBe('+91 72189 18236');
    expect(REPORT_BRAND_INFO.contactNumber2).toBe('+91 94236 69236');
    expect(REPORT_BRAND_INFO.email).toBe('finnauracapital@gmail.com');

    resetCachedCompanyLogoForTests();
    const headlessLogo = await loadCompanyLogo();
    expect(headlessLogo).toBeNull();

    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const fullHeader = renderBrandedPdfHeader(doc, {
      reportTitle: 'Test Financial Report',
      generatedDate: '14 Dec 2026',
    });
    expect(fullHeader.contentStartY).toBeGreaterThan(fullHeader.headerBottomY);
    expect(fullHeader.availableContentHeight).toBe(
      Number((PDF_LAYOUT.maxContentY - fullHeader.contentStartY).toFixed(2))
    );

    doc.addPage();
    const compactHeader = renderCompactPdfHeader(doc, {
      reportTitle: 'Test Financial Report',
      generatedDate: '14 Dec 2026',
    });
    expect(compactHeader.contentStartY).toBeLessThan(fullHeader.contentStartY);

    renderPdfFooters(doc, { disclaimer: 'Illustrative regulatory disclaimer.' });

    const manualLayout = calculateAvailableContentArea(44);
    expect(manualLayout.contentStartY).toBe(48.2);
    expect(manualLayout.marginX).toBe(PDF_LAYOUT.marginX);
    expect(manualLayout.contentWidth).toBe(PDF_LAYOUT.contentWidth);

    const pdfText = decodePdfText(doc);
    assertReportBrandingCompliance(pdfText);
    expect(pdfText).toContain('Page 1 of 2');
    expect(pdfText).toContain('Page 2 of 2');
  });

  it('enforces required business info and strict exclusions across all HTML summary sheets', () => {
    const date = new Date('2026-12-14T00:00:00Z');
    const sip = calculateSIP(10000, 12, 10, 'beginning', 10, 'percentage');
    const sipHtml = buildSipSummaryHtml({
      monthlyAmount: 10000,
      annualRate: 12,
      years: 10,
      timing: 'beginning',
      stepUpEnabled: false,
      stepUpType: 'percentage',
      stepUpPct: 10,
      stepUpAmount: 1000,
      totalInvested: sip.totalInvested,
      estimatedReturns: sip.estimatedReturns,
      futureValue: sip.futureValue,
      finalMonthlySip: sip.finalMonthlySip,
      chartType: 'area',
      chartData: sip.chartData,
      schedule: sip.schedule,
      generatedAt: date,
    });
    assertReportBrandingCompliance(sipHtml, 'html');

    const swp = calculateSWP(2500000, 15000, 8);
    const swpHtml = buildSwpSummaryHtml({
      corpus: 2500000,
      monthlyWithdrawal: 15000,
      annualRate: 8,
      remainingBalance: swp.remainingBalance,
      totalWithdrawn: swp.totalWithdrawn,
      monthsActive: swp.monthsActive,
      durationDisplay: `${swp.yearsActive}y ${swp.remainingMonthsActive}m`,
      isSustainableIndefinitely: swp.isSustainableIndefinitely,
      reachedMaxHorizon: swp.reachedMaxHorizon,
      chartType: 'area',
      chartData: swp.chartData,
      schedule: swp.schedule,
      generatedAt: date,
    });
    assertReportBrandingCompliance(swpHtml, 'html');

    const lump = calculateLumpsum(500000, 12, 10);
    const lumpHtml = buildLumpsumSummaryHtml({
      principal: 500000,
      annualRate: 12,
      years: 10,
      totalInvested: lump.totalInvested,
      estimatedReturns: lump.estimatedReturns,
      futureValue: lump.futureValue,
      chartType: 'area',
      chartData: lump.chartData,
      schedule: lump.schedule,
      generatedAt: date,
    });
    assertReportBrandingCompliance(lumpHtml, 'html');

    const elss = calculateELSS(12500, 12, 5, 'sip', 30, 0);
    const elssHtml = buildElssSummaryHtml({
      mode: 'sip',
      investmentAmount: 12500,
      annualRate: 12,
      years: 5,
      taxSlab: 30,
      effectiveTaxRateWithCess: elss.effectiveTaxRateWithCess,
      existing80C: 0,
      eligible80CAmount: elss.eligible80CAmount,
      remaining80CHeadroom: elss.remaining80CHeadroom,
      annualTaxSaved: elss.annualTaxSaved,
      totalTaxSaved: elss.totalTaxSaved,
      totalInvested: elss.totalInvested,
      estimatedReturns: elss.estimatedReturns,
      futureValue: elss.futureValue,
      effectiveNetInvested: elss.effectiveNetInvested,
      totalValueWithTaxSavings: elss.totalValueWithTaxSavings,
      lockInYears: elss.lockInYears,
      chartType: 'area',
      chartData: elss.chartData,
      schedule: elss.schedule,
      generatedAt: date,
    });
    assertReportBrandingCompliance(elssHtml, 'html');
  });

  it('enforces branding compliance, exclusions, single-page fit, and multipage headers across all PDF reports', async () => {
    const date = new Date('2026-12-14T00:00:00Z');

    // Standard single-page tenures stay on 1 A4 page
    const sip10 = calculateSIP(10000, 12, 10, 'beginning', 10, 'percentage');
    const sip10Doc = await createSipSummaryPdfDocument({
      monthlyAmount: 10000,
      annualRate: 12,
      years: 10,
      timing: 'beginning',
      stepUpEnabled: false,
      stepUpType: 'percentage',
      stepUpPct: 10,
      stepUpAmount: 1000,
      totalInvested: sip10.totalInvested,
      estimatedReturns: sip10.estimatedReturns,
      futureValue: sip10.futureValue,
      finalMonthlySip: sip10.finalMonthlySip,
      chartType: 'area',
      chartData: sip10.chartData,
      schedule: sip10.schedule,
      generatedAt: date,
    });
    expect(sip10Doc.getNumberOfPages()).toBe(1);
    assertReportBrandingCompliance(decodePdfText(sip10Doc));

    const lump10 = calculateLumpsum(500000, 12, 10);
    const lump10Doc = await createLumpsumSummaryPdfDocument({
      principal: 500000,
      annualRate: 12,
      years: 10,
      totalInvested: lump10.totalInvested,
      estimatedReturns: lump10.estimatedReturns,
      futureValue: lump10.futureValue,
      chartType: 'area',
      chartData: lump10.chartData,
      schedule: lump10.schedule,
      generatedAt: date,
    });
    expect(lump10Doc.getNumberOfPages()).toBe(1);
    assertReportBrandingCompliance(decodePdfText(lump10Doc));

    const elss5 = calculateELSS(12500, 12, 5, 'sip', 30, 0);
    const elss5Doc = await createElssSummaryPdfDocument({
      mode: 'sip',
      investmentAmount: 12500,
      annualRate: 12,
      years: 5,
      taxSlab: 30,
      effectiveTaxRateWithCess: elss5.effectiveTaxRateWithCess,
      existing80C: 0,
      eligible80CAmount: elss5.eligible80CAmount,
      remaining80CHeadroom: elss5.remaining80CHeadroom,
      annualTaxSaved: elss5.annualTaxSaved,
      totalTaxSaved: elss5.totalTaxSaved,
      totalInvested: elss5.totalInvested,
      estimatedReturns: elss5.estimatedReturns,
      futureValue: elss5.futureValue,
      effectiveNetInvested: elss5.effectiveNetInvested,
      totalValueWithTaxSavings: elss5.totalValueWithTaxSavings,
      lockInYears: elss5.lockInYears,
      chartType: 'area',
      chartData: elss5.chartData,
      schedule: elss5.schedule,
      generatedAt: date,
    });
    expect(elss5Doc.getNumberOfPages()).toBe(1);
    assertReportBrandingCompliance(decodePdfText(elss5Doc));

    // SWP and Bulk PDF reports also pass full branding + exclusion checks + page numbering
    const swp = calculateSWP(2000000, 15000, 8);
    const swpDoc = await createSwpSummaryPdfDocument({
      corpus: 2000000,
      monthlyWithdrawal: 15000,
      annualRate: 8,
      remainingBalance: swp.remainingBalance,
      totalWithdrawn: swp.totalWithdrawn,
      monthsActive: swp.monthsActive,
      durationDisplay: `${swp.yearsActive}y ${swp.remainingMonthsActive}m`,
      isSustainableIndefinitely: swp.isSustainableIndefinitely,
      reachedMaxHorizon: swp.reachedMaxHorizon,
      chartType: 'area',
      chartData: swp.chartData,
      schedule: swp.schedule,
      generatedAt: date,
    });
    const swpText = decodePdfText(swpDoc);
    assertReportBrandingCompliance(swpText);
    expect(swpText).toContain('Page 1 of');

    const bulkDoc = await createBulkSummaryPdfDocument({
      plans: DEFAULT_CALCULATOR_PLANS_STATE,
      includedTabs: [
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
      ],
      generatedAt: date,
    });
    const bulkText = decodePdfText(bulkDoc);
    assertReportBrandingCompliance(bulkText);
    expect(bulkText).toContain(`Page 1 of ${bulkDoc.getNumberOfPages()}`);
    expect(bulkText).toContain(`Page ${bulkDoc.getNumberOfPages()} of ${bulkDoc.getNumberOfPages()}`);
  });
});

