import { SWPScheduleRow } from './calculatorMath';
import { SITE_CONFIG } from '../config/site';
import {
  TrajectoryGeometry,
  computeDualSeriesGeometry,
  escapeHtml,
} from './sipSummaryExport';
import { formatCurrency, formatCurrencyShort } from './utils';

export interface SwpSummaryExportPayload {
  corpus: number;
  monthlyWithdrawal: number;
  annualRate: number;
  remainingBalance: number;
  totalWithdrawn: number;
  monthsActive: number;
  durationDisplay: string;
  isSustainableIndefinitely: boolean;
  reachedMaxHorizon: boolean;
  chartType: 'area' | 'line';
  chartData: Array<{ name: string; Balance: number; Withdrawn: number }>;
  schedule: SWPScheduleRow[];
  generatedAt?: Date;
}

export function computeSwpTrajectoryGeometry(
  chartData: Array<{ name: string; Balance: number; Withdrawn: number }>,
  width = 640,
  height = 240
): TrajectoryGeometry {
  return computeDualSeriesGeometry(
    chartData.map((d) => ({ name: d.name, seriesA: d.Withdrawn, seriesB: d.Balance })),
    width,
    height
  );
}

function buildSwpDonutSvgMarkup(payload: SwpSummaryExportPayload): string {
  const withdrawn = Math.max(0, payload.totalWithdrawn);
  const balance = Math.max(0, payload.remainingBalance);
  const total = withdrawn + balance;
  const r = 68;
  const cx = 96;
  const cy = 96;
  const circumference = 2 * Math.PI * r;
  const withdrawnPct = total > 0 ? withdrawn / total : 0;
  const withdrawnDash = withdrawnPct * circumference;
  const balanceDash = (1 - withdrawnPct) * circumference;

  return `
    <svg viewBox="0 0 192 192" width="176" height="176" role="img" aria-label="Total Withdrawn vs Final Value Breakdown">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E7E5E4" stroke-width="20" />
      <circle
        cx="${cx}"
        cy="${cy}"
        r="${r}"
        fill="none"
        stroke="#00B386"
        stroke-width="20"
        stroke-dasharray="${balanceDash.toFixed(2)} ${circumference.toFixed(2)}"
        stroke-dashoffset="${(-withdrawnDash).toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})"
      />
      <circle
        cx="${cx}"
        cy="${cy}"
        r="${r}"
        fill="none"
        stroke="#5367FF"
        stroke-width="20"
        stroke-dasharray="${withdrawnDash.toFixed(2)} ${circumference.toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})"
      />
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="16" font-weight="700" fill="#1C1917">${escapeHtml(formatCurrencyShort(payload.remainingBalance))}</text>
      <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" fill="#78716C">Final value</text>
    </svg>
  `;
}

function buildSwpTrajectorySvgMarkup(payload: SwpSummaryExportPayload): string {
  const geo = computeSwpTrajectoryGeometry(payload.chartData, 640, 230);
  const gridLines = geo.yTicks
    .map(
      (t) => `
      <line x1="${geo.padLeft}" y1="${t.y.toFixed(1)}" x2="${geo.width - geo.padRight}" y2="${t.y.toFixed(1)}" stroke="#E7E5E4" stroke-dasharray="3 3" />
      <text x="${geo.padLeft - 8}" y="${(t.y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#78716C">${escapeHtml(t.label)}</text>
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

  const areas =
    payload.chartType === 'area'
      ? `
        <path d="${geo.valueAreaPath}" fill="rgba(0, 179, 134, 0.14)" />
        <path d="${geo.investedAreaPath}" fill="rgba(83, 103, 255, 0.14)" />
      `
      : '';

  const dots =
    payload.chartType === 'line'
      ? `
        ${geo.valuePoints.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="2.5" fill="#00B386" />`).join('')}
        ${geo.investedPoints.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="2.5" fill="#5367FF" />`).join('')}
      `
      : '';

  return `
    <svg viewBox="0 0 ${geo.width} ${geo.height}" width="100%" height="230" role="img" aria-label="SWP Corpus Sustainability Chart">
      ${gridLines}
      ${areas}
      <path d="${geo.investedLinePath}" fill="none" stroke="#5367FF" stroke-width="2.2" />
      <path d="${geo.valueLinePath}" fill="none" stroke="#00B386" stroke-width="2.4" />
      ${dots}
      ${xLabels}
    </svg>
  `;
}

export function buildSwpSummaryHtml(payload: SwpSummaryExportPayload): string {
  const dateObj = payload.generatedAt ?? new Date();
  const formattedDate = dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const scheduleRowsHtml = payload.schedule
    .map(
      (row) => `
      <tr>
        <td>${escapeHtml(row.period)}</td>
        <td class="num">${escapeHtml(formatCurrency(row.periodWithdrawn))}</td>
        <td class="num">${escapeHtml(formatCurrency(row.cumulativeWithdrawn))}</td>
        <td class="num bold">${escapeHtml(formatCurrency(row.remainingBalance))}</td>
      </tr>
    `
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FinAura Capital — SWP Sustainability Summary Sheet</title>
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
      background: #00B386;
      color: #FFFFFF;
      border: none;
      border-radius: 8px;
      padding: 10px 18px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .print-btn:hover { background: #009E75; }
    .sheet {
      max-width: 920px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid #E7E5E4;
      border-radius: 16px;
      padding: 36px;
    }
    .header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      padding-bottom: 20px;
      border-bottom: 1px solid #E7E5E4;
      margin-bottom: 24px;
    }
    .brand { font-size: 20px; font-weight: 700; color: #1C1917; margin: 0 0 4px 0; }
    .creds { font-size: 12px; color: #57534E; margin: 0; }
    .report-meta { text-align: right; }
    .report-title { font-size: 15px; font-weight: 700; color: #009E75; margin: 0 0 4px 0; }
    .report-date { font-size: 12px; color: #78716C; margin: 0; }
    .section-title {
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #57534E;
      margin: 0 0 12px 0;
    }
    .assumptions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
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
    .assumption-val { font-size: 14px; font-weight: 600; color: #1C1917; font-variant-numeric: tabular-nums; }
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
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
      padding: 9px 12px;
      border-bottom: 1px solid #E7E5E4;
      text-align: left;
    }
    th {
      background: #FAFAF9;
      font-size: 11.5px;
      font-weight: 600;
      color: #57534E;
    }
    th.num, td.num { text-align: right; font-variant-numeric: tabular-nums; }
    td.bold { font-weight: 700; color: #1C1917; }
    .disclaimer {
      padding-top: 16px;
      border-top: 1px solid #E7E5E4;
      font-size: 11px;
      line-height: 1.55;
      color: #78716C;
    }
    @media (max-width: 720px) {
      .sheet { padding: 20px; }
      .charts-grid { grid-template-columns: 1fr; }
      .report-meta { text-align: left; }
    }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .toolbar { display: none; }
      .sheet { border: none; border-radius: 0; padding: 12px 0; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button type="button" class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <main class="sheet">
    <header class="header">
      <div>
        <h1 class="brand">${escapeHtml(SITE_CONFIG.brandName)}</h1>
        <p class="creds">AMFI Registered Mutual Fund Distributor (ARN-353581) &middot; NISM Series V-A Certified &middot; NJ Wealth Partner</p>
      </div>
      <div class="report-meta">
        <p class="report-title">SWP Sustainability Summary Sheet</p>
        <p class="report-date">Generated on ${escapeHtml(formattedDate)}</p>
      </div>
    </header>

    <section>
      <h2 class="section-title">Input Assumptions</h2>
      <div class="assumptions-grid">
        <div class="assumption-box">
          <div class="assumption-label">Total Investment</div>
          <div class="assumption-val">${escapeHtml(formatCurrency(payload.corpus))}</div>
        </div>
        <div class="assumption-box">
          <div class="assumption-label">Monthly Withdrawal</div>
          <div class="assumption-val">${escapeHtml(formatCurrency(payload.monthlyWithdrawal))}</div>
        </div>
        <div class="assumption-box">
          <div class="assumption-label">Expected Return (p.a.)</div>
          <div class="assumption-val">${escapeHtml(payload.annualRate.toFixed(1))}%</div>
        </div>
        <div class="assumption-box">
          <div class="assumption-label">Payout Horizon</div>
          <div class="assumption-val">${escapeHtml(payload.durationDisplay)}</div>
        </div>
      </div>
    </section>

    <section>
      <h2 class="section-title">Projected Summary</h2>
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-label">Total Investment</div>
          <div class="metric-value">${escapeHtml(formatCurrency(payload.corpus))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Total Withdrawn</div>
          <div class="metric-value">${escapeHtml(formatCurrency(payload.totalWithdrawn))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Active Payout Duration</div>
          <div class="metric-value">${escapeHtml(payload.durationDisplay)}</div>
        </div>
        <div class="metric-card highlight">
          <div class="metric-label">Projected Final Value</div>
          <div class="metric-value">${escapeHtml(formatCurrency(payload.remainingBalance))}</div>
        </div>
      </div>
    </section>

    <section class="charts-grid">
      <div class="chart-box">
        <h3 class="chart-heading">Payout vs Final Corpus</h3>
        <div class="donut-wrap">
          ${buildSwpDonutSvgMarkup(payload)}
          <div class="legend">
            <span class="legend-item"><span class="dot dot-primary"></span>Total withdrawn</span>
            <span class="legend-item"><span class="dot dot-secondary"></span>Final value</span>
          </div>
        </div>
      </div>
      <div class="chart-box">
        <h3 class="chart-heading">SWP Corpus Sustainability</h3>
        ${buildSwpTrajectorySvgMarkup(payload)}
        <div class="legend">
          <span class="legend-item"><span class="dot dot-secondary"></span>Balance</span>
          <span class="legend-item"><span class="dot dot-primary"></span>Withdrawn</span>
        </div>
      </div>
    </section>

    <section>
      <h2 class="section-title">Withdrawal &amp; Balance Schedule</h2>
      <table>
        <thead>
          <tr>
            <th>Period</th>
            <th class="num">Period Withdrawal</th>
            <th class="num">Cumulative Withdrawn</th>
            <th class="num">Remaining Balance</th>
          </tr>
        </thead>
        <tbody>
          ${scheduleRowsHtml}
        </tbody>
      </table>
    </section>

    <footer class="disclaimer">
      <strong>Disclosure:</strong> Mutual fund investments are subject to market risks, read all scheme-related documents carefully. Figures shown above are mathematical illustrations up to a 50-year simulation cap and do not indicate or guarantee future scheme performance. ${escapeHtml(SITE_CONFIG.siteUrl)}
    </footer>
  </main>
</body>
</html>`;
}

export function downloadSwpSummarySheet(payload: SwpSummaryExportPayload): void {
  const html = buildSwpSummaryHtml(payload);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'FinAura-SWP-Summary-Sheet.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
