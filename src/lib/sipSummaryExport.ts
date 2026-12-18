import { SIPScheduleRow, SIPStepUpType, SIPTiming } from './calculatorMath';
import { formatCurrency, formatCurrencyShort } from './utils';
import {
  buildHtmlBrandedHeader,
  buildHtmlMinimalFooter,
  formatReportDate,
  getHtmlBrandingStyles,
  loadCompanyLogo,
} from './pdfBranding';

export interface SipComparisonSummaryData {
  flatTotalInvested: number;
  flatEstimatedReturns: number;
  flatFutureValue: number;
  additionalInvestedFromStepUp: number;
  additionalGainFromStepUp: number;
  additionalCorpusFromStepUp: number;
  chartData: Array<{ name: string; 'Standard SIP': number; 'Step-up SIP': number }>;
  flatSchedule: SIPScheduleRow[];
}

export interface SipSummaryExportPayload {
  monthlyAmount: number;
  annualRate: number;
  years: number;
  timing: SIPTiming;
  stepUpEnabled: boolean;
  stepUpType: SIPStepUpType;
  stepUpPct: number;
  stepUpAmount: number;
  totalInvested: number;
  estimatedReturns: number;
  futureValue: number;
  finalMonthlySip: number;
  chartType: 'area' | 'line';
  chartData: Array<{ name: string; Invested: number; Value: number }>;
  schedule: SIPScheduleRow[];
  generatedAt?: Date;
  comparison?: SipComparisonSummaryData;
}

export interface TrajectoryGeometry {
  width: number;
  height: number;
  padLeft: number;
  padRight: number;
  padTop: number;
  padBottom: number;
  yTicks: Array<{ value: number; y: number; label: string }>;
  xLabels: Array<{ index: number; x: number; label: string }>;
  investedPoints: Array<{ x: number; y: number }>;
  valuePoints: Array<{ x: number; y: number }>;
  investedLinePath: string;
  valueLinePath: string;
  investedAreaPath: string;
  valueAreaPath: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function computeDualSeriesGeometry(
  chartData: Array<{ name: string; seriesA: number; seriesB: number }>,
  width = 640,
  height = 240
): TrajectoryGeometry {
  const padLeft = 56;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 30;
  const plotW = Math.max(10, width - padLeft - padRight);
  const plotH = Math.max(10, height - padTop - padBottom);

  if (chartData.length === 0) {
    return {
      width,
      height,
      padLeft,
      padRight,
      padTop,
      padBottom,
      yTicks: [],
      xLabels: [],
      investedPoints: [],
      valuePoints: [],
      investedLinePath: '',
      valueLinePath: '',
      investedAreaPath: '',
      valueAreaPath: '',
    };
  }

  const maxRaw = chartData.reduce(
    (acc, d) => Math.max(acc, d.seriesA, d.seriesB),
    0
  );
  const yMax = maxRaw > 0 ? maxRaw * 1.08 : 100;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((frac) => {
    const val = yMax * frac;
    const y = padTop + plotH - frac * plotH;
    return {
      value: val,
      y,
      label: formatCurrencyShort(val),
    };
  });

  const count = chartData.length;
  const xFor = (idx: number) =>
    count === 1 ? padLeft + plotW / 2 : padLeft + (idx / (count - 1)) * plotW;
  const yFor = (val: number) =>
    padTop + plotH - (Math.max(0, val) / yMax) * plotH;

  const investedPoints = chartData.map((d, i) => ({
    x: Number(xFor(i).toFixed(1)),
    y: Number(yFor(d.seriesA).toFixed(1)),
  }));
  const valuePoints = chartData.map((d, i) => ({
    x: Number(xFor(i).toFixed(1)),
    y: Number(yFor(d.seriesB).toFixed(1)),
  }));

  const buildPath = (pts: Array<{ x: number; y: number }>) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  const baselineY = Number((padTop + plotH).toFixed(1));
  const buildArea = (pts: Array<{ x: number; y: number }>) => {
    if (pts.length === 0) return '';
    return `${buildPath(pts)} L ${pts[pts.length - 1].x} ${baselineY} L ${pts[0].x} ${baselineY} Z`;
  };

  const maxXLabels = 6;
  const step = Math.max(1, Math.ceil((count - 1) / (maxXLabels - 1)));
  const labelIndices = new Set<number>();
  for (let i = 0; i < count; i += step) labelIndices.add(i);
  labelIndices.add(count - 1);

  const xLabels = Array.from(labelIndices)
    .sort((a, b) => a - b)
    .map((idx) => ({
      index: idx,
      x: Number(xFor(idx).toFixed(1)),
      label: chartData[idx].name,
    }));

  return {
    width,
    height,
    padLeft,
    padRight,
    padTop,
    padBottom,
    yTicks,
    xLabels,
    investedPoints,
    valuePoints,
    investedLinePath: buildPath(investedPoints),
    valueLinePath: buildPath(valuePoints),
    investedAreaPath: buildArea(investedPoints),
    valueAreaPath: buildArea(valuePoints),
  };
}

export function computeTrajectoryGeometry(
  chartData: Array<{ name: string; Invested: number; Value: number }>,
  width = 640,
  height = 240
): TrajectoryGeometry {
  return computeDualSeriesGeometry(
    chartData.map((d) => ({ name: d.name, seriesA: d.Invested, seriesB: d.Value })),
    width,
    height
  );
}

export function getStepUpLabel(payload: SipSummaryExportPayload): string {
  if (!payload.stepUpEnabled) return 'None (Fixed SIP)';
  if (payload.stepUpType === 'amount') {
    return `+${formatCurrency(payload.stepUpAmount)} / year`;
  }
  return `${payload.stepUpPct}% / year`;
}

function buildDonutSvgMarkup(payload: SipSummaryExportPayload): string {
  const invested = Math.max(0, payload.totalInvested);
  const returns = Math.max(0, payload.estimatedReturns);
  const total = invested + returns;
  const r = 68;
  const cx = 96;
  const cy = 96;
  const circumference = 2 * Math.PI * r;
  const investedPct = total > 0 ? invested / total : 1;
  const investedDash = investedPct * circumference;
  const returnsDash = (1 - investedPct) * circumference;

  return `
    <svg viewBox="0 0 192 192" width="176" height="176" role="img" aria-label="Invested vs Estimated Returns Breakdown">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E7E5E4" stroke-width="20" />
      <circle
        cx="${cx}"
        cy="${cy}"
        r="${r}"
        fill="none"
        stroke="#00B386"
        stroke-width="20"
        stroke-dasharray="${returnsDash.toFixed(2)} ${circumference.toFixed(2)}"
        stroke-dashoffset="${(-investedDash).toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})"
      />
      <circle
        cx="${cx}"
        cy="${cy}"
        r="${r}"
        fill="none"
        stroke="#5367FF"
        stroke-width="20"
        stroke-dasharray="${investedDash.toFixed(2)} ${circumference.toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})"
      />
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="16" font-weight="700" fill="#1C1917">${escapeHtml(formatCurrencyShort(payload.futureValue))}</text>
      <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" fill="#78716C">Total value</text>
    </svg>
  `;
}

function buildTrajectorySvgMarkup(payload: SipSummaryExportPayload): string {
  const geo = payload.comparison
    ? computeDualSeriesGeometry(
        payload.comparison.chartData.map((d) => ({
          name: d.name,
          seriesA: d['Standard SIP'],
          seriesB: d['Step-up SIP'],
        })),
        640,
        230
      )
    : computeTrajectoryGeometry(payload.chartData, 640, 230);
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
    <svg viewBox="0 0 ${geo.width} ${geo.height}" width="100%" height="230" role="img" aria-label="${
      payload.comparison ? 'Standard vs Step-up SIP Trajectory Chart' : 'SIP Growth Trajectory Chart'
    }">
      ${gridLines}
      ${areas}
      <path d="${geo.investedLinePath}" fill="none" stroke="#5367FF" stroke-width="2.2" />
      <path d="${geo.valueLinePath}" fill="none" stroke="#00B386" stroke-width="2.4" />
      ${dots}
      ${xLabels}
    </svg>
  `;
}

export function buildSipSummaryHtml(payload: SipSummaryExportPayload): string {
  const formattedDate = formatReportDate(payload.generatedAt ?? new Date());
  const stepUpLabel = getStepUpLabel(payload);
  const timingLabel = payload.timing === 'beginning' ? 'Start of Month' : 'End of Month';
  const cmp = payload.comparison;
  const reportTitle = cmp
    ? 'Step-up SIP Comparison Summary Sheet'
    : 'SIP Projection Summary Sheet';

  const scheduleRowsHtml = cmp
    ? payload.schedule
        .map((row, idx) => {
          const flatRow = cmp.flatSchedule[idx];
          const flatInvested = flatRow?.invested ?? 0;
          const flatValue = flatRow?.value ?? 0;
          const corpusDiff = Math.max(0, row.value - flatValue);
          return `
      <tr>
        <td>${escapeHtml(row.period)}</td>
        <td class="num">${escapeHtml(formatCurrency(row.monthlySip))}</td>
        <td class="num">${escapeHtml(formatCurrency(flatInvested))}</td>
        <td class="num">${escapeHtml(formatCurrency(flatValue))}</td>
        <td class="num">${escapeHtml(formatCurrency(row.invested))}</td>
        <td class="num bold">${escapeHtml(formatCurrency(row.value))}</td>
        <td class="num pos">+${escapeHtml(formatCurrency(corpusDiff))}</td>
      </tr>
    `;
        })
        .join('')
    : payload.schedule
        .map(
          (row) => `
      <tr>
        <td>${escapeHtml(row.period)}</td>
        <td class="num">${escapeHtml(formatCurrency(row.monthlySip))}</td>
        <td class="num">${escapeHtml(formatCurrency(row.invested))}</td>
        <td class="num pos">${escapeHtml(formatCurrency(row.returns))}</td>
        <td class="num bold">${escapeHtml(formatCurrency(row.value))}</td>
      </tr>
    `
        )
        .join('');

  const finalSipCardHtml = payload.stepUpEnabled
    ? `
      <div class="metric-card">
        <div class="metric-label">Final Monthly SIP (Yr ${payload.years})</div>
        <div class="metric-value">${escapeHtml(formatCurrency(payload.finalMonthlySip))}</div>
      </div>
    `
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FinAura Capital — ${escapeHtml(reportTitle)}</title>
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
    .metric-value { font-size: 20px; font-weight: 700; color: #1C1917; font-variant-numeric: tabular-nums; }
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
      background: #F4F6FA;
      font-size: 11.5px;
      font-weight: 700;
      color: #0F2342;
    }
    th.num, td.num { text-align: right; font-variant-numeric: tabular-nums; }
    td.pos { color: #008A68; font-weight: 500; }
    td.bold { font-weight: 700; color: #1C1917; }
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
      table { font-size: 11px; margin-bottom: 12px; }
      th, td { padding: 4.5px 8px; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button type="button" class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <main class="sheet">
    ${buildHtmlBrandedHeader({
      reportTitle,
      formattedDate,
    })}

    <section>
      <h2 class="section-title">Input Assumptions</h2>
      <div class="assumptions-grid">
        <div class="assumption-box">
          <div class="assumption-label">Starting Monthly SIP</div>
          <div class="assumption-val">${escapeHtml(formatCurrency(payload.monthlyAmount))}</div>
        </div>
        <div class="assumption-box">
          <div class="assumption-label">Expected Return (p.a.)</div>
          <div class="assumption-val">${escapeHtml(payload.annualRate.toFixed(1))}%</div>
        </div>
        <div class="assumption-box">
          <div class="assumption-label">Time Period</div>
          <div class="assumption-val">${payload.years} ${payload.years === 1 ? 'Year' : 'Years'}</div>
        </div>
        <div class="assumption-box">
          <div class="assumption-label">Contribution Timing</div>
          <div class="assumption-val">${escapeHtml(timingLabel)}</div>
        </div>
        <div class="assumption-box">
          <div class="assumption-label">Annual Step-Up / Top-Up</div>
          <div class="assumption-val">${escapeHtml(stepUpLabel)}</div>
        </div>
      </div>
    </section>

    <section>
      <h2 class="section-title">${cmp ? 'Standard SIP vs Step-up SIP Comparison' : 'Projected Summary'}</h2>
      ${
        cmp
          ? `
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-label">Standard SIP Invested</div>
          <div class="metric-value">${escapeHtml(formatCurrency(cmp.flatTotalInvested))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Standard SIP Corpus</div>
          <div class="metric-value">${escapeHtml(formatCurrency(cmp.flatFutureValue))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Step-up SIP Invested</div>
          <div class="metric-value">${escapeHtml(formatCurrency(payload.totalInvested))}</div>
        </div>
        <div class="metric-card highlight">
          <div class="metric-label">Step-up SIP Corpus</div>
          <div class="metric-value">${escapeHtml(formatCurrency(payload.futureValue))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Additional Invested Capital</div>
          <div class="metric-value">+${escapeHtml(formatCurrency(cmp.additionalInvestedFromStepUp))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Additional Estimated Gains</div>
          <div class="metric-value">+${escapeHtml(formatCurrency(cmp.additionalGainFromStepUp))}</div>
        </div>
        <div class="metric-card highlight">
          <div class="metric-label">Difference in Final Corpus</div>
          <div class="metric-value">+${escapeHtml(formatCurrency(cmp.additionalCorpusFromStepUp))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Final Monthly SIP (Yr ${payload.years})</div>
          <div class="metric-value">${escapeHtml(formatCurrency(payload.finalMonthlySip))}</div>
        </div>
      </div>`
          : `
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-label">Total Invested Amount</div>
          <div class="metric-value">${escapeHtml(formatCurrency(payload.totalInvested))}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Estimated Returns</div>
          <div class="metric-value">${escapeHtml(formatCurrency(payload.estimatedReturns))}</div>
        </div>
        ${finalSipCardHtml}
        <div class="metric-card highlight">
          <div class="metric-label">Projected Total Value</div>
          <div class="metric-value">${escapeHtml(formatCurrency(payload.futureValue))}</div>
        </div>
      </div>`
      }
    </section>

    <section class="charts-grid">
      <div class="chart-box">
        <h3 class="chart-heading">${cmp ? 'Step-up Portfolio Split' : 'Portfolio Split'}</h3>
        <div class="donut-wrap">
          ${buildDonutSvgMarkup(payload)}
          <div class="legend">
            <span class="legend-item"><span class="dot dot-primary"></span>Invested</span>
            <span class="legend-item"><span class="dot dot-secondary"></span>Est. returns</span>
          </div>
        </div>
      </div>
      <div class="chart-box">
        <h3 class="chart-heading">${
          cmp
            ? 'Standard SIP vs Step-up SIP Trajectory'
            : `SIP Growth Trajectory (${escapeHtml(stepUpLabel)})`
        }</h3>
        ${buildTrajectorySvgMarkup(payload)}
        <div class="legend">
          <span class="legend-item"><span class="dot dot-primary"></span>${cmp ? 'Standard SIP' : 'Invested'}</span>
          <span class="legend-item"><span class="dot dot-secondary"></span>${cmp ? 'Step-up SIP' : 'Value'}</span>
        </div>
      </div>
    </section>

    <section>
      <h2 class="section-title">${
        cmp
          ? `${payload.years <= 2 ? 'Monthly' : 'Year-by-Year'} Standard vs Step-up SIP Schedule`
          : `${payload.years <= 2 ? 'Monthly' : 'Year-by-Year'} Projection Schedule`
      }</h2>
      <table>
        <thead>
          ${
            cmp
              ? `
          <tr>
            <th>Period</th>
            <th class="num">Monthly SIP</th>
            <th class="num">Std SIP Invested</th>
            <th class="num">Std SIP Value</th>
            <th class="num">Step-up Invested</th>
            <th class="num">Step-up Value</th>
            <th class="num">Corpus Diff</th>
          </tr>`
              : `
          <tr>
            <th>Period</th>
            <th class="num">Monthly SIP</th>
            <th class="num">Cumulative Invested</th>
            <th class="num">Est. Returns</th>
            <th class="num">Projected Value</th>
          </tr>`
          }
        </thead>
        <tbody>
          ${scheduleRowsHtml}
        </tbody>
      </table>
    </section>

    ${buildHtmlMinimalFooter(
      '<strong>Disclosure:</strong> Mutual fund investments are subject to market risks, read all scheme-related documents carefully. Figures shown above are mathematical illustrations based on assumed compounding rates and do not indicate or guarantee future scheme performance. Not personalized investment advice or a certified financial plan.'
    )}
  </main>
</body>
</html>`;
}

export async function downloadSipSummarySheet(
  payload: SipSummaryExportPayload
): Promise<void> {
  await loadCompanyLogo();
  const html = buildSipSummaryHtml(payload);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = payload.comparison
    ? `FinAura-StepUp-SIP-Comparison-${payload.years}Yr.html`
    : `FinAura-SIP-Summary-${payload.years}Yr.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
