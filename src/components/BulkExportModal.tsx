import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Download, FileSpreadsheet, X } from 'lucide-react';
import { CalcType } from '../lib/calculatorMath';
import {
  CalculatorPlansState,
  buildBulkSummarySections,
  downloadBulkSummaryPdf,
} from '../lib/bulkPdfExport';
import { formatCurrency } from '../lib/utils';

interface BulkExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  plans: CalculatorPlansState;
  visitedTabs: CalcType[];
  tabOrder: CalcType[];
}

function toUiRupee(text: string): string {
  return text.replace(/Rs\.\s?/g, '₹');
}

export const BulkExportModal: React.FC<BulkExportModalProps> = ({
  isOpen,
  onClose,
  plans,
  visitedTabs,
  tabOrder,
}) => {
  const [selectedTabs, setSelectedTabs] = useState<CalcType[]>(tabOrder);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (visitedTabs.length > 1) {
      setSelectedTabs(tabOrder.filter((id) => visitedTabs.includes(id)));
    } else {
      setSelectedTabs(tabOrder);
    }
  }, [isOpen, visitedTabs, tabOrder]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const orderedSelected = useMemo(
    () => tabOrder.filter((id) => selectedTabs.includes(id)),
    [tabOrder, selectedTabs]
  );

  const allPreview = useMemo(
    () => buildBulkSummarySections({ plans, includedTabs: tabOrder }),
    [plans, tabOrder]
  );

  const activeSummary = useMemo(
    () => buildBulkSummarySections({ plans, includedTabs: orderedSelected }),
    [plans, orderedSelected]
  );

  if (!isOpen || typeof document === 'undefined') return null;

  const toggleTab = (id: CalcType) => {
    setSelectedTabs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDownload = async () => {
    if (downloading || orderedSelected.length === 0) return;
    setDownloading(true);
    try {
      await downloadBulkSummaryPdf({
        plans,
        includedTabs: orderedSelected,
      });
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2000);
    } finally {
      setDownloading(false);
    }
  };

  return createPortal(
    <div
      id="bulk-export-portal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bulk-export-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-navy-deep/75 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 flex items-start justify-center"
    >
      <div className="w-full max-w-4xl my-auto bg-white dark:bg-[#111622] border border-navy/15 dark:border-gold/20 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-navy/10 dark:border-gold/15">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-brand/10 dark:bg-emerald-brand/15 text-emerald-brand dark:text-emerald-glow flex items-center justify-center shrink-0 mt-0.5">
              <FileSpreadsheet size={18} />
            </div>
            <div>
              <h2
                id="bulk-export-title"
                className="text-base font-bold text-navy dark:text-white"
              >
                Comprehensive Financial Calculation Report PDF
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Combine your active calculator inputs and live projections into one multi-page PDF report.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bulk report builder"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-muted-foreground hover:bg-navy/6 dark:hover:bg-white/10 hover:text-navy dark:hover:text-white transition-colors cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>

        {/* Scope Selector & Live Aggregated Snapshot */}
        <div className="px-5 sm:px-6 py-4 bg-bg-dark-2/80 border-b border-navy/10 dark:border-gold/15 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex bg-navy/8 dark:bg-white/8 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setSelectedTabs(tabOrder)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  orderedSelected.length === tabOrder.length
                    ? 'bg-white dark:bg-[#171E2E] text-emerald-brand dark:text-emerald-glow shadow-xs'
                    : 'text-muted-foreground hover:text-navy dark:hover:text-white'
                }`}
              >
                All Calculators ({tabOrder.length})
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedTabs(tabOrder.filter((id) => visitedTabs.includes(id)))
                }
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  orderedSelected.length === visitedTabs.length &&
                  orderedSelected.every((id) => visitedTabs.includes(id)) &&
                  orderedSelected.length < tabOrder.length
                    ? 'bg-white dark:bg-[#171E2E] text-emerald-brand dark:text-emerald-glow shadow-xs'
                    : 'text-muted-foreground hover:text-navy dark:hover:text-white'
                }`}
              >
                Visited Only ({visitedTabs.length})
              </button>
            </div>

            <span className="text-xs font-medium text-muted-foreground tabular-nums">
              {orderedSelected.length} of {tabOrder.length} calculators selected
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-emerald-brand/30 bg-emerald-brand/10 px-3.5 py-2.5">
              <div className="text-[11px] font-medium text-emerald-brand dark:text-emerald-glow">
                Combined Wealth Corpus
              </div>
              <div className="text-sm sm:text-base font-bold tabular-nums text-emerald-brand dark:text-emerald-glow mt-0.5">
                {formatCurrency(activeSummary.totalProjectedWealthCorpus)}
              </div>
            </div>

            <div className="rounded-xl border border-navy/12 dark:border-gold/15 bg-white dark:bg-[#171E2E] px-3.5 py-2.5">
              <div className="text-[11px] text-muted-foreground">
                Total Wealth Invested
              </div>
              <div className="text-sm sm:text-base font-bold tabular-nums text-navy dark:text-white mt-0.5">
                {formatCurrency(activeSummary.totalWealthInvested)}
              </div>
            </div>

            <div className="rounded-xl border border-navy/12 dark:border-gold/15 bg-white dark:bg-[#171E2E] px-3.5 py-2.5">
              <div className="text-[11px] text-muted-foreground">
                Est. Compounding Gain
              </div>
              <div className="text-sm sm:text-base font-bold tabular-nums text-navy dark:text-white mt-0.5">
                {formatCurrency(activeSummary.totalWealthGains)}
              </div>
            </div>

            <div className="rounded-xl border border-navy/12 dark:border-gold/15 bg-white dark:bg-[#171E2E] px-3.5 py-2.5">
              <div className="text-[11px] text-muted-foreground">
                {activeSummary.retirementCorpusTarget !== null
                  ? 'Retirement Target'
                  : activeSummary.monthlyEmiOutflow !== null
                    ? 'Monthly Loan EMI'
                    : 'Selected Modules'}
              </div>
              <div className="text-sm sm:text-base font-bold tabular-nums text-navy dark:text-white mt-0.5">
                {activeSummary.retirementCorpusTarget !== null
                  ? formatCurrency(activeSummary.retirementCorpusTarget)
                  : activeSummary.monthlyEmiOutflow !== null
                    ? formatCurrency(activeSummary.monthlyEmiOutflow)
                    : `${activeSummary.totalSections} Tabs`}
              </div>
            </div>
          </div>
        </div>

        {/* Checklist Grid */}
        <div className="p-5 sm:p-6 max-h-[52vh] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          {allPreview.sections.map((sec) => {
            const isSelected = selectedTabs.includes(sec.id);
            const isVisited = visitedTabs.includes(sec.id);
            return (
              <label
                key={sec.id}
                className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-emerald-brand/55 bg-emerald-brand/8 dark:bg-emerald-brand/12'
                    : 'border-navy/12 dark:border-gold/15 bg-white dark:bg-[#171E2E] opacity-75 hover:opacity-100'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleTab(sec.id)}
                  className="mt-1 h-4 w-4 rounded border-navy/25 dark:border-gold/30 accent-emerald-bright cursor-pointer shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-navy dark:text-white truncate">
                      {sec.title}
                    </span>
                    <span
                      className={`text-[11px] font-medium shrink-0 ${
                        isVisited
                          ? 'text-emerald-brand dark:text-emerald-glow'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {isVisited ? 'Active in session' : 'Default inputs'}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 truncate">
                    {toUiRupee(sec.primaryInputSummary)} · {toUiRupee(sec.horizonSummary)}
                  </div>
                  <div className="mt-1.5 text-xs font-semibold tabular-nums text-navy dark:text-slate-200">
                    {sec.headlineLabel}:{' '}
                    <span className="text-emerald-brand dark:text-emerald-glow">
                      {toUiRupee(sec.headlineValue)}
                    </span>
                  </div>
                </div>
              </label>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t border-navy/10 dark:border-gold/15 bg-bg-dark-2/80">
          <p className="text-xs text-muted-foreground">
            Includes Executive Snapshot, Matrix Overview, Per-Calculator Breakdowns &amp; Disclosures.
          </p>
          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-navy/15 dark:border-gold/25 text-xs font-semibold text-navy dark:text-slate-300 hover:border-navy/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={downloading || orderedSelected.length === 0}
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-brand hover:bg-emerald-bright disabled:opacity-50 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {downloaded ? <Check size={14} /> : <Download size={14} />}
              <span>
                {downloading
                  ? 'Generating PDF...'
                  : downloaded
                    ? 'Bulk PDF Saved'
                    : `Download Bulk PDF (${orderedSelected.length})`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
