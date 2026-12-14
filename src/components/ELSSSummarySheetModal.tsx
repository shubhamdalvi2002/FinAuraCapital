import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Download, Printer, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { formatCurrency, formatCurrencyShort } from '../lib/utils';
import { computeTrajectoryGeometry } from '../lib/sipSummaryExport';
import {
  ElssSummaryExportPayload,
  downloadElssSummarySheet,
} from '../lib/elssSummaryExport';
import { downloadElssSummaryPdf } from '../lib/elssPdfExport';

interface ELSSSummarySheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  payload: ElssSummaryExportPayload;
}

export const ELSSSummarySheetModal: React.FC<ELSSSummarySheetModalProps> = ({
  isOpen,
  onClose,
  payload,
}) => {
  const [downloadedHtml, setDownloadedHtml] = useState(false);
  const [downloadedPdf, setDownloadedPdf] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const generatedDate = (payload.generatedAt ?? new Date()).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const netOutlay = Math.max(0, payload.effectiveNetInvested);
  const taxSaved = Math.max(0, payload.totalTaxSaved);
  const returns = Math.max(0, payload.estimatedReturns);
  const total = netOutlay + taxSaved + returns;

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const netPct = total > 0 ? netOutlay / total : 1;
  const taxPct = total > 0 ? taxSaved / total : 0;
  const retPct = total > 0 ? returns / total : 0;

  const netDash = netPct * circumference;
  const taxDash = taxPct * circumference;
  const retDash = retPct * circumference;

  const geo = computeTrajectoryGeometry(payload.chartData, 640, 230);

  const modeTitle =
    payload.mode === 'sip'
      ? 'ELSS SIP Tax-Saver Summary Sheet'
      : 'ELSS Lumpsum Tax-Saver Summary Sheet';

  const handleDownloadHtml = () => {
    downloadElssSummarySheet(payload);
    setDownloadedHtml(true);
    setTimeout(() => setDownloadedHtml(false), 2000);
  };

  const handleDownloadPdf = async () => {
    if (generatingPdf) return;
    setGeneratingPdf(true);
    try {
      await downloadElssSummaryPdf(payload);
      setDownloadedPdf(true);
      setTimeout(() => setDownloadedPdf(false), 2000);
    } finally {
      setGeneratingPdf(false);
    }
  };

  return createPortal(
    <div
      id="elss-export-portal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="elss-export-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 flex items-start justify-center"
    >
      <div className="w-full max-w-4xl my-auto">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-3 bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-3 shadow-lg">
          <div>
            <h2
              id="elss-export-title"
              className="text-sm font-semibold text-stone-900 dark:text-white"
            >
              Formatted ELSS Summary Sheet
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
          data-print-sheet="true"
          className="bg-white text-stone-900 border border-stone-200 rounded-2xl p-6 sm:p-9 shadow-xl space-y-6"
        >
          <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b border-stone-200">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-stone-900">
                {SITE_CONFIG.brandName}
              </h3>
              <p className="text-xs text-stone-600 mt-1">
                AMFI Registered Mutual Fund Distributor (ARN-353581) · NISM Series V-A Certified · NJ Wealth Partner
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-sm font-bold text-[#009E75]">{modeTitle}</p>
              <p className="text-xs text-stone-500 mt-0.5">Generated on {generatedDate}</p>
            </div>
          </header>

          <section>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
              Input Assumptions
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5">
                <div className="text-[11px] text-stone-500">
                  {payload.mode === 'sip' ? 'Monthly ELSS SIP' : 'Lump Sum Investment'}
                </div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {payload.mode === 'sip'
                    ? `${formatCurrency(payload.investmentAmount)}/mo`
                    : formatCurrency(payload.investmentAmount)}
                </div>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5">
                <div className="text-[11px] text-stone-500">Expected Return (p.a.)</div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {payload.annualRate.toFixed(1)}%
                </div>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5">
                <div className="text-[11px] text-stone-500">
                  Horizon ({payload.lockInYears}-Yr Lock-In)
                </div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {payload.years} {payload.years === 1 ? 'Year' : 'Years'}
                </div>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5">
                <div className="text-[11px] text-stone-500">Old Regime Slab</div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {payload.taxSlab}% ({payload.effectiveTaxRateWithCess.toFixed(1)}% incl. cess)
                </div>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5">
                <div className="text-[11px] text-stone-500">Other 80C Used</div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {formatCurrency(payload.existing80C)}
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Wealth &amp; Tax-Saving Summary
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="border border-stone-200 rounded-xl p-4">
                <div className="text-xs text-stone-600">Total Invested</div>
                <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                  {formatCurrency(payload.totalInvested)}
                </div>
              </div>
              <div className="border border-stone-200 rounded-xl p-4">
                <div className="text-xs text-stone-600">Est. Wealth Gain</div>
                <div className="text-lg font-bold tabular-nums text-stone-900 mt-1">
                  {formatCurrency(payload.estimatedReturns)}
                </div>
              </div>
              <div className="border border-amber-200 bg-amber-50/70 rounded-xl p-4">
                <div className="text-xs font-medium text-amber-800">
                  {payload.mode === 'sip'
                    ? `Total 80C Tax Saved (${payload.years} Yrs)`
                    : 'Year 1 80C Tax Saved'}
                </div>
                <div className="text-lg font-bold tabular-nums text-amber-800 mt-1">
                  {formatCurrency(payload.totalTaxSaved)}
                </div>
              </div>
              <div className="border border-emerald-200 bg-[#EBF9F5] rounded-xl p-4">
                <div className="text-xs font-medium text-[#007A5C]">Projected ELSS Corpus</div>
                <div className="text-xl font-bold tabular-nums text-[#007A5C] mt-1">
                  {formatCurrency(payload.futureValue)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-stone-50 border border-stone-200 rounded-xl px-4 py-3">
              <div>
                <div className="text-[11px] text-stone-500">
                  {payload.mode === 'sip'
                    ? 'Eligible 80C Deduction / Yr'
                    : 'Eligible 80C Deduction (Yr 1)'}
                </div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {formatCurrency(payload.eligible80CAmount)} of{' '}
                  {formatCurrency(payload.remaining80CHeadroom)} headroom
                </div>
              </div>
              <div>
                <div className="text-[11px] text-stone-500">Net Effective Outlay</div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {formatCurrency(payload.effectiveNetInvested)}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-stone-500">Corpus + 80C Tax Saved</div>
                <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                  {formatCurrency(payload.totalValueWithTaxSavings)}
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-12 gap-5 break-inside-avoid">
            <div className="md:col-span-4 border border-stone-200 bg-stone-50/70 rounded-xl p-4 flex flex-col items-center justify-between">
              <h4 className="text-sm font-semibold text-stone-900 self-start mb-2">
                Wealth &amp; Tax Split
              </h4>
              <svg
                viewBox="0 0 180 180"
                className="w-44 h-44"
                role="img"
                aria-label="ELSS Net Outlay, 80C Tax Saved, and Estimated Returns Donut Chart"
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
                  strokeDasharray={`${retDash.toFixed(2)} ${circumference.toFixed(2)}`}
                  strokeDashoffset={(-(netDash + taxDash)).toFixed(2)}
                  transform="rotate(-90 90 90)"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="18"
                  strokeDasharray={`${taxDash.toFixed(2)} ${circumference.toFixed(2)}`}
                  strokeDashoffset={(-netDash).toFixed(2)}
                  transform="rotate(-90 90 90)"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#5367FF"
                  strokeWidth="18"
                  strokeDasharray={`${netDash.toFixed(2)} ${circumference.toFixed(2)}`}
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
                  ELSS corpus
                </text>
              </svg>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-stone-600 mt-2">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-xs bg-[#5367FF]" />
                  Net outlay
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-xs bg-[#F59E0B]" />
                  80C tax
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2 rounded-xs bg-[#00B386]" />
                  Returns
                </span>
              </div>
            </div>

            <div className="md:col-span-8 border border-stone-200 bg-stone-50/70 rounded-xl p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="text-sm font-semibold text-stone-900">
                  {payload.mode === 'sip' ? 'ELSS SIP' : 'ELSS Lumpsum'} Wealth Trajectory ({payload.years} Yrs)
                </h4>
                <span className="text-[11px] font-medium text-stone-500 capitalize">
                  {payload.chartType} view
                </span>
              </div>
              <svg
                viewBox={`0 0 ${geo.width} ${geo.height}`}
                className="w-full h-56"
                role="img"
                aria-label="ELSS Wealth Trajectory Chart"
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
                  Invested
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1.5 rounded-full bg-[#00B386]" />
                  Value
                </span>
              </div>
            </div>
          </section>

          <section>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
              {payload.years <= 2 ? 'Monthly' : 'Year-by-Year'} Projection Schedule
            </h4>
            <div className="overflow-x-auto border border-stone-200 rounded-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-stone-50 border-b border-stone-200 text-stone-600">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold">Period</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Total Invested</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Est. Wealth Gain</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Cumulative 80C Tax Saved</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Portfolio Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {payload.schedule.map((row) => (
                    <tr key={row.period}>
                      <td className="py-2 px-3 font-medium text-stone-800">{row.period}</td>
                      <td className="py-2 px-3 text-right tabular-nums text-stone-700">
                        {formatCurrency(row.invested)}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums font-medium text-[#008A68]">
                        {formatCurrency(row.returns)}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums font-medium text-amber-700">
                        {formatCurrency(row.cumulativeTaxSaved)}
                      </td>
                      <td className="py-2 px-3 text-right tabular-nums font-bold text-stone-900">
                        {formatCurrency(row.value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="pt-4 border-t border-stone-200 text-[11px] leading-relaxed text-stone-500">
            <strong className="text-stone-700">Disclosure:</strong> Mutual fund investments are subject to market risks, read all scheme-related documents carefully. ELSS schemes carry a statutory 3-year lock-in period (applicable per SIP installment or from lumpsum allotment date). Section 80C tax deductions (up to ₹1,50,000 combined limit per financial year) apply under the Old Tax Regime only. Figures shown above are mathematical illustrations and do not guarantee future performance.
          </footer>
        </article>
      </div>
    </div>,
    document.body
  );
};
