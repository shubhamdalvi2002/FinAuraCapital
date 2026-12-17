import type { jsPDF as JsPdfInstance } from 'jspdf';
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
import { AdvancedReportPayload } from './advancedSummaryExport';
import { formatCurrencyShort } from './utils';

function toPdfText(text: string): string {
  return text
    .replace(/₹/g, 'Rs. ')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00b7/g, '|');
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

export async function createAdvancedSummaryPdfDocument(
  payload: AdvancedReportPayload
): Promise<JsPdfInstance> {
  const logo = await loadCompanyLogo();
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const marginX = PDF_LAYOUT.marginX;
  const contentW = PDF_LAYOUT.contentWidth;
  const formattedDate = formatReportDate(payload.generatedAt ?? new Date());

  // 1. Corporate Branded Header (reuses centralized FinAura branding)
  const headerLayout = renderBrandedPdfHeader(doc, {
    reportTitle: toPdfText(payload.reportTitle),
    generatedDate: formattedDate,
    metaRight: payload.metaRight ? toPdfText(payload.metaRight) : undefined,
    logo,
  });

  // 2. Input Assumptions Grid
  let y = headerLayout.contentStartY + 1.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('INPUT ASSUMPTIONS', marginX, y);

  y += 2.8;
  const aCols = Math.min(5, Math.max(1, payload.assumptions.length));
  const aGap = 2.6;
  const aBoxW = (contentW - aGap * (aCols - 1)) / aCols;
  const aBoxH = 13.5;

  payload.assumptions.forEach((item, idx) => {
    const rowIdx = Math.floor(idx / aCols);
    const colIdx = idx % aCols;
    const bx = marginX + colIdx * (aBoxW + aGap);
    const by = y + rowIdx * (aBoxH + 2.5);

    doc.setFillColor(250, 250, 249);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(bx, by, aBoxW, aBoxH, 2, 2, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.9);
    doc.setTextColor(120, 113, 108);
    doc.text(toPdfText(item.label), bx + 2.5, by + 4.6, { maxWidth: aBoxW - 5 });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(28, 25, 23);
    doc.text(toPdfText(item.value), bx + 2.5, by + 10.2, { maxWidth: aBoxW - 5 });
  });

  const aRows = Math.ceil(payload.assumptions.length / aCols);
  y += aRows * aBoxH + (aRows - 1) * 2.5 + 4.8;

  // 3. Projected Summary Cards
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('PROJECTED SUMMARY', marginX, y);

  y += 2.8;
  const mCols = Math.min(4, Math.max(1, payload.metrics.length));
  const mGap = 3;
  const mBoxW = (contentW - mGap * (mCols - 1)) / mCols;
  const mBoxH = 16.5;

  payload.metrics.forEach((card, idx) => {
    const rowIdx = Math.floor(idx / mCols);
    const colIdx = idx % mCols;
    const cx = marginX + colIdx * (mBoxW + mGap);
    const cy = y + rowIdx * (mBoxH + 2.8);

    if (card.highlight) {
      doc.setFillColor(235, 249, 245);
      doc.setDrawColor(167, 243, 208);
    } else {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
    }
    doc.roundedRect(cx, cy, mBoxW, mBoxH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(card.highlight ? 0 : 87, card.highlight ? 122 : 83, card.highlight ? 92 : 78);
    doc.text(toPdfText(card.label), cx + 3.2, cy + 5.2, { maxWidth: mBoxW - 6.4 });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(card.highlight ? 0 : 28, card.highlight ? 122 : 25, card.highlight ? 92 : 23);
    doc.text(toPdfText(card.value), cx + 3.2, cy + 12.1, { maxWidth: mBoxW - 6.4 });
  });

  const mRows = Math.ceil(payload.metrics.length / mCols);
  y += mRows * mBoxH + (mRows - 1) * 2.8 + 5;

  // 4. Charts (Donut + Dual Series Trajectory)
  if (payload.donut || (payload.trajectory && payload.trajectory.chartData.length > 0)) {
    const chartsH = 60;
    const hasBoth = Boolean(payload.donut && payload.trajectory && payload.trajectory.chartData.length > 0);
    const donutCardW = hasBoth ? 58 : contentW;
    const trajCardX = hasBoth ? marginX + donutCardW + 4 : marginX;
    const trajCardW = hasBoth ? contentW - donutCardW - 4 : contentW;

    if (payload.donut) {
      doc.setFillColor(250, 250, 249);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(marginX, y, donutCardW, chartsH, 2.5, 2.5, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(28, 25, 23);
      doc.text(toPdfText(payload.donut.title), marginX + 4, y + 6.5, {
        maxWidth: donutCardW - 8,
      });

      const donutCx = marginX + donutCardW / 2;
      const donutCy = y + 29;
      const outerR = 16.5;
      const innerR = 10.5;

      const v1 = Math.max(0, payload.donut.primaryValue);
      const v2 = Math.max(0, payload.donut.secondaryValue);
      const total = v1 + v2;
      const firstAngle = total > 0 ? (v1 / total) * 360 : 360;

      if (firstAngle > 0) {
        drawDonutArc(doc, donutCx, donutCy, innerR, outerR, -90, -90 + firstAngle, [83, 103, 255]);
      }
      if (firstAngle < 360) {
        drawDonutArc(doc, donutCx, donutCy, innerR, outerR, -90 + firstAngle, 270, [0, 179, 134]);
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(28, 25, 23);
      doc.text(toPdfText(payload.donut.centerValueText), donutCx, donutCy - 0.5, {
        align: 'center',
      });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(120, 113, 108);
      doc.text(toPdfText(payload.donut.centerLabel), donutCx, donutCy + 3.5, {
        align: 'center',
      });

      const dLegendY = y + chartsH - 4.5;
      doc.setFillColor(83, 103, 255);
      doc.rect(marginX + 6, dLegendY - 2, 3, 2, 'F');
      doc.setFontSize(7.1);
      doc.setTextColor(87, 83, 78);
      doc.text(toPdfText(payload.donut.primaryLabel), marginX + 10.5, dLegendY);

      doc.setFillColor(0, 179, 134);
      doc.rect(marginX + 31, dLegendY - 2, 3, 2, 'F');
      doc.text(toPdfText(payload.donut.secondaryLabel), marginX + 35.5, dLegendY);
    }

    if (payload.trajectory && payload.trajectory.chartData.length > 0) {
      doc.setFillColor(250, 250, 249);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(trajCardX, y, trajCardW, chartsH, 2.5, 2.5, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(28, 25, 23);
      doc.text(toPdfText(payload.trajectory.title), trajCardX + 4, y + 6.5, {
        maxWidth: trajCardW - 10,
      });

      const geo = computeDualSeriesGeometry(payload.trajectory.chartData, 640, 230);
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
      const mappedA = geo.investedPoints.map((p) => ({ x: mapX(p.x), y: mapY(p.y) }));
      const mappedB = geo.valuePoints.map((p) => ({ x: mapX(p.x), y: mapY(p.y) }));

      if (mappedB.length > 1) {
        doc.setFillColor(225, 247, 240);
        for (let i = 0; i < mappedB.length - 1; i++) {
          const p1 = mappedB[i];
          const p2 = mappedB[i + 1];
          doc.triangle(p1.x, p1.y, p2.x, p2.y, p2.x, basePdfY, 'F');
          doc.triangle(p1.x, p1.y, p2.x, basePdfY, p1.x, basePdfY, 'F');
        }
        doc.setFillColor(232, 235, 255);
        for (let i = 0; i < mappedA.length - 1; i++) {
          const p1 = mappedA[i];
          const p2 = mappedA[i + 1];
          doc.triangle(p1.x, p1.y, p2.x, p2.y, p2.x, basePdfY, 'F');
          doc.triangle(p1.x, p1.y, p2.x, basePdfY, p1.x, basePdfY, 'F');
        }
      }

      doc.setDrawColor(83, 103, 255);
      doc.setLineWidth(0.55);
      for (let i = 0; i < mappedA.length - 1; i++) {
        doc.line(mappedA[i].x, mappedA[i].y, mappedA[i + 1].x, mappedA[i + 1].y);
      }

      doc.setDrawColor(0, 179, 134);
      doc.setLineWidth(0.65);
      for (let i = 0; i < mappedB.length - 1; i++) {
        doc.line(mappedB[i].x, mappedB[i].y, mappedB[i + 1].x, mappedB[i + 1].y);
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(120, 113, 108);
      geo.xLabels.forEach((lbl) => {
        doc.text(toPdfText(lbl.label), mapX(lbl.x), basePdfY + 4.2, { align: 'center' });
      });

      const tLegendY = y + chartsH - 4.5;
      const tLegendMid = trajCardX + trajCardW / 2;
      doc.setFillColor(83, 103, 255);
      doc.rect(tLegendMid - 24, tLegendY - 1.8, 3.5, 1.8, 'F');
      doc.setFontSize(7.2);
      doc.setTextColor(87, 83, 78);
      doc.text(toPdfText(payload.trajectory.seriesALabel), tLegendMid - 19, tLegendY);

      doc.setFillColor(0, 179, 134);
      doc.rect(tLegendMid + 5, tLegendY - 1.8, 3.5, 1.8, 'F');
      doc.text(toPdfText(payload.trajectory.seriesBLabel), tLegendMid + 10, tLegendY);
    }

    y += chartsH + 5.5;
  }

  // 5. Auto-paginated Schedule / Breakdown Table
  if (payload.table && payload.table.rows.length > 0) {
    const columns = payload.table.columns;
    const colCount = columns.length;
    const firstColW = colCount === 2 ? contentW * 0.62 : Math.min(34, contentW * 0.22);
    const otherColW = (contentW - firstColW) / Math.max(1, colCount - 1);

    const colPositions = columns.map((col, idx) => {
      const startX = idx === 0 ? marginX : marginX + firstColW + (idx - 1) * otherColW;
      const width = idx === 0 ? firstColW : otherColW;
      return {
        align: col.align ?? (idx === 0 ? 'left' : 'right'),
        accent: col.accent,
        header: col.header,
        x:
          (col.align ?? (idx === 0 ? 'left' : 'right')) === 'right'
            ? startX + width - 3
            : startX + 3,
      };
    });

    if (y + 18 > headerLayout.maxContentY) {
      const next = addBrandedContinuationPage(doc, {
        reportTitle: toPdfText(payload.reportTitle),
        generatedDate: formattedDate,
        logo,
      });
      y = next.contentStartY;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
    doc.text(toPdfText(payload.table.title.toUpperCase()), marginX, y);
    y += 2.8;

    const drawTableHeader = (topY: number) => {
      doc.setFillColor(244, 246, 250);
      doc.setDrawColor(226, 232, 240);
      doc.rect(marginX, topY, contentW, 7, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
      const textY = topY + 4.7;
      colPositions.forEach((cp) => {
        doc.text(toPdfText(cp.header), cp.x, textY, {
          align: cp.align,
        });
      });
    };

    drawTableHeader(y);
    y += 7;

    const rowH = 5.8;
    payload.table.rows.forEach((row, rIdx) => {
      if (y + rowH > headerLayout.maxContentY) {
        const nextPage = addBrandedContinuationPage(doc, {
          reportTitle: toPdfText(payload.reportTitle),
          generatedDate: formattedDate,
          logo,
        });
        y = nextPage.contentStartY;
        drawTableHeader(y);
        y += 7;
      }

      if (rIdx % 2 === 1) {
        doc.setFillColor(250, 251, 253);
        doc.rect(marginX, y, contentW, rowH, 'F');
      }
      doc.setDrawColor(238, 240, 244);
      doc.line(marginX, y + rowH, marginX + contentW, y + rowH);

      const textY = y + 4.0;
      row.forEach((cellVal, cIdx) => {
        const cp = colPositions[cIdx];
        if (!cp) return;
        const isBold = cp.accent === 'bold' || cIdx === 0;
        doc.setFont('helvetica', isBold ? 'bold' : 'normal');
        doc.setFontSize(7.3);
        if (cp.accent === 'positive') {
          doc.setTextColor(0, 138, 104);
        } else if (isBold) {
          doc.setTextColor(28, 25, 23);
        } else {
          doc.setTextColor(68, 64, 60);
        }
        doc.text(toPdfText(cellVal), cp.x, textY, { align: cp.align });
      });

      y += rowH;
    });

    if (payload.table.truncationNote) {
      const noteText = toPdfText(payload.table.truncationNote);
      const wrapped = doc.splitTextToSize(noteText, contentW - 6) as string[];
      const boxH = Math.max(8.5, wrapped.length * 4 + 3.5);
      if (y + 3 + boxH > headerLayout.maxContentY) {
        const nextPage = addBrandedContinuationPage(doc, {
          reportTitle: toPdfText(payload.reportTitle),
          generatedDate: formattedDate,
          logo,
        });
        y = nextPage.contentStartY;
      } else {
        y += 2.5;
      }
      doc.setFillColor(255, 251, 235);
      doc.setDrawColor(253, 230, 138);
      doc.roundedRect(marginX, y, contentW, boxH, 1.5, 1.5, 'FD');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(146, 64, 14);
      doc.text(wrapped, marginX + 3, y + 4.4);
      y += boxH;
    }
  }

  // 6. Corporate Regulatory Footers & Page Numbers
  renderPdfFooters(doc, {
    disclaimer: `Disclosure: ${toPdfText(payload.disclaimer)}`,
  });

  return doc;
}

export async function downloadAdvancedSummaryPdf(
  payload: AdvancedReportPayload
): Promise<void> {
  const doc = await createAdvancedSummaryPdfDocument(payload);
  doc.save(`${payload.filename}.pdf`);
}
