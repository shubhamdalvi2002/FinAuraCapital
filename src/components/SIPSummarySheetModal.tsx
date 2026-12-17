import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Download, Printer, X } from 'lucide-react';
import { formatCurrency, formatCurrencyShort } from '../lib/utils';
import {
  SipSummaryExportPayload,
  computeDualSeriesGeometry,
  computeTrajectoryGeometry,
  downloadSipSummarySheet,
  getStepUpLabel,
} from '../lib/sipSummaryExport';
import { downloadSipSummaryPdf } from '../lib/sipPdfExport';
import { REPORT_BRAND_INFO, formatReportDate, loadCompanyLogo } from '../lib/pdfBranding';
import { ReportHeaderPreview } from './ReportHeaderPreview';

interface SIPSummarySheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  payload: SipSummaryExportPayload;
}

export const SIPSummarySheetModal: React.FC<SIPSummarySheetModalProps> = ({
  isOpen,
  onClose,
  payload,
}) => {
  const [downloadedHtml, setDownloadedHtml] = useState(false);
  const [downloadedPdf, setDownloadedPdf] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    void loadCompanyLogo();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const stepUpLabel = getStepUpLabel(payload);
  const timingLabel = payload.timing === 'beginning' ? 'Start of Month' : 'End of Month';
  const generatedDate = formatReportDate(payload.generatedAt ?? new Date());

  const invested = Math.max(0, payload.totalInvested);
  const returns = Math.max(0, payload.estimatedReturns);
  const total = invested + returns;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const investedPct = total > 0 ? invested / total : 1;
  const investedDash = investedPct * circumference;
  const returnsDash = (1 - investedPct) * circumference;

  const cmp = payload.comparison;
  const reportTitle = cmp
    ? 'Step-up SIP Comparison Summary Sheet'
    : 'SIP Projection Summary Sheet';

  const geo = cmp
    ? computeDualSeriesGeometry(
        cmp.chartData.map((d) => ({
          name: d.name,
          seriesA: d['Standard SIP'],
          seriesB: d['Step-up SIP'],
        })),
        640,
        230
      )
    : computeTrajectoryGeometry(payload.chartData, 640, 230);

  const handleDownloadHtml = async () => {
    await downloadSipSummarySheet(payload);
    setDownloadedHtml(true);
    setTimeout(() => setDownloadedHtml(false), 2000);
  };

  const handleDownloadPdf = async () => {
    if (generatingPdf) return;
    setGeneratingPdf(true);
    try {
      await downloadSipSummaryPdf(payload);
      setDownloadedPdf(true);
      setTimeout(() => setDownloadedPdf(false), 2000);
    } finally {
      setGeneratingPdf(false);
    }
  };

  return createPortal(
    <div
      id="sip-export-portal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sip-export-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 flex items-start justify-center"
    >
      <div className="w-full max-w-4xl my-auto">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-3 bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-3 shadow-lg">
          <div>
            <h2
              id="sip-export-title"
              className="text-sm font-semibold text-stone-900 dark:text-white"
            >
              {cmp ? 'Formatted Step-up SIP Comparison Sheet' : 'Formatted SIP Summary Sheet'}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Download directly as a PDF, save as an HTML report, or print.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={generatingPdf}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#00B386] hover:bg-[#009E75] disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {downloadedPdf ? <Check size={14} /> : <Download size={14} />}
              <span>
                {generatingPdf ? 'Generating...' : downloadedPdf ? 'PDF Saved' : 'Download PDF'}
              </span>
            </button>
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {downloadedHtml ? <Check size={14} className="text-[#00B386]" /> : <Download size={14} />}
              <span>{downloadedHtml ? 'Saved HTML' : 'Download HTML'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer size={14} />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close summary sheet"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-zinc-800 hover:text-stone-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <article
          id="sip-export-sheet"
          className="bg-white text-stone-900 border border-slate-200 rounded-2xl p-6 sm:p-9 shadow-xl space-y-6"
        >
          <ReportHeaderPreview
            reportTitle={reportTitle}
            generatedDate={generatedDate}
          />

          <section>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-3">
              Input Assumptions
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5">
                <div className="text-[11px] text-stone-500">Monthly SIP</div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {formatCurrency(payload.monthlyAmount)}
                </div>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5">
                <div className="text-[11px] text-stone-500">Expected Return</div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {payload.annualRate.toFixed(1)}% p.a.
                </div>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5">
                <div className="text-[11px] text-stone-500">Time Period</div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {payload.years} {payload.years === 1 ? 'Year' : 'Years'}
                </div>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5">
                <div className="text-[11px] text-stone-500">Timing</div>
                <div className="text-sm font-semibold text-stone-900 mt-0.5">{timingLabel}</div>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 col-span-2 sm:col-span-1">
                <div className="text-[11px] text-stone-500">Annual Step-Up</div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {stepUpLabel}
                </div>
              </div>
            </div>
          </section>

          <section>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-3">
              {cmp ? 'Standard SIP vs Step-up SIP Comparison' : 'Projected Summary'}
            </h4>
            {cmp ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="text-xs text-stone-600">Standard SIP Invested</div>
                  <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                    {formatCurrency(cmp.flatTotalInvested)}
                  </div>
                </div>
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="text-xs text-stone-600">Standard SIP Corpus</div>
                  <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                    {formatCurrency(cmp.flatFutureValue)}
                  </div>
                </div>
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="text-xs text-stone-600">Step-up SIP Invested</div>
                  <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                    {formatCurrency(payload.totalInvested)}
                  </div>
                </div>
                <div className="border border-emerald-200 bg-[#EBF9F5] rounded-xl p-4">
                  <div className="text-xs font-medium text-[#007A5C]">Step-up SIP Corpus</div>
                  <div className="text-xl font-bold tabular-nums text-[#007A5C] mt-1">
                    {formatCurrency(payload.futureValue)}
                  </div>
                </div>
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="text-xs text-stone-600">Additional Invested Capital</div>
                  <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                    +{formatCurrency(cmp.additionalInvestedFromStepUp)}
                  </div>
                </div>
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="text-xs text-stone-600">Additional Estimated Gains</div>
                  <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                    +{formatCurrency(cmp.additionalGainFromStepUp)}
                  </div>
                </div>
                <div className="border border-emerald-200 bg-[#EBF9F5] rounded-xl p-4">
                  <div className="text-xs font-medium text-[#007A5C]">Difference in Final Corpus</div>
                  <div className="text-xl font-bold tabular-nums text-[#007A5C] mt-1">
                    +{formatCurrency(cmp.additionalCorpusFromStepUp)}
                  </div>
                </div>
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="text-xs text-stone-600">
                    Final Monthly SIP (Yr {payload.years})
                  </div>
                  <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                    {formatCurrency(payload.finalMonthlySip)}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 gap-3 ${
                  payload.stepUpEnabled ? 'sm:grid-cols-4' : 'sm:grid-cols-3'
                }`}
              >
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="text-xs text-stone-600">Total Invested Amount</div>
                  <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                    {formatCurrency(payload.totalInvested)}
                  </div>
                </div>
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="text-xs text-stone-600">Estimated Returns</div>
                  <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                    {formatCurrency(payload.estimatedReturns)}
                  </div>
                </div>
                {payload.stepUpEnabled && (
                  <div className="border border-stone-200 rounded-xl p-4">
                    <div className="text-xs text-stone-600">
                      Final Monthly SIP (Yr {payload.years})
                    </div>
                    <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                      {formatCurrency(payload.finalMonthlySip)}
                    </div>
                  </div>
                )}
                <div className="border border-emerald-200 bg-[#EBF9F5] rounded-xl p-4">
                  <div className="text-xs font-medium text-[#007A5C]">Projected Total Value</div>
                  <div className="text-xl font-bold tabular-nums text-[#007A5C] mt-1">
                    {formatCurrency(payload.futureValue)}
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="grid grid-cols-1 md:grid-cols-12 gap-5 break-inside-avoid">
            <div className="md:col-span-4 border border-stone-200 bg-stone-50/70 rounded-xl p-4 flex flex-col items-center justify-between">
              <h4 className="text-sm font-semibold text-stone-900 self-start mb-2">
                {cmp ? 'Step-up Portfolio Split' : 'Portfolio Split'}
              </h4>
              <svg
                viewBox="0 0 180 180"
                className="w-44 h-44"
                role="img"
                aria-label="Invested vs Estimated Returns Donut Chart"
              >
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#E7E5E4"
                  strokeWidth="18"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#00B386"
                  strokeWidth="18"
                  strokeDasharray={`${returnsDash.toFixed(2)} ${circumference.toFixed(2)}`}
                  strokeDashoffset={(-investedDash).toFixed(2)}
                  transform="rotate(-90 90 90)"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#5367FF"
                  strokeWidth="18"
                  strokeDasharray={`${investedDash.toFixed(2)} ${circumference.toFixed(2)}`}
                  transform="rotate(-90 90 90)"
                />
                <text
                  x="90"
                  y="86"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#1C1917"
                >
                  {formatCurrencyShort(payload.futureValue)}
                </text>
                <text x="90" y="103" textAnchor="middle" fontSize="11" fill="#78716C">
                  Total value
                </text>
              </svg>
              <div className="flex items-center justify-center gap-4 text-xs text-stone-600 mt-2">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-xs bg-[#5367FF]" />
                  Invested
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-xs bg-[#00B386]" />
                  Est. returns
                </span>
              </div>
            </div>

            <div className="md:col-span-8 border border-stone-200 bg-stone-50/70 rounded-xl p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="text-sm font-semibold text-stone-900">
                  {cmp
                    ? 'Standard SIP vs Step-up SIP Trajectory'
                    : `SIP Growth Trajectory (${stepUpLabel})`}
                </h4>
                <span className="text-[11px] font-medium text-stone-500 capitalize">
                  {payload.chartType} view
                </span>
              </div>
              <svg
                viewBox={`0 0 ${geo.width} ${geo.height}`}
                className="w-full h-56"
                role="img"
                aria-label="SIP Growth Trajectory Chart"
              >
                {geo.yTicks.map((t) => (
                  <g key={t.value}>
                    <line
                      x1={geo.padLeft}
                      y1={t.y}
                      x2={geo.width - geo.padRight}
                      y2={t.y}
                      stroke="#E7E5E4"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={geo.padLeft - 8}
                      y={t.y + 4}
                      textAnchor="end"
                      fontSize="10.5"
                      fill="#78716C"
                    >
                      {t.label}
                    </text>
                  </g>
                ))}
                {payload.chartType === 'area' && (
                  <>
                    <path d={geo.valueAreaPath} fill="rgba(0, 179, 134, 0.14)" />
                    <path d={geo.investedAreaPath} fill="rgba(83, 103, 255, 0.14)" />
                  </>
                )}
                <path
                  d={geo.investedLinePath}
                  fill="none"
                  stroke="#5367FF"
                  strokeWidth="2.2"
                />
                <path
                  d={geo.valueLinePath}
                  fill="none"
                  stroke="#00B386"
                  strokeWidth="2.4"
                />
                {payload.chartType === 'line' && (
                  <>
                    {geo.valuePoints.map((p, idx) => (
                      <circle key={`v-${idx}`} cx={p.x} cy={p.y} r="2.5" fill="#00B386" />
                    ))}
                    {geo.investedPoints.map((p, idx) => (
                      <circle key={`i-${idx}`} cx={p.x} cy={p.y} r="2.5" fill="#5367FF" />
                    ))}
                  </>
                )}
                {geo.xLabels.map((lbl) => (
                  <text
                    key={lbl.index}
                    x={lbl.x}
                    y={geo.height - 8}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="#78716C"
                  >
                    {lbl.label}
                  </text>
                ))}
              </svg>
              <div className="flex items-center justify-center gap-5 text-xs text-stone-600 mt-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1.5 rounded-full bg-[#5367FF]" />
                  {cmp ? 'Standard SIP' : 'Invested'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1.5 rounded-full bg-[#00B386]" />
                  {cmp ? 'Step-up SIP' : 'Value'}
                </span>
              </div>
            </div>
          </section>

          <section>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-3">
              {cmp
                ? `${payload.years <= 2 ? 'Monthly' : 'Year-by-Year'} Standard vs Step-up SIP Schedule`
                : `${payload.years <= 2 ? 'Monthly' : 'Year-by-Year'} Projection Schedule`}
            </h4>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[#F4F6FA] border-b border-slate-200 text-[#0F2342]">
                  {cmp ? (
                    <tr>
                      <th className="py-2.5 px-3 font-bold">Period</th>
                      <th className="py-2.5 px-3 font-bold text-right">Monthly SIP</th>
                      <th className="py-2.5 px-3 font-bold text-right">Std SIP Invested</th>
                      <th className="py-2.5 px-3 font-bold text-right">Std SIP Value</th>
                      <th className="py-2.5 px-3 font-bold text-right">Step-up Invested</th>
                      <th className="py-2.5 px-3 font-bold text-right">Step-up Value</th>
                      <th className="py-2.5 px-3 font-bold text-right">Corpus Diff</th>
                    </tr>
                  ) : (
                    <tr>
                      <th className="py-2.5 px-3 font-bold">Period</th>
                      <th className="py-2.5 px-3 font-bold text-right">Monthly SIP</th>
                      <th className="py-2.5 px-3 font-bold text-right">Cumulative Invested</th>
                      <th className="py-2.5 px-3 font-bold text-right">Est. Returns</th>
                      <th className="py-2.5 px-3 font-bold text-right">Projected Value</th>
                    </tr>
                  )}
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {payload.schedule.map((row, idx) => {
                    if (cmp) {
                      const flatRow = cmp.flatSchedule[idx];
                      const flatInvested = flatRow?.invested ?? 0;
                      const flatValue = flatRow?.value ?? 0;
                      const diff = Math.max(0, row.value - flatValue);
                      return (
                        <tr key={row.period}>
                          <td className="py-2 px-3 font-medium text-stone-800">{row.period}</td>
                          <td className="py-2 px-3 text-right tabular-nums text-stone-700">
                            {formatCurrency(row.monthlySip)}
                          </td>
                          <td className="py-2 px-3 text-right tabular-nums text-stone-700">
                            {formatCurrency(flatInvested)}
                          </td>
                          <td className="py-2 px-3 text-right tabular-nums text-stone-700">
                            {formatCurrency(flatValue)}
                          </td>
                          <td className="py-2 px-3 text-right tabular-nums text-stone-700">
                            {formatCurrency(row.invested)}
                          </td>
                          <td className="py-2 px-3 text-right tabular-nums font-bold text-stone-900">
                            {formatCurrency(row.value)}
                          </td>
                          <td className="py-2 px-3 text-right tabular-nums font-medium text-[#008A68]">
                            +{formatCurrency(diff)}
                          </td>
                        </tr>
                      );
                    }
                    return (
                      <tr key={row.period}>
                        <td className="py-2 px-3 font-medium text-stone-800">{row.period}</td>
                        <td className="py-2 px-3 text-right tabular-nums text-stone-700">
                          {formatCurrency(row.monthlySip)}
                        </td>
                        <td className="py-2 px-3 text-right tabular-nums text-stone-700">
                          {formatCurrency(row.invested)}
                        </td>
                        <td className="py-2 px-3 text-right tabular-nums font-medium text-[#008A68]">
                          {formatCurrency(row.returns)}
                        </td>
                        <td className="py-2 px-3 text-right tabular-nums font-bold text-stone-900">
                          {formatCurrency(row.value)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 text-[11px] leading-relaxed text-slate-500">
            <p className="flex-1">
              <strong className="text-slate-700">Disclosure:</strong> Mutual fund investments are subject to market risks, read all scheme-related documents carefully. Figures shown above are mathematical illustrations based on assumed compounding rates and do not indicate or guarantee future scheme performance. Not personalized investment advice or a certified financial plan.
            </p>
            <span className="font-semibold text-[#0F2342] whitespace-nowrap shrink-0">
              {REPORT_BRAND_INFO.businessName} &middot; AMFI {REPORT_BRAND_INFO.amfiArn}
            </span>
          </footer>
        </article>
      </div>
    </div>,
    document.body
  );
};
