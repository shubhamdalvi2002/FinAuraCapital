import { CalcType } from './calculatorMath';
import {
  buildHtmlBrandedHeader,
  buildHtmlMinimalFooter,
  formatReportDate,
  getHtmlBrandingStyles,
  loadCompanyLogo,
} from './pdfBranding';
import { computeDualSeriesGeometry, escapeHtml } from './sipSummaryExport';
import { formatCurrencyShort } from './utils';

export interface AdvancedReportColumn {
  header: string;
  align?: 'left' | 'right';
  accent?: 'positive' | 'bold';
}

export interface AdvancedReportPayload {
  id: CalcType;
  filename: string;
  reportTitle: string;
  metaRight?: string;
  assumptions: Array<{ label: string; value: string }>;
  metrics: Array<{ label: string; value: string; highlight?: boolean }>;
  donut?: {
    title: string;
    primaryLabel: string;
    primaryValue: number;
    secondaryLabel: string;
    secondaryValue: number;
    centerLabel: string;
    centerValueText: string;
  };
  trajectory?: {
    title: string;
    seriesALabel: string;
    seriesBLabel: string;
    chartData: Array<{ name: string; seriesA: number; seriesB: number }>;
  };
  table?: {
    title: string;
    columns: AdvancedReportColumn[];
    rows: Array<string[]>;
    truncationNote?: string;
  };
  disclaimer: string;
  generatedAt?: Date;
}

function buildAdvancedDonutSvgMarkup(
  donut: NonNullable<AdvancedReportPayload['donut']>
): string {
  const v1 = Math.max(0, donut.primaryValue);
  const v2 = Math.max(0, donut.secondaryValue);
  const total = v1 + v2;
  const r = 68;
  const cx = 96;
  const cy = 96;
  const circumference = 2 * Math.PI * r;
  const p1 = total > 0 ? v1 / total : 1;
  const d1 = p1 * circumference;
  const d2 = (1 - p1) * circumference;

  return `
    <svg viewBox="0 0 192 192" width="176" height="176" role="img" aria-label="${escapeHtml(donut.title)}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E7E5E4" stroke-width="20" />
      <circle
        cx="${cx}"
        cy="${cy}"
        r="${r}"
        fill="none"
        stroke="#00B386"
        stroke-width="20"
        stroke-dasharray="${d2.toFixed(2)} ${circumference.toFixed(2)}"
        stroke-dashoffset="${(-d1).toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})"
      />
      <circle
        cx="${cx}"
        cy="${cy}"
        r="${r}"
        fill="none"
        stroke="#5367FF"
        stroke-width="20"
        stroke-dasharray="${d1.toFixed(2)} ${circumference.toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})"
      />
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="16" font-weight="700" fill="#1C1917">${escapeHtml(donut.centerValueText)}</text>
      <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" fill="#78716C">${escapeHtml(donut.centerLabel)}</text>
    </svg>
  `;
}

function buildAdvancedTrajectorySvgMarkup(
  trajectory: NonNullable<AdvancedReportPayload['trajectory']>
): string {
  const geo = computeDualSeriesGeometry(trajectory.chartData, 640, 230);
  const gridLines = geo.yTicks
    .map(
      (t) => `
      <line x1="${geo.padLeft}" y1="${t.y.toFixed(1)}" x2="${geo.width - geo.padRight}" y2="${t.y.toFixed(1)}" stroke="#E7E5E4" stroke-dasharray="3 3" />
      <text x="${geo.padLeft - 8}" y="${(t.y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#78716C">${escapeHtml(formatCurrencyShort(t.value))}</text>
    `
    )
    .join('');

  const xLabels = geo.xLabels
    .map(
      (l) => `
      <text x="${l.x}" y="${geo.height - 8}" text-anchor="middle" font-size="10.5" fill="#78716C">${escapeHtml(l.label)}</text>
    `
    )
    .join('');

  return `
    <svg viewBox="0 0 ${geo.width} ${geo.height}" width="100%" height="230" role="img" aria-label="${escapeHtml(trajectory.title)}">
      ${gridLines}
      <path d="${geo.valueAreaPath}" fill="rgba(0, 179, 134, 0.14)" />
      <path d="${geo.investedAreaPath}" fill="rgba(83, 103, 255, 0.14)" />
      <path d="${geo.investedLinePath}" fill="none" stroke="#5367FF" stroke-width="2.2" />
      <path d="${geo.valueLinePath}" fill="none" stroke="#00B386" stroke-width="2.4" />
      ${xLabels}
    </svg>
  `;
}

export function buildAdvancedSummaryHtml(payload: AdvancedReportPayload): string {
  const formattedDate = formatReportDate(payload.generatedAt ?? new Date());

  const assumptionsHtml = payload.assumptions
    .map(
      (a) => `
      <div class="assumption-box">
        <div class="assumption-label">${escapeHtml(a.label)}</div>
        <div class="assumption-val">${escapeHtml(a.value)}</div>
      </div>`
    )
    .join('');

  const metricsHtml = payload.metrics
    .map(
      (m) => `
      <div class="metric-card${m.highlight ? ' highlight' : ''}">
        <div class="metric-label">${escapeHtml(m.label)}</div>
        <div class="metric-value">${escapeHtml(m.value)}</div>
      </div>`
    )
    .join('');

  const chartsSectionHtml =
    payload.donut || payload.trajectory
      ? `
    <section class="charts-grid${!payload.donut || !payload.trajectory ? ' single-col' : ''}">
      ${
        payload.donut
          ? `
      <div class="chart-box">
        <h3 class="chart-heading">${escapeHtml(payload.donut.title)}</h3>
        <div class="donut-wrap">
          ${buildAdvancedDonutSvgMarkup(payload.donut)}
          <div class="legend">
            <span class="legend-item"><span class="dot dot-primary"></span>${escapeHtml(payload.donut.primaryLabel)}</span>
            <span class="legend-item"><span class="dot dot-secondary"></span>${escapeHtml(payload.donut.secondaryLabel)}</span>
          </div>
        </div>
      </div>`
          : ''
      }
      ${
        payload.trajectory && payload.trajectory.chartData.length > 0
          ? `
      <div class="chart-box">
        <h3 class="chart-heading">${escapeHtml(payload.trajectory.title)}</h3>
        ${buildAdvancedTrajectorySvgMarkup(payload.trajectory)}
        <div class="legend">
          <span class="legend-item"><span class="dot dot-primary"></span>${escapeHtml(payload.trajectory.seriesALabel)}</span>
          <span class="legend-item"><span class="dot dot-secondary"></span>${escapeHtml(payload.trajectory.seriesBLabel)}</span>
        </div>
      </div>`
          : ''
      }
    </section>`
      : '';

  const tableNotes: string[] = [];
  if (payload.table && payload.table.rows.length > 40) {
    tableNotes.push(
      `Preview capped at 40 of ${payload.table.rows.length} rows. Download the PDF export to view the full multi-page schedule.`
    );
  }
  if (payload.table?.truncationNote) {
    tableNotes.push(payload.table.truncationNote);
  }

  const tableSectionHtml =
    payload.table && payload.table.rows.length > 0
      ? `
    <section>
      <h2 class="section-title">${escapeHtml(payload.table.title)}</h2>
      <table>
        <thead>
          <tr>
            ${payload.table.columns
              .map(
                (col) =>
                  `<th${col.align === 'right' ? ' class="num"' : ''}>${escapeHtml(col.header)}</th>`
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${payload.table.rows
            .slice(0, 40)
            .map(
              (row) => `
            <tr>
              ${row
                .map((cell, idx) => {
                  const col = payload.table!.columns[idx];
                  const classes = [
                    col?.align === 'right' ? 'num' : '',
                    col?.accent === 'positive' ? 'pos' : '',
                    col?.accent === 'bold' ? 'bold' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');
                  return `<td${classes ? ` class="${classes}"` : ''}>${escapeHtml(cell)}</td>`;
                })
                .join('')}
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
      ${
        tableNotes.length > 0
          ? `<div class="table-note">${tableNotes.map((n) => escapeHtml(n)).join(' ')}</div>`
          : ''
      }
    </section>`
      : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FinAura Capital — ${escapeHtml(payload.reportTitle)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 32px 16px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: #F5F5F4;
      color: #1C1917;
      -webkit-font-smoothing: antialiased;
    }
    .toolbar {
      max-width: 920px;
      margin: 0 auto 16px auto;
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }
    .print-btn {
      background: #0F2342;
      color: #FFFFFF;
      border: 1px solid #C9A84C;
      border-radius: 8px;
      padding: 10px 18px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .print-btn:hover { background: #1E3A5F; }
    .sheet {
      max-width: 920px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 36px;
    }
    ${getHtmlBrandingStyles()}
    .section-title {
      font-size: 12.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #0F2342;
      margin: 0 0 12px 0;
    }
    .assumptions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 12px;
      margin-bottom: 24px;
    }
    .assumption-box {
      background: #FAFAF9;
      border: 1px solid #E7E5E4;
      border-radius: 10px;
      padding: 12px 14px;
    }
    .assumption-label { font-size: 11px; color: #78716C; margin-bottom: 4px; }
    .assumption-val { font-size: 13.5px; font-weight: 600; color: #1C1917; font-variant-numeric: tabular-nums; }
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 14px;
      margin-bottom: 28px;
    }
    .metric-card {
      border: 1px solid #E7E5E4;
      border-radius: 12px;
      padding: 16px;
      background: #FFFFFF;
    }
    .metric-card.highlight {
      background: #EBF9F5;
      border-color: #A7F3D0;
    }
    .metric-label { font-size: 12px; color: #57534E; margin-bottom: 6px; }
    .metric-value { font-size: 19px; font-weight: 700; color: #1C1917; font-variant-numeric: tabular-nums; }
    .metric-card.highlight .metric-value { color: #007A5C; }
    .charts-grid {
      display: grid;
      grid-template-columns: 240px 1fr;
      gap: 20px;
      margin-bottom: 28px;
      break-inside: avoid;
    }
    .charts-grid.single-col {
      grid-template-columns: 1fr;
    }
    .chart-box {
      border: 1px solid #E7E5E4;
      border-radius: 12px;
      padding: 18px;
      background: #FAFAF9;
    }
    .chart-heading { font-size: 14px; font-weight: 600; color: #1C1917; margin: 0 0 10px 0; }
    .donut-wrap { display: flex; flex-direction: column; align-items: center; }
    .legend {
      display: flex;
      justify-content: center;
      gap: 16px;
      margin-top: 10px;
      font-size: 12px;
      color: #57534E;
    }
    .legend-item { display: inline-flex; align-items: center; gap: 6px; }
    .dot { width: 10px; height: 6px; border-radius: 2px; display: inline-block; }
    .dot-primary { background: #5367FF; }
    .dot-secondary { background: #00B386; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12.5px;
      margin-bottom: 24px;
    }
    th, td {
      padding: 8px 11px;
      border-bottom: 1px solid #E7E5E4;
      text-align: left;
    }
    th {
      background: #F4F6FA;
      font-size: 11.5px;
      font-weight: 700;
      color: #0F2342;
    }
    th.num, td.num { text-align: right; font-variant-numeric: tabular-nums; }
    td.pos { color: #008A68; font-weight: 500; }
    td.bold { font-weight: 700; color: #1C1917; }
    .table-note {
      margin: -14px 0 22px 0;
      padding: 10px 14px;
      border-radius: 8px;
      background: #FFFBEB;
      border: 1px solid #FDE68A;
      color: #92400E;
      font-size: 11.5px;
      line-height: 1.5;
    }
    @media (max-width: 720px) {
      .sheet { padding: 20px; }
      .charts-grid { grid-template-columns: 1fr; }
    }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .toolbar { display: none; }
      .sheet { border: none; border-radius: 0; padding: 0; max-width: 100%; }
      .section-title { font-size: 11px; margin-bottom: 6px; }
      .assumptions-grid { gap: 8px; margin-bottom: 12px; }
      .assumption-box { padding: 7px 10px; }
      .assumption-val { font-size: 12px; }
      .metrics-grid { gap: 8px; margin-bottom: 14px; }
      .metric-card { padding: 9px 12px; }
      .metric-value { font-size: 15px; }
      .charts-grid { gap: 12px; margin-bottom: 14px; }
      .chart-box { padding: 10px 12px; }
      .chart-heading { font-size: 12px; margin-bottom: 6px; }
      table { font-size: 10.5px; margin-bottom: 12px; }
      th, td { padding: 4px 7px; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button type="button" class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <main class="sheet">
    ${buildHtmlBrandedHeader({
      reportTitle: payload.reportTitle,
      formattedDate,
    })}

    <section>
      <h2 class="section-title">Input Assumptions</h2>
      <div class="assumptions-grid">
        ${assumptionsHtml}
      </div>
    </section>

    <section>
      <h2 class="section-title">Projected Summary</h2>
      <div class="metrics-grid">
        ${metricsHtml}
      </div>
    </section>

    ${chartsSectionHtml}

    ${tableSectionHtml}

    ${buildHtmlMinimalFooter(
      `<strong>Disclosure:</strong> ${escapeHtml(payload.disclaimer)}`
    )}
  </main>
</body>
</html>`;
}

export async function downloadAdvancedSummarySheet(
  payload: AdvancedReportPayload
): Promise<void> {
  await loadCompanyLogo();
  const html = buildAdvancedSummaryHtml(payload);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${payload.filename}.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
