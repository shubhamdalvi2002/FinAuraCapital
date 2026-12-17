import type { jsPDF as JsPdfInstance } from 'jspdf';
import { RetirementScheduleRow } from './calculatorMath';
import {
  PDF_COLORS,
  PDF_LAYOUT,
  addBrandedContinuationPage,
  formatReportDate,
  loadCompanyLogo,
  renderBrandedPdfHeader,
  renderPdfFooters,
} from './pdfBranding';
import { computeDualSeriesGeometry } from './sipSummaryExport';
import { formatCurrency, formatCurrencyShort } from './utils';

export interface RetirementPdfExportPayload {
  currentAge: number;
  retireAge: number;
  expenses: number;
  existingSavings: number;
  existingSavingsFutureValue: number;
  inflation: number;
  preReturn: number;
  postReturn: number;
  payoutYears: number;
  monthlyExpensesAtRetire: number;
  monthlySavingsRequired: number;
  corpusRequired: number;
  projectedCorpusAtRetire: number;
  investedCapital: number;
  estimatedReturnGrowth: number;
  chartData: Array<{ name: string; Invested: number; Value: number }>;
  schedule: RetirementScheduleRow[];
  generatedAt?: Date;
}

function formatPdfCurrency(amount: number): string {
  return formatCurrency(amount).replace(/₹/g, 'Rs. ');
}

function formatPdfCurrencyShort(amount: number): string {
  return formatCurrencyShort(amount).replace(/₹/g, 'Rs. ');
}

function drawDonutArc(
  doc: JsPdfInstance,
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number,
  rgb: [number, number, number]
): void {
  if (endDeg <= startDeg) return;
  doc.setFillColor(rgb[0], rgb[1], rgb[2]);
  const step = 3;
  for (let angle = startDeg; angle < endDeg; angle += step) {
    const a1 = (angle * Math.PI) / 180;
    const a2 = (Math.min(angle + step + 0.35, endDeg) * Math.PI) / 180;

    const ix1 = cx + innerR * Math.cos(a1);
    const iy1 = cy + innerR * Math.sin(a1);
    const ox1 = cx + outerR * Math.cos(a1);
    const oy1 = cy + outerR * Math.sin(a1);

    const ix2 = cx + innerR * Math.cos(a2);
    const iy2 = cy + innerR * Math.sin(a2);
    const ox2 = cx + outerR * Math.cos(a2);
    const oy2 = cy + outerR * Math.sin(a2);

    doc.triangle(ix1, iy1, ox1, oy1, ox2, oy2, 'F');
    doc.triangle(ix1, iy1, ox2, oy2, ix2, iy2, 'F');
  }
}

export async function createRetirementSummaryPdfDocument(
  payload: RetirementPdfExportPayload
): Promise<JsPdfInstance> {
  const logo = await loadCompanyLogo();
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const marginX = PDF_LAYOUT.marginX;
  const contentW = PDF_LAYOUT.contentWidth;
  const reportTitle = 'Retirement Readiness Report';
  const formattedDate = formatReportDate(payload.generatedAt ?? new Date());
  const yearsToRetire = Math.max(1, payload.retireAge - payload.currentAge);

  // 1. Corporate Branded Header
  const headerLayout = renderBrandedPdfHeader(doc, {
    reportTitle,
    generatedDate: formattedDate,
    logo,
  });

  // 2. Input Assumptions
  let y = headerLayout.contentStartY + 1.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('RETIREMENT PROJECTION ASSUMPTIONS', marginX, y);

  y += 2.8;
  const assumptions = [
    { label: 'Age Horizon', value: `${payload.currentAge} to ${payload.retireAge} Yrs (${yearsToRetire}y)` },
    { label: 'Monthly Expense Today', value: formatPdfCurrency(payload.expenses) },
    { label: 'Existing Savings', value: formatPdfCurrency(payload.existingSavings) },
    {
      label: 'Inflation / Return',
      value: `${payload.inflation}% Inf | ${payload.preReturn}% / ${payload.postReturn}%`,
    },
  ];

  const aGap = 3;
  const aBoxW = (contentW - aGap * (assumptions.length - 1)) / assumptions.length;
  const aBoxH = 13.5;
  assumptions.forEach((item, idx) => {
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

  // 3. Projected Summary Cards
  y += aBoxH + 5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('PROJECTED RETIREMENT TARGETS', marginX, y);

  y += 2.8;
  const metrics: Array<{ label: string; value: string; highlight?: boolean }> = [
    {
      label: `Expense at Age ${payload.retireAge}`,
      value: `${formatPdfCurrency(payload.monthlyExpensesAtRetire)}/mo`,
    },
    {
      label: 'Existing Corpus FV',
      value: formatPdfCurrency(payload.existingSavingsFutureValue),
    },
    {
      label: 'Monthly SIP Needed',
      value: formatPdfCurrency(payload.monthlySavingsRequired),
    },
    {
      label: `Target Corpus (${payload.payoutYears}y)`,
      value: formatPdfCurrency(payload.corpusRequired),
      highlight: true,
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
    doc.setFontSize(7.5);
    doc.setTextColor(card.highlight ? 0 : 87, card.highlight ? 122 : 83, card.highlight ? 92 : 78);
    doc.text(card.label, cx + 3.5, y + 5.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(card.highlight ? 0 : 28, card.highlight ? 122 : 25, card.highlight ? 92 : 23);
    doc.text(card.value, cx + 3.5, y + 12.1, { maxWidth: mBoxW - 7 });
  });

  // 4. Charts Section (Donut + Accumulation Trajectory)
  y += mBoxH + 5;
  const chartsH = 60;
  const donutCardW = 58;
  const trajCardX = marginX + donutCardW + 4;
  const trajCardW = contentW - donutCardW - 4;

  // Donut Card
  doc.setFillColor(250, 250, 249);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(marginX, y, donutCardW, chartsH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(28, 25, 23);
  doc.text('Corpus Composition', marginX + 4, y + 6.5);

  const donutCx = marginX + donutCardW / 2;
  const donutCy = y + 29;
  const outerR = 16.5;
  const innerR = 10.5;

  const investedVal = Math.max(0, payload.investedCapital);
  const growthVal = Math.max(0, payload.estimatedReturnGrowth);
  const totalVal = investedVal + growthVal;
  const investedAngle = totalVal > 0 ? (investedVal / totalVal) * 360 : 0;

  if (investedAngle > 0) {
    drawDonutArc(doc, donutCx, donutCy, innerR, outerR, -90, -90 + investedAngle, [83, 103, 255]);
  }
  if (investedAngle < 360) {
    drawDonutArc(
      doc,
      donutCx,
      donutCy,
      innerR,
      outerR,
      -90 + investedAngle,
      270,
      [0, 179, 134]
    );
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(28, 25, 23);
  doc.text(formatPdfCurrencyShort(payload.projectedCorpusAtRetire), donutCx, donutCy - 0.5, {
    align: 'center',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(120, 113, 108);
  doc.text('Projected corpus', donutCx, donutCy + 3.5, { align: 'center' });

  const dLegendY = y + chartsH - 4.5;
  doc.setFillColor(83, 103, 255);
  doc.rect(marginX + 6, dLegendY - 2, 3, 2, 'F');
  doc.setFontSize(7.2);
  doc.setTextColor(87, 83, 78);
  doc.text('Invested', marginX + 10.5, dLegendY);

  doc.setFillColor(0, 179, 134);
  doc.rect(marginX + 31, dLegendY - 2, 3, 2, 'F');
  doc.text('Growth', marginX + 35.5, dLegendY);

  // Accumulation Trajectory Card
  doc.setFillColor(250, 250, 249);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(trajCardX, y, trajCardW, chartsH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(28, 25, 23);
  doc.text('Pre-Retirement Accumulation Path', trajCardX + 4, y + 6.5, {
    maxWidth: trajCardW - 14,
  });

  const geo = computeDualSeriesGeometry(
    payload.chartData.map((d) => ({
      name: d.name,
      seriesA: d.Invested,
      seriesB: d.Value,
    })),
    640,
    230
  );
  const plotX = trajCardX + 19;
  const plotY = y + 10.5;
  const plotW = trajCardW - 24;
  const plotH = 37;

  const geoPlotW = geo.width - geo.padLeft - geo.padRight;
  const geoPlotH = geo.height - geo.padTop - geo.padBottom;
  const mapX = (gx: number) => plotX + ((gx - geo.padLeft) / geoPlotW) * plotW;
  const mapY = (gy: number) => plotY + ((gy - geo.padTop) / geoPlotH) * plotH;

  doc.setDrawColor(228, 226, 224);
  doc.setLineWidth(0.2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(120, 113, 108);

  geo.yTicks.forEach((tick) => {
    const ty = mapY(tick.y);
    doc.line(plotX, ty, plotX + plotW, ty);
    doc.text(formatPdfCurrencyShort(tick.value), plotX - 2, ty + 1, { align: 'right' });
  });

  const basePdfY = plotY + plotH;
  const mappedInvested = geo.investedPoints.map((p) => ({ x: mapX(p.x), y: mapY(p.y) }));
  const mappedValue = geo.valuePoints.map((p) => ({ x: mapX(p.x), y: mapY(p.y) }));

  if (mappedValue.length > 1) {
    doc.setFillColor(225, 247, 240);
    for (let i = 0; i < mappedValue.length - 1; i++) {
      const p1 = mappedValue[i];
      const p2 = mappedValue[i + 1];
      doc.triangle(p1.x, p1.y, p2.x, p2.y, p2.x, basePdfY, 'F');
      doc.triangle(p1.x, p1.y, p2.x, basePdfY, p1.x, basePdfY, 'F');
    }

    doc.setFillColor(232, 235, 255);
    for (let i = 0; i < mappedInvested.length - 1; i++) {
      const p1 = mappedInvested[i];
      const p2 = mappedInvested[i + 1];
      doc.triangle(p1.x, p1.y, p2.x, p2.y, p2.x, basePdfY, 'F');
      doc.triangle(p1.x, p1.y, p2.x, basePdfY, p1.x, basePdfY, 'F');
    }
  }

  doc.setDrawColor(83, 103, 255);
  doc.setLineWidth(0.55);
  for (let i = 0; i < mappedInvested.length - 1; i++) {
    doc.line(mappedInvested[i].x, mappedInvested[i].y, mappedInvested[i + 1].x, mappedInvested[i + 1].y);
  }

  doc.setDrawColor(0, 179, 134);
  doc.setLineWidth(0.65);
  for (let i = 0; i < mappedValue.length - 1; i++) {
    doc.line(mappedValue[i].x, mappedValue[i].y, mappedValue[i + 1].x, mappedValue[i + 1].y);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(120, 113, 108);
  geo.xLabels.forEach((lbl) => {
    doc.text(lbl.label, mapX(lbl.x), basePdfY + 4.2, { align: 'center' });
  });

  const tLegendY = y + chartsH - 4.5;
  const tLegendMid = trajCardX + trajCardW / 2;
  doc.setFillColor(83, 103, 255);
  doc.rect(tLegendMid - 24, tLegendY - 1.8, 3.5, 1.8, 'F');
  doc.setFontSize(7.5);
  doc.setTextColor(87, 83, 78);
  doc.text('Invested', tLegendMid - 19, tLegendY);

  doc.setFillColor(0, 179, 134);
  doc.rect(tLegendMid + 4, tLegendY - 1.8, 3.5, 1.8, 'F');
  doc.text('Corpus Value', tLegendMid + 9, tLegendY);

  // 5. Year-by-Year Accumulation Schedule Table
  y += chartsH + 5.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('YEAR-BY-YEAR ACCUMULATION SCHEDULE', marginX, y);

  y += 2.8;
  const colPeriodX = marginX + 3;
  const colAgeX = marginX + 30;
  const colAnnualX = marginX + 74;
  const colCumX = marginX + 112;
  const colGrowthX = marginX + 146;
  const colClosingX = marginX + contentW - 3;

  const drawTableHeader = (topY: number) => {
    doc.setFillColor(244, 246, 250);
    doc.setDrawColor(226, 232, 240);
    doc.rect(marginX, topY, contentW, 7, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.3);
    doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
    const textY = topY + 4.7;
    doc.text('Year', colPeriodX, textY);
    doc.text('Age', colAgeX, textY);
    doc.text('Annual SIP', colAnnualX, textY, { align: 'right' });
    doc.text('Cum. Invested', colCumX, textY, { align: 'right' });
    doc.text('Year Growth', colGrowthX, textY, { align: 'right' });
    doc.text('Projected Corpus', colClosingX, textY, { align: 'right' });
  };

  drawTableHeader(y);
  y += 7;

  const rowH = 5.8;
  payload.schedule.forEach((row, idx) => {
    if (y + rowH > headerLayout.maxContentY) {
      const nextPage = addBrandedContinuationPage(doc, {
        reportTitle,
        generatedDate: formattedDate,
        logo,
      });
      y = nextPage.contentStartY;
      drawTableHeader(y);
      y += 7;
    }

    if (idx % 2 === 1) {
      doc.setFillColor(250, 251, 253);
      doc.rect(marginX, y, contentW, rowH, 'F');
    }
    doc.setDrawColor(238, 240, 244);
    doc.line(marginX, y + rowH, marginX + contentW, y + rowH);

    const textY = y + 4.0;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(41, 37, 36);
    doc.text(row.period, colPeriodX, textY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(68, 64, 60);
    doc.text(`${row.age}`, colAgeX, textY);
    doc.text(formatPdfCurrency(row.annualContribution), colAnnualX, textY, { align: 'right' });
    doc.text(formatPdfCurrency(row.cumulativeInvested), colCumX, textY, { align: 'right' });

    doc.setTextColor(0, 138, 104);
    doc.text(formatPdfCurrency(row.periodGrowth), colGrowthX, textY, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(28, 25, 23);
    doc.text(formatPdfCurrency(row.closingBalance), colClosingX, textY, { align: 'right' });

    y += rowH;
  });

  // 6. Regulatory Footer & Page Numbers
  renderPdfFooters(doc, {
    disclaimer:
      'Disclosure: Mutual fund investments are subject to market risks, read all scheme-related documents carefully. Figures are pre-tax mathematical illustrations based on assumed inflation & compounding, do not guarantee returns, and are not personalized advice.',
  });

  return doc;
}

export async function downloadRetirementSummaryPdf(
  payload: RetirementPdfExportPayload
): Promise<void> {
  const doc = await createRetirementSummaryPdfDocument(payload);
  doc.save(`FinAura-Retirement-Report-Age-${payload.retireAge}.pdf`);
}
