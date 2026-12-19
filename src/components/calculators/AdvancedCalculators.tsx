import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {
  CompoundingFrequency,
  DurationUnit,
  GSTMode,
  GSTSupplyType,
  GST_STANDARD_SLABS,
  InflationMode,
  PPFContributionMode,
  PPFContributionTiming,
  PPF_ANNUAL_MAX,
  PPF_ANNUAL_MIN,
  PPF_DEFAULT_OPENING_FY,
  PPF_OPENING_MONTH_OPTIONS,
  PPF_RATE_EFFECTIVE_PERIOD,
  PPF_RATE_SOURCE,
  PPF_RATE_VERIFIED_DATE,
  SIPStepUpType,
  SIPTiming,
  calculateCAGR,
  calculateEmergencyFund,
  calculateFD,
  calculateGST,
  calculateHLV,
  calculateInflation,
  calculatePPF,
  calculateRD,
  calculateStepUpSIPComparison,
  formatFinancialYearLabel,
} from '../../lib/calculatorMath';
import { getCalculatorEntry } from '../../lib/calculatorRegistry';
import { AdvancedReportPayload } from '../../lib/advancedSummaryExport';
import { downloadAdvancedSummaryPdf } from '../../lib/advancedPdfExport';
import { downloadSipSummaryPdf } from '../../lib/sipPdfExport';
import { SipSummaryExportPayload } from '../../lib/sipSummaryExport';
import { SIPSummarySheetModal } from '../SIPSummarySheetModal';
import { AdvancedSummarySheetModal } from './AdvancedSummarySheetModal';
import {
  DonutSummary,
  GrowthChart,
  PrimaryCta,
  SERIES_PRIMARY,
  SERIES_SECONDARY,
  SERIES_TERTIARY,
  ShareButton,
  Slider,
  SummaryRow,
  buildCalculatorWhatsAppHref,
} from './CalculatorPrimitives';
import { formatCurrency, formatExactInr } from '../../lib/utils';
import { SITE_CONFIG } from '../../config/site';

interface ActionButtonsProps {
  onDownloadPdf: () => Promise<void>;
  onOpenSummary: () => void;
  shareTitle: string;
  shareSummary: string;
  pdfLabel?: string;
  disabled?: boolean;
  disabledReason?: string;
}

const ReportActionBar: React.FC<ActionButtonsProps> = ({
  onDownloadPdf,
  onOpenSummary,
  shareTitle,
  shareSummary,
  pdfLabel = 'Download PDF',
  disabled = false,
  disabledReason,
}) => {
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);

  const handlePdf = async () => {
    if (disabled || pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await onDownloadPdf();
      setPdfSaved(true);
      setTimeout(() => setPdfSaved(false), 2000);
    } finally {
      setPdfDownloading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={disabled || pdfDownloading}
        title={disabled ? disabledReason : undefined}
        onClick={handlePdf}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#059669] hover:bg-[#047857] border border-[#059669] text-xs font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {pdfSaved ? <Check size={13} /> : <Download size={13} />}
        <span>{pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : pdfLabel}</span>
      </button>
      <button
        type="button"
        disabled={disabled}
        title={disabled ? disabledReason : undefined}
        onClick={() => {
          if (!disabled) onOpenSummary();
        }}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:border-[#059669] hover:text-[#059669] dark:hover:text-[#34D399] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <FileText size={13} />
        <span>Summary Sheet</span>
      </button>
      <ShareButton title={shareTitle} summary={shareSummary} />
    </div>
  );
};

const ExpandableScheduleTable: React.FC<{
  title: string;
  headers: Array<{ label: string; align?: 'left' | 'right' }>;
  rows: Array<string[]>;
  truncationNote?: string;
}> = ({ title, headers, rows, truncationNote }) => {
  const [expanded, setExpanded] = useState(false);
  if (rows.length === 0) return null;

  return (
    <div className="border-t border-[#E2E8F0] dark:border-slate-800 px-6 sm:px-8 py-4 bg-white dark:bg-[#0F172A]">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between gap-3 text-xs font-semibold text-[#0F172A] dark:text-slate-200 hover:text-[#059669] dark:hover:text-[#34D399] transition-colors cursor-pointer"
      >
        <span>
          {title} ({rows.length} rows{truncationNote ? ' — capped' : ''})
        </span>
        {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>

      {expanded && (
        <div className="mt-4 space-y-2.5">
          <div className="overflow-x-auto border border-[#E2E8F0] dark:border-slate-800 rounded-xl max-h-72">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="sticky top-0 bg-[#F8FAFC] dark:bg-slate-900 border-b border-[#E2E8F0] dark:border-slate-800 text-slate-600 dark:text-slate-400">
                <tr>
                  {headers.map((h) => (
                    <th
                      key={h.label}
                      className={`py-2.5 px-3 font-semibold whitespace-nowrap ${
                        h.align === 'right' ? 'text-right' : 'text-left'
                      }`}
                    >
                      {h.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F8FAFC] dark:hover:bg-slate-800/40">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-2 px-3 whitespace-nowrap tabular-nums ${
                          headers[cIdx]?.align === 'right' ? 'text-right' : 'text-left'
                        } ${cIdx === 0 ? 'font-medium text-[#0F172A] dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {truncationNote && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-300/70 dark:border-amber-700/60 bg-amber-50/80 dark:bg-amber-950/20 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
              <AlertTriangle size={14} className="shrink-0 mt-0.5 text-amber-600" />
              <span>{truncationNote}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 1. FIXED DEPOSIT (FD) CALCULATOR
// ============================================================================

export interface FDState {
  principal: number;
  rate: number;
  durationValue: number;
  durationUnit: DurationUnit;
  compounding: CompoundingFrequency;
}

export const FDCalculator: React.FC<{
  state: FDState;
  onChange: (patch: Partial<FDState>) => void;
}> = ({ state, onChange }) => {
  const { principal, rate, durationValue, durationUnit, compounding } = state;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showSheet, setShowSheet] = useState(false);

  const entry = getCalculatorEntry('fd');
  const res = useMemo(
    () => calculateFD(principal, rate, durationValue, durationUnit, compounding),
    [principal, rate, durationValue, durationUnit, compounding]
  );

  const durationLabel = `${durationValue} ${durationUnit === 'years' ? (durationValue === 1 ? 'Year' : 'Years') : durationValue === 1 ? 'Month' : 'Months'}`;
  const compoundingLabel =
    compounding === 'half-yearly'
      ? 'Half-Yearly'
      : compounding.charAt(0).toUpperCase() + compounding.slice(1);

  const reportPayload: AdvancedReportPayload = useMemo(
    () => ({
      id: 'fd',
      filename: `FinAura-FD-Report-${durationValue}${durationUnit === 'years' ? 'Y' : 'M'}`,
      reportTitle: 'Fixed Deposit (FD) Maturity Summary',
      metaRight: `${compoundingLabel} Compounding`,
      assumptions: [
        { label: 'Deposit Principal', value: formatCurrency(principal) },
        { label: 'Interest Rate', value: `${rate.toFixed(1)}% p.a.` },
        { label: 'Tenure', value: durationLabel },
        { label: 'Compounding', value: compoundingLabel },
        { label: 'Effective Annual Yield', value: `${res.effectiveAnnualYieldPct.toFixed(2)}% p.a.` },
      ],
      metrics: [
        { label: 'Principal Amount', value: formatCurrency(res.principal) },
        { label: 'Total Interest Earned', value: formatCurrency(res.totalInterest) },
        { label: 'Maturity Amount', value: formatCurrency(res.maturityAmount), highlight: true },
      ],
      donut: {
        title: 'Maturity Split',
        primaryLabel: 'Principal',
        primaryValue: res.principal,
        secondaryLabel: 'Total Interest',
        secondaryValue: res.totalInterest,
        centerLabel: 'Maturity Value',
        centerValueText: formatCurrency(res.maturityAmount),
      },
      trajectory: {
        title: `FD Growth (${compoundingLabel})`,
        seriesALabel: 'Principal',
        seriesBLabel: 'Maturity Balance',
        chartData: res.chartData.map((d) => ({
          name: d.name,
          seriesA: d.Principal,
          seriesB: d.Value,
        })),
      },
      table: {
        title: 'Period-Wise FD Growth Schedule',
        columns: [
          { header: 'Period', align: 'left' },
          { header: 'Opening Balance', align: 'right' },
          { header: 'Period Interest', align: 'right', accent: 'positive' },
          { header: 'Cumulative Interest', align: 'right' },
          { header: 'Closing Value', align: 'right', accent: 'bold' },
        ],
        rows: res.schedule.map((row) => [
          row.period,
          formatCurrency(row.openingBalance),
          formatCurrency(row.periodInterest),
          formatCurrency(row.cumulativeInterest),
          formatCurrency(row.closingBalance),
        ]),
      },
      disclaimer: entry.disclosure,
    }),
    [principal, rate, durationValue, durationUnit, durationLabel, compoundingLabel, res, entry.disclosure]
  );

  const shareSummary = `Principal: ${formatCurrency(principal)}\nInterest Rate: ${rate.toFixed(1)}% p.a. (${compoundingLabel})\nTenure: ${durationLabel}\nTotal Interest: ${formatCurrency(res.totalInterest)}\nMaturity Amount: ${formatCurrency(res.maturityAmount)}`;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                {(
                  [
                    { label: 'Years', unit: 'years' },
                    { label: 'Months', unit: 'months' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.unit}
                    type="button"
                    onClick={() => {
                      const nextVal =
                        opt.unit === 'months'
                          ? Math.min(120, Math.max(1, durationUnit === 'years' ? durationValue * 12 : durationValue))
                          : Math.min(30, Math.max(1, durationUnit === 'months' ? Math.round(durationValue / 12) : durationValue));
                      onChange({ durationUnit: opt.unit, durationValue: nextVal });
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      durationUnit === opt.unit
                        ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <ReportActionBar
                onDownloadPdf={() => downloadAdvancedSummaryPdf(reportPayload)}
                onOpenSummary={() => setShowSheet(true)}
                shareTitle="Fixed Deposit (FD) Calculator"
                shareSummary={shareSummary}
                disabled={principal <= 0 || durationValue <= 0}
                disabledReason="Enter a positive deposit amount and tenure to export."
              />
            </div>

            <div className="space-y-6">
              <Slider
                label="Deposit amount"
                value={principal}
                onChange={(v) => onChange({ principal: v })}
                min={5000}
                max={10000000}
                step={5000}
                prefix="₹"
              />
              <Slider
                label="Interest rate (p.a.)"
                value={rate}
                onChange={(v) => onChange({ rate: v })}
                min={2}
                max={14}
                step={0.1}
                suffix="%"
              />
              <Slider
                label={`Investment duration (${durationUnit})`}
                value={durationValue}
                onChange={(v) => onChange({ durationValue: v })}
                min={1}
                max={durationUnit === 'months' ? 120 : 30}
                step={1}
                suffix={durationUnit === 'months' ? ' Mo' : ' Yr'}
              />

              <div>
                <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">
                  Compounding frequency
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      { id: 'monthly', label: 'Monthly' },
                      { id: 'quarterly', label: 'Quarterly' },
                      { id: 'half-yearly', label: 'Half-Yearly' },
                      { id: 'annually', label: 'Annually' },
                    ] as const
                  ).map((freq) => (
                    <button
                      key={freq.id}
                      type="button"
                      onClick={() => onChange({ compounding: freq.id })}
                      className={`py-2 px-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        compounding === freq.id
                          ? 'border-[#059669] bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#047857] dark:text-[#34D399]'
                          : 'border-[#E2E8F0] dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#CBD5E1]'
                      }`}
                    >
                      {freq.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0]/80 dark:border-slate-800">
            <SummaryRow label="Principal amount" value={formatCurrency(res.principal)} />
            <SummaryRow label="Total interest earned" value={formatCurrency(res.totalInterest)} />
            <SummaryRow
              label="Effective annual yield"
              value={`${res.effectiveAnnualYieldPct.toFixed(2)}% p.a.`}
            />
            <div className="mt-1 pt-2 border-t border-[#E2E8F0]/80 dark:border-slate-800">
              <SummaryRow label="Maturity amount" value={formatCurrency(res.maturityAmount)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <DonutSummary
              data={[
                { name: 'Principal amount', value: res.principal, color: SERIES_PRIMARY },
                { name: 'Total interest', value: res.totalInterest, color: SERIES_SECONDARY },
              ]}
              centerValue={formatCurrency(res.maturityAmount)}
              centerLabel="Maturity Amount"
            />
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {entry.disclosure}
            </p>
          </div>
          <PrimaryCta
            href={buildCalculatorWhatsAppHref('Fixed Deposit (FD) Calculator', shareSummary)}
            label="ENQUIRE ABOUT FIXED INCOME & SAVINGS"
          />
        </div>
      </div>

      <GrowthChart
        data={res.chartData}
        keys={['Principal', 'Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title={`Fixed Deposit Compounding Schedule (${compoundingLabel})`}
        description="Illustrative pre-tax FD principal vs. compounded maturity growth"
        chartType={chartType}
        onChartTypeChange={setChartType}
      />

      <ExpandableScheduleTable
        title="Period-Wise FD Growth Schedule"
        headers={[
          { label: 'Period', align: 'left' },
          { label: 'Opening Balance', align: 'right' },
          { label: 'Period Interest', align: 'right' },
          { label: 'Cumulative Interest', align: 'right' },
          { label: 'Closing Balance', align: 'right' },
        ]}
        rows={reportPayload.table?.rows ?? []}
      />

      <AdvancedSummarySheetModal
        isOpen={showSheet}
        onClose={() => setShowSheet(false)}
        payload={reportPayload}
      />
    </div>
  );
};

// ============================================================================
// 2. RECURRING DEPOSIT (RD) CALCULATOR
// ============================================================================

export interface RDState {
  monthlyDeposit: number;
  rate: number;
  durationValue: number;
  durationUnit: DurationUnit;
}

export const RDCalculator: React.FC<{
  state: RDState;
  onChange: (patch: Partial<RDState>) => void;
}> = ({ state, onChange }) => {
  const { monthlyDeposit, rate, durationValue, durationUnit } = state;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showSheet, setShowSheet] = useState(false);

  const entry = getCalculatorEntry('rd');
  const res = useMemo(
    () => calculateRD(monthlyDeposit, rate, durationValue, durationUnit),
    [monthlyDeposit, rate, durationValue, durationUnit]
  );

  const durationLabel = `${res.totalMonths} Months (${(res.totalMonths / 12).toFixed(1)} Yrs)`;

  const reportPayload: AdvancedReportPayload = useMemo(
    () => ({
      id: 'rd',
      filename: `FinAura-RD-Report-${res.totalMonths}M`,
      reportTitle: 'Recurring Deposit (RD) Maturity Summary',
      metaRight: 'Quarterly Compounding Convention',
      assumptions: [
        { label: 'Monthly Deposit', value: formatCurrency(monthlyDeposit) },
        { label: 'Annual Interest Rate', value: `${rate.toFixed(1)}% p.a.` },
        { label: 'Tenure', value: durationLabel },
        { label: 'Compounding', value: 'Quarterly (Bank Std)' },
      ],
      metrics: [
        { label: 'Total Deposits', value: formatCurrency(res.totalDeposits) },
        { label: 'Total Interest Earned', value: formatCurrency(res.totalInterest) },
        { label: 'Maturity Value', value: formatCurrency(res.maturityValue), highlight: true },
      ],
      donut: {
        title: 'RD Deposit vs. Interest',
        primaryLabel: 'Total Deposits',
        primaryValue: res.totalDeposits,
        secondaryLabel: 'Interest Earned',
        secondaryValue: res.totalInterest,
        centerLabel: 'Maturity Value',
        centerValueText: formatCurrency(res.maturityValue),
      },
      trajectory: {
        title: 'Recurring Deposit Accumulation',
        seriesALabel: 'Total Deposits',
        seriesBLabel: 'Maturity Balance',
        chartData: res.chartData.map((d) => ({
          name: d.name,
          seriesA: d.Deposited,
          seriesB: d.Value,
        })),
      },
      table: {
        title: 'Period-Wise Deposit & Interest Schedule',
        columns: [
          { header: 'Period', align: 'left' },
          { header: 'Period Deposit', align: 'right' },
          { header: 'Total Deposits', align: 'right' },
          { header: 'Period Interest', align: 'right', accent: 'positive' },
          { header: 'Closing Balance', align: 'right', accent: 'bold' },
        ],
        rows: res.schedule.map((row) => [
          row.period,
          formatCurrency(row.periodDeposit),
          formatCurrency(row.cumulativeDeposits),
          formatCurrency(row.periodInterest),
          formatCurrency(row.closingBalance),
        ]),
      },
      disclaimer: entry.disclosure,
    }),
    [monthlyDeposit, rate, durationLabel, res, entry.disclosure]
  );

  const shareSummary = `Monthly RD: ${formatCurrency(monthlyDeposit)}\nRate: ${rate.toFixed(1)}% p.a. (Quarterly compounding)\nTenure: ${durationLabel}\nTotal Deposits: ${formatCurrency(res.totalDeposits)}\nInterest Earned: ${formatCurrency(res.totalInterest)}\nMaturity Value: ${formatCurrency(res.maturityValue)}`;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                  {(
                    [
                      { label: 'Months', unit: 'months' },
                      { label: 'Years', unit: 'years' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.unit}
                      type="button"
                      onClick={() => {
                        const nextVal =
                          opt.unit === 'years'
                            ? Math.min(10, Math.max(1, durationUnit === 'months' ? Math.round(durationValue / 12) : durationValue))
                            : Math.min(120, Math.max(6, durationUnit === 'years' ? durationValue * 12 : durationValue));
                        onChange({ durationUnit: opt.unit, durationValue: nextVal });
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        durationUnit === opt.unit
                          ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">
                  Quarterly compounding
                </span>
              </div>

              <ReportActionBar
                onDownloadPdf={() => downloadAdvancedSummaryPdf(reportPayload)}
                onOpenSummary={() => setShowSheet(true)}
                shareTitle="Recurring Deposit (RD) Calculator"
                shareSummary={shareSummary}
                disabled={monthlyDeposit <= 0 || durationValue <= 0}
                disabledReason="Enter a positive monthly deposit and tenure to export."
              />
            </div>

            <div className="space-y-6">
              <Slider
                label="Monthly deposit"
                value={monthlyDeposit}
                onChange={(v) => onChange({ monthlyDeposit: v })}
                min={500}
                max={500000}
                step={500}
                prefix="₹"
              />
              <Slider
                label="Annual interest rate"
                value={rate}
                onChange={(v) => onChange({ rate: v })}
                min={2}
                max={14}
                step={0.1}
                suffix="%"
              />
              <Slider
                label={`Deposit duration (${durationUnit})`}
                value={durationValue}
                onChange={(v) => onChange({ durationValue: v })}
                min={durationUnit === 'months' ? 6 : 1}
                max={durationUnit === 'months' ? 120 : 10}
                step={1}
                suffix={durationUnit === 'months' ? ' Mo' : ' Yr'}
              />
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0]/80 dark:border-slate-800">
            <SummaryRow label="Total deposits" value={formatCurrency(res.totalDeposits)} />
            <SummaryRow label="Total interest earned" value={formatCurrency(res.totalInterest)} />
            <div className="mt-1 pt-2 border-t border-[#E2E8F0]/80 dark:border-slate-800">
              <SummaryRow label="Maturity value" value={formatCurrency(res.maturityValue)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <DonutSummary
              data={[
                { name: 'Total deposits', value: res.totalDeposits, color: SERIES_PRIMARY },
                { name: 'Interest earned', value: res.totalInterest, color: SERIES_SECONDARY },
              ]}
              centerValue={formatCurrency(res.maturityValue)}
              centerLabel="Maturity Value"
            />
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {entry.disclosure}
            </p>
          </div>
          <PrimaryCta
            href={buildCalculatorWhatsAppHref('Recurring Deposit (RD) Calculator', shareSummary)}
            label="ENQUIRE ABOUT RECURRING SAVINGS"
          />
        </div>
      </div>

      <GrowthChart
        data={res.chartData}
        keys={['Deposited', 'Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title="Recurring Deposit Growth Curve"
        description="Cumulative monthly RD installments vs. quarterly compounded maturity balance"
        chartType={chartType}
        onChartTypeChange={setChartType}
      />

      <ExpandableScheduleTable
        title="Period-Wise RD Deposit & Interest Schedule"
        headers={[
          { label: 'Period', align: 'left' },
          { label: 'Period Deposit', align: 'right' },
          { label: 'Cumulative Deposits', align: 'right' },
          { label: 'Period Interest', align: 'right' },
          { label: 'Closing Balance', align: 'right' },
        ]}
        rows={reportPayload.table?.rows ?? []}
      />

      <AdvancedSummarySheetModal
        isOpen={showSheet}
        onClose={() => setShowSheet(false)}
        payload={reportPayload}
      />
    </div>
  );
};

// ============================================================================
// 3. PUBLIC PROVIDENT FUND (PPF) CALCULATOR
// ============================================================================

export interface PPFState {
  contribution: number;
  contributionMode: PPFContributionMode;
  annualRate: number;
  years: number;
  timing: PPFContributionTiming;
  extendWithContribution: boolean;
  openingFinancialYear: number;
  openingMonth?: number;
}

export const PPFCalculator: React.FC<{
  state: PPFState;
  onChange: (patch: Partial<PPFState>) => void;
}> = ({ state, onChange }) => {
  const { contribution, contributionMode, annualRate, years, timing, extendWithContribution } = state;
  const openingFinancialYear = state.openingFinancialYear ?? PPF_DEFAULT_OPENING_FY;
  const openingMonth = state.openingMonth ?? 4;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showSheet, setShowSheet] = useState(false);

  const entry = getCalculatorEntry('ppf');
  const res = useMemo(
    () =>
      calculatePPF(
        contribution,
        contributionMode,
        annualRate,
        years,
        timing,
        extendWithContribution,
        openingFinancialYear,
        openingMonth
      ),
    [
      contribution,
      contributionMode,
      annualRate,
      years,
      timing,
      extendWithContribution,
      openingFinancialYear,
      openingMonth,
    ]
  );

  const rateDisclosure = `${PPF_RATE_SOURCE}: ${annualRate.toFixed(1)}% p.a. (${PPF_RATE_EFFECTIVE_PERIOD}, Verified ${PPF_RATE_VERIFIED_DATE}).`;

  const reportPayload: AdvancedReportPayload = useMemo(
    () => ({
      id: 'ppf',
      filename: `FinAura-PPF-Report-${res.openingFYLabel.replace(/\s+/g, '')}-${res.completePostOpeningYears}Y`,
      reportTitle: 'Public Provident Fund (PPF) Corpus Summary',
      metaRight: `${res.openingMonthLabel} ${res.openingFYLabel} -> ${res.statutoryMaturityDateLabel}`,
      assumptions: [
        {
          label: 'Account Opening',
          value: `${res.openingMonthLabel} (${res.openingFYLabel}, ${res.openingFYQualifyingMonths} mos)`,
        },
        {
          label: contributionMode === 'annual' ? 'Annual Deposit Input' : 'Monthly Deposit Input',
          value: formatCurrency(contribution),
        },
        {
          label: 'Qualifying Annual Cap',
          value: `${formatCurrency(res.qualifyingAnnualDeposit)} / FY`,
        },
        { label: 'Deposit Timing Rule', value: timing === 'before-5th' ? 'On/Before 5th' : 'After 5th' },
        {
          label: 'Official GoI PPF Rate',
          value: `${annualRate.toFixed(1)}% p.a. (${PPF_RATE_EFFECTIVE_PERIOD})`,
        },
        {
          label: 'Initial Statutory Maturity',
          value: `${res.statutoryMaturityDateLabel} (1+15 FYs)`,
        },
        {
          label: 'Final Projected End',
          value: `${res.projectedWithdrawalDateLabel} (${res.projectedPeriodsCount} FYs${res.extensionBlocks > 0 ? `, ${extendWithContribution ? 'With Contrib' : 'No New Deposit'}` : ''})`,
        },
      ],
      metrics: [
        { label: 'Total Contributions', value: formatCurrency(res.totalContributions) },
        { label: 'Total Interest Earned', value: formatCurrency(res.totalInterest) },
        {
          label: res.extensionBlocks > 0 ? `Extended (${res.projectedWithdrawalDateLabel})` : `Maturity (${res.statutoryMaturityDateLabel})`,
          value: res.isValid ? formatCurrency(res.maturityCorpus) : 'Invalid Input',
          highlight: true,
        },
      ],
      donut: {
        title: 'PPF Corpus Split',
        primaryLabel: 'Contributions',
        primaryValue: res.totalContributions,
        secondaryLabel: 'Interest Earned',
        secondaryValue: res.totalInterest,
        centerLabel: 'Maturity Corpus',
        centerValueText: formatCurrency(res.maturityCorpus),
      },
      trajectory:
        res.isValid && res.chartData.length > 0
          ? {
              title: `PPF Compounding (${res.openingFYLabel} to ${res.finalProjectedFYLabel})`,
              seriesALabel: 'Total Contributed',
              seriesBLabel: 'PPF Balance',
              chartData: res.chartData.map((d) => ({
                name: d.name,
                seriesA: d.Contributed,
                seriesB: d.Value,
              })),
            }
          : undefined,
      table:
        res.isValid && res.schedule.length > 0
          ? {
              title: `PPF Ledger (${res.projectedPeriodsCount} Financial Years: 1 Opening + ${res.completePostOpeningYears} Complete FYs)`,
              columns: [
                { header: 'Financial Year', align: 'left' },
                { header: 'Phase', align: 'left' },
                { header: 'Deposit', align: 'right' },
                { header: 'Interest (31 Mar)', align: 'right', accent: 'positive' },
                { header: 'Closing Balance', align: 'right', accent: 'bold' },
              ],
              rows: res.schedule.map((row) => [
                row.period,
                row.phase,
                formatCurrency(row.annualContribution),
                formatCurrency(row.interestEarned),
                formatCurrency(row.closingBalance),
              ]),
            }
          : undefined,
      disclaimer: `${rateDisclosure} ${entry.disclosure}`,
    }),
    [
      contribution,
      contributionMode,
      timing,
      annualRate,
      extendWithContribution,
      res,
      rateDisclosure,
      entry.disclosure,
    ]
  );

  const shareSummary = `Opening FY: ${res.openingFYLabel}\nStatutory Initial Maturity: ${res.statutoryMaturityDateLabel} (16 FYs incl. opening FY)\nFinal Projected Period: ${res.projectedWithdrawalDateLabel} (${res.projectedPeriodsCount} FYs)\nMode: ${contributionMode === 'annual' ? 'Annual' : 'Monthly'} (${formatCurrency(res.qualifyingAnnualDeposit)}/FY qualifying)\nRate: ${annualRate.toFixed(1)}% p.a. (${PPF_RATE_EFFECTIVE_PERIOD})\nTotal Contributed: ${formatCurrency(res.totalContributions)}\nInterest Earned: ${formatCurrency(res.totalInterest)}\nMaturity Corpus: ${formatCurrency(res.maturityCorpus)}`;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                  {(
                    [
                      { id: 'annual', label: 'Yearly Deposit' },
                      { id: 'monthly', label: 'Monthly Deposit' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        const nextAmt =
                          opt.id === 'monthly' && contributionMode === 'annual'
                            ? Math.round(contribution / 12)
                            : opt.id === 'annual' && contributionMode === 'monthly'
                              ? Math.round(contribution * 12)
                              : contribution;
                        onChange({ contributionMode: opt.id, contribution: nextAmt });
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        contributionMode === opt.id
                          ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                  {(
                    [
                      { id: 'before-5th', label: 'By 5th' },
                      { id: 'after-5th', label: 'After 5th' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChange({ timing: opt.id })}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        timing === opt.id
                          ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <ReportActionBar
                onDownloadPdf={() => downloadAdvancedSummaryPdf(reportPayload)}
                onOpenSummary={() => setShowSheet(true)}
                shareTitle="Public Provident Fund (PPF) Calculator"
                shareSummary={shareSummary}
                disabled={!res.isValid}
                disabledReason={res.validationMessage ?? 'Verify PPF deposit limits and 5-year block tenure.'}
              />
            </div>

            <div className="space-y-6">
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2.5">
                  <div>
                    <label
                      htmlFor="ppf-opening-fy"
                      className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
                    >
                      Account-opening Financial Year
                    </label>
                    <select
                      id="ppf-opening-fy"
                      value={openingFinancialYear}
                      onChange={(e) => onChange({ openingFinancialYear: Number(e.target.value) })}
                      className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#059669]"
                    >
                      {[2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030].map((yr) => (
                        <option key={yr} value={yr}>
                          {formatFinancialYearLabel(yr)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="ppf-opening-month"
                      className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
                    >
                      Opening Month (Opening FY Proration)
                    </label>
                    <select
                      id="ppf-opening-month"
                      value={openingMonth}
                      onChange={(e) => onChange({ openingMonth: Number(e.target.value) })}
                      className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#059669]"
                    >
                      {PPF_OPENING_MONTH_OPTIONS.map((m) => (
                        <option key={m.value} value={m.value}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/40 px-3 py-2">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Initial Statutory Maturity (15 Complete FYs)
                    </div>
                    <div className="font-semibold text-[#0F172A] dark:text-white mt-0.5 tabular-nums">
                      {res.statutoryMaturityDateLabel} ({formatFinancialYearLabel(openingFinancialYear + 15)} end)
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#059669]/25 dark:border-[#10B981]/30 bg-[#ECFDF5] dark:bg-[#059669]/12 px-3 py-2">
                    <div className="text-[11px] text-[#047857] dark:text-[#34D399]">
                      Final Projected Horizon ({res.projectedPeriodsCount} FYs total)
                    </div>
                    <div className="font-semibold text-[#047857] dark:text-[#34D399] mt-0.5 tabular-nums">
                      {res.projectedWithdrawalDateLabel}
                      {res.extensionBlocks > 0 ? ` (${res.extensionBlocks}×5Y ext)` : ' (Initial Maturity)'}
                    </div>
                  </div>
                </div>
              </div>

              <Slider
                label={contributionMode === 'annual' ? 'Annual PPF deposit' : 'Monthly PPF deposit'}
                value={contribution}
                onChange={(v) => onChange({ contribution: v })}
                min={0}
                max={contributionMode === 'annual' ? 200000 : 20000}
                step={contributionMode === 'annual' ? 500 : 100}
                prefix="₹"
              />

              {res.isExceedingAnnualCap && (
                <div className="flex items-start gap-2 rounded-lg border border-amber-300/70 dark:border-amber-700/60 bg-amber-50/80 dark:bg-amber-950/20 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
                  <AlertTriangle size={14} className="shrink-0 mt-0.5 text-amber-600" />
                  <span>
                    Annual total ({formatCurrency(res.intendedAnnualDeposit)}) exceeds the statutory{' '}
                    <strong>{formatCurrency(PPF_ANNUAL_MAX)}/FY</strong> PPF ceiling. Excess earns 0% interest and is capped at ₹1,50,000/FY in this projection.
                  </span>
                </div>
              )}

              {!res.isValid && res.validationMessage && (
                <div className="flex items-start gap-2 rounded-lg border border-rose-300/70 dark:border-rose-700/60 bg-rose-50/80 dark:bg-rose-950/20 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
                  <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                  <span>{res.validationMessage}</span>
                </div>
              )}

              <div>
                <Slider
                  label="PPF interest rate (GoI notified / configurable)"
                  value={annualRate}
                  onChange={(v) => onChange({ annualRate: v })}
                  min={4}
                  max={12}
                  step={0.1}
                  suffix="%"
                />
                <div className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  Official rate: <strong>7.1% p.a.</strong> · {PPF_RATE_EFFECTIVE_PERIOD} ·{' '}
                  {PPF_RATE_SOURCE} (Verified {PPF_RATE_VERIFIED_DATE})
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Post-opening complete FYs (15Y base + 5Y extension blocks)
                  </span>
                  <div className="flex gap-1.5">
                    {[15, 20, 25, 30].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => onChange({ years: preset })}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                          years === preset
                            ? 'border-[#059669] bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#047857] dark:text-[#34D399]'
                            : 'border-[#E2E8F0] dark:border-slate-700 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {preset} Yrs
                      </button>
                    ))}
                  </div>
                </div>
                <Slider
                  label="Complete post-opening FYs"
                  value={years}
                  onChange={(v) => onChange({ years: v })}
                  min={15}
                  max={40}
                  step={5}
                  suffix=" Yr"
                />
              </div>

              {years > 15 && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/40 px-4 py-3">
                  <div>
                    <div className="text-xs font-semibold text-[#0F172A] dark:text-slate-200">
                      5-Year Extension Mode (Post-Opening Years 16–{years})
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Form 4 allows extending in 5-year blocks with or without fresh contributions.
                    </div>
                  </div>
                  <div className="inline-flex bg-slate-200/70 dark:bg-slate-800 p-0.5 rounded-lg">
                    {(
                      [
                        { label: 'With Contributions', val: true },
                        { label: 'No Fresh Deposit', val: false },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => onChange({ extendWithContribution: opt.val })}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          extendWithContribution === opt.val
                            ? 'bg-white dark:bg-slate-700 text-[#059669] dark:text-[#34D399] shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0]/80 dark:border-slate-800">
            <SummaryRow
              label="Total financial years modeled"
              value={res.isValid ? `${res.projectedPeriodsCount} FYs (1 Open + ${res.completePostOpeningYears})` : '—'}
            />
            <SummaryRow label="Total contributions" value={formatCurrency(res.totalContributions)} />
            <SummaryRow label="Total interest earned" value={formatCurrency(res.totalInterest)} />
            <div className="mt-1 pt-2 border-t border-[#E2E8F0]/80 dark:border-slate-800">
              <SummaryRow
                label={res.extensionBlocks > 0 ? `Extended corpus (${res.projectedWithdrawalDateLabel})` : `Maturity corpus (${res.statutoryMaturityDateLabel})`}
                value={res.isValid ? formatCurrency(res.maturityCorpus) : '—'}
                emphasized
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <DonutSummary
              data={[
                { name: 'Total contributions', value: res.totalContributions, color: SERIES_PRIMARY },
                { name: 'Interest earned', value: res.totalInterest, color: SERIES_SECONDARY },
              ]}
              centerValue={res.isValid ? formatCurrency(res.maturityCorpus) : '—'}
              centerLabel={res.isValid ? res.projectedWithdrawalDateLabel : 'Check Inputs'}
            />
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {rateDisclosure} {entry.disclosure}
            </p>
          </div>
          <PrimaryCta
            href={buildCalculatorWhatsAppHref('Public Provident Fund (PPF) Calculator', shareSummary)}
            label="DISCUSS TAX-SAVING & RETIREMENT OPTIONS"
          />
        </div>
      </div>

      {res.isValid && res.chartData.length > 0 && (
        <GrowthChart
          data={res.chartData}
          keys={['Contributed', 'Value']}
          colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
          title={`PPF Balance Projection (${res.openingFYLabel} to ${res.finalProjectedFYLabel})`}
          description="Scheme 2019: Account opens mid-FY + 15 complete FYs (April 1 maturity), compounded every March 31 on lowest 5th-to-month-end balance"
          chartType={chartType}
          onChartTypeChange={setChartType}
        />
      )}

      <ExpandableScheduleTable
        title={`PPF Financial-Year Ledger (${res.projectedPeriodsCount} FYs)`}
        headers={[
          { label: 'Financial Year', align: 'left' },
          { label: 'Phase', align: 'left' },
          { label: 'Contribution', align: 'right' },
          { label: 'Interest (Mar 31)', align: 'right' },
          { label: 'Closing Balance', align: 'right' },
        ]}
        rows={reportPayload.table?.rows ?? []}
      />

      <AdvancedSummarySheetModal
        isOpen={showSheet}
        onClose={() => setShowSheet(false)}
        payload={reportPayload}
      />
    </div>
  );
};

// ============================================================================
// 4. GST CALCULATOR
// ============================================================================

export interface GSTState {
  amount: number;
  rate: number;
  mode: GSTMode;
  supplyType: GSTSupplyType;
}

export const GSTCalculator: React.FC<{
  state: GSTState;
  onChange: (patch: Partial<GSTState>) => void;
}> = ({ state, onChange }) => {
  const { amount, rate, mode, supplyType } = state;
  const [showSheet, setShowSheet] = useState(false);

  const entry = getCalculatorEntry('gst');
  const res = useMemo(
    () => calculateGST(amount, rate, mode, supplyType),
    [amount, rate, mode, supplyType]
  );

  const taxComponentRows =
    supplyType === 'intra-state'
      ? [
          ['CGST (' + res.cgstRatePct.toFixed(2).replace(/\.00$/, '') + '%)', formatExactInr(res.cgstAmount)],
          ['SGST / UTGST (' + res.sgstRatePct.toFixed(2).replace(/\.00$/, '') + '%)', formatExactInr(res.sgstAmount)],
        ]
      : [['IGST (' + res.igstRatePct.toFixed(2).replace(/\.00$/, '') + '%)', formatExactInr(res.igstAmount)]];

  const reportPayload: AdvancedReportPayload = useMemo(
    () => ({
      id: 'gst',
      filename: `FinAura-GST-${res.gstRatePct}pct-${mode}`,
      reportTitle: 'GST Invoice & Tax Breakdown Summary',
      metaRight: `${mode === 'exclusive' ? 'GST Exclusive' : 'GST Inclusive'} · ${supplyType === 'intra-state' ? 'CGST + SGST' : 'IGST'}`,
      assumptions: [
        {
          label: mode === 'exclusive' ? 'Base Amount' : 'Gross Invoice Input',
          value: formatExactInr(res.inputAmount),
        },
        { label: 'GST Rate Applied', value: `${res.gstRatePct}%` },
        { label: 'Calculation Mode', value: mode === 'exclusive' ? 'Exclusive (+GST)' : 'Inclusive (Net + GST)' },
        {
          label: 'Place of Supply',
          value: supplyType === 'intra-state' ? 'Intra-State (CGST+SGST)' : 'Inter-State (IGST)',
        },
      ],
      metrics: [
        { label: 'Taxable Base Value', value: formatExactInr(res.taxableAmount) },
        { label: 'Total GST Amount', value: formatExactInr(res.totalGstAmount) },
        {
          label: 'Final Invoice Total',
          value: formatExactInr(res.finalInvoiceAmount),
          highlight: true,
        },
      ],
      donut: {
        title: 'Invoice Value Split',
        primaryLabel: 'Taxable Base',
        primaryValue: res.taxableAmount,
        secondaryLabel: 'Total GST',
        secondaryValue: res.totalGstAmount,
        centerLabel: 'Invoice Total',
        centerValueText: formatExactInr(res.finalInvoiceAmount),
      },
      table: {
        title: 'GST Tax Component Breakdown (Reconciled to Paisa)',
        columns: [
          { header: 'Component', align: 'left' },
          { header: 'Computed Value', align: 'right', accent: 'bold' },
        ],
        rows: [
          ['Taxable Base Value (Pre-GST)', formatExactInr(res.taxableAmount)],
          ...taxComponentRows,
          ['Total GST Liability', formatExactInr(res.totalGstAmount)],
          ['Total Invoice Amount', formatExactInr(res.finalInvoiceAmount)],
        ],
      },
      disclaimer: entry.disclosure,
    }),
    [mode, supplyType, res, taxComponentRows, entry.disclosure]
  );

  const shareSummary = `Mode: ${mode === 'exclusive' ? 'GST Exclusive' : 'GST Inclusive'} | Rate: ${res.gstRatePct}%\nSupply: ${supplyType === 'intra-state' ? `Intra-State (CGST ${res.cgstRatePct}% + SGST ${res.sgstRatePct}%)` : `Inter-State (IGST ${res.igstRatePct}%)`}\nTaxable Base: ${formatExactInr(res.taxableAmount)}\nTotal GST: ${formatExactInr(res.totalGstAmount)}\nInvoice Total: ${formatExactInr(res.finalInvoiceAmount)}`;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                  {(
                    [
                      { id: 'exclusive', label: 'GST Exclusive' },
                      { id: 'inclusive', label: 'GST Inclusive' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChange({ mode: opt.id })}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        mode === opt.id
                          ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                  {(
                    [
                      { id: 'intra-state', label: 'Intra-State (CGST+SGST)' },
                      { id: 'inter-state', label: 'Inter-State (IGST)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChange({ supplyType: opt.id })}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        supplyType === opt.id
                          ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <ReportActionBar
                onDownloadPdf={() => downloadAdvancedSummaryPdf(reportPayload)}
                onOpenSummary={() => setShowSheet(true)}
                shareTitle="GST Calculator"
                shareSummary={shareSummary}
                disabled={!res.isValid}
                disabledReason={res.validationMessage ?? 'Enter a positive amount to export.'}
              />
            </div>

            {!res.isValid && res.validationMessage && (
              <div className="mb-5 flex items-start gap-2 rounded-lg border border-rose-300/70 dark:border-rose-700/60 bg-rose-50/80 dark:bg-rose-950/20 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
                <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                <span>{res.validationMessage}</span>
              </div>
            )}

            <div className="space-y-6">
              <Slider
                label={mode === 'exclusive' ? 'Taxable value (Excl. GST)' : 'Gross amount (Incl. GST)'}
                value={amount}
                onChange={(v) => onChange({ amount: v })}
                min={0}
                max={10000000}
                step={500}
                prefix="₹"
              />

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    GST 2.0 Rate Presets (56th GST Council · eff. Sep 22, 2025)
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {GST_STANDARD_SLABS.map((slab) => (
                    <button
                      key={slab}
                      type="button"
                      onClick={() => onChange({ rate: slab })}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        rate === slab
                          ? 'border-[#059669] bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#047857] dark:text-[#34D399]'
                          : 'border-[#E2E8F0] dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#CBD5E1]'
                      }`}
                    >
                      {slab}%
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-4">
                  Legacy 12% and 28% rates were phased out under GST 2.0; use the custom rate control below for any specialized or historical rates.
                </p>

                <Slider
                  label="Custom GST rate (%)"
                  value={rate}
                  onChange={(v) => onChange({ rate: v })}
                  min={0}
                  max={40}
                  step={0.25}
                  suffix="%"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0]/80 dark:border-slate-800">
            <SummaryRow label="Taxable base amount" value={formatExactInr(res.taxableAmount)} />
            {supplyType === 'intra-state' ? (
              <>
                <SummaryRow
                  label={`CGST (${res.cgstRatePct.toFixed(2).replace(/\.00$/, '')}%)`}
                  value={formatExactInr(res.cgstAmount)}
                />
                <SummaryRow
                  label={`SGST / UTGST (${res.sgstRatePct.toFixed(2).replace(/\.00$/, '')}%)`}
                  value={formatExactInr(res.sgstAmount)}
                />
              </>
            ) : (
              <SummaryRow
                label={`IGST (${res.igstRatePct.toFixed(2).replace(/\.00$/, '')}%)`}
                value={formatExactInr(res.igstAmount)}
              />
            )}
            <SummaryRow label="Total GST amount" value={formatExactInr(res.totalGstAmount)} />
            <div className="mt-1 pt-2 border-t border-[#E2E8F0]/80 dark:border-slate-800">
              <SummaryRow
                label="Final invoice amount"
                value={formatExactInr(res.finalInvoiceAmount)}
                emphasized
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <DonutSummary
              data={[
                { name: 'Taxable Base', value: res.taxableAmount, color: SERIES_PRIMARY },
                { name: 'Total GST', value: res.totalGstAmount, color: SERIES_SECONDARY },
              ]}
              centerValue={formatExactInr(res.finalInvoiceAmount)}
              centerLabel="Invoice Total"
            />
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              Reconciled exact 2-decimal INR: CGST + SGST + IGST = Total GST; Taxable Base + Total GST = Final Invoice. {entry.disclosure}
            </p>
          </div>
          <PrimaryCta
            href={buildCalculatorWhatsAppHref('GST Calculator', shareSummary)}
            label="ENQUIRE ABOUT GST & TAX LITERACY"
          />
        </div>
      </div>

      <AdvancedSummarySheetModal
        isOpen={showSheet}
        onClose={() => setShowSheet(false)}
        payload={reportPayload}
      />
    </div>
  );
};

// ============================================================================
// 5. CAGR CALCULATOR
// ============================================================================

export interface CAGRState {
  initialValue: number;
  finalValue: number;
  durationValue: number;
  durationUnit: DurationUnit;
}

export const CAGRCalculator: React.FC<{
  state: CAGRState;
  onChange: (patch: Partial<CAGRState>) => void;
}> = ({ state, onChange }) => {
  const { initialValue, finalValue, durationValue, durationUnit } = state;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showSheet, setShowSheet] = useState(false);

  const entry = getCalculatorEntry('cagr');
  const res = useMemo(
    () => calculateCAGR(initialValue, finalValue, durationValue, durationUnit),
    [initialValue, finalValue, durationValue, durationUnit]
  );

  const reportPayload: AdvancedReportPayload = useMemo(
    () => ({
      id: 'cagr',
      filename: `FinAura-CAGR-Report-${res.years.toFixed(1)}Y`,
      reportTitle: 'CAGR (Compound Annual Growth Rate) Report',
      metaRight: `${res.cagrPct.toFixed(2)}% Annualized`,
      assumptions: [
        { label: 'Initial Investment', value: formatCurrency(initialValue) },
        { label: 'Final Portfolio Value', value: formatCurrency(finalValue) },
        {
          label: 'Holding Duration',
          value: `${durationValue} ${durationUnit === 'years' ? 'Years' : 'Months'}`,
        },
        { label: 'Cash-Flow Basis', value: 'Point-to-Point (No Interim Flows)' },
      ],
      metrics: [
        { label: 'Absolute Growth', value: formatCurrency(res.absoluteGrowth) },
        { label: 'Cumulative Return', value: `${res.totalGrowthPct.toFixed(2)}%` },
        {
          label: 'Annualized CAGR',
          value: res.isValid ? `${res.cagrPct.toFixed(2)}% p.a.` : 'Invalid Input',
          highlight: true,
        },
      ],
      donut:
        res.isValid && finalValue > initialValue
          ? {
              title: 'Capital vs. Total Gain',
              primaryLabel: 'Initial Capital',
              primaryValue: initialValue,
              secondaryLabel: 'Net Gain',
              secondaryValue: Math.max(0, finalValue - initialValue),
              centerLabel: 'CAGR p.a.',
              centerValueText: `${res.cagrPct.toFixed(2)}%`,
            }
          : undefined,
      trajectory:
        res.isValid && res.chartData.length > 0
          ? {
              title: 'Smoothed CAGR Trajectory',
              seriesALabel: 'Initial Baseline',
              seriesBLabel: 'Smoothed CAGR Curve',
              chartData: res.chartData.map((d) => ({
                name: d.name,
                seriesA: d.Baseline,
                seriesB: d.Trajectory,
              })),
            }
          : undefined,
      table:
        res.isValid && res.schedule.length > 0
          ? {
              title: 'Annualized Value Trajectory',
              columns: [
                { header: 'Period', align: 'left' },
                { header: 'Smoothed Value', align: 'right', accent: 'bold' },
                { header: 'Period Gain', align: 'right', accent: 'positive' },
              ],
              rows: res.schedule.map((row) => [
                row.period,
                formatCurrency(row.annualizedValue),
                formatCurrency(row.yearlyGain),
              ]),
            }
          : undefined,
      disclaimer: entry.disclosure,
    }),
    [initialValue, finalValue, durationValue, durationUnit, res, entry.disclosure]
  );

  const shareSummary = `Initial Value: ${formatCurrency(initialValue)}\nFinal Value: ${formatCurrency(finalValue)}\nDuration: ${durationValue} ${durationUnit}\nCAGR: ${res.cagrPct.toFixed(2)}% p.a.\nAbsolute Growth: ${formatCurrency(res.absoluteGrowth)} (${res.totalGrowthPct.toFixed(2)}%)`;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                {(
                  [
                    { label: 'Years', unit: 'years' },
                    { label: 'Months', unit: 'months' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.unit}
                    type="button"
                    onClick={() => {
                      const nextVal =
                        opt.unit === 'months'
                          ? Math.min(360, Math.max(1, durationUnit === 'years' ? Math.round(durationValue * 12) : durationValue))
                          : Math.min(40, Math.max(1, durationUnit === 'months' ? Math.round(durationValue / 12) : durationValue));
                      onChange({ durationUnit: opt.unit, durationValue: nextVal });
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      durationUnit === opt.unit
                        ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <ReportActionBar
                onDownloadPdf={() => downloadAdvancedSummaryPdf(reportPayload)}
                onOpenSummary={() => setShowSheet(true)}
                shareTitle="CAGR Calculator"
                shareSummary={shareSummary}
                disabled={!res.isValid}
                disabledReason={res.validationMessage ?? 'Verify initial, final values and duration.'}
              />
            </div>

            {!res.isValid && res.validationMessage && (
              <div className="mb-5 flex items-start gap-2 rounded-lg border border-rose-300/70 dark:border-rose-700/60 bg-rose-50/80 dark:bg-rose-950/20 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
                <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                <span>{res.validationMessage}</span>
              </div>
            )}

            <div className="space-y-6">
              <Slider
                label="Initial investment value"
                value={initialValue}
                onChange={(v) => onChange({ initialValue: v })}
                min={0}
                max={10000000}
                step={5000}
                prefix="₹"
              />
              <Slider
                label="Final portfolio value"
                value={finalValue}
                onChange={(v) => onChange({ finalValue: v })}
                min={0}
                max={50000000}
                step={5000}
                prefix="₹"
              />
              <Slider
                label={`Duration (${durationUnit})`}
                value={durationValue}
                onChange={(v) => onChange({ durationValue: v })}
                min={1}
                max={durationUnit === 'months' ? 360 : 40}
                step={1}
                suffix={durationUnit === 'months' ? ' Mo' : ' Yr'}
              />
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0]/80 dark:border-slate-800">
            <SummaryRow label="Absolute gain / loss" value={formatCurrency(res.absoluteGrowth)} />
            <SummaryRow label="Cumulative percentage return" value={`${res.totalGrowthPct.toFixed(2)}%`} />
            <div className="mt-1 pt-2 border-t border-[#E2E8F0]/80 dark:border-slate-800">
              <SummaryRow
                label="Annualized CAGR"
                value={res.isValid ? `${res.cagrPct.toFixed(2)}% p.a.` : '—'}
                emphasized
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <DonutSummary
              data={[
                { name: 'Initial Value', value: Math.max(0, initialValue), color: SERIES_PRIMARY },
                {
                  name: finalValue >= initialValue ? 'Total Gain' : 'Capital Eroded',
                  value: Math.abs(finalValue - initialValue),
                  color: finalValue >= initialValue ? SERIES_SECONDARY : SERIES_TERTIARY,
                },
              ]}
              centerValue={res.isValid ? `${res.cagrPct.toFixed(2)}%` : '—'}
              centerLabel="Annualized CAGR"
            />
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {entry.disclosure}
            </p>
          </div>
          <PrimaryCta
            href={SITE_CONFIG.investNowUrl}
            label="EXPLORE MUTUAL FUNDS VIA NJ WEALTH"
          />
        </div>
      </div>

      {res.isValid && res.chartData.length > 0 && (
        <GrowthChart
          data={res.chartData}
          keys={['Baseline', 'Trajectory']}
          colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
          title="Smoothed Annualized CAGR Trajectory"
          description="Constant compound growth path from initial value to final value"
          chartType={chartType}
          onChartTypeChange={setChartType}
        />
      )}

      <AdvancedSummarySheetModal
        isOpen={showSheet}
        onClose={() => setShowSheet(false)}
        payload={reportPayload}
      />
    </div>
  );
};

// ============================================================================
// 6. HUMAN LIFE VALUE (HLV) CALCULATOR
// ============================================================================

export interface HLVState {
  currentAge: number;
  retireAge: number;
  annualIncome: number;
  personalExpenses: number;
  dependencyYears: number;
  incomeGrowthRate: number;
  discountRate: number;
  existingLiabilities: number;
  existingFinancialAssets: number;
  existingLifeCover: number;
}

export const HLVCalculator: React.FC<{
  state: HLVState;
  onChange: (patch: Partial<HLVState>) => void;
}> = ({ state, onChange }) => {
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showSheet, setShowSheet] = useState(false);

  const entry = getCalculatorEntry('hlv');
  const res = useMemo(
    () =>
      calculateHLV(
        state.currentAge,
        state.retireAge,
        state.annualIncome,
        state.personalExpenses,
        state.dependencyYears,
        state.incomeGrowthRate,
        state.discountRate,
        state.existingLiabilities,
        state.existingFinancialAssets,
        state.existingLifeCover
      ),
    [state]
  );

  const reportPayload: AdvancedReportPayload = useMemo(
    () => ({
      id: 'hlv',
      filename: `FinAura-HLV-Report-Age${res.currentAge}`,
      reportTitle: 'Human Life Value (HLV) Protection Analysis',
      metaRight: `${res.effectiveDependencyYears} Yrs Horizon`,
      assumptions: [
        { label: 'Age -> Retire', value: `${res.currentAge} -> ${res.retireAge} Yrs` },
        { label: 'Annual Income', value: formatCurrency(res.annualIncome) },
        { label: 'Self-Expenses / Yr', value: formatCurrency(res.personalExpenses) },
        { label: 'Dependency Horizon', value: `${res.effectiveDependencyYears} Years` },
        {
          label: 'Growth / Discount',
          value: `${res.incomeGrowthRate.toFixed(1)}% / ${res.discountRate.toFixed(1)}%`,
        },
        { label: 'Existing Liabilities', value: formatCurrency(res.existingLiabilities) },
        { label: 'Financial Assets', value: formatCurrency(res.existingFinancialAssets) },
        { label: 'Existing Life Cover', value: formatCurrency(res.existingLifeCover) },
      ],
      metrics: [
        { label: 'PV of Future Income', value: formatCurrency(res.pvOfFutureContributions) },
        { label: 'Total Protection Need', value: formatCurrency(res.totalProtectionRequirement) },
        {
          label: res.estimatedProtectionGap > 0 ? 'Estimated Cover Gap' : 'Cover Surplus',
          value: formatCurrency(
            res.estimatedProtectionGap > 0 ? res.estimatedProtectionGap : res.coverageSurplus
          ),
          highlight: true,
        },
      ],
      donut: {
        title: 'Protection Coverage Split',
        primaryLabel: 'Assets + Existing Cover',
        primaryValue: res.existingFinancialAssets + res.existingLifeCover,
        secondaryLabel: 'Remaining Gap',
        secondaryValue: res.estimatedProtectionGap,
        centerLabel: 'Net Need',
        centerValueText: formatCurrency(res.totalProtectionRequirement),
      },
      trajectory: {
        title: 'Discounted Income Replacement Horizon',
        seriesALabel: 'Cumulative PV',
        seriesBLabel: 'Net Protection Need',
        chartData: res.chartData.map((d) => ({
          name: d.name,
          seriesA: d['Cumulative PV'],
          seriesB: d['Net Need'],
        })),
      },
      table: {
        title: 'Year-Wise Present Value Contribution Schedule',
        columns: [
          { header: 'Year (Age)', align: 'left' },
          { header: 'Projected Net Income', align: 'right' },
          { header: 'Present Value', align: 'right', accent: 'positive' },
          { header: 'Cumulative PV', align: 'right', accent: 'bold' },
        ],
        rows: res.schedule.map((row) => [
          `${row.period} (Age ${row.age})`,
          formatCurrency(row.projectedNetContribution),
          formatCurrency(row.presentValueContribution),
          formatCurrency(row.cumulativePv),
        ]),
      },
      disclaimer: entry.disclosure,
    }),
    [res, entry.disclosure]
  );

  const shareSummary = `Age: ${res.currentAge} (Retire ${res.retireAge}) | Horizon: ${res.effectiveDependencyYears} Yrs\nNet Annual Family Contribution: ${formatCurrency(res.netAnnualContribution)}\nPV of Future Contributions: ${formatCurrency(res.pvOfFutureContributions)}\nTotal Protection Requirement: ${formatCurrency(res.totalProtectionRequirement)}\nExisting Cover: ${formatCurrency(res.existingLifeCover)}\nEstimated Protection Gap: ${formatCurrency(res.estimatedProtectionGap)}`;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                <ShieldCheck size={14} className="text-[#059669] dark:text-[#34D399]" />
                <span>Income-Replacement Present Value (No Double-Counting)</span>
              </div>

              <ReportActionBar
                onDownloadPdf={() => downloadAdvancedSummaryPdf(reportPayload)}
                onOpenSummary={() => setShowSheet(true)}
                shareTitle="Human Life Value (HLV) Calculator"
                shareSummary={shareSummary}
                disabled={state.annualIncome <= 0}
                disabledReason="Enter a positive annual income to export."
              />
            </div>

            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Slider
                  label="Current age"
                  value={state.currentAge}
                  onChange={(v) =>
                    onChange({
                      currentAge: v,
                      retireAge: Math.max(v + 1, state.retireAge),
                    })
                  }
                  min={20}
                  max={65}
                  step={1}
                  suffix=" Yr"
                />
                <Slider
                  label="Planned retirement age"
                  value={state.retireAge}
                  onChange={(v) => onChange({ retireAge: Math.max(state.currentAge + 1, v) })}
                  min={Math.min(75, state.currentAge + 1)}
                  max={75}
                  step={1}
                  suffix=" Yr"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <Slider
                  label="Annual gross income"
                  value={state.annualIncome}
                  onChange={(v) => onChange({ annualIncome: v })}
                  min={100000}
                  max={10000000}
                  step={50000}
                  prefix="₹"
                />
                <Slider
                  label="Annual personal self-expenses"
                  value={state.personalExpenses}
                  onChange={(v) => onChange({ personalExpenses: v })}
                  min={0}
                  max={5000000}
                  step={25000}
                  prefix="₹"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <Slider
                  label="Dependency horizon"
                  value={state.dependencyYears}
                  onChange={(v) => onChange({ dependencyYears: v })}
                  min={1}
                  max={40}
                  step={1}
                  suffix=" Yr"
                />
                <Slider
                  label="Income growth"
                  value={state.incomeGrowthRate}
                  onChange={(v) => onChange({ incomeGrowthRate: v })}
                  min={0}
                  max={15}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Discount rate"
                  value={state.discountRate}
                  onChange={(v) => onChange({ discountRate: v })}
                  min={1}
                  max={15}
                  step={0.5}
                  suffix="%"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <Slider
                  label="Existing liabilities"
                  value={state.existingLiabilities}
                  onChange={(v) => onChange({ existingLiabilities: v })}
                  min={0}
                  max={20000000}
                  step={50000}
                  prefix="₹"
                />
                <Slider
                  label="Liquid / financial assets"
                  value={state.existingFinancialAssets}
                  onChange={(v) => onChange({ existingFinancialAssets: v })}
                  min={0}
                  max={20000000}
                  step={50000}
                  prefix="₹"
                />
                <Slider
                  label="Existing life cover"
                  value={state.existingLifeCover}
                  onChange={(v) => onChange({ existingLifeCover: v })}
                  min={0}
                  max={50000000}
                  step={100000}
                  prefix="₹"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0]/80 dark:border-slate-800">
            <SummaryRow
              label="Net annual family contribution"
              value={formatCurrency(res.netAnnualContribution)}
            />
            <SummaryRow
              label="Present value of future earnings"
              value={formatCurrency(res.pvOfFutureContributions)}
            />
            <SummaryRow
              label="Gross protection need (incl. liabilities)"
              value={formatCurrency(res.grossProtectionNeed)}
            />
            <SummaryRow
              label="Total protection requirement (net of assets)"
              value={formatCurrency(res.totalProtectionRequirement)}
            />
            <div className="mt-1 pt-2 border-t border-[#E2E8F0]/80 dark:border-slate-800">
              <SummaryRow
                label={res.estimatedProtectionGap > 0 ? 'Estimated protection gap' : 'Coverage surplus'}
                value={formatCurrency(
                  res.estimatedProtectionGap > 0 ? res.estimatedProtectionGap : res.coverageSurplus
                )}
                emphasized
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <DonutSummary
              data={[
                {
                  name: 'Covered (Assets + Cover)',
                  value: res.existingFinancialAssets + res.existingLifeCover,
                  color: SERIES_PRIMARY,
                },
                {
                  name: 'Remaining Protection Gap',
                  value: res.estimatedProtectionGap,
                  color: SERIES_SECONDARY,
                },
              ]}
              centerValue={formatCurrency(res.totalProtectionRequirement)}
              centerLabel="Net Protection Need"
            />
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {entry.disclosure}
            </p>
          </div>
          <PrimaryCta
            href={buildCalculatorWhatsAppHref('Human Life Value (HLV) Calculator', shareSummary)}
            label="REVIEW TERM PROTECTION LITERACY"
          />
        </div>
      </div>

      <GrowthChart
        data={res.chartData}
        keys={['Cumulative PV', 'Net Need']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title="Cumulative Present Value & Protection Requirement"
        description="Effective dependency horizon capped at remaining working years before retirement"
        chartType={chartType}
        onChartTypeChange={setChartType}
      />

      <AdvancedSummarySheetModal
        isOpen={showSheet}
        onClose={() => setShowSheet(false)}
        payload={reportPayload}
      />
    </div>
  );
};

// ============================================================================
// 7. INFLATION CALCULATOR
// ============================================================================

export interface InflationState {
  mode: InflationMode;
  amount: number;
  rate: number;
  years: number;
}

export const InflationCalculator: React.FC<{
  state: InflationState;
  onChange: (patch: Partial<InflationState>) => void;
}> = ({ state, onChange }) => {
  const { mode, amount, rate, years } = state;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showSheet, setShowSheet] = useState(false);

  const entry = getCalculatorEntry('inflation');
  const res = useMemo(() => calculateInflation(amount, rate, years, mode), [amount, rate, years, mode]);

  const reportPayload: AdvancedReportPayload = useMemo(
    () => ({
      id: 'inflation',
      filename: `FinAura-Inflation-Report-${years}Y`,
      reportTitle: 'Inflation & Purchasing Power Analysis',
      metaRight: `${rate.toFixed(1)}% p.a. · ${years} Yrs`,
      assumptions: [
        {
          label: mode === 'future-cost' ? 'Current Cost / Sum' : 'Future Target Sum',
          value: formatCurrency(amount),
        },
        { label: 'Annual Inflation', value: `${rate.toFixed(1)}% p.a.` },
        { label: 'Horizon', value: `${years} Years` },
        {
          label: 'Analysis Mode',
          value: mode === 'future-cost' ? 'Future Cost' : 'Purchasing Power',
        },
      ],
      metrics: [
        { label: 'Inflated Future Cost', value: formatCurrency(res.futureCost), highlight: mode === 'future-cost' },
        {
          label: 'Present Purchasing Power',
          value: formatCurrency(res.presentPurchasingPower),
          highlight: mode === 'present-purchasing-power',
        },
        {
          label: 'Purchasing Power Erosion',
          value: `${res.purchasingPowerReductionPct.toFixed(1)}%`,
        },
      ],
      donut: {
        title: 'Base Amount vs. Inflation Impact',
        primaryLabel: 'Base Sum',
        primaryValue: amount,
        secondaryLabel: 'Inflation Cost Increase',
        secondaryValue: res.costIncreaseAmount,
        centerLabel: mode === 'future-cost' ? 'Future Cost' : 'Real Value Today',
        centerValueText: formatCurrency(
          mode === 'future-cost' ? res.futureCost : res.presentPurchasingPower
        ),
      },
      trajectory: {
        title:
          mode === 'future-cost'
            ? 'Future Cost Escalation Over Time'
            : 'Real Purchasing Power Decay Over Time',
        seriesALabel: 'Nominal / Starting Sum',
        seriesBLabel: mode === 'future-cost' ? 'Inflated Cost' : 'Real Purchasing Power',
        chartData: res.chartData.map((d) => ({
          name: d.name,
          seriesA: d['Today / Nominal'],
          seriesB: d['Adjusted Value'],
        })),
      },
      table: {
        title: 'Year-Wise Inflation & Purchasing Power Schedule',
        columns: [
          { header: 'Year', align: 'left' },
          { header: 'Future Cost', align: 'right', accent: 'bold' },
          { header: 'Real Value Today', align: 'right' },
          { header: 'Erosion %', align: 'right' },
        ],
        rows: res.schedule.map((row) => [
          row.period,
          formatCurrency(row.inflatedCost),
          formatCurrency(row.realPurchasingPower),
          `${row.purchasingPowerLossPct.toFixed(1)}%`,
        ]),
      },
      disclaimer: entry.disclosure,
    }),
    [mode, amount, rate, years, res, entry.disclosure]
  );

  const shareSummary = `Amount: ${formatCurrency(amount)}\nAnnual Inflation: ${rate.toFixed(1)}% over ${years} Yrs\nFuture Cost: ${formatCurrency(res.futureCost)} (+${res.costIncreasePct.toFixed(1)}%)\nPresent Purchasing Power: ${formatCurrency(res.presentPurchasingPower)} (-${res.purchasingPowerReductionPct.toFixed(1)}%)`;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                {(
                  [
                    { id: 'future-cost', label: 'Future Cost' },
                    { id: 'present-purchasing-power', label: 'Purchasing Power' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ mode: opt.id })}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      mode === opt.id
                        ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <ReportActionBar
                onDownloadPdf={() => downloadAdvancedSummaryPdf(reportPayload)}
                onOpenSummary={() => setShowSheet(true)}
                shareTitle="Inflation Calculator"
                shareSummary={shareSummary}
                disabled={amount <= 0 || years <= 0}
                disabledReason="Enter a positive base amount and horizon to export."
              />
            </div>

            <div className="space-y-6">
              <Slider
                label={
                  mode === 'future-cost'
                    ? 'Current expense / goal cost'
                    : 'Future nominal rupee amount'
                }
                value={amount}
                onChange={(v) => onChange({ amount: v })}
                min={5000}
                max={20000000}
                step={5000}
                prefix="₹"
              />
              <Slider
                label="Annual inflation rate"
                value={rate}
                onChange={(v) => onChange({ rate: v })}
                min={1}
                max={15}
                step={0.5}
                suffix="%"
              />
              <Slider
                label="Time horizon"
                value={years}
                onChange={(v) => onChange({ years: v })}
                min={1}
                max={40}
                step={1}
                suffix=" Yr"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0]/80 dark:border-slate-800">
            <SummaryRow
              label={`Inflated future cost (+${res.costIncreasePct.toFixed(1)}%)`}
              value={formatCurrency(res.futureCost)}
              emphasized={mode === 'future-cost'}
            />
            <SummaryRow
              label={`Present purchasing power (-${res.purchasingPowerReductionPct.toFixed(1)}%)`}
              value={formatCurrency(res.presentPurchasingPower)}
              emphasized={mode === 'present-purchasing-power'}
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <DonutSummary
              data={[
                { name: 'Base Sum', value: amount, color: SERIES_PRIMARY },
                { name: 'Inflation Escalation', value: res.costIncreaseAmount, color: SERIES_SECONDARY },
              ]}
              centerValue={formatCurrency(
                mode === 'future-cost' ? res.futureCost : res.presentPurchasingPower
              )}
              centerLabel={mode === 'future-cost' ? 'Future Cost' : 'Real Value Today'}
            />
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {entry.disclosure}
            </p>
          </div>
          <PrimaryCta
            href={buildCalculatorWhatsAppHref('Inflation Calculator', shareSummary)}
            label="EXPLORE INFLATION-BEATING GOAL OPTIONS"
          />
        </div>
      </div>

      <GrowthChart
        data={res.chartData}
        keys={['Today / Nominal', 'Adjusted Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title={
          mode === 'future-cost'
            ? 'Future Cost Trajectory'
            : 'Real Purchasing Power Trajectory'
        }
        description="Illustrative compounding inflation adjustment over the selected horizon"
        chartType={chartType}
        onChartTypeChange={setChartType}
      />

      <ExpandableScheduleTable
        title="Year-Wise Inflation Schedule"
        headers={[
          { label: 'Year', align: 'left' },
          { label: 'Future Cost', align: 'right' },
          { label: 'Real Value Today', align: 'right' },
          { label: 'Purchasing Power Loss', align: 'right' },
        ]}
        rows={reportPayload.table?.rows ?? []}
      />

      <AdvancedSummarySheetModal
        isOpen={showSheet}
        onClose={() => setShowSheet(false)}
        payload={reportPayload}
      />
    </div>
  );
};

// ============================================================================
// 8. EMERGENCY FUND CALCULATOR
// ============================================================================

export interface EmergencyFundState {
  householdExpenses: number;
  loanEmis: number;
  otherObligations: number;
  coverageMonths: number;
  existingLiquidSavings: number;
  monthlyContribution: number;
}

export const EmergencyFundCalculator: React.FC<{
  state: EmergencyFundState;
  onChange: (patch: Partial<EmergencyFundState>) => void;
}> = ({ state, onChange }) => {
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showSheet, setShowSheet] = useState(false);

  const entry = getCalculatorEntry('emergency-fund');
  const res = useMemo(
    () =>
      calculateEmergencyFund(
        state.householdExpenses,
        state.loanEmis,
        state.otherObligations,
        state.coverageMonths,
        state.existingLiquidSavings,
        state.monthlyContribution
      ),
    [state]
  );

  const timelineText =
    res.remainingGap === 0
      ? 'Target Met'
      : res.estimatedMonthsToGoal !== null
        ? `${res.estimatedMonthsToGoal} Months (${res.estimatedYearsToGoal} Yrs)`
        : 'Add Monthly Savings';

  const reportPayload: AdvancedReportPayload = useMemo(
    () => ({
      id: 'emergency-fund',
      filename: `FinAura-Emergency-Fund-${res.coverageMonths}M`,
      reportTitle: 'Emergency Fund Liquidity Buffer Summary',
      metaRight: `${res.coverageMonths}-Month Reserve Target`,
      assumptions: [
        { label: 'Household Living / Mo', value: formatCurrency(res.monthlyHouseholdExpenses) },
        { label: 'Loan EMIs / Mo', value: formatCurrency(res.monthlyLoanEmis) },
        { label: 'Other Essentials / Mo', value: formatCurrency(res.otherMonthlyObligations) },
        { label: 'Target Coverage', value: `${res.coverageMonths} Months` },
        { label: 'Existing Liquid Savings', value: formatCurrency(res.existingLiquidSavings) },
        { label: 'Monthly Contribution', value: formatCurrency(res.monthlySavingsContribution) },
      ],
      metrics: [
        { label: 'Total Monthly Outflow', value: formatCurrency(res.totalMonthlyOutflow) },
        { label: 'Required Target Reserve', value: formatCurrency(res.requiredEmergencyFund) },
        {
          label: res.remainingGap > 0 ? 'Remaining Funding Gap' : 'Surplus Liquidity',
          value: formatCurrency(res.remainingGap > 0 ? res.remainingGap : res.surplusAmount),
          highlight: true,
        },
        { label: 'Time to Goal', value: timelineText },
      ],
      donut: {
        title: 'Emergency Buffer Status',
        primaryLabel: 'Existing Liquid Savings',
        primaryValue: Math.min(res.existingLiquidSavings, res.requiredEmergencyFund || res.existingLiquidSavings),
        secondaryLabel: 'Remaining Gap',
        secondaryValue: res.remainingGap,
        centerLabel: `${res.coverageProgressPct.toFixed(0)}% Funded`,
        centerValueText: formatCurrency(res.requiredEmergencyFund),
      },
      trajectory:
        res.chartData.length > 0
          ? {
              title: 'Emergency Reserve Buildup Timeline',
              seriesALabel: 'Target Fund',
              seriesBLabel: 'Accumulated Reserve',
              chartData: res.chartData.map((d) => ({
                name: d.name,
                seriesA: d.Target,
                seriesB: d.Reserve,
              })),
            }
          : undefined,
      table:
        res.schedule.length > 0
          ? {
              title: 'Monthly Emergency Reserve Schedule',
              columns: [
                { header: 'Month', align: 'left' },
                { header: 'Monthly Savings', align: 'right' },
                { header: 'Reserve Balance', align: 'right', accent: 'positive' },
                { header: 'Remaining Gap', align: 'right', accent: 'bold' },
                { header: 'Months Covered', align: 'right' },
              ],
              rows: res.schedule.map((row) => [
                row.period,
                formatCurrency(row.monthlyContribution),
                formatCurrency(row.cumulativeReserve),
                formatCurrency(row.remainingGap),
                `${row.monthsCovered} Mo`,
              ]),
              truncationNote: res.isScheduleTruncated
                ? `Schedule & chart capped at ${res.scheduleLimitMonths} months (${res.estimatedMonthsToGoal ?? 'beyond limit'} months total needed at current monthly savings rate).`
                : undefined,
            }
          : undefined,
      disclaimer: entry.disclosure,
    }),
    [res, timelineText, entry.disclosure]
  );

  const shareSummary = `Monthly Essential Outflow: ${formatCurrency(res.totalMonthlyOutflow)}\nCoverage Target: ${res.coverageMonths} Months (${formatCurrency(res.requiredEmergencyFund)})\nExisting Liquid Savings: ${formatCurrency(res.existingLiquidSavings)} (${res.currentlyCoveredMonths.toFixed(1)} mos covered)\nRemaining Gap: ${formatCurrency(res.remainingGap)}\nEstimated Time to Goal: ${timelineText}`;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                {[3, 6, 9, 12].map((mos) => (
                  <button
                    key={mos}
                    type="button"
                    onClick={() => onChange({ coverageMonths: mos })}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      state.coverageMonths === mos
                        ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                    }`}
                  >
                    {mos} Months
                  </button>
                ))}
              </div>

              <ReportActionBar
                onDownloadPdf={() => downloadAdvancedSummaryPdf(reportPayload)}
                onOpenSummary={() => setShowSheet(true)}
                shareTitle="Emergency Fund Calculator"
                shareSummary={shareSummary}
                disabled={!res.isValid}
                disabledReason={res.validationMessage ?? 'Enter essential monthly outflows above ₹0.'}
              />
            </div>

            {!res.isValid && res.validationMessage && (
              <div className="mb-5 flex items-start gap-2 rounded-lg border border-rose-300/70 dark:border-rose-700/60 bg-rose-50/80 dark:bg-rose-950/20 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
                <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                <span>{res.validationMessage}</span>
              </div>
            )}

            <div className="space-y-5">
              <div className="grid sm:grid-cols-3 gap-4">
                <Slider
                  label="Household expenses / mo"
                  value={state.householdExpenses}
                  onChange={(v) => onChange({ householdExpenses: v })}
                  min={0}
                  max={500000}
                  step={1000}
                  prefix="₹"
                />
                <Slider
                  label="Monthly loan EMIs"
                  value={state.loanEmis}
                  onChange={(v) => onChange({ loanEmis: v })}
                  min={0}
                  max={300000}
                  step={1000}
                  prefix="₹"
                />
                <Slider
                  label="Other essentials / mo"
                  value={state.otherObligations}
                  onChange={(v) => onChange({ otherObligations: v })}
                  min={0}
                  max={200000}
                  step={1000}
                  prefix="₹"
                />
              </div>

              <Slider
                label="Target coverage months"
                value={state.coverageMonths}
                onChange={(v) => onChange({ coverageMonths: v })}
                min={1}
                max={24}
                step={1}
                suffix=" Mo"
              />

              <div className="grid sm:grid-cols-2 gap-5">
                <Slider
                  label="Existing liquid emergency savings"
                  value={state.existingLiquidSavings}
                  onChange={(v) => onChange({ existingLiquidSavings: v })}
                  min={0}
                  max={5000000}
                  step={5000}
                  prefix="₹"
                />
                <Slider
                  label="Monthly contribution toward reserve"
                  value={state.monthlyContribution}
                  onChange={(v) => onChange({ monthlyContribution: v })}
                  min={0}
                  max={300000}
                  step={1000}
                  prefix="₹"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2E8F0]/80 dark:border-slate-800 space-y-2">
            <SummaryRow
              label="Combined essential monthly outflow"
              value={formatCurrency(res.totalMonthlyOutflow)}
            />
            <SummaryRow
              label={`Target emergency reserve (${res.coverageMonths} mos)`}
              value={formatCurrency(res.requiredEmergencyFund)}
            />
            <SummaryRow label="Estimated buildup timeline" value={timelineText} />
            <div className="mt-1 pt-2 border-t border-[#E2E8F0]/80 dark:border-slate-800">
              <SummaryRow
                label={res.remainingGap > 0 ? 'Remaining funding gap' : 'Surplus above target'}
                value={formatCurrency(res.remainingGap > 0 ? res.remainingGap : res.surplusAmount)}
                emphasized
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <DonutSummary
              data={[
                {
                  name: 'Existing Liquid Reserve',
                  value: Math.min(
                    res.existingLiquidSavings,
                    res.requiredEmergencyFund || res.existingLiquidSavings
                  ),
                  color: SERIES_PRIMARY,
                },
                { name: 'Remaining Gap', value: res.remainingGap, color: SERIES_SECONDARY },
              ]}
              centerValue={`${res.coverageProgressPct.toFixed(0)}%`}
              centerLabel={res.isValid ? `${res.currentlyCoveredMonths.toFixed(1)} Mo Covered` : 'Enter Outflow'}
            />
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {entry.disclosure}
            </p>
          </div>
          <PrimaryCta
            href={buildCalculatorWhatsAppHref('Emergency Fund Calculator', shareSummary)}
            label="ENQUIRE ABOUT LIQUID SAVINGS"
          />
        </div>
      </div>

      {res.isValid && res.chartData.length > 0 && (
        <GrowthChart
          data={res.chartData}
          keys={['Target', 'Reserve']}
          colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
          title="Emergency Fund Accumulation Schedule"
          description={
            res.isChartTruncated
              ? `Monthly buildup path (chart & schedule capped at ${res.scheduleLimitMonths} months)`
              : 'Monthly buildup path from existing liquid savings to full target coverage'
          }
          chartType={chartType}
          onChartTypeChange={setChartType}
        />
      )}

      {res.isValid && (
        <ExpandableScheduleTable
          title="Monthly Emergency Reserve Schedule"
          headers={[
            { label: 'Month', align: 'left' },
            { label: 'Monthly Savings', align: 'right' },
            { label: 'Reserve Balance', align: 'right' },
            { label: 'Remaining Gap', align: 'right' },
            { label: 'Months Covered', align: 'right' },
          ]}
          rows={reportPayload.table?.rows ?? []}
          truncationNote={reportPayload.table?.truncationNote}
        />
      )}

      <AdvancedSummarySheetModal
        isOpen={showSheet}
        onClose={() => setShowSheet(false)}
        payload={reportPayload}
      />
    </div>
  );
};

// ============================================================================
// 9. DEDICATED STEP-UP SIP CALCULATOR (Strict reuse of calculateSIP & SIP PDF)
// ============================================================================

export interface StepUpSIPState {
  amount: number;
  rate: number;
  years: number;
  timing: SIPTiming;
  stepUpType: SIPStepUpType;
  stepUpPct: number;
  stepUpAmount: number;
}

export const StepUpSIPCalculator: React.FC<{
  state: StepUpSIPState;
  onChange: (patch: Partial<StepUpSIPState>) => void;
}> = ({ state, onChange }) => {
  const { amount, rate, years, timing, stepUpType, stepUpPct, stepUpAmount } = state;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showSummarySheet, setShowSummarySheet] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);

  const stepVal = stepUpType === 'percentage' ? stepUpPct : stepUpAmount;
  const comparison = useMemo(
    () => calculateStepUpSIPComparison(amount, rate, years, timing, stepVal, stepUpType),
    [amount, rate, years, timing, stepVal, stepUpType]
  );

  const stepUpRes = comparison.stepUpResult;
  const flatRes = comparison.flatResult;
  const stepLabel =
    stepUpType === 'percentage' ? `${stepUpPct}% / yr` : `+${formatCurrency(stepUpAmount)} / yr`;
  const isExportValid = amount > 0 && years > 0;

  const sipPayload: SipSummaryExportPayload = useMemo(
    () => ({
      monthlyAmount: amount,
      annualRate: rate,
      years,
      timing,
      stepUpEnabled: true,
      stepUpType,
      stepUpPct,
      stepUpAmount,
      totalInvested: stepUpRes.totalInvested,
      estimatedReturns: stepUpRes.estimatedReturns,
      futureValue: stepUpRes.futureValue,
      finalMonthlySip: stepUpRes.finalMonthlySip,
      chartType,
      chartData: stepUpRes.chartData,
      schedule: stepUpRes.schedule,
      comparison: {
        flatTotalInvested: flatRes.totalInvested,
        flatEstimatedReturns: flatRes.estimatedReturns,
        flatFutureValue: flatRes.futureValue,
        additionalInvestedFromStepUp: comparison.additionalInvestedFromStepUp,
        additionalGainFromStepUp: comparison.additionalGainFromStepUp,
        additionalCorpusFromStepUp: comparison.additionalCorpusFromStepUp,
        chartData: comparison.comparisonChartData,
        flatSchedule: flatRes.schedule,
      },
    }),
    [amount, rate, years, timing, stepUpType, stepUpPct, stepUpAmount, stepUpRes, flatRes, comparison, chartType]
  );

  const handleDirectPdf = async () => {
    if (!isExportValid || pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await downloadSipSummaryPdf(sipPayload);
      setPdfSaved(true);
      setTimeout(() => setPdfSaved(false), 2000);
    } finally {
      setPdfDownloading(false);
    }
  };

  const shareSummary = `Initial Monthly SIP: ${formatCurrency(amount)}\nAnnual Step-Up: ${stepLabel}\nFinal Year SIP: ${formatCurrency(stepUpRes.finalMonthlySip)}/mo\nStep-up SIP Corpus: ${formatCurrency(stepUpRes.futureValue)} vs Standard SIP: ${formatCurrency(flatRes.futureValue)}\nExtra Wealth Created by Step-up: +${formatCurrency(comparison.additionalCorpusFromStepUp)}`;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                {(
                  [
                    { label: 'Start of month', value: 'beginning' },
                    { label: 'End of month', value: 'end' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange({ timing: opt.value })}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      timing === opt.value
                        ? 'bg-white dark:bg-[#0F172A] text-[#059669] dark:text-[#34D399] shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={!isExportValid || pdfDownloading}
                  onClick={handleDirectPdf}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#059669] hover:bg-[#047857] border border-[#059669] text-xs font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={!isExportValid}
                  onClick={() => {
                    if (isExportValid) setShowSummarySheet(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:border-[#059669] hover:text-[#059669] dark:hover:text-[#34D399] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText size={13} />
                  <span>Summary Sheet</span>
                </button>
                <ShareButton title="Step-up SIP Calculator" summary={shareSummary} />
              </div>
            </div>

            <div className="space-y-6">
              <Slider
                label="Starting monthly SIP"
                value={amount}
                onChange={(v) => onChange({ amount: v })}
                min={500}
                max={200000}
                step={500}
                prefix="₹"
              />

              <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/40 p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0F172A] dark:text-slate-200">
                    Annual Step-Up Increment Mode
                  </span>
                  <div className="inline-flex bg-slate-200/70 dark:bg-slate-800 p-0.5 rounded-lg">
                    {(
                      [
                        { id: 'percentage', label: 'Percentage (%)' },
                        { id: 'amount', label: 'Fixed Amount (₹)' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onChange({ stepUpType: m.id })}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          stepUpType === m.id
                            ? 'bg-white dark:bg-slate-700 text-[#059669] dark:text-[#34D399] shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {stepUpType === 'percentage' ? (
                  <Slider
                    label="Annual step-up (%)"
                    value={stepUpPct}
                    onChange={(v) => onChange({ stepUpPct: v })}
                    min={1}
                    max={50}
                    step={1}
                    suffix="%"
                  />
                ) : (
                  <Slider
                    label="Annual step-up (₹/mo increase)"
                    value={stepUpAmount}
                    onChange={(v) => onChange({ stepUpAmount: v })}
                    min={500}
                    max={50000}
                    step={500}
                    prefix="₹"
                  />
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Expected return rate (p.a.)"
                  value={rate}
                  onChange={(v) => onChange({ rate: v })}
                  min={1}
                  max={30}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Investment horizon"
                  value={years}
                  onChange={(v) => onChange({ years: v })}
                  min={1}
                  max={40}
                  step={1}
                  suffix=" Yr"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E2E8F0]/80 dark:border-slate-800">
            <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/40 p-3.5">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Standard Flat SIP ({formatCurrency(amount)}/mo)
              </div>
              <div className="text-base font-bold tabular-nums text-[#0F172A] dark:text-white mt-1">
                {formatCurrency(flatRes.futureValue)}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                Invested: {formatCurrency(flatRes.totalInvested)}
              </div>
            </div>

            <div className="rounded-xl border border-[#059669]/30 dark:border-[#10B981]/35 bg-[#ECFDF5] dark:bg-[#059669]/12 p-3.5">
              <div className="text-[11px] font-semibold text-[#047857] dark:text-[#34D399]">
                Step-up SIP ({stepLabel} · Final {formatCurrency(stepUpRes.finalMonthlySip)}/mo)
              </div>
              <div className="text-base font-bold tabular-nums text-[#047857] dark:text-[#34D399] mt-1">
                {formatCurrency(stepUpRes.futureValue)}
              </div>
              <div className="text-[11px] font-medium text-[#059669] dark:text-[#34D399] mt-0.5 tabular-nums">
                Extra wealth vs. flat: +{formatCurrency(comparison.additionalCorpusFromStepUp)}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <DonutSummary
              data={[
                { name: 'Invested amount', value: stepUpRes.totalInvested, color: SERIES_PRIMARY },
                { name: 'Est. returns', value: stepUpRes.estimatedReturns, color: SERIES_SECONDARY },
              ]}
              centerValue={formatCurrency(stepUpRes.futureValue)}
              centerLabel="Step-up Value"
            />
            <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 px-3.5 py-2.5 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Extra Invested Capital</span>
                <span className="font-semibold tabular-nums text-[#0F172A] dark:text-white">
                  +{formatCurrency(comparison.additionalInvestedFromStepUp)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Extra Compounded Gain</span>
                <span className="font-semibold tabular-nums text-[#059669] dark:text-[#34D399]">
                  +{formatCurrency(comparison.additionalGainFromStepUp)}
                </span>
              </div>
            </div>
          </div>
          <PrimaryCta
            href={SITE_CONFIG.investNowUrl}
            label="START STEP-UP SIP VIA NJ WEALTH"
          />
        </div>
      </div>

      <GrowthChart
        data={comparison.comparisonChartData}
        keys={['Standard SIP', 'Step-up SIP']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title="Standard Flat SIP vs. Annual Step-up SIP"
        description={`Illustrative ${years}-year comparison showing how annual ${stepLabel} top-ups accelerate compounding`}
        chartType={chartType}
        onChartTypeChange={setChartType}
      />

      <SIPSummarySheetModal
        isOpen={showSummarySheet}
        onClose={() => setShowSummarySheet(false)}
        payload={sipPayload}
      />
    </div>
  );
};

export const AdvancedInfoNotice: React.FC<{ text: string }> = ({ text }) => (
  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1120]/70 px-4 py-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
    <Info className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" />
    <span>{text}</span>
  </div>
);
