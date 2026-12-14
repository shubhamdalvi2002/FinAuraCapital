import type { jsPDF as JsPdfInstance } from 'jspdf';
import { SITE_CONFIG } from '../config/site';
import {
  SipSummaryExportPayload,
  computeTrajectoryGeometry,
  getStepUpLabel,
} from './sipSummaryExport';
import { formatCurrency, formatCurrencyShort } from './utils';

function formatPdfCurrency(amount: number): string {
  return formatCurrency(amount).replace(/₹/g, 'Rs. ');
}

function formatPdfCurrencyShort(amount: number): string {
  return formatCurrencyShort(amount).replace(/₹/g, 'Rs. ');
}

function getPdfStepUpLabel(payload: SipSummaryExportPayload): string {
  return getStepUpLabel(payload).replace(/₹/g, 'Rs. ');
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

export async function createSipSummaryPdfDocument(
  payload: SipSummaryExportPayload
): Promise<JsPdfInstance> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 14;
  const contentW = pageWidth - marginX * 2; // 182mm

  const dateObj = payload.generatedAt ?? new Date();
  const formattedDate = dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const stepUpLabel = getPdfStepUpLabel(payload);
  const timingLabel = payload.timing === 'beginning' ? 'Start of Month' : 'End of Month';

  // 1. Header
  let y = 16;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(28, 25, 23);
  doc.text(SITE_CONFIG.brandName, marginX, y);

  doc.setFontSize(11);
  doc.setTextColor(0, 158, 117);
  doc.text('SIP Projection Summary Sheet', pageWidth - marginX, y, { align: 'right' });

  y += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(87, 83, 78);
  doc.text(
    'AMFI Registered Mutual Fund Distributor (ARN-353581) | NISM Series V-A | NJ Wealth Partner',
    marginX,
    y
  );
  doc.setTextColor(120, 113, 108);
  doc.text(`Generated on ${formattedDate}`, pageWidth - marginX, y, { align: 'right' });

  y += 4.5;
  doc.setDrawColor(231, 229, 228);
  doc.setLineWidth(0.35);
  doc.line(marginX, y, pageWidth - marginX, y);

  // 2. Input Assumptions
  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(87, 83, 78);
  doc.text('INPUT ASSUMPTIONS', marginX, y);

  y += 3;
  const assumptions = [
    { label: 'Starting Monthly SIP', value: formatPdfCurrency(payload.monthlyAmount) },
    { label: 'Expected Return', value: `${payload.annualRate.toFixed(1)}% p.a.` },
    {
      label: 'Time Period',
      value: `${payload.years} ${payload.years === 1 ? 'Year' : 'Years'}`,
    },
    { label: 'Contribution Timing', value: timingLabel },
    { label: 'Annual Step-Up', value: stepUpLabel },
  ];

  const aGap = 2.5;
  const aBoxW = (contentW - aGap * (assumptions.length - 1)) / assumptions.length;
  const aBoxH = 14;
  assumptions.forEach((item, idx) => {
    const bx = marginX + idx * (aBoxW + aGap);
    doc.setFillColor(250, 250, 249);
    doc.setDrawColor(231, 229, 228);
    doc.roundedRect(bx, y, aBoxW, aBoxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(120, 113, 108);
    doc.text(item.label, bx + 2.5, y + 4.8);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(28, 25, 23);
    doc.text(item.value, bx + 2.5, y + 10.5, { maxWidth: aBoxW - 5 });
  });

  // 3. Projected Summary Cards
  y += aBoxH + 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(87, 83, 78);
  doc.text('PROJECTED SUMMARY', marginX, y);

  y += 3;
  const metrics: Array<{ label: string; value: string; highlight?: boolean }> = [
    { label: 'Total Invested Amount', value: formatPdfCurrency(payload.totalInvested) },
    { label: 'Estimated Returns', value: formatPdfCurrency(payload.estimatedReturns) },
  ];
  if (payload.stepUpEnabled) {
    metrics.push({
      label: `Final Monthly SIP (Yr ${payload.years})`,
      value: formatPdfCurrency(payload.finalMonthlySip),
    });
  }
  metrics.push({
    label: 'Projected Total Value',
    value: formatPdfCurrency(payload.futureValue),
    highlight: true,
  });

  const mGap = 3;
  const mBoxW = (contentW - mGap * (metrics.length - 1)) / metrics.length;
  const mBoxH = 17;
  metrics.forEach((card, idx) => {
    const cx = marginX + idx * (mBoxW + mGap);
    if (card.highlight) {
      doc.setFillColor(235, 249, 245);
      doc.setDrawColor(167, 243, 208);
    } else {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(231, 229, 228);
    }
    doc.roundedRect(cx, y, mBoxW, mBoxH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(card.highlight ? 0 : 87, card.highlight ? 122 : 83, card.highlight ? 92 : 78);
    doc.text(card.label, cx + 3.5, y + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(card.highlight ? 0 : 28, card.highlight ? 122 : 25, card.highlight ? 92 : 23);
    doc.text(card.value, cx + 3.5, y + 12.5, { maxWidth: mBoxW - 7 });
  });

  // 4. Charts Section (Donut + Growth Trajectory)
  y += mBoxH + 6;
  const chartsH = 66;
  const donutCardW = 58;
  const trajCardX = marginX + donutCardW + 4;
  const trajCardW = contentW - donutCardW - 4;

  // Donut Card
  doc.setFillColor(250, 250, 249);
  doc.setDrawColor(231, 229, 228);
  doc.roundedRect(marginX, y, donutCardW, chartsH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(28, 25, 23);
  doc.text('Portfolio Split', marginX + 4, y + 6.5);

  const donutCx = marginX + donutCardW / 2;
  const donutCy = y + 32;
  const outerR = 17.5;
  const innerR = 11.5;

  const investedVal = Math.max(0, payload.totalInvested);
  const returnsVal = Math.max(0, payload.estimatedReturns);
  const totalVal = investedVal + returnsVal;
  const investedAngle = totalVal > 0 ? (investedVal / totalVal) * 360 : 360;

  drawDonutArc(doc, donutCx, donutCy, innerR, outerR, -90, -90 + investedAngle, [83, 103, 255]);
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
  doc.setFontSize(8.5);
  doc.setTextColor(28, 25, 23);
  doc.text(formatPdfCurrencyShort(payload.futureValue), donutCx, donutCy - 0.5, {
    align: 'center',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(120, 113, 108);
  doc.text('Total value', donutCx, donutCy + 3.5, { align: 'center' });

  // Donut legend
  const dLegendY = y + chartsH - 5.5;
  doc.setFillColor(83, 103, 255);
  doc.rect(marginX + 10, dLegendY - 2, 3, 2, 'F');
  doc.setFontSize(7.5);
  doc.setTextColor(87, 83, 78);
  doc.text('Invested', marginX + 14.5, dLegendY);

  doc.setFillColor(0, 179, 134);
  doc.rect(marginX + 32, dLegendY - 2, 3, 2, 'F');
  doc.text('Est. returns', marginX + 36.5, dLegendY);

  // Growth Trajectory Card
  doc.setFillColor(250, 250, 249);
  doc.setDrawColor(231, 229, 228);
  doc.roundedRect(trajCardX, y, trajCardW, chartsH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(28, 25, 23);
  doc.text(`SIP Growth Trajectory (${stepUpLabel})`, trajCardX + 4, y + 6.5, {
    maxWidth: trajCardW - 22,
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(120, 113, 108);
  doc.text(
    payload.chartType === 'area' ? 'Area view' : 'Line view',
    trajCardX + trajCardW - 4,
    y + 6.5,
    { align: 'right' }
  );

  const geo = computeTrajectoryGeometry(payload.chartData, 640, 230);
  const plotX = trajCardX + 19;
  const plotY = y + 12;
  const plotW = trajCardW - 24;
  const plotH = 40;

  const geoPlotW = geo.width - geo.padLeft - geo.padRight;
  const geoPlotH = geo.height - geo.padTop - geo.padBottom;
  const mapX = (gx: number) => plotX + ((gx - geo.padLeft) / geoPlotW) * plotW;
  const mapY = (gy: number) => plotY + ((gy - geo.padTop) / geoPlotH) * plotH;

  // Grid & Y-axis labels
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

  if (payload.chartType === 'area' && mappedValue.length > 1) {
    // Fill Value area (mint tint)
    doc.setFillColor(225, 247, 240);
    for (let i = 0; i < mappedValue.length - 1; i++) {
      const p1 = mappedValue[i];
      const p2 = mappedValue[i + 1];
      doc.triangle(p1.x, p1.y, p2.x, p2.y, p2.x, basePdfY, 'F');
      doc.triangle(p1.x, p1.y, p2.x, basePdfY, p1.x, basePdfY, 'F');
    }

    // Fill Invested area (soft indigo tint)
    doc.setFillColor(232, 235, 255);
    for (let i = 0; i < mappedInvested.length - 1; i++) {
      const p1 = mappedInvested[i];
      const p2 = mappedInvested[i + 1];
      doc.triangle(p1.x, p1.y, p2.x, p2.y, p2.x, basePdfY, 'F');
      doc.triangle(p1.x, p1.y, p2.x, basePdfY, p1.x, basePdfY, 'F');
    }
  }

  // Curves
  doc.setDrawColor(83, 103, 255);
  doc.setLineWidth(0.55);
  for (let i = 0; i < mappedInvested.length - 1; i++) {
    doc.line(
      mappedInvested[i].x,
      mappedInvested[i].y,
      mappedInvested[i + 1].x,
      mappedInvested[i + 1].y
    );
  }

  doc.setDrawColor(0, 179, 134);
  doc.setLineWidth(0.65);
  for (let i = 0; i < mappedValue.length - 1; i++) {
    doc.line(
      mappedValue[i].x,
      mappedValue[i].y,
      mappedValue[i + 1].x,
      mappedValue[i + 1].y
    );
  }

  if (payload.chartType === 'line') {
    doc.setFillColor(83, 103, 255);
    mappedInvested.forEach((p) => doc.circle(p.x, p.y, 0.7, 'F'));
    doc.setFillColor(0, 179, 134);
    mappedValue.forEach((p) => doc.circle(p.x, p.y, 0.7, 'F'));
  }

  // X-axis labels
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(120, 113, 108);
  geo.xLabels.forEach((lbl) => {
    doc.text(lbl.label, mapX(lbl.x), basePdfY + 4.2, { align: 'center' });
  });

  // Trajectory legend
  const tLegendY = y + chartsH - 5.5;
  const tLegendMid = trajCardX + trajCardW / 2;
  doc.setFillColor(83, 103, 255);
  doc.rect(tLegendMid - 20, tLegendY - 1.8, 3.5, 1.8, 'F');
  doc.setFontSize(7.5);
  doc.setTextColor(87, 83, 78);
  doc.text('Invested', tLegendMid - 15, tLegendY);

  doc.setFillColor(0, 179, 134);
  doc.rect(tLegendMid + 4, tLegendY - 1.8, 3.5, 1.8, 'F');
  doc.text('Value', tLegendMid + 9, tLegendY);

  // 5. Projection Schedule Table (auto-paginated)
  y += chartsH + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(87, 83, 78);
  doc.text(
    payload.years <= 2 ? 'MONTHLY PROJECTION SCHEDULE' : 'YEAR-BY-YEAR PROJECTION SCHEDULE',
    marginX,
    y
  );

  y += 3;

  const colPeriodX = marginX + 3;
  const colSipX = marginX + 54;
  const colInvestedX = marginX + 96;
  const colReturnsX = marginX + 138;
  const colValueX = marginX + contentW - 3;

  const drawTableHeader = (topY: number) => {
    doc.setFillColor(245, 245, 244);
    doc.setDrawColor(231, 229, 228);
    doc.rect(marginX, topY, contentW, 7.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(87, 83, 78);
    const textY = topY + 5;
    doc.text('Period', colPeriodX, textY);
    doc.text('Monthly SIP', colSipX, textY, { align: 'right' });
    doc.text('Cumulative Invested', colInvestedX, textY, { align: 'right' });
    doc.text('Est. Returns', colReturnsX, textY, { align: 'right' });
    doc.text('Projected Value', colValueX, textY, { align: 'right' });
  };

  drawTableHeader(y);
  y += 7.5;

  const rowH = 6.4;
  payload.schedule.forEach((row, idx) => {
    if (y + rowH > pageHeight - 24) {
      doc.addPage();
      y = 18;
      drawTableHeader(y);
      y += 7.5;
    }

    if (idx % 2 === 1) {
      doc.setFillColor(252, 252, 251);
      doc.rect(marginX, y, contentW, rowH, 'F');
    }
    doc.setDrawColor(238, 237, 236);
    doc.line(marginX, y + rowH, marginX + contentW, y + rowH);

    const textY = y + 4.4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(41, 37, 36);
    doc.text(row.period, colPeriodX, textY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(68, 64, 60);
    doc.text(formatPdfCurrency(row.monthlySip), colSipX, textY, { align: 'right' });
    doc.text(formatPdfCurrency(row.invested), colInvestedX, textY, { align: 'right' });

    doc.setTextColor(0, 138, 104);
    doc.text(formatPdfCurrency(row.returns), colReturnsX, textY, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(28, 25, 23);
    doc.text(formatPdfCurrency(row.value), colValueX, textY, { align: 'right' });

    y += rowH;
  });

  // 6. Regulatory Disclosure Footer
  if (y > pageHeight - 22) {
    doc.addPage();
    y = 20;
  } else {
    y += 8;
  }

  doc.setDrawColor(231, 229, 228);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(120, 113, 108);
  const disclosure =
    'Disclosure: Mutual fund investments are subject to market risks, read all scheme-related documents carefully. Figures shown above are mathematical illustrations based on assumed compounding rates and do not indicate or guarantee future scheme performance.';
  const wrappedDisclosure = doc.splitTextToSize(disclosure, contentW);
  doc.text(wrappedDisclosure, marginX, y);

  return doc;
}

export async function downloadSipSummaryPdf(payload: SipSummaryExportPayload): Promise<void> {
  const doc = await createSipSummaryPdfDocument(payload);
  doc.save(`FinAura-SIP-Summary-${payload.years}Yr.pdf`);
}
