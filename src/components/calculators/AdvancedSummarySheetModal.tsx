import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Download, Printer, X } from 'lucide-react';
import {
  AdvancedReportPayload,
  downloadAdvancedSummarySheet,
} from '../../lib/advancedSummaryExport';
import { downloadAdvancedSummaryPdf } from '../../lib/advancedPdfExport';
import {
  REPORT_BRAND_INFO,
  formatReportDate,
  loadCompanyLogo,
} from '../../lib/pdfBranding';
import { ReportHeaderPreview } from '../ReportHeaderPreview';
import { computeDualSeriesGeometry } from '../../lib/sipSummaryExport';
import { formatCurrencyShort } from '../../lib/utils';

interface AdvancedSummarySheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  payload: AdvancedReportPayload;
}

export const AdvancedSummarySheetModal: React.FC<AdvancedSummarySheetModalProps> = ({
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

  const generatedDate = formatReportDate(payload.generatedAt ?? new Date());

  const donut = payload.donut;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const totalDonut = donut
    ? Math.max(0, donut.primaryValue) + Math.max(0, donut.secondaryValue)
    : 0;
  const p1 = donut && totalDonut > 0 ? Math.max(0, donut.primaryValue) / totalDonut : 1;
  const dash1 = p1 * circumference;
  const dash2 = (1 - p1) * circumference;

  const geo =
    payload.trajectory && payload.trajectory.chartData.length > 0
      ? computeDualSeriesGeometry(payload.trajectory.chartData, 640, 230)
      : null;

  const handleDownloadHtml = async () => {
    await downloadAdvancedSummarySheet(payload);
    setDownloadedHtml(true);
    setTimeout(() => setDownloadedHtml(false), 2000);
  };

  const handleDownloadPdf = async () => {
    if (generatingPdf) return;
    setGeneratingPdf(true);
    try {
      await downloadAdvancedSummaryPdf(payload);
      setDownloadedPdf(true);
      setTimeout(() => setDownloadedPdf(false), 2000);
    } finally {
      setGeneratingPdf(false);
    }
  };

  return createPortal(
    <div
      id={`advanced-export-portal-${payload.id}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="advanced-export-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 flex items-start justify-center"
    >
      <div className="w-full max-w-4xl my-auto">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-3 bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-3 shadow-lg">
          <div>
            <h2
              id="advanced-export-title"
              className="text-sm font-semibold text-stone-900 dark:text-white"
            >
              {payload.reportTitle}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Download directly as a branded PDF, save an HTML report, or print single-page A4.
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

        <article className="bg-white text-stone-900 border border-slate-200 rounded-2xl p-6 sm:p-9 shadow-xl space-y-6">
          <ReportHeaderPreview
            reportTitle={payload.reportTitle}
            generatedDate={generatedDate}
          />

          <section>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-3">
              Input Assumptions
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {payload.assumptions.map((item) => (
                <div
                  key={item.label}
                  className="bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5"
                >
                  <div className="text-[11px] text-stone-500">{item.label}</div>
                  <div className="text-sm font-semibold tabular-nums text-stone-900 mt-0.5">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-3">
              Projected Summary
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {payload.metrics.map((m) => (
                <div
                  key={m.label}
                  className={`rounded-xl p-4 border ${
                    m.highlight
                      ? 'border-emerald-200 bg-[#EBF9F5]'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  <div
                    className={`text-xs ${
                      m.highlight ? 'font-medium text-[#007A5C]' : 'text-stone-600'
                    }`}
                  >
                    {m.label}
                  </div>
                  <div
                    className={`text-lg font-bold tabular-nums mt-1 ${
                      m.highlight ? 'text-[#007A5C]' : 'text-stone-900'
                    }`}
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {(donut || geo) && (
            <section className="grid grid-cols-1 md:grid-cols-12 gap-5 break-inside-avoid">
              {donut && (
                <div
                  className={`${
                    geo ? 'md:col-span-4' : 'md:col-span-12'
                  } border border-stone-200 bg-stone-50/70 rounded-xl p-4 flex flex-col items-center justify-between`}
                >
                  <h4 className="text-sm font-semibold text-stone-900 self-start mb-2">
                    {donut.title}
                  </h4>
                  <svg viewBox="0 0 180 180" className="w-44 h-44" role="img" aria-label={donut.title}>
                    <circle cx="90" cy="90" r={radius} fill="none" stroke="#E7E5E4" strokeWidth="18" />
                    <circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke="#00B386"
                      strokeWidth="18"
                      strokeDasharray={`${dash2.toFixed(2)} ${circumference.toFixed(2)}`}
                      strokeDashoffset={(-dash1).toFixed(2)}
                      transform="rotate(-90 90 90)"
                    />
                    <circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke="#5367FF"
                      strokeWidth="18"
                      strokeDasharray={`${dash1.toFixed(2)} ${circumference.toFixed(2)}`}
                      transform="rotate(-90 90 90)"
                    />
                    <text x="90" y="86" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1C1917">
                      {donut.centerValueText}
                    </text>
                    <text x="90" y="103" textAnchor="middle" fontSize="10.5" fill="#78716C">
                      {donut.centerLabel}
                    </text>
                  </svg>
                  <div className="flex items-center justify-center gap-4 text-xs text-stone-600 mt-2">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2 rounded-xs bg-[#5367FF]" />
                      {donut.primaryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2 rounded-xs bg-[#00B386]" />
                      {donut.secondaryLabel}
                    </span>
                  </div>
                </div>
              )}

              {geo && payload.trajectory && (
                <div
                  className={`${
                    donut ? 'md:col-span-8' : 'md:col-span-12'
                  } border border-stone-200 bg-stone-50/70 rounded-xl p-4 flex flex-col justify-between`}
                >
                  <h4 className="text-sm font-semibold text-stone-900 mb-2">
                    {payload.trajectory.title}
                  </h4>
                  <svg
                    viewBox={`0 0 ${geo.width} ${geo.height}`}
                    className="w-full h-56"
                    role="img"
                    aria-label={payload.trajectory.title}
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
                          {formatCurrencyShort(t.value)}
                        </text>
                      </g>
                    ))}
                    <path d={geo.valueAreaPath} fill="rgba(0, 179, 134, 0.14)" />
                    <path d={geo.investedAreaPath} fill="rgba(83, 103, 255, 0.14)" />
                    <path d={geo.investedLinePath} fill="none" stroke="#5367FF" strokeWidth="2.2" />
                    <path d={geo.valueLinePath} fill="none" stroke="#00B386" strokeWidth="2.4" />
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
                      {payload.trajectory.seriesALabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-1.5 rounded-full bg-[#00B386]" />
                      {payload.trajectory.seriesBLabel}
                    </span>
                  </div>
                </div>
              )}
            </section>
          )}

          {payload.table && payload.table.rows.length > 0 && (
            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2342] mb-3">
                {payload.table.title}
              </h4>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-[#F4F6FA] border-b border-slate-200 text-[#0F2342]">
                    <tr>
                      {payload.table.columns.map((col) => (
                        <th
                          key={col.header}
                          className={`py-2.5 px-3 font-bold ${
                            col.align === 'right' ? 'text-right' : 'text-left'
                          }`}
                        >
                          {col.header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {payload.table.rows.slice(0, 40).map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => {
                          const col = payload.table!.columns[cIdx];
                          return (
                            <td
                              key={cIdx}
                              className={`py-2 px-3 ${
                                col?.align === 'right' ? 'text-right tabular-nums' : 'text-left'
                              } ${
                                col?.accent === 'positive'
                                  ? 'font-medium text-[#008A68]'
                                  : col?.accent === 'bold' || cIdx === 0
                                    ? 'font-bold text-stone-900'
                                    : 'text-stone-700'
                              }`}
                            >
                              {cell}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
              </table>
            </div>
            {(payload.table.rows.length > 40 || payload.table.truncationNote) && (
              <div className="mt-2.5 px-3.5 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11.5px] leading-relaxed">
                {payload.table.rows.length > 40 && (
                  <span>
                    Preview shows the first 40 of {payload.table.rows.length} rows. Download the PDF
                    export for the complete multi-page schedule.{' '}
                  </span>
                )}
                {payload.table.truncationNote && <span>{payload.table.truncationNote}</span>}
              </div>
            )}
          </section>
        )}

          <footer className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 text-[11px] leading-relaxed text-slate-500">
            <p className="flex-1">
              <strong className="text-slate-700">Disclosure:</strong> {payload.disclaimer}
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
