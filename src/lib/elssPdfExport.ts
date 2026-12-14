import type { jsPDF as JsPdfInstance } from 'jspdf';
import { SITE_CONFIG } from '../config/site';
import { computeTrajectoryGeometry } from './sipSummaryExport';
import { ElssSummaryExportPayload } from './elssSummaryExport';
import { formatCurrency, formatCurrencyShort } from './utils';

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

export async function createElssSummaryPdfDocument(
  payload: ElssSummaryExportPayload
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

  const reportTitle =
    payload.mode === 'sip'
      ? 'ELSS SIP Tax-Saver Summary Sheet'
      : 'ELSS Lumpsum Tax-Saver Summary Sheet';

  // 1. Header
  let y = 16;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(28, 25, 23);
  doc.text(SITE_CONFIG.brandName, marginX, y);

  doc.setFontSize(11);
  doc.setTextColor(0, 158, 117);
  doc.text(reportTitle, pageWidth - marginX, y, { align: 'right' });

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

  // 2. Input Assumptions (3x2 grid)
  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(87, 83, 78);
  doc.text('INPUT ASSUMPTIONS', marginX, y);

  y += 3;
  const assumptions = [
    {
      label: payload.mode === 'sip' ? 'Monthly ELSS SIP' : 'Lump Sum Investment',
      value:
        payload.mode === 'sip'
          ? `${formatPdfCurrency(payload.investmentAmount)} / mo`
          : formatPdfCurrency(payload.investmentAmount),
    },
    { label: 'Expected Return (p.a.)', value: `${payload.annualRate.toFixed(1)}%` },
    {
      label: `Horizon (${payload.lockInYears}-Yr Lock-In)`,
      value: `${payload.years} ${payload.years === 1 ? 'Year' : 'Years'}`,
    },
    {
      label: 'Old Regime Slab (incl. cess)',
      value: `${payload.taxSlab}% (${payload.effectiveTaxRateWithCess.toFixed(1)}%)`,
    },
    { label: 'Other 80C Used', value: formatPdfCurrency(payload.existing80C) },
    {
      label: payload.mode === 'sip' ? 'Eligible 80C / Yr' : 'Eligible 80C (Yr 1)',
      value: `${formatPdfCurrency(payload.eligible80CAmount)} / ${formatPdfCurrency(payload.remaining80CHeadroom)}`,
    },
  ];

  const aGap = 3;
  const aCols = 3;
  const aBoxW = (contentW - aGap * (aCols - 1)) / aCols;
  const aBoxH = 13.5;

  assumptions.forEach((item, idx) => {
    const col = idx % aCols;
    const row = Math.floor(idx / aCols);
    const bx = marginX + col * (aBoxW + aGap);
    const by = y + row * (aBoxH + 2.5);

    doc.setFillColor(250, 250, 249);
    doc.setDrawColor(231, 229, 228);
    doc.roundedRect(bx, by, aBoxW, aBoxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(120, 113, 108);
    doc.text(item.label, bx + 3, by + 4.6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(28, 25, 23);
    doc.text(item.value, bx + 3, by + 10.3, { maxWidth: aBoxW - 6 });
  });

  // 3. Projected Summary Cards
  y += aBoxH * 2 + 2.5 + 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(87, 83, 78);
  doc.text('WEALTH & TAX-SAVING SUMMARY', marginX, y);

  y += 3;
  const metrics: Array<{ label: string; value: string; variant?: 'highlight' | 'tax' }> = [
    { label: 'Total Invested', value: formatPdfCurrency(payload.totalInvested) },
    { label: 'Est. Wealth Gain', value: formatPdfCurrency(payload.estimatedReturns) },
    {
      label: payload.mode === 'sip' ? `80C Tax Saved (${payload.years} Yrs)` : 'Yr 1 80C Tax Saved',
      value: formatPdfCurrency(payload.totalTaxSaved),
      variant: 'tax',
    },
    {
      label: 'Projected ELSS Corpus',
      value: formatPdfCurrency(payload.futureValue),
      variant: 'highlight',
    },
  ];

  const mGap = 3;
  const mBoxW = (contentW - mGap * (metrics.length - 1)) / metrics.length;
  const mBoxH = 17;
  metrics.forEach((card, idx) => {
    const cx = marginX + idx * (mBoxW + mGap);
    if (card.variant === 'highlight') {
      doc.setFillColor(235, 249, 245);
      doc.setDrawColor(167, 243, 208);
    } else if (card.variant === 'tax') {
      doc.setFillColor(255, 251, 235);
      doc.setDrawColor(253, 230, 138);
    } else {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(231, 229, 228);
    }
    doc.roundedRect(cx, y, mBoxW, mBoxH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    if (card.variant === 'highlight') {
      doc.setTextColor(0, 122, 92);
    } else if (card.variant === 'tax') {
      doc.setTextColor(180, 83, 9);
    } else {
      doc.setTextColor(87, 83, 78);
    }
    doc.text(card.label, cx + 3, y + 5.5, { maxWidth: mBoxW - 6 });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    if (card.variant === 'highlight') {
      doc.setTextColor(0, 122, 92);
    } else if (card.variant === 'tax') {
      doc.setTextColor(180, 83, 9);
    } else {
      doc.setTextColor(28, 25, 23);
    }
    doc.text(card.value, cx + 3, y + 12.4, { maxWidth: mBoxW - 6 });
  });

  // Net Effective Outlay & Combined Benefit line
  y += mBoxH + 3;
  doc.setFillColor(250, 250, 249);
  doc.setDrawColor(231, 229, 228);
  doc.roundedRect(marginX, y, contentW, 9, 2, 2, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(87, 83, 78);
  doc.text(
    `Net Effective Outlay: ${formatPdfCurrency(payload.effectiveNetInvested)}`,
    marginX + 4,
    y + 5.8
  );
  doc.text(
    `Projected Corpus + 80C Tax Saved: ${formatPdfCurrency(payload.totalValueWithTaxSavings)}`,
    pageWidth - marginX - 4,
    y + 5.8,
    { align: 'right' }
  );

  // 4. Charts Section (3-Slice Donut + Wealth Trajectory)
  y += 13;
  const chartsH = 66;
  const donutCardW = 60;
  const trajCardX = marginX + donutCardW + 4;
  const trajCardW = contentW - donutCardW - 4;

  // Donut Card
  doc.setFillColor(250, 250, 249);
  doc.setDrawColor(231, 229, 228);
  doc.roundedRect(marginX, y, donutCardW, chartsH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(28, 25, 23);
  doc.text('Wealth & Tax Split', marginX + 4, y + 6.5);

  const donutCx = marginX + donutCardW / 2;
  const donutCy = y + 31;
  const outerR = 17;
  const innerR = 11;

  const netOutlayVal = Math.max(0, payload.effectiveNetInvested);
  const taxSavedVal = Math.max(0, payload.totalTaxSaved);
  const returnsVal = Math.max(0, payload.estimatedReturns);
  const totalVal = netOutlayVal + taxSavedVal + returnsVal;

  const netDeg = totalVal > 0 ? (netOutlayVal / totalVal) * 360 : 360;
  const taxDeg = totalVal > 0 ? (taxSavedVal / totalVal) * 360 : 0;

  drawDonutArc(doc, donutCx, donutCy, innerR, outerR, -90, -90 + netDeg, [83, 103, 255]);
  if (taxDeg > 0.2) {
    drawDonutArc(
      doc,
      donutCx,
      donutCy,
      innerR,
      outerR,
      -90 + netDeg,
      -90 + netDeg + taxDeg,
      [245, 158, 11]
    );
  }
  if (netDeg + taxDeg < 359.8) {
    drawDonutArc(
      doc,
      donutCx,
      donutCy,
      innerR,
      outerR,
      -90 + netDeg + taxDeg,
      270,
      [0, 179, 134]
    );
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(28, 25, 23);
  doc.text(formatPdfCurrencyShort(payload.futureValue), donutCx, donutCy - 0.5, {
    align: 'center',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(120, 113, 108);
  doc.text('ELSS corpus', donutCx, donutCy + 3.5, { align: 'center' });

  const dLegendY = y + chartsH - 5.5;
  doc.setFontSize(6.5);
  doc.setTextColor(87, 83, 78);

  doc.setFillColor(83, 103, 255);
  doc.rect(marginX + 3.5, dLegendY - 1.8, 2.5, 1.8, 'F');
  doc.text('Outlay', marginX + 7, dLegendY);

  doc.setFillColor(245, 158, 11);
  doc.rect(marginX + 19, dLegendY - 1.8, 2.5, 1.8, 'F');
  doc.text('80C Tax', marginX + 22.5, dLegendY);

  doc.setFillColor(0, 179, 134);
  doc.rect(marginX + 36.5, dLegendY - 1.8, 2.5, 1.8, 'F');
  doc.text('Returns', marginX + 40, dLegendY);

  // Trajectory Card
  doc.setFillColor(250, 250, 249);
  doc.setDrawColor(231, 229, 228);
  doc.roundedRect(trajCardX, y, trajCardW, chartsH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(28, 25, 23);
  doc.text(
    `${payload.mode === 'sip' ? 'ELSS SIP' : 'ELSS Lumpsum'} Trajectory (${payload.years} Yrs)`,
    trajCardX + 4,
    y + 6.5,
    { maxWidth: trajCardW - 22 }
  );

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

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(120, 113, 108);
  geo.xLabels.forEach((lbl) => {
    doc.text(lbl.label, mapX(lbl.x), basePdfY + 4.2, { align: 'center' });
  });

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
  const colInvestedX = marginX + 58;
  const colReturnsX = marginX + 100;
  const colTaxSavedX = marginX + 142;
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
    doc.text('Total Invested', colInvestedX, textY, { align: 'right' });
    doc.text('Est. Wealth Gain', colReturnsX, textY, { align: 'right' });
    doc.text('80C Tax Saved', colTaxSavedX, textY, { align: 'right' });
    doc.text('Portfolio Value', colValueX, textY, { align: 'right' });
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
    doc.text(formatPdfCurrency(row.invested), colInvestedX, textY, { align: 'right' });

    doc.setTextColor(0, 138, 104);
    doc.text(formatPdfCurrency(row.returns), colReturnsX, textY, { align: 'right' });

    doc.setTextColor(180, 83, 9);
    doc.text(formatPdfCurrency(row.cumulativeTaxSaved), colTaxSavedX, textY, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(28, 25, 23);
    doc.text(formatPdfCurrency(row.value), colValueX, textY, { align: 'right' });

    y += rowH;
  });

  // 6. Regulatory Disclosure Footer
  if (y > pageHeight - 26) {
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
    'Disclosure: Mutual fund investments are subject to market risks, read all scheme-related documents carefully. ELSS schemes carry a statutory 3-year lock-in period (per SIP installment or from lumpsum allotment date). Section 80C deductions (up to Rs. 1,50,000 combined limit per FY) apply under the Old Tax Regime only. Figures shown are mathematical illustrations.';
  const wrappedDisclosure = doc.splitTextToSize(disclosure, contentW);
  doc.text(wrappedDisclosure, marginX, y);

  return doc;
}

export async function downloadElssSummaryPdf(
  payload: ElssSummaryExportPayload
): Promise<void> {
  const doc = await createElssSummaryPdfDocument(payload);
  doc.save(
    `FinAura-ELSS-${payload.mode === 'sip' ? 'SIP' : 'Lumpsum'}-Summary-${payload.years}Yr.pdf`
  );
}
