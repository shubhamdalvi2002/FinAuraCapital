import { describe, it, expect } from 'vitest';
import { jsPDF } from 'jspdf';
import {
  calculateSIP,
  calculateStepUpSIPComparison,
  calculateSWP,
  calculateLumpsum,
  calculateELSS,
  calculateRetirement,
  calculateIncomeTax,
  calculateIncomeTaxBracketComparison,
  INCOME_TAX_BRACKET_SAMPLES,
} from '../calculatorMath';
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
import { createRetirementSummaryPdfDocument } from '../retirementPdfExport';
import { createTaxSummaryPdfDocument } from '../taxPdfExport';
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
  'financial planner',
  'comprehensive financial planning report',
  'comprehensive financial plan',
];

function decodePdfText(doc: jsPDF): string {
  return new TextDecoder('latin1').decode(new Uint8Array(doc.output('arraybuffer')));
}

function assertReportBrandingCompliance(
  content: string,
  format: 'pdf' | 'html' = 'pdf',
  requireDisclaimerNonAdvisory = true
): void {
  const normalized =
    format === 'html'
      ? content.replace(/&amp;/g, '&')
      : content.replace(/\)\s*Tj\s*T\*\s*\(/g, ' ');
  for (const required of REQUIRED_REPORT_STRINGS) {
    expect(normalized).toContain(required);
  }
  const lower = normalized.toLowerCase();
  expect(lower).toContain('business contact');
  if (requireDisclaimerNonAdvisory) {
    expect(lower).toContain('not personalized');
  }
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
        tax: {
          ...DEFAULT_CALCULATOR_PLANS_STATE.tax,
          financialYear: '2025-26',
        },
      },
      includedTabs: ['sip', 'emi', 'tax'],
      generatedAt: new Date('2026-12-14T00:00:00Z'),
    });

    expect(subsetPdf.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const subsetBytes = subsetPdf.output('arraybuffer');
    expect(new TextDecoder().decode(new Uint8Array(subsetBytes.slice(0, 5)))).toBe('%PDF-');
    const subsetText = decodePdfText(subsetPdf);
    expect(subsetText).toContain('FY 2025-26');
    expect(subsetText).toContain('AY 2026-27');

    const fullText = decodePdfText(fullPdf);
    expect(fullText).toContain('FY 2026-27');
    expect(fullText).toContain('AY 2027-28');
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
    assertReportBrandingCompliance(pdfText, 'pdf', false);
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

  it('verifies all 9 PDF export flows (4 single-page summary sheets, 4 multipage detailed reports, and bulk PDF)', async () => {
    const date = new Date('2026-12-14T00:00:00Z');

    // 1. SIP Single-Page Summary PDF (10 Yr)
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
    const sip10Text = decodePdfText(sip10Doc);
    assertReportBrandingCompliance(sip10Text);
    expect(sip10Text).toContain('Page 1 of 1');

    // 2. SIP Multipage Detailed PDF (30 Yr)
    const sip30 = calculateSIP(10000, 12, 30, 'beginning', 10, 'percentage');
    const sip30Doc = await createSipSummaryPdfDocument({
      monthlyAmount: 10000,
      annualRate: 12,
      years: 30,
      timing: 'beginning',
      stepUpEnabled: true,
      stepUpType: 'percentage',
      stepUpPct: 10,
      stepUpAmount: 1000,
      totalInvested: sip30.totalInvested,
      estimatedReturns: sip30.estimatedReturns,
      futureValue: sip30.futureValue,
      finalMonthlySip: sip30.finalMonthlySip,
      chartType: 'area',
      chartData: sip30.chartData,
      schedule: sip30.schedule,
      generatedAt: date,
    });
    expect(sip30Doc.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const sip30Text = decodePdfText(sip30Doc);
    assertReportBrandingCompliance(sip30Text);
    expect(sip30Text).toContain(`Page 1 of ${sip30Doc.getNumberOfPages()}`);
    expect(sip30Text).toContain(`Page ${sip30Doc.getNumberOfPages()} of ${sip30Doc.getNumberOfPages()}`);

    // 3. Lumpsum Single-Page Summary PDF (10 Yr)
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
    const lump10Text = decodePdfText(lump10Doc);
    assertReportBrandingCompliance(lump10Text);
    expect(lump10Text).toContain('Page 1 of 1');

    // 4. Lumpsum Multipage Detailed PDF (30 Yr)
    const lump30 = calculateLumpsum(500000, 12, 30);
    const lump30Doc = await createLumpsumSummaryPdfDocument({
      principal: 500000,
      annualRate: 12,
      years: 30,
      totalInvested: lump30.totalInvested,
      estimatedReturns: lump30.estimatedReturns,
      futureValue: lump30.futureValue,
      chartType: 'area',
      chartData: lump30.chartData,
      schedule: lump30.schedule,
      generatedAt: date,
    });
    expect(lump30Doc.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const lump30Text = decodePdfText(lump30Doc);
    assertReportBrandingCompliance(lump30Text);
    expect(lump30Text).toContain(`Page 2 of ${lump30Doc.getNumberOfPages()}`);

    // 5. ELSS Single-Page Summary PDF (5 Yr)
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
    const elss5Text = decodePdfText(elss5Doc);
    assertReportBrandingCompliance(elss5Text);
    expect(elss5Text).toContain('Page 1 of 1');

    // 6. ELSS Multipage Detailed PDF (28 Yr)
    const elss28 = calculateELSS(12500, 12, 28, 'sip', 30, 0);
    const elss28Doc = await createElssSummaryPdfDocument({
      mode: 'sip',
      investmentAmount: 12500,
      annualRate: 12,
      years: 28,
      taxSlab: 30,
      effectiveTaxRateWithCess: elss28.effectiveTaxRateWithCess,
      existing80C: 0,
      eligible80CAmount: elss28.eligible80CAmount,
      remaining80CHeadroom: elss28.remaining80CHeadroom,
      annualTaxSaved: elss28.annualTaxSaved,
      totalTaxSaved: elss28.totalTaxSaved,
      totalInvested: elss28.totalInvested,
      estimatedReturns: elss28.estimatedReturns,
      futureValue: elss28.futureValue,
      effectiveNetInvested: elss28.effectiveNetInvested,
      totalValueWithTaxSavings: elss28.totalValueWithTaxSavings,
      lockInYears: elss28.lockInYears,
      chartType: 'area',
      chartData: elss28.chartData,
      schedule: elss28.schedule,
      generatedAt: date,
    });
    expect(elss28Doc.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const elss28Text = decodePdfText(elss28Doc);
    assertReportBrandingCompliance(elss28Text);
    expect(elss28Text).toContain(`Page 2 of ${elss28Doc.getNumberOfPages()}`);

    // 7. SWP Single-Page Summary PDF (13-Yr depleting horizon)
    const swpShort = calculateSWP(2000000, 20000, 8);
    const swpShortDoc = await createSwpSummaryPdfDocument({
      corpus: 2000000,
      monthlyWithdrawal: 20000,
      annualRate: 8,
      remainingBalance: swpShort.remainingBalance,
      totalWithdrawn: swpShort.totalWithdrawn,
      monthsActive: swpShort.monthsActive,
      durationDisplay: `${swpShort.yearsActive}y ${swpShort.remainingMonthsActive}m`,
      isSustainableIndefinitely: swpShort.isSustainableIndefinitely,
      reachedMaxHorizon: swpShort.reachedMaxHorizon,
      chartType: 'area',
      chartData: swpShort.chartData,
      schedule: swpShort.schedule,
      generatedAt: date,
    });
    expect(swpShortDoc.getNumberOfPages()).toBe(1);
    const swpShortText = decodePdfText(swpShortDoc);
    assertReportBrandingCompliance(swpShortText);
    expect(swpShortText).toContain('Page 1 of 1');

    // 8. SWP Multipage Detailed PDF (23-Yr horizon)
    const swpLong = calculateSWP(2000000, 15000, 8);
    const swpLongDoc = await createSwpSummaryPdfDocument({
      corpus: 2000000,
      monthlyWithdrawal: 15000,
      annualRate: 8,
      remainingBalance: swpLong.remainingBalance,
      totalWithdrawn: swpLong.totalWithdrawn,
      monthsActive: swpLong.monthsActive,
      durationDisplay: `${swpLong.yearsActive}y ${swpLong.remainingMonthsActive}m`,
      isSustainableIndefinitely: swpLong.isSustainableIndefinitely,
      reachedMaxHorizon: swpLong.reachedMaxHorizon,
      chartType: 'area',
      chartData: swpLong.chartData,
      schedule: swpLong.schedule,
      generatedAt: date,
    });
    expect(swpLongDoc.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const swpLongText = decodePdfText(swpLongDoc);
    assertReportBrandingCompliance(swpLongText);
    expect(swpLongText).toContain(`Page 1 of ${swpLongDoc.getNumberOfPages()}`);
    expect(swpLongText).toContain(`Page 2 of ${swpLongDoc.getNumberOfPages()}`);

    // 9. Bulk Comprehensive PDF Report (all 10 calculators)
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
    expect(bulkDoc.getNumberOfPages()).toBeGreaterThanOrEqual(3);
    const bulkText = decodePdfText(bulkDoc);
    assertReportBrandingCompliance(bulkText);
    expect(bulkText).toContain(`Page 1 of ${bulkDoc.getNumberOfPages()}`);
    expect(bulkText).toContain(`Page ${bulkDoc.getNumberOfPages()} of ${bulkDoc.getNumberOfPages()}`);
  });
});

describe('Retirement & Income Tax branded vector PDF reports', () => {
  it('generates multi-page Retirement Readiness PDF with existing savings offset and strict branding compliance', async () => {
    const date = new Date('2026-12-15T00:00:00Z');
    const ret = calculateRetirement(30, 60, 50000, 6, 12, 8, 25, 1000000);
    const doc = await createRetirementSummaryPdfDocument({
      currentAge: 30,
      retireAge: 60,
      expenses: 50000,
      existingSavings: 1000000,
      existingSavingsFutureValue: ret.existingSavingsFutureValue,
      inflation: 6,
      preReturn: 12,
      postReturn: 8,
      payoutYears: 25,
      monthlyExpensesAtRetire: ret.monthlyExpensesAtRetire,
      monthlySavingsRequired: ret.monthlySavingsRequired,
      corpusRequired: ret.corpusRequired,
      projectedCorpusAtRetire: ret.projectedCorpusAtRetire,
      investedCapital: ret.investedCapital,
      estimatedReturnGrowth: ret.estimatedReturnGrowth,
      chartData: ret.chartData,
      schedule: ret.schedule,
      generatedAt: date,
    });

    expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(2);
    const rawPdf = doc.output('arraybuffer');
    expect(rawPdf.byteLength).toBeGreaterThan(2500);
    expect(new TextDecoder().decode(new Uint8Array(rawPdf.slice(0, 5)))).toBe('%PDF-');

    const text = decodePdfText(doc);
    assertReportBrandingCompliance(text);
    expect(text).toContain('Retirement Readiness Report');
    expect(text).toContain('Existing Corpus FV');
    expect(text).toContain('YEAR-BY-YEAR ACCUMULATION SCHEDULE');
    expect(text).toContain(`Page 1 of ${doc.getNumberOfPages()}`);
    expect(text).toContain(`Page ${doc.getNumberOfPages()} of ${doc.getNumberOfPages()}`);
  });

  it('generates FY 2026-27 and FY 2025-26 Income Tax Comparison PDFs with surcharge disclosures and branding compliance', async () => {
    const date = new Date('2026-12-15T00:00:00Z');
    const taxRes26 = calculateIncomeTax(6000000, 150000, 25000, 50000, true, '2026-27');
    const brackets26 = calculateIncomeTaxBracketComparison(
      150000,
      25000,
      50000,
      true,
      INCOME_TAX_BRACKET_SAMPLES,
      '2026-27'
    );

    const doc26 = await createTaxSummaryPdfDocument({
      financialYear: '2026-27',
      grossIncome: 6000000,
      section80C: 150000,
      section80D: 25000,
      otherDeductions: 50000,
      isSalaried: true,
      result: taxRes26,
      bracketComparison: brackets26,
      generatedAt: date,
    });

    expect(doc26.getNumberOfPages()).toBeGreaterThanOrEqual(1);
    const raw26 = doc26.output('arraybuffer');
    expect(raw26.byteLength).toBeGreaterThan(2500);
    expect(new TextDecoder().decode(new Uint8Array(raw26.slice(0, 5)))).toBe('%PDF-');

    const text26 = decodePdfText(doc26);
    assertReportBrandingCompliance(text26);
    expect(text26).toContain('Income Tax Comparison Report \\(FY 2026-27\\)');
    expect(text26).toContain('AY 2027-28');
    expect(text26).toContain('Surcharge');
    expect(text26).toContain('Excludes senior 60+/80+ exemptions');

    const taxRes25 = calculateIncomeTax(1500000, 150000, 25000, 0, true, '2025-26');
    const brackets25 = calculateIncomeTaxBracketComparison(
      150000,
      25000,
      0,
      true,
      INCOME_TAX_BRACKET_SAMPLES,
      '2025-26'
    );
    const doc25 = await createTaxSummaryPdfDocument({
      financialYear: '2025-26',
      grossIncome: 1500000,
      section80C: 150000,
      section80D: 25000,
      otherDeductions: 0,
      isSalaried: true,
      result: taxRes25,
      bracketComparison: brackets25,
      generatedAt: date,
    });
    const text25 = decodePdfText(doc25);
    assertReportBrandingCompliance(text25);
    expect(text25).toContain('FY 2025-26');
    expect(text25).toContain('AY 2026-27');
  });

  it('generates Step-up SIP Comparison HTML Summary Sheet and PDF reusing calculateSIP without duplicate math', async () => {
    const date = new Date('2026-12-16T00:00:00Z');
    const comp = calculateStepUpSIPComparison(10000, 12, 15, 'beginning', 10, 'percentage');
    const directFlat = calculateSIP(10000, 12, 15, 'beginning', 0, 'percentage');
    const directStep = calculateSIP(10000, 12, 15, 'beginning', 10, 'percentage');

    expect(comp.flatResult.futureValue).toBeCloseTo(directFlat.futureValue, 6);
    expect(comp.stepUpResult.futureValue).toBeCloseTo(directStep.futureValue, 6);

    const payload = {
      monthlyAmount: 10000,
      annualRate: 12,
      years: 15,
      timing: 'beginning' as const,
      stepUpEnabled: true,
      stepUpType: 'percentage' as const,
      stepUpPct: 10,
      stepUpAmount: 1000,
      totalInvested: comp.stepUpResult.totalInvested,
      estimatedReturns: comp.stepUpResult.estimatedReturns,
      futureValue: comp.stepUpResult.futureValue,
      finalMonthlySip: comp.stepUpResult.finalMonthlySip,
      chartType: 'area' as const,
      chartData: comp.stepUpResult.chartData,
      schedule: comp.stepUpResult.schedule,
      generatedAt: date,
      comparison: {
        flatTotalInvested: comp.flatResult.totalInvested,
        flatEstimatedReturns: comp.flatResult.estimatedReturns,
        flatFutureValue: comp.flatResult.futureValue,
        additionalInvestedFromStepUp: comp.additionalInvestedFromStepUp,
        additionalGainFromStepUp: comp.additionalGainFromStepUp,
        additionalCorpusFromStepUp: comp.additionalCorpusFromStepUp,
        chartData: comp.comparisonChartData,
        flatSchedule: comp.flatResult.schedule,
      },
    };

    const html = buildSipSummaryHtml(payload);
    assertReportBrandingCompliance(html, 'html');
    expect(html).toContain('Step-up SIP Comparison Summary Sheet');
    expect(html).toContain('Standard SIP Invested');
    expect(html).toContain('Standard SIP Corpus');
    expect(html).toContain('Step-up SIP Invested');
    expect(html).toContain('Step-up SIP Corpus');
    expect(html).toContain('Additional Invested Capital');
    expect(html).toContain('Additional Estimated Gains');
    expect(html).toContain('Difference in Final Corpus');
    expect(html).toContain('Standard SIP vs Step-up SIP Trajectory');
    expect(html).toContain('Std SIP Value');
    expect(html).toContain('Corpus Diff');

    const pdfDoc = await createSipSummaryPdfDocument(payload);
    expect(pdfDoc.getNumberOfPages()).toBeGreaterThanOrEqual(1);
    const pdfText = decodePdfText(pdfDoc);
    assertReportBrandingCompliance(pdfText, 'pdf');
    expect(pdfText).toContain('Step-up SIP Comparison Summary Sheet');
    expect(pdfText).toContain('Standard SIP Invested');
    expect(pdfText).toContain('Standard SIP Corpus');
    expect(pdfText).toContain('Step-up SIP Invested');
    expect(pdfText).toContain('Step-up SIP Corpus');
    expect(pdfText).toContain('Additional Invested');
    expect(pdfText).toContain('Additional Est. Gains');
    expect(pdfText).toContain('Difference in Corpus');
    expect(pdfText).toContain('Standard vs Step-up SIP Trajectory');
    expect(pdfText).toContain('Std Value');
    expect(pdfText).toContain('Diff');
  });
});



