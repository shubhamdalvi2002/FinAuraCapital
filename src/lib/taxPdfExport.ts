import type { jsPDF as JsPdfInstance } from 'jspdf';
import {
  IncomeTaxResult,
  TaxBracketComparisonPoint,
  TaxFinancialYear,
} from './calculatorMath';
import {
  PDF_COLORS,
  PDF_LAYOUT,
  addBrandedContinuationPage,
  formatReportDate,
  loadCompanyLogo,
  renderBrandedPdfHeader,
  renderPdfFooters,
} from './pdfBranding';
import { formatCurrency } from './utils';

export interface TaxPdfExportPayload {
  financialYear: TaxFinancialYear;
  grossIncome: number;
  section80C: number;
  section80D: number;
  otherDeductions: number;
  isSalaried: boolean;
  result: IncomeTaxResult;
  bracketComparison: TaxBracketComparisonPoint[];
  generatedAt?: Date;
}

function formatPdfCurrency(amount: number): string {
  return formatCurrency(amount).replace(/₹/g, 'Rs. ');
}

export async function createTaxSummaryPdfDocument(
  payload: TaxPdfExportPayload
): Promise<JsPdfInstance> {
  const logo = await loadCompanyLogo();
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const marginX = PDF_LAYOUT.marginX;
  const contentW = PDF_LAYOUT.contentWidth;
  const { financialYear, result, bracketComparison } = payload;
  const reportTitle = `Income Tax Comparison Report (FY ${financialYear})`;
  const formattedDate = formatReportDate(payload.generatedAt ?? new Date());

  // 1. Corporate Branded Header
  const headerLayout = renderBrandedPdfHeader(doc, {
    reportTitle,
    generatedDate: formattedDate,
    metaRight: result.assessmentYear,
    logo,
  });

  // 2. Taxpayer Input Summary
  let y = headerLayout.contentStartY + 1.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('TAXPAYER PROFILE & DEDUCTIONS', marginX, y);

  y += 2.8;
  const totalCh6A = result.oldRegime.chapter6ADeductions;
  const inputs = [
    { label: 'Financial Year', value: `FY ${financialYear} (${result.assessmentYear})` },
    { label: 'Taxpayer Profile', value: `${payload.isSalaried ? 'Salaried' : 'Self-Employed'} (< 60 Yrs)` },
    { label: 'Gross Annual Income', value: formatPdfCurrency(payload.grossIncome) },
    {
      label: 'Ch. VI-A (Old Regime)',
      value: `${formatPdfCurrency(totalCh6A)} (80C/80D/Other)`,
    },
  ];

  const aGap = 3;
  const aBoxW = (contentW - aGap * (inputs.length - 1)) / inputs.length;
  const aBoxH = 13.5;
  inputs.forEach((item, idx) => {
    const bx = marginX + idx * (aBoxW + aGap);
    doc.setFillColor(250, 250, 249);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(bx, y, aBoxW, aBoxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(120, 113, 108);
    doc.text(item.label, bx + 2.5, y + 4.6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(28, 25, 23);
    doc.text(item.value, bx + 2.5, y + 10.2, { maxWidth: aBoxW - 5 });
  });

  // 3. Regime Recommendation Summary Cards
  y += aBoxH + 5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('TAX LIABILITY SUMMARY', marginX, y);

  y += 2.8;
  const recommendationText =
    result.recommendedRegime === 'new'
      ? `New Saves ${formatPdfCurrency(result.taxSavings)}`
      : result.recommendedRegime === 'old'
        ? `Old Saves ${formatPdfCurrency(result.taxSavings)}`
        : 'Equal Tax Liability';

  const metrics: Array<{ label: string; value: string; highlight?: boolean }> = [
    {
      label: 'New Regime Tax',
      value: formatPdfCurrency(result.newRegime.totalTax),
      highlight: result.recommendedRegime === 'new',
    },
    {
      label: 'Old Regime Tax',
      value: formatPdfCurrency(result.oldRegime.totalTax),
      highlight: result.recommendedRegime === 'old',
    },
    {
      label: 'Optimal Choice',
      value: recommendationText,
      highlight: true,
    },
    {
      label: 'Effective Tax Rate',
      value: `New ${result.newRegime.effectiveRate.toFixed(1)}% | Old ${result.oldRegime.effectiveRate.toFixed(1)}%`,
    },
  ];

  const mGap = 3;
  const mBoxW = (contentW - mGap * (metrics.length - 1)) / metrics.length;
  const mBoxH = 16.5;
  metrics.forEach((card, idx) => {
    const cx = marginX + idx * (mBoxW + mGap);
    if (card.highlight) {
      doc.setFillColor(235, 249, 245);
      doc.setDrawColor(167, 243, 208);
    } else {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
    }
    doc.roundedRect(cx, y, mBoxW, mBoxH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(card.highlight ? 0 : 87, card.highlight ? 122 : 83, card.highlight ? 92 : 78);
    doc.text(card.label, cx + 3.2, y + 5.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(card.highlight ? 0 : 28, card.highlight ? 122 : 25, card.highlight ? 92 : 23);
    doc.text(card.value, cx + 3.2, y + 12.1, { maxWidth: mBoxW - 6.4 });
  });

  // 4. Side-by-Side Regime Computation Breakdown Table
  y += mBoxH + 5.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text(`REGIME COMPUTATION BREAKDOWN (FY ${financialYear})`, marginX, y);

  y += 2.8;
  const bColLabelX = marginX + 3;
  const bColNewX = marginX + 128;
  const bColOldX = marginX + contentW - 3;

  doc.setFillColor(244, 246, 250);
  doc.setDrawColor(226, 232, 240);
  doc.rect(marginX, y, contentW, 6.8, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.4);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('Component', bColLabelX, y + 4.5);
  doc.text('New Regime (Sec 115BAC / 202)', bColNewX, y + 4.5, { align: 'right' });
  doc.text('Old Regime (< 60 Yrs)', bColOldX, y + 4.5, { align: 'right' });
  y += 6.8;

  const breakdownRows: Array<{ label: string; newVal: string; oldVal: string; bold?: boolean }> = [
    {
      label: 'Gross Annual Income',
      newVal: formatPdfCurrency(result.grossIncome),
      oldVal: formatPdfCurrency(result.grossIncome),
    },
    {
      label: 'Standard Deduction',
      newVal: `-${formatPdfCurrency(result.newRegime.standardDeduction)}`,
      oldVal: `-${formatPdfCurrency(result.oldRegime.standardDeduction)}`,
    },
    {
      label: 'Chapter VI-A Deductions (80C capped Rs. 1.5L + 80D + Other)',
      newVal: formatPdfCurrency(result.newRegime.chapter6ADeductions),
      oldVal: `-${formatPdfCurrency(result.oldRegime.chapter6ADeductions)}`,
    },
    {
      label: 'Net Taxable Income',
      newVal: formatPdfCurrency(result.newRegime.taxableIncome),
      oldVal: formatPdfCurrency(result.oldRegime.taxableIncome),
      bold: true,
    },
    {
      label: 'Income Tax on Slabs',
      newVal: formatPdfCurrency(result.newRegime.slabTax),
      oldVal: formatPdfCurrency(result.oldRegime.slabTax),
    },
    {
      label: 'Rebate & Marginal Relief (Sec 87A / Sec 156)',
      newVal: `-${formatPdfCurrency(result.newRegime.rebate87A)}`,
      oldVal: `-${formatPdfCurrency(result.oldRegime.rebate87A)}`,
    },
    {
      label: 'Surcharge (Incl. Marginal Relief > Rs. 50L)',
      newVal: formatPdfCurrency(result.newRegime.surcharge),
      oldVal: formatPdfCurrency(result.oldRegime.surcharge),
    },
    {
      label: 'Health & Education Cess (4%)',
      newVal: formatPdfCurrency(result.newRegime.cess),
      oldVal: formatPdfCurrency(result.oldRegime.cess),
    },
    {
      label: 'Total Estimated Tax Liability',
      newVal: formatPdfCurrency(result.newRegime.totalTax),
      oldVal: formatPdfCurrency(result.oldRegime.totalTax),
      bold: true,
    },
    {
      label: 'Estimated Net Annual Take-Home',
      newVal: formatPdfCurrency(result.newRegime.netTakeHome),
      oldVal: formatPdfCurrency(result.oldRegime.netTakeHome),
      bold: true,
    },
  ];

  const bRowH = 5.6;
  breakdownRows.forEach((row, idx) => {
    if (idx % 2 === 1) {
      doc.setFillColor(250, 251, 253);
      doc.rect(marginX, y, contentW, bRowH, 'F');
    }
    doc.setDrawColor(238, 240, 244);
    doc.line(marginX, y + bRowH, marginX + contentW, y + bRowH);

    const textY = y + 3.9;
    doc.setFont('helvetica', row.bold ? 'bold' : 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(row.bold ? 28 : 68, row.bold ? 25 : 64, row.bold ? 23 : 60);
    doc.text(row.label, bColLabelX, textY);

    doc.setTextColor(0, 138, 104);
    doc.text(row.newVal, bColNewX, textY, { align: 'right' });

    doc.setTextColor(58, 74, 180);
    doc.text(row.oldVal, bColOldX, textY, { align: 'right' });
    y += bRowH;
  });

  // 5. Multi-Bracket Comparison Table (Rs. 5L to Rs. 50L)
  y += 5.5;
  if (y + 20 > headerLayout.maxContentY) {
    const nextPage = addBrandedContinuationPage(doc, {
      reportTitle,
      generatedDate: formattedDate,
      logo,
    });
    y = nextPage.contentStartY;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text(`INCOME BRACKET COMPARISON WITH CURRENT DEDUCTIONS (FY ${financialYear})`, marginX, y);

  y += 2.8;
  const cColIncX = marginX + 3;
  const cColOldX = marginX + 76;
  const cColNewX = marginX + 124;
  const cColAdvX = marginX + contentW - 3;

  const drawBracketHeader = (topY: number) => {
    doc.setFillColor(244, 246, 250);
    doc.setDrawColor(226, 232, 240);
    doc.rect(marginX, topY, contentW, 6.8, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.3);
    doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
    const textY = topY + 4.5;
    doc.text('Gross Income', cColIncX, textY);
    doc.text('Old Regime Tax', cColOldX, textY, { align: 'right' });
    doc.text('New Regime Tax', cColNewX, textY, { align: 'right' });
    doc.text('Better Option', cColAdvX, textY, { align: 'right' });
  };

  drawBracketHeader(y);
  y += 6.8;

  const cRowH = 5.6;
  bracketComparison.forEach((pt, idx) => {
    if (y + cRowH > headerLayout.maxContentY) {
      const nextPage = addBrandedContinuationPage(doc, {
        reportTitle,
        generatedDate: formattedDate,
        logo,
      });
      y = nextPage.contentStartY;
      drawBracketHeader(y);
      y += 6.8;
    }

    if (idx % 2 === 1) {
      doc.setFillColor(250, 251, 253);
      doc.rect(marginX, y, contentW, cRowH, 'F');
    }
    doc.setDrawColor(238, 240, 244);
    doc.line(marginX, y + cRowH, marginX + contentW, y + cRowH);

    const textY = y + 3.9;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.3);
    doc.setTextColor(41, 37, 36);
    doc.text(pt.name.replace(/₹/g, 'Rs. '), cColIncX, textY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(68, 64, 60);
    doc.text(formatPdfCurrency(pt['Old Regime']), cColOldX, textY, { align: 'right' });
    doc.text(formatPdfCurrency(pt['New Regime']), cColNewX, textY, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    if (pt.recommendedRegime === 'new') {
      doc.setTextColor(0, 138, 104);
      doc.text(`New (-${formatPdfCurrency(pt.taxSavings)})`, cColAdvX, textY, { align: 'right' });
    } else if (pt.recommendedRegime === 'old') {
      doc.setTextColor(58, 74, 180);
      doc.text(`Old (-${formatPdfCurrency(pt.taxSavings)})`, cColAdvX, textY, { align: 'right' });
    } else {
      doc.setTextColor(120, 113, 108);
      doc.text('Equal', cColAdvX, textY, { align: 'right' });
    }

    y += cRowH;
  });

  // 6. Statutory Scope & Disclaimers Footer
  renderPdfFooters(doc, {
    disclaimer:
      'Scope & Disclosure: Illustrative Indian Income Tax estimate for resident individuals <60 yrs on normal income (incl. 87A/156 rebate & marginal relief, surcharge >50L, 4% cess). Excludes senior 60+/80+ exemptions, HUF/NRI rules, Sec 111A/112A & 80CCD(2). Not personalized advice; consult a CA before filing.',
  });

  return doc;
}

export async function downloadTaxSummaryPdf(payload: TaxPdfExportPayload): Promise<void> {
  const doc = await createTaxSummaryPdfDocument(payload);
  doc.save(`FinAura-Income-Tax-FY-${payload.financialYear}.pdf`);
}
