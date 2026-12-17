import React, { Suspense, useEffect, useId, useState } from 'react';
import { formatCurrency, formatCurrencyShort } from '../lib/utils';
import { Share2, Check, Info, FileText, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SIPSummarySheetModal } from './SIPSummarySheetModal';
import { SWPSummarySheetModal } from './SWPSummarySheetModal';
import { LumpsumSummarySheetModal } from './LumpsumSummarySheetModal';
import { ELSSSummarySheetModal } from './ELSSSummarySheetModal';
import { BulkExportModal } from './BulkExportModal';
import {
  CalculatorPlansState,
  DEFAULT_CALCULATOR_PLANS_STATE,
} from '../lib/bulkPdfExport';
import { downloadSipSummaryPdf } from '../lib/sipPdfExport';
import { downloadSwpSummaryPdf } from '../lib/swpPdfExport';
import { downloadLumpsumSummaryPdf } from '../lib/lumpsumPdfExport';
import { downloadElssSummaryPdf } from '../lib/elssPdfExport';
import { downloadRetirementSummaryPdf } from '../lib/retirementPdfExport';
import { downloadTaxSummaryPdf } from '../lib/taxPdfExport';
import { loadCompanyLogo } from '../lib/pdfBranding';
import { lazyWithRetry } from '../lib/lazyWithRetry';
import type {
  GrowthChartProps,
  DonutSummaryProps,
  TaxComparisonChartProps,
} from './CalculatorCharts';

const LazyGrowthChart = lazyWithRetry(() =>
  import('./CalculatorCharts').then((m) => ({ default: m.GrowthChart }))
);
const LazyDonutSummary = lazyWithRetry(() =>
  import('./CalculatorCharts').then((m) => ({ default: m.DonutSummary }))
);
const LazyTaxComparisonChart = lazyWithRetry(() =>
  import('./CalculatorCharts').then((m) => ({ default: m.TaxComparisonChart }))
);
import {
  CalcType,
  calculateSIP,
  calculateLumpsum,
  calculateELSS,
  SECTION_80C_LIMIT,
  calculateSWP,
  calculateSTP,
  calculateRetirement,
  calculateEMI,
  calculateGoal,
  calculateEPF,
  calculateIncomeTax,
  calculateIncomeTaxBracketComparison,
  INCOME_TAX_BRACKET_SAMPLES,
  TaxFinancialYear,
} from '../lib/calculatorMath';

const CALC_TABS: Array<{ id: CalcType; label: string }> = [
  { id: 'sip', label: 'SIP' },
  { id: 'lumpsum', label: 'Lumpsum' },
  { id: 'elss', label: 'ELSS' },
  { id: 'swp', label: 'SWP' },
  { id: 'stp', label: 'STP' },
  { id: 'retirement', label: 'Retirement' },
  { id: 'emi', label: 'Loan EMI' },
  { id: 'goal', label: 'Goal SIP' },
  { id: 'epf', label: 'EPF / PF' },
  { id: 'tax', label: 'Income Tax' },
];

const CALC_TAB_ORDER: CalcType[] = CALC_TABS.map((t) => t.id);

const SERIES_PRIMARY = '#5367FF';
const SERIES_SECONDARY = '#00B386';
const SERIES_TERTIARY = '#F59E0B';

interface CalculatorsProps {
  initialTab?: CalcType;
}

export const Calculators: React.FC<CalculatorsProps> = ({ initialTab }) => {
  const startTab: CalcType = initialTab ?? 'sip';
  const [activeTab, setActiveTab] = useState<CalcType>(startTab);
  const [visitedTabs, setVisitedTabs] = useState<CalcType[]>([startTab]);
  const [plans, setPlans] = useState<CalculatorPlansState>(DEFAULT_CALCULATOR_PLANS_STATE);
  const [showBulkModal, setShowBulkModal] = useState(false);

  const selectTab = (tab: CalcType) => {
    setActiveTab(tab);
    setVisitedTabs((prev) => (prev.includes(tab) ? prev : [...prev, tab]));
  };

  const updatePlan = <K extends keyof CalculatorPlansState>(
    key: K,
    patch: Partial<CalculatorPlansState[K]>
  ) => {
    setPlans((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...patch },
    }));
  };

  useEffect(() => {
    void loadCompanyLogo();
  }, []);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
      setVisitedTabs((prev) => (prev.includes(initialTab) ? prev : [...prev, initialTab]));
    }
  }, [initialTab]);

  return (
    <section id="calculators" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white mb-2">
            Financial Calculators
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
            Simple, interactive financial calculators for SIP, Lumpsum, ELSS (Tax Saver), SWP, STP, Retirement, Loan EMI, Goals, EPF, and Income Tax.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowBulkModal(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/35 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download size={14} />
          <span>Bulk PDF Report</span>
        </button>
      </div>

      {/* Minimal Underline Tabs */}
      <div className="border-b border-stone-200 dark:border-zinc-800 mb-8">
        <div
          role="tablist"
          aria-label="Financial calculator types"
          className="flex overflow-x-auto no-scrollbar gap-6"
        >
          {CALC_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectTab(tab.id)}
                className={`pb-3 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#00B386] text-[#00B386]'
                    : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'sip' && (
        <SIPCalculator
          state={plans.sip}
          onChange={(patch) => updatePlan('sip', patch)}
        />
      )}
      {activeTab === 'lumpsum' && (
        <LumpsumCalculator
          state={plans.lumpsum}
          onChange={(patch) => updatePlan('lumpsum', patch)}
        />
      )}
      {activeTab === 'elss' && (
        <ELSSCalculator
          state={plans.elss}
          onChange={(patch) => updatePlan('elss', patch)}
        />
      )}
      {activeTab === 'swp' && (
        <SWPCalculator
          state={plans.swp}
          onChange={(patch) => updatePlan('swp', patch)}
        />
      )}
      {activeTab === 'stp' && (
        <STPCalculator
          state={plans.stp}
          onChange={(patch) => updatePlan('stp', patch)}
        />
      )}
      {activeTab === 'retirement' && (
        <RetirementCalculator
          state={plans.retirement}
          onChange={(patch) => updatePlan('retirement', patch)}
        />
      )}
      {activeTab === 'emi' && (
        <EMICalculator
          state={plans.emi}
          onChange={(patch) => updatePlan('emi', patch)}
        />
      )}
      {activeTab === 'goal' && (
        <GoalCalculator
          state={plans.goal}
          onChange={(patch) => updatePlan('goal', patch)}
        />
      )}
      {activeTab === 'epf' && (
        <EPFCalculator
          state={plans.epf}
          onChange={(patch) => updatePlan('epf', patch)}
        />
      )}
      {activeTab === 'tax' && (
        <TaxCalculator
          state={plans.tax}
          onChange={(patch) => updatePlan('tax', patch)}
        />
      )}

      <div className="mt-6 flex items-start gap-2.5 text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
        <Info className="w-4 h-4 text-[#00B386] shrink-0 mt-0.5" />
        <p>
          <strong className="text-stone-700 dark:text-stone-300 font-medium">Illustrative &amp; Regulatory Note:</strong>{' '}
          All calculator outputs are mathematical estimates based solely on your assumptions — not personalized investment advice, scheme recommendations, or a certified financial plan. Mutual fund investments are subject to market risks; Regular Plans distributed under AMFI {SITE_CONFIG.amfiArn} via NJ Wealth carry AMC trail commissions (Direct Plans remain available separately), and outputs exclude exit loads, capital gains taxes, and statutory changes unless explicitly modeled.
        </p>
      </div>

      <BulkExportModal
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
        plans={plans}
        visitedTabs={visitedTabs}
        tabOrder={CALC_TAB_ORDER}
      />
    </section>
  );
};

const ShareButton = ({ title, summary }: { title: string; summary: string }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const text = `FinAura Capital — ${title}\n\n${summary}\n\n${SITE_CONFIG.siteUrl}/calculators`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `FinAura Capital — ${title}`, text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Ignore canceled share sheets
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-600 dark:text-stone-300 hover:border-[#00B386] hover:text-[#00B386] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      {copied ? <Check size={13} className="text-[#00B386]" /> : <Share2 size={13} />}
      <span>{copied ? 'Copied' : 'Share'}</span>
    </button>
  );
};

function buildCalculatorWhatsAppHref(title: string, summary: string): string {
  const text = `Hi FinAura Capital! I reviewed the ${title} on your website and would like to enquire about this calculation:\n\n${summary}`;
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

const ChartLoadingBlock = ({ heightClass = 'h-64' }: { heightClass?: string }) => (
  <div
    aria-hidden="true"
    className={`w-full ${heightClass} rounded-xl bg-stone-100/80 dark:bg-zinc-800/40 animate-pulse flex items-center justify-center`}
  >
    <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
      Loading chart...
    </span>
  </div>
);

const GrowthChart: React.FC<GrowthChartProps> = (props) => (
  <Suspense
    fallback={
      <div className="border-t border-stone-200 dark:border-zinc-800 p-6 sm:p-8 bg-stone-50/50 dark:bg-[#111317]">
        <ChartLoadingBlock heightClass="h-64" />
      </div>
    }
  >
    <LazyGrowthChart {...props} />
  </Suspense>
);

const SummaryRow = ({
  label,
  value,
  emphasized = false,
}: {
  label: string;
  value: string;
  emphasized?: boolean;
}) => (
  <div className="flex items-center justify-between gap-4 py-2">
    <span
      className={
        emphasized
          ? 'text-sm font-medium text-stone-900 dark:text-white'
          : 'text-sm text-stone-600 dark:text-stone-400'
      }
    >
      {label}
    </span>
    <span
      className={`tabular-nums ${
        emphasized
          ? 'text-lg sm:text-xl font-bold text-stone-900 dark:text-white'
          : 'text-sm sm:text-base font-semibold text-stone-900 dark:text-stone-100'
      }`}
    >
      {value}
    </span>
  </div>
);

const DonutSummary: React.FC<DonutSummaryProps> = (props) => (
  <Suspense fallback={<ChartLoadingBlock heightClass="h-[252px]" />}>
    <LazyDonutSummary {...props} />
  </Suspense>
);

const TaxComparisonChart: React.FC<TaxComparisonChartProps> = (props) => (
  <Suspense
    fallback={
      <div className="border-t border-stone-200 dark:border-zinc-800 p-6 sm:p-8 bg-stone-50/50 dark:bg-[#111317]">
        <ChartLoadingBlock heightClass="h-64" />
      </div>
    }
  >
    <LazyTaxComparisonChart {...props} />
  </Suspense>
);

const Slider = ({
  label,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
}) => {
  const id = useId();
  const [inputValue, setInputValue] = useState<string>(value.toString());

  useEffect(() => {
    const parsed = parseFloat(inputValue);
    if (inputValue !== '' && parsed !== value) {
      setInputValue(value.toString());
    }
  }, [value]);

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-3">
        <label htmlFor={id} className="text-sm font-medium text-stone-700 dark:text-stone-300">
          {label}
        </label>
        <div className="inline-flex items-center gap-1 bg-[#EBF9F5] dark:bg-[#00B386]/15 rounded-md px-2.5 py-1.5 min-w-[110px] justify-end focus-within:ring-1 focus-within:ring-[#00B386]">
          {prefix && (
            <span className="text-sm font-semibold text-[#009E75] dark:text-[#00D09C] select-none">
              {prefix}
            </span>
          )}
          <input
            id={id}
            type="number"
            min={min}
            max={max}
            step={step}
            value={inputValue}
            onChange={(e) => {
              const raw = e.target.value;
              setInputValue(raw);
              const parsed = parseFloat(raw);
              if (Number.isFinite(parsed)) {
                const upperClamped = Math.min(max, parsed);
                const bounded = min >= 0 ? Math.max(0, upperClamped) : upperClamped;
                if (bounded !== parsed) {
                  setInputValue(bounded.toString());
                }
                onChange(bounded);
              }
            }}
            onBlur={() => {
              const parsed = parseFloat(inputValue);
              const safe = !Number.isFinite(parsed)
                ? min
                : Math.max(min, Math.min(max, parsed));
              setInputValue(safe.toString());
              onChange(safe);
            }}
            className="w-24 bg-transparent text-right text-sm font-semibold tabular-nums text-[#009E75] dark:text-[#00D09C] focus:outline-none"
          />
          {suffix && (
            <span className="text-sm font-semibold text-[#009E75] dark:text-[#00D09C] select-none">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <input
        type="range"
        aria-label={`${label} slider`}
        min={min}
        max={max}
        step={step}
        value={Math.max(min, Math.min(max, value))}
        onChange={(e) => {
          const val = parseFloat(e.target.value);
          setInputValue(val.toString());
          onChange(val);
        }}
        className="w-full h-1.5 bg-stone-200 dark:bg-zinc-700 rounded-full appearance-none cursor-pointer accent-[#00B386]"
      />
    </div>
  );
};

const PrimaryCta = ({ href, label }: { href: string; label: string }) => {
  const externalTitle =
    href === SITE_CONFIG.investNowUrl
      ? `Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`
      : href.startsWith('https://wa.me')
        ? 'Opens external WhatsApp enquiry chat — do not share OTPs, PINs, or passwords'
        : undefined;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={externalTitle}
      className="w-full sm:w-auto inline-flex items-center justify-center bg-[#00B386] hover:bg-[#009E75] text-white text-sm font-semibold px-7 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0"
    >
      {label}
    </a>
  );
};

const SIPCalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['sip'];
  onChange: (patch: Partial<CalculatorPlansState['sip']>) => void;
}) => {
  const { amount, rate, years, timing, stepUpEnabled, stepUpType, stepUpPct, stepUpAmount } = state;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showExportModal, setShowExportModal] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);

  const activeStepUpValue = stepUpEnabled
    ? stepUpType === 'percentage'
      ? stepUpPct
      : stepUpAmount
    : 0;

  const {
    futureValue: fv,
    totalInvested: invested,
    estimatedReturns: returns,
    finalMonthlySip,
    chartData,
    schedule,
  } = calculateSIP(amount, rate, years, timing, activeStepUpValue, stepUpType);

  const sipExportPayload = {
    monthlyAmount: amount,
    annualRate: rate,
    years,
    timing,
    stepUpEnabled,
    stepUpType,
    stepUpPct,
    stepUpAmount,
    totalInvested: invested,
    estimatedReturns: returns,
    futureValue: fv,
    finalMonthlySip,
    chartType,
    chartData,
    schedule,
  };

  const handleDirectPdfDownload = async () => {
    if (pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await downloadSipSummaryPdf(sipExportPayload);
      setPdfSaved(true);
      setTimeout(() => setPdfSaved(false), 2000);
    } finally {
      setPdfDownloading(false);
    }
  };

  const data = [
    { name: 'Invested amount', value: invested, color: SERIES_PRIMARY },
    { name: 'Est. returns', value: Math.max(0, returns), color: SERIES_SECONDARY },
  ];

  const stepUpSummaryLine = stepUpEnabled
    ? stepUpType === 'percentage'
      ? `Annual Step-Up: ${stepUpPct}% (Final SIP: ${formatCurrency(finalMonthlySip)}/mo)`
      : `Annual Top-Up: +${formatCurrency(stepUpAmount)}/yr (Final SIP: ${formatCurrency(finalMonthlySip)}/mo)`
    : null;

  const shareSummary = [
    `Monthly SIP: ${formatCurrency(amount)}`,
    stepUpSummaryLine,
    `Expected Return: ${rate}% p.a.`,
    `Time Period: ${years} yrs`,
    `Total Value: ${formatCurrency(fv)}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <div className="inline-flex bg-stone-100 dark:bg-zinc-800 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => onChange({ timing: 'beginning' })}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    timing === 'beginning'
                      ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  Start of Month
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ timing: 'end' })}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    timing === 'end'
                      ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  End of Month
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={pdfDownloading}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowExportModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText size={13} />
                  <span>Summary Sheet</span>
                </button>
                <ShareButton title="SIP Calculator" summary={shareSummary} />
              </div>
            </div>

            <div className="space-y-7">
              <Slider
                label="Monthly investment"
                value={amount}
                onChange={(v) => onChange({ amount: v })}
                min={500}
                max={200000}
                step={500}
                prefix="₹"
              />
              <Slider
                label="Expected return rate (p.a)"
                value={rate}
                onChange={(v) => onChange({ rate: v })}
                min={1}
                max={25}
                step={0.5}
                suffix="%"
              />
              <Slider
                label="Time period"
                value={years}
                onChange={(v) => onChange({ years: v })}
                min={1}
                max={40}
                step={1}
                suffix="Yr"
              />

              <div className="pt-4 border-t border-stone-100 dark:border-zinc-800">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <label
                      htmlFor="sip-step-up-toggle"
                      className="text-sm font-medium text-stone-700 dark:text-stone-300 cursor-pointer"
                    >
                      Annual step-up / top-up
                    </label>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      Increase your monthly SIP by a % or custom amount every year
                    </p>
                  </div>
                  <button
                    id="sip-step-up-toggle"
                    type="button"
                    role="switch"
                    aria-checked={stepUpEnabled}
                    onClick={() => onChange({ stepUpEnabled: !stepUpEnabled })}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B386] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#14161A] ${
                      stepUpEnabled ? 'bg-[#00B386]' : 'bg-stone-200 dark:bg-zinc-700'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        stepUpEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {stepUpEnabled && (
                  <div className="mt-5 pt-4 border-t border-stone-100 dark:border-zinc-800/80 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                        Step-up method
                      </span>
                      <div className="inline-flex bg-stone-100 dark:bg-zinc-800 p-1 rounded-lg">
                        <button
                          type="button"
                          onClick={() => onChange({ stepUpType: 'percentage' })}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            stepUpType === 'percentage'
                              ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                              : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                          }`}
                        >
                          Percentage (%)
                        </button>
                        <button
                          type="button"
                          onClick={() => onChange({ stepUpType: 'amount' })}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            stepUpType === 'amount'
                              ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                              : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                          }`}
                        >
                          Custom Amount (₹)
                        </button>
                      </div>
                    </div>

                    {stepUpType === 'percentage' ? (
                      <Slider
                        label="Annual step-up rate"
                        value={stepUpPct}
                        onChange={(v) => onChange({ stepUpPct: v })}
                        min={1}
                        max={50}
                        step={1}
                        suffix="%"
                      />
                    ) : (
                      <Slider
                        label="Annual top-up amount"
                        value={stepUpAmount}
                        onChange={(v) => onChange({ stepUpAmount: v })}
                        min={0}
                        max={200000}
                        step={500}
                        prefix="₹"
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label="Invested amount" value={formatCurrency(invested)} />
            <SummaryRow label="Est. returns" value={formatCurrency(returns)} />
            {stepUpEnabled && (
              <SummaryRow
                label={`Final monthly SIP (Yr ${years})`}
                value={formatCurrency(finalMonthlySip)}
              />
            )}
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Total value" value={formatCurrency(fv)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary data={data} centerValue={formatCurrencyShort(fv)} centerLabel="Total value" />
          <PrimaryCta href={SITE_CONFIG.investNowUrl} label="INVEST NOW" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        chartType={chartType}
        onChartTypeChange={setChartType}
        title={
          stepUpEnabled
            ? stepUpType === 'percentage'
              ? `SIP Growth Trajectory (${stepUpPct}% Annual Step-Up)`
              : `SIP Growth Trajectory (+${formatCurrency(stepUpAmount)}/yr Top-Up)`
            : 'SIP Growth Trajectory'
        }
        description="Cumulative invested amount vs projected portfolio value over time."
      />

      <SIPSummarySheetModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        payload={sipExportPayload}
      />
    </div>
  );
};

const LumpsumCalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['lumpsum'];
  onChange: (patch: Partial<CalculatorPlansState['lumpsum']>) => void;
}) => {
  const { principal, rate, years } = state;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showExportModal, setShowExportModal] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);

  const {
    futureValue: fv,
    totalInvested: invested,
    estimatedReturns: returns,
    chartData,
    schedule,
  } = calculateLumpsum(principal, rate, years);

  const data = [
    { name: 'Invested amount', value: invested, color: SERIES_PRIMARY },
    { name: 'Est. returns', value: Math.max(0, returns), color: SERIES_SECONDARY },
  ];

  const lumpsumExportPayload = {
    principal,
    annualRate: rate,
    years,
    totalInvested: invested,
    estimatedReturns: returns,
    futureValue: fv,
    chartType,
    chartData,
    schedule,
  };

  const handleDirectPdfDownload = async () => {
    if (pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await downloadLumpsumSummaryPdf(lumpsumExportPayload);
      setPdfSaved(true);
      setTimeout(() => setPdfSaved(false), 2000);
    } finally {
      setPdfDownloading(false);
    }
  };

  const lumpsumShareSummary = [
    `Lumpsum Investment: ${formatCurrency(principal)}`,
    `Expected Return: ${rate}% p.a.`,
    `Time Period: ${years} yrs`,
    `Est. Returns: ${formatCurrency(returns)}`,
    `Total Value: ${formatCurrency(fv)}`,
  ].join('\n');

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-white">
                Lumpsum Calculator
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={pdfDownloading}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowExportModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText size={13} />
                  <span>Summary Sheet</span>
                </button>
                <ShareButton title="Lumpsum Calculator" summary={lumpsumShareSummary} />
              </div>
            </div>

            <div className="space-y-7">
              <Slider
                label="Total investment"
                value={principal}
                onChange={(v) => onChange({ principal: v })}
                min={5000}
                max={50000000}
                step={5000}
                prefix="₹"
              />
              <Slider
                label="Expected return rate (p.a)"
                value={rate}
                onChange={(v) => onChange({ rate: v })}
                min={1}
                max={25}
                step={0.5}
                suffix="%"
              />
              <Slider
                label="Time period"
                value={years}
                onChange={(v) => onChange({ years: v })}
                min={1}
                max={40}
                step={1}
                suffix="Yr"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label="Invested amount" value={formatCurrency(invested)} />
            <SummaryRow label="Est. returns" value={formatCurrency(returns)} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Total value" value={formatCurrency(fv)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary data={data} centerValue={formatCurrencyShort(fv)} centerLabel="Total value" />
          <PrimaryCta href={SITE_CONFIG.investNowUrl} label="INVEST NOW" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        chartType={chartType}
        onChartTypeChange={setChartType}
        title="Lumpsum Growth Trajectory"
        description="Initial capital vs projected compounded value over your investment horizon."
      />

      <LumpsumSummarySheetModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        payload={lumpsumExportPayload}
      />
    </div>
  );
};

const ELSS_TAX_SLABS = [
  { label: '5% Slab', value: 5 },
  { label: '20% Slab', value: 20 },
  { label: '30% Slab', value: 30 },
];

const ELSSCalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['elss'];
  onChange: (patch: Partial<CalculatorPlansState['elss']>) => void;
}) => {
  const { mode, sipAmount, lumpsumAmount, rate, years, taxSlab, existing80C } = state;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showExportModal, setShowExportModal] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);

  const activeAmount = mode === 'sip' ? sipAmount : lumpsumAmount;

  const {
    eligible80CAmount,
    remaining80CHeadroom,
    effectiveTaxRateWithCess,
    annualTaxSaved,
    totalTaxSaved,
    totalInvested,
    estimatedReturns,
    futureValue,
    effectiveNetInvested,
    totalValueWithTaxSavings,
    lockInYears,
    chartData,
    schedule,
  } = calculateELSS(activeAmount, rate, years, mode, taxSlab, existing80C);

  const data = [
    { name: 'Net outlay', value: effectiveNetInvested, color: SERIES_PRIMARY },
    { name: '80C tax saved', value: Math.max(0, totalTaxSaved), color: SERIES_TERTIARY },
    { name: 'Est. returns', value: Math.max(0, estimatedReturns), color: SERIES_SECONDARY },
  ];

  const elssExportPayload = {
    mode,
    investmentAmount: activeAmount,
    annualRate: rate,
    years,
    taxSlab,
    effectiveTaxRateWithCess,
    existing80C,
    eligible80CAmount,
    remaining80CHeadroom,
    annualTaxSaved,
    totalTaxSaved,
    totalInvested,
    estimatedReturns,
    futureValue,
    effectiveNetInvested,
    totalValueWithTaxSavings,
    lockInYears,
    chartType,
    chartData,
    schedule,
  };

  const handleDirectPdfDownload = async () => {
    if (pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await downloadElssSummaryPdf(elssExportPayload);
      setPdfSaved(true);
      setTimeout(() => setPdfSaved(false), 2000);
    } finally {
      setPdfDownloading(false);
    }
  };

  const elssShareSummary = [
    `Investment Mode: ${mode === 'sip' ? `Monthly SIP (${formatCurrency(sipAmount)}/mo)` : `Lump Sum (${formatCurrency(lumpsumAmount)})`}`,
    `Expected Return: ${rate}% p.a.`,
    `Time Horizon: ${years} yrs (${lockInYears}-yr lock-in)`,
    `Old Regime Slab: ${taxSlab}% (${effectiveTaxRateWithCess.toFixed(1)}% incl. cess)`,
    `Section 80C Tax Saved: ${formatCurrency(totalTaxSaved)}`,
    `Net Effective Outlay: ${formatCurrency(effectiveNetInvested)}`,
    `Projected ELSS Corpus: ${formatCurrency(futureValue)}`,
  ].join('\n');

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <div className="inline-flex bg-stone-100 dark:bg-zinc-800 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => onChange({ mode: 'sip' })}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === 'sip'
                      ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  Monthly SIP
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ mode: 'lumpsum' })}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === 'lumpsum'
                      ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  Lump Sum
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={pdfDownloading}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowExportModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText size={13} />
                  <span>Summary Sheet</span>
                </button>
                <ShareButton title="ELSS Tax-Saver Calculator" summary={elssShareSummary} />
              </div>
            </div>

            <div className="space-y-6">
              {mode === 'sip' ? (
                <Slider
                  label="Monthly ELSS SIP"
                  value={sipAmount}
                  onChange={(v) => onChange({ sipAmount: v })}
                  min={500}
                  max={50000}
                  step={500}
                  prefix="₹"
                />
              ) : (
                <Slider
                  label="Lump sum ELSS investment"
                  value={lumpsumAmount}
                  onChange={(v) => onChange({ lumpsumAmount: v })}
                  min={5000}
                  max={1000000}
                  step={5000}
                  prefix="₹"
                />
              )}

              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Expected return (p.a)"
                  value={rate}
                  onChange={(v) => onChange({ rate: v })}
                  min={1}
                  max={25}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Holding period (3-yr lock-in)"
                  value={years}
                  onChange={(v) => onChange({ years: v })}
                  min={3}
                  max={30}
                  step={1}
                  suffix="Yr"
                />
              </div>

              <div className="pt-4 border-t border-stone-100 dark:border-zinc-800 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-sm font-medium text-stone-700 dark:text-stone-300">
                      Old Regime tax slab
                    </span>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      Section 80C saves {effectiveTaxRateWithCess.toFixed(1)}% incl. 4% cess up to ₹1.50 L/yr
                    </p>
                  </div>
                  <div className="inline-flex bg-stone-100 dark:bg-zinc-800 p-1 rounded-lg">
                    {ELSS_TAX_SLABS.map((slab) => (
                      <button
                        key={slab.value}
                        type="button"
                        onClick={() => onChange({ taxSlab: slab.value })}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          taxSlab === slab.value
                            ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                            : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                        }`}
                      >
                        {slab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <Slider
                  label="Other 80C used (EPF / PPF / LIC)"
                  value={existing80C}
                  onChange={(v) => onChange({ existing80C: v })}
                  min={0}
                  max={SECTION_80C_LIMIT}
                  step={5000}
                  prefix="₹"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label="Total invested" value={formatCurrency(totalInvested)} />
            <SummaryRow label="Est. wealth gain" value={formatCurrency(estimatedReturns)} />
            <SummaryRow
              label={mode === 'sip' ? `Total 80C tax saved (${years} yrs)` : 'Year 1 80C tax saved'}
              value={formatCurrency(totalTaxSaved)}
            />
            <SummaryRow label="Net effective outlay" value={formatCurrency(effectiveNetInvested)} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Projected ELSS corpus" value={formatCurrency(futureValue)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <div className="w-full space-y-6">
            <DonutSummary
              data={data}
              centerValue={formatCurrencyShort(futureValue)}
              centerLabel="ELSS corpus"
            />

            <div className="pt-4 border-t border-stone-100 dark:border-zinc-800 divide-y divide-stone-100 dark:divide-zinc-800">
              <SummaryRow
                label={mode === 'sip' ? 'Eligible 80C deduction / yr' : 'Eligible 80C deduction (Yr 1)'}
                value={`${formatCurrency(eligible80CAmount)} / ${formatCurrency(remaining80CHeadroom)}`}
              />
              {mode === 'sip' && (
                <SummaryRow
                  label="Annual 80C tax saved"
                  value={formatCurrency(annualTaxSaved)}
                />
              )}
              <SummaryRow
                label="Lock-in period"
                value={mode === 'sip' ? `${lockInYears} yrs per SIP` : `${lockInYears} yrs from allotment`}
              />
              <SummaryRow
                label="Corpus + 80C tax saved"
                value={formatCurrency(totalValueWithTaxSavings)}
              />
            </div>
          </div>

          <PrimaryCta href={SITE_CONFIG.investNowUrl} label="START TAX-SAVING ELSS" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        chartType={chartType}
        onChartTypeChange={setChartType}
        title={mode === 'sip' ? 'ELSS SIP Wealth Trajectory' : 'ELSS Lumpsum Wealth Trajectory'}
        description="Cumulative ELSS investment vs illustrative corpus. Sec 80C (₹1.50 L combined cap) applies under Old Tax Regime only; tax saved uses marginal slab + 4% cess (excl. surcharge); 3-yr lock-in applies per installment."
      />

      <ELSSSummarySheetModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        payload={elssExportPayload}
      />
    </div>
  );
};

const SWPCalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['swp'];
  onChange: (patch: Partial<CalculatorPlansState['swp']>) => void;
}) => {
  const { corpus, withdrawal, rate } = state;
  const [chartType, setChartType] = useState<'area' | 'line'>('area');
  const [showExportModal, setShowExportModal] = useState(false);
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);

  const {
    remainingBalance,
    totalWithdrawn,
    monthsActive,
    yearsActive,
    remainingMonthsActive,
    isSustainableIndefinitely,
    reachedMaxHorizon,
    chartData,
    schedule,
  } = calculateSWP(corpus, withdrawal, rate);

  const data = [
    { name: 'Total withdrawn', value: totalWithdrawn, color: SERIES_PRIMARY },
    { name: 'Final value', value: remainingBalance, color: SERIES_SECONDARY },
  ];

  const durationDisplay = isSustainableIndefinitely
    ? 'Perpetual (Yield ≥ Payout)'
    : reachedMaxHorizon
      ? '50+ Years'
      : `${yearsActive}y ${remainingMonthsActive}m`;

  const swpExportPayload = {
    corpus,
    monthlyWithdrawal: withdrawal,
    annualRate: rate,
    remainingBalance,
    totalWithdrawn,
    monthsActive,
    durationDisplay,
    isSustainableIndefinitely,
    reachedMaxHorizon,
    chartType,
    chartData,
    schedule,
  };

  const handleDirectPdfDownload = async () => {
    if (pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await downloadSwpSummaryPdf(swpExportPayload);
      setPdfSaved(true);
      setTimeout(() => setPdfSaved(false), 2000);
    } finally {
      setPdfDownloading(false);
    }
  };

  const swpShareSummary = [
    `Total Investment: ${formatCurrency(corpus)}`,
    `Monthly Withdrawal: ${formatCurrency(withdrawal)}`,
    `Expected Return: ${rate}% p.a.`,
    `Payout Horizon: ${durationDisplay}`,
    `Total Withdrawn: ${formatCurrency(totalWithdrawn)}`,
    `Final Value: ${formatCurrency(remainingBalance)}`,
  ].join('\n');

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-white">SWP Calculator</h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={pdfDownloading}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowExportModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText size={13} />
                  <span>Summary Sheet</span>
                </button>
                <ShareButton title="SWP Calculator" summary={swpShareSummary} />
              </div>
            </div>

            <div className="space-y-7">
              <Slider
                label="Total investment"
                value={corpus}
                onChange={(v) => onChange({ corpus: v })}
                min={100000}
                max={100000000}
                step={100000}
                prefix="₹"
              />
              <Slider
                label="Withdrawal per month"
                value={withdrawal}
                onChange={(v) => onChange({ withdrawal: v })}
                min={1000}
                max={500000}
                step={1000}
                prefix="₹"
              />
              <Slider
                label="Expected return rate (p.a)"
                value={rate}
                onChange={(v) => onChange({ rate: v })}
                min={0}
                max={20}
                step={0.5}
                suffix="%"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label="Total investment" value={formatCurrency(corpus)} />
            <SummaryRow label="Total withdrawal" value={formatCurrency(totalWithdrawn)} />
            <SummaryRow label="Payout horizon" value={durationDisplay} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Final value" value={formatCurrency(remainingBalance)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary
            data={data}
            centerValue={formatCurrencyShort(remainingBalance)}
            centerLabel="Final value"
          />
          <PrimaryCta
            href={buildCalculatorWhatsAppHref('SWP Calculator', swpShareSummary)}
            label="ENQUIRE ON SWP"
          />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Balance', 'Withdrawn']}
        colors={[SERIES_SECONDARY, SERIES_PRIMARY]}
        chartType={chartType}
        onChartTypeChange={setChartType}
        title="SWP Corpus Sustainability"
        description="Remaining investment balance vs cumulative payouts up to a 50-year simulation cap (excludes exit loads, capital gains taxes, and sequence-of-returns volatility)."
      />

      <SWPSummarySheetModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        payload={swpExportPayload}
      />
    </div>
  );
};

const STPCalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['stp'];
  onChange: (patch: Partial<CalculatorPlansState['stp']>) => void;
}) => {
  const { lump, transfer, srcRate, tgtRate } = state;

  const {
    sourceFundRemaining,
    targetFundFinal,
    yearsActive,
    remainingMonthsActive,
    chartData,
  } = calculateSTP(lump, transfer, srcRate, tgtRate);

  const data = [
    { name: 'Source remaining', value: sourceFundRemaining, color: SERIES_PRIMARY },
    { name: 'Target fund', value: targetFundFinal, color: SERIES_SECONDARY },
  ];

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center justify-between gap-3 mb-7">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-white">STP Calculator</h2>
              <ShareButton
                title="STP Calculator"
                summary={`Initial Lumpsum: ${formatCurrency(lump)}\nMonthly Transfer: ${formatCurrency(transfer)}\nTarget Value: ${formatCurrency(targetFundFinal)}`}
              />
            </div>

            <div className="space-y-7">
              <Slider
                label="Initial lumpsum"
                value={lump}
                onChange={(v) => onChange({ lump: v })}
                min={50000}
                max={100000000}
                step={50000}
                prefix="₹"
              />
              <Slider
                label="Monthly transfer"
                value={transfer}
                onChange={(v) => onChange({ transfer: v })}
                min={1000}
                max={1000000}
                step={1000}
                prefix="₹"
              />
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Source return (p.a)"
                  value={srcRate}
                  onChange={(v) => onChange({ srcRate: v })}
                  min={0}
                  max={12}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Target return (p.a)"
                  value={tgtRate}
                  onChange={(v) => onChange({ tgtRate: v })}
                  min={0}
                  max={25}
                  step={0.5}
                  suffix="%"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label="Transfer duration" value={`${yearsActive}y ${remainingMonthsActive}m`} />
            <SummaryRow label="Source remaining" value={formatCurrency(sourceFundRemaining)} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Target fund value" value={formatCurrency(targetFundFinal)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary
            data={data}
            centerValue={formatCurrencyShort(targetFundFinal)}
            centerLabel="Target fund"
          />
          <PrimaryCta href={SITE_CONFIG.investNowUrl} label="START STP" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Source Fund', 'Target Fund', 'Total Portfolio']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY, SERIES_TERTIARY]}
        title="STP Phased Migration Curve"
        description="Illustrative transfer from source debt/liquid fund to target equity scheme (excludes exit loads, short-term capital gains tax on transfers, and market volatility)."
      />
    </div>
  );
};

const RetirementCalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['retirement'];
  onChange: (patch: Partial<CalculatorPlansState['retirement']>) => void;
}) => {
  const {
    currentAge,
    retireAge,
    expenses,
    inflation,
    preReturn,
    postReturn,
    payoutYears,
    existingSavings = 0,
  } = state;
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);

  const safeRetireAge = Math.max(currentAge + 1, retireAge);

  const {
    corpusRequired,
    existingSavingsFutureValue,
    projectedCorpusAtRetire,
    monthlySavingsRequired,
    monthlyExpensesAtRetire,
    investedCapital,
    estimatedReturnGrowth,
    chartData,
    schedule,
  } = calculateRetirement(
    currentAge,
    safeRetireAge,
    expenses,
    inflation,
    preReturn,
    postReturn,
    payoutYears,
    existingSavings
  );

  const data = [
    { name: 'Invested', value: investedCapital, color: SERIES_PRIMARY },
    { name: 'Growth', value: Math.max(0, estimatedReturnGrowth), color: SERIES_SECONDARY },
  ];

  const handleDirectPdfDownload = async () => {
    if (pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await downloadRetirementSummaryPdf({
        currentAge,
        retireAge: safeRetireAge,
        expenses,
        existingSavings,
        existingSavingsFutureValue,
        inflation,
        preReturn,
        postReturn,
        payoutYears,
        monthlyExpensesAtRetire,
        monthlySavingsRequired,
        corpusRequired,
        projectedCorpusAtRetire,
        investedCapital,
        estimatedReturnGrowth,
        chartData,
        schedule,
      });
      setPdfSaved(true);
      setTimeout(() => setPdfSaved(false), 2000);
    } finally {
      setPdfDownloading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-white">Retirement Corpus Estimator</h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={pdfDownloading}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <ShareButton
                  title="Retirement Corpus Estimate"
                  summary={`Retire at Age ${safeRetireAge}\nMonthly Expense Today: ${formatCurrency(expenses)}\nExisting Savings: ${formatCurrency(existingSavings)}\nCorpus Required: ${formatCurrency(corpusRequired)}\nMonthly SIP Needed: ${formatCurrency(monthlySavingsRequired)}`}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Current age"
                  value={currentAge}
                  onChange={(v) => {
                    onChange({
                      currentAge: v,
                      ...(retireAge <= v ? { retireAge: v + 1 } : {}),
                    });
                  }}
                  min={18}
                  max={60}
                  step={1}
                  suffix="Yr"
                />
                <Slider
                  label="Retirement age"
                  value={safeRetireAge}
                  onChange={(v) => onChange({ retireAge: v })}
                  min={currentAge + 1}
                  max={75}
                  step={1}
                  suffix="Yr"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Monthly expenses today"
                  value={expenses}
                  onChange={(v) => onChange({ expenses: v })}
                  min={10000}
                  max={500000}
                  step={5000}
                  prefix="₹"
                />
                <Slider
                  label="Existing retirement savings"
                  value={existingSavings}
                  onChange={(v) => onChange({ existingSavings: v })}
                  min={0}
                  max={20000000}
                  step={50000}
                  prefix="₹"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Inflation rate (p.a)"
                  value={inflation}
                  onChange={(v) => onChange({ inflation: v })}
                  min={1}
                  max={12}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Pre-retire return"
                  value={preReturn}
                  onChange={(v) => onChange({ preReturn: v })}
                  min={4}
                  max={20}
                  step={0.5}
                  suffix="%"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Post-retire return"
                  value={postReturn}
                  onChange={(v) => onChange({ postReturn: v })}
                  min={4}
                  max={14}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Retirement duration"
                  value={payoutYears}
                  onChange={(v) => onChange({ payoutYears: v })}
                  min={10}
                  max={40}
                  step={1}
                  suffix="Yr"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label={`Monthly expense at age ${safeRetireAge}`} value={formatCurrency(monthlyExpensesAtRetire)} />
            {existingSavings > 0 && (
              <SummaryRow
                label="Existing savings at retire"
                value={formatCurrency(existingSavingsFutureValue)}
              />
            )}
            <SummaryRow
              label="Monthly SIP needed"
              value={monthlySavingsRequired === 0 ? '₹0 (Target Met)' : formatCurrency(monthlySavingsRequired)}
            />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Target retirement corpus" value={formatCurrency(corpusRequired)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary
            data={data}
            centerValue={formatCurrencyShort(projectedCorpusAtRetire)}
            centerLabel={existingSavingsFutureValue > corpusRequired ? 'Projected corpus' : 'Target corpus'}
          />
          <PrimaryCta href={SITE_CONFIG.investNowUrl} label="START RETIREMENT SIP" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title="Pre-Retirement Accumulation Path"
        description={
          existingSavings > 0
            ? `Illustrative corpus build-up combining ${formatCurrency(existingSavings)} existing savings + required SIP, inflation-adjusted expenses, and pre-tax returns.`
            : 'Illustrative corpus build-up assuming ₹0 existing dedicated retirement savings, inflation-adjusted post-retirement expenses, and no income taxes.'
        }
      />
    </div>
  );
};

const EMICalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['emi'];
  onChange: (patch: Partial<CalculatorPlansState['emi']>) => void;
}) => {
  const { loanAmount, interestRate, tenure } = state;

  const { monthlyEMI, totalPayment, totalInterest, chartData } = calculateEMI(
    loanAmount,
    interestRate,
    tenure
  );

  const data = [
    { name: 'Principal amount', value: loanAmount, color: SERIES_PRIMARY },
    { name: 'Total interest', value: totalInterest, color: SERIES_SECONDARY },
  ];

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center justify-between gap-3 mb-7">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-white">EMI Calculator</h2>
              <ShareButton
                title="Loan EMI Summary"
                summary={`Loan Amount: ${formatCurrency(loanAmount)}\nInterest: ${interestRate}% p.a.\nTenure: ${tenure} yrs\nMonthly EMI: ${formatCurrency(monthlyEMI)}`}
              />
            </div>

            <div className="space-y-7">
              <Slider
                label="Loan amount"
                value={loanAmount}
                onChange={(v) => onChange({ loanAmount: v })}
                min={50000}
                max={50000000}
                step={50000}
                prefix="₹"
              />
              <Slider
                label="Rate of interest (p.a)"
                value={interestRate}
                onChange={(v) => onChange({ interestRate: v })}
                min={0}
                max={24}
                step={0.1}
                suffix="%"
              />
              <Slider
                label="Loan tenure"
                value={tenure}
                onChange={(v) => onChange({ tenure: v })}
                min={1}
                max={30}
                step={1}
                suffix="Yr"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label="Monthly EMI" value={formatCurrency(monthlyEMI)} emphasized />
            <SummaryRow label="Principal amount" value={formatCurrency(loanAmount)} />
            <SummaryRow label="Total interest" value={formatCurrency(totalInterest)} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Total amount" value={formatCurrency(totalPayment)} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary
            data={data}
            centerValue={formatCurrencyShort(totalPayment)}
            centerLabel="Total payable"
          />
          <PrimaryCta
            href={buildCalculatorWhatsAppHref(
              'EMI Calculator',
              `Loan Amount: ${formatCurrency(loanAmount)}\nInterest: ${interestRate}% p.a.\nTenure: ${tenure} yrs\nMonthly EMI: ${formatCurrency(monthlyEMI)}`
            )}
            label="CREDIT READINESS & EMI QUERY"
          />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Principal Paid', 'Balance']}
        colors={[SERIES_SECONDARY, SERIES_PRIMARY]}
        title="Loan Amortization Balance"
        description="Principal repaid vs remaining balance across your loan tenure."
      />
    </div>
  );
};

const GoalCalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['goal'];
  onChange: (patch: Partial<CalculatorPlansState['goal']>) => void;
}) => {
  const { target, years, returns, inflationRate, existingSavings = 0 } = state;

  const {
    adjustedTargetAmount,
    existingSavingsFutureValue,
    projectedGoalValue,
    monthlySavingsNeeded,
    totalSavingsInvested,
    estimatedGrowthReturns,
    chartData,
  } = calculateGoal(target, years, returns, inflationRate, existingSavings);

  const data = [
    { name: 'Total invested', value: totalSavingsInvested, color: SERIES_PRIMARY },
    { name: 'Est. returns', value: Math.max(0, estimatedGrowthReturns), color: SERIES_SECONDARY },
  ];

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center justify-between gap-3 mb-7">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-white">Goal SIP Calculator</h2>
              <ShareButton
                title="Goal SIP Summary"
                summary={`Goal Cost Today: ${formatCurrency(target)}\nExisting Goal Savings: ${formatCurrency(existingSavings)}\nInflation-Adjusted Target: ${formatCurrency(adjustedTargetAmount)}\nMonthly SIP Needed: ${formatCurrency(monthlySavingsNeeded)}`}
              />
            </div>

            <div className="space-y-7">
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Goal cost (today's value)"
                  value={target}
                  onChange={(v) => onChange({ target: v })}
                  min={100000}
                  max={100000000}
                  step={100000}
                  prefix="₹"
                />
                <Slider
                  label="Existing goal savings"
                  value={existingSavings}
                  onChange={(v) => onChange({ existingSavings: v })}
                  min={0}
                  max={20000000}
                  step={25000}
                  prefix="₹"
                />
              </div>
              <Slider
                label="Time period"
                value={years}
                onChange={(v) => onChange({ years: v })}
                min={1}
                max={35}
                step={1}
                suffix="Yr"
              />
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Expected return (p.a)"
                  value={returns}
                  onChange={(v) => onChange({ returns: v })}
                  min={0}
                  max={25}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Goal inflation (p.a)"
                  value={inflationRate}
                  onChange={(v) => onChange({ inflationRate: v })}
                  min={0}
                  max={12}
                  step={0.5}
                  suffix="%"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label="Adjusted target amount" value={formatCurrency(adjustedTargetAmount)} />
            {existingSavings > 0 && (
              <SummaryRow
                label="Existing savings future value"
                value={formatCurrency(existingSavingsFutureValue)}
              />
            )}
            <SummaryRow label="Total principal invested" value={formatCurrency(totalSavingsInvested)} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow
                label="Monthly SIP needed"
                value={monthlySavingsNeeded === 0 ? '₹0 (Target Met)' : formatCurrency(monthlySavingsNeeded)}
                emphasized
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary
            data={data}
            centerValue={formatCurrencyShort(projectedGoalValue)}
            centerLabel={existingSavingsFutureValue > adjustedTargetAmount ? 'Projected value' : 'Adjusted goal'}
          />
          <PrimaryCta href={SITE_CONFIG.investNowUrl} label="START GOAL SIP" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title="Goal Milestone Curve"
        description={
          existingSavings > 0
            ? `Illustrative SIP trajectory combining ${formatCurrency(existingSavings)} existing goal savings toward your inflation-adjusted milestone.`
            : 'Illustrative SIP trajectory toward your inflation-adjusted milestone assuming ₹0 existing dedicated goal savings and constant return.'
        }
      />
    </div>
  );
};

const EPFCalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['epf'];
  onChange: (patch: Partial<CalculatorPlansState['epf']>) => void;
}) => {
  const {
    basicSalary,
    years,
    rate,
    employeePct,
    employerEpfPct,
    salaryGrowth,
    existingBalance,
  } = state;

  const { finalCorpus, totalContributions, totalInterestEarned, chartData } = calculateEPF(
    basicSalary,
    years,
    rate,
    employeePct,
    employerEpfPct,
    salaryGrowth,
    existingBalance
  );

  const data = [
    { name: 'Contributions', value: totalContributions, color: SERIES_PRIMARY },
    { name: 'Interest earned', value: Math.max(0, totalInterestEarned), color: SERIES_SECONDARY },
  ];

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center justify-between gap-3 mb-7">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-white">EPF / PF Calculator</h2>
              <ShareButton
                title="EPF Corpus Summary"
                summary={`Monthly Basic + DA: ${formatCurrency(basicSalary)}\nService Horizon: ${years} yrs\nInterest Rate: ${rate}% p.a.\nProjected Corpus: ${formatCurrency(finalCorpus)}`}
              />
            </div>

            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Monthly basic + DA"
                  value={basicSalary}
                  onChange={(v) => onChange({ basicSalary: v })}
                  min={10000}
                  max={300000}
                  step={2500}
                  prefix="₹"
                />
                <Slider
                  label="Existing EPF balance"
                  value={existingBalance}
                  onChange={(v) => onChange({ existingBalance: v })}
                  min={0}
                  max={5000000}
                  step={25000}
                  prefix="₹"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Years to retirement"
                  value={years}
                  onChange={(v) => onChange({ years: v })}
                  min={1}
                  max={40}
                  step={1}
                  suffix="Yr"
                />
                <Slider
                  label="EPF interest rate (p.a)"
                  value={rate}
                  onChange={(v) => onChange({ rate: v })}
                  min={6}
                  max={10}
                  step={0.05}
                  suffix="%"
                />
              </div>
              <div className="grid sm:grid-cols-3 gap-5">
                <Slider
                  label="Employee share"
                  value={employeePct}
                  onChange={(v) => onChange({ employeePct: v })}
                  min={10}
                  max={25}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Employer share"
                  value={employerEpfPct}
                  onChange={(v) => onChange({ employerEpfPct: v })}
                  min={0}
                  max={12}
                  step={0.01}
                  suffix="%"
                />
                <Slider
                  label="Salary growth"
                  value={salaryGrowth}
                  onChange={(v) => onChange({ salaryGrowth: v })}
                  min={0}
                  max={15}
                  step={0.5}
                  suffix="%"
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label="Total contributions" value={formatCurrency(totalContributions)} />
            <SummaryRow label="Total interest earned" value={formatCurrency(totalInterestEarned)} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Projected EPF corpus" value={formatCurrency(finalCorpus)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary
            data={data}
            centerValue={formatCurrencyShort(finalCorpus)}
            centerLabel="EPF corpus"
          />
          <PrimaryCta
            href={buildCalculatorWhatsAppHref(
              'EPF / PF Corpus Calculator',
              `Monthly Basic + DA: ${formatCurrency(basicSalary)}\nService Horizon: ${years} yrs\nInterest Rate: ${rate}% p.a.\nProjected Corpus: ${formatCurrency(finalCorpus)}`
            )}
            label="EPFO LITERACY GUIDE"
          />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Contributions', 'Total Corpus']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title="EPF Compounding Schedule"
        description="Monthly running-balance accrual credited annually. Default 8.25% reflects the latest notified FY 2025-26 EPFO rate; statutory wage ceiling moved to ₹25,000/mo from 17 Sep 2026 (S.O. 5109(E))."
      />
    </div>
  );
};

const TAX_FY_OPTIONS: Array<{ label: string; value: TaxFinancialYear }> = [
  { label: 'FY 2026-27', value: '2026-27' },
  { label: 'FY 2025-26', value: '2025-26' },
];

const TaxCalculator = ({
  state,
  onChange,
}: {
  state: CalculatorPlansState['tax'];
  onChange: (patch: Partial<CalculatorPlansState['tax']>) => void;
}) => {
  const {
    grossIncome,
    section80C,
    section80D,
    otherDeductions,
    isSalaried,
    financialYear = '2026-27',
  } = state;
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [pdfSaved, setPdfSaved] = useState(false);

  const result = calculateIncomeTax(
    grossIncome,
    section80C,
    section80D,
    otherDeductions,
    isSalaried,
    financialYear
  );

  const bracketComparison = calculateIncomeTaxBracketComparison(
    section80C,
    section80D,
    otherDeductions,
    isSalaried,
    INCOME_TAX_BRACKET_SAMPLES,
    financialYear
  );

  const recommendationLabel =
    result.recommendedRegime === 'new'
      ? `New Regime saves ${formatCurrency(result.taxSavings)}`
      : result.recommendedRegime === 'old'
        ? `Old Regime saves ${formatCurrency(result.taxSavings)}`
        : 'Both regimes yield equal tax';

  const hasSurcharge = result.newRegime.surcharge > 0 || result.oldRegime.surcharge > 0;

  const taxShareSummary = `Financial Year: FY ${financialYear} (${result.assessmentYear})\nGross Income: ${formatCurrency(grossIncome)}\nNew Regime Tax: ${formatCurrency(result.newRegime.totalTax)}\nOld Regime Tax: ${formatCurrency(result.oldRegime.totalTax)}\n${recommendationLabel}`;

  const handleDirectPdfDownload = async () => {
    if (pdfDownloading) return;
    setPdfDownloading(true);
    try {
      await downloadTaxSummaryPdf({
        financialYear,
        grossIncome,
        section80C,
        section80D,
        otherDeductions,
        isSalaried,
        result,
        bracketComparison,
      });
      setPdfSaved(true);
      setTimeout(() => setPdfSaved(false), 2000);
    } finally {
      setPdfDownloading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex bg-stone-100 dark:bg-zinc-800 p-1 rounded-lg">
                  {TAX_FY_OPTIONS.map((fyOpt) => (
                    <button
                      key={fyOpt.value}
                      type="button"
                      onClick={() => onChange({ financialYear: fyOpt.value })}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        financialYear === fyOpt.value
                          ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {fyOpt.label}
                    </button>
                  ))}
                </div>
                <div className="inline-flex bg-stone-100 dark:bg-zinc-800 p-1 rounded-lg">
                  {[
                    { label: 'Salaried', value: true },
                    { label: 'Self-Employed', value: false },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => onChange({ isSalaried: opt.value })}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSalaried === opt.value
                          ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={pdfDownloading}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <ShareButton
                  title={`Income Tax Comparison (FY ${financialYear})`}
                  summary={taxShareSummary}
                />
              </div>
            </div>

            <div className="space-y-6">
              <Slider
                label="Gross annual income"
                value={grossIncome}
                onChange={(v) => onChange({ grossIncome: v })}
                min={300000}
                max={5000000}
                step={25000}
                prefix="₹"
              />
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Section 80C (ELSS / PF)"
                  value={section80C}
                  onChange={(v) => onChange({ section80C: v })}
                  min={0}
                  max={150000}
                  step={5000}
                  prefix="₹"
                />
                <Slider
                  label="Section 80D (Health)"
                  value={section80D}
                  onChange={(v) => onChange({ section80D: v })}
                  min={0}
                  max={100000}
                  step={5000}
                  prefix="₹"
                />
              </div>
              <Slider
                label="Other deductions (HRA / NPS / 24b)"
                value={otherDeductions}
                onChange={(v) => onChange({ otherDeductions: v })}
                min={0}
                max={600000}
                step={10000}
                prefix="₹"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-stone-100 dark:border-zinc-800">
            <SummaryRow label="New Regime Tax (incl. 4% cess)" value={formatCurrency(result.newRegime.totalTax)} />
            <SummaryRow label="Old Regime Tax (incl. 4% cess)" value={formatCurrency(result.oldRegime.totalTax)} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Comparison summary" value={recommendationLabel} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col justify-between gap-6">
          <div>
            <h3 className="text-base font-semibold text-stone-900 dark:text-white mb-1">
              FY {financialYear} ({result.assessmentYear}) Breakdown
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mb-5">
              Includes {isSalaried ? '₹75,000 (New) / ₹50,000 (Old) standard deduction' : 'self-employed rules'}, Sec 87A/156 rebate &amp; marginal relief, surcharge (&gt;₹50L) &amp; 4% cess for resident individuals &lt; 60 yrs.
            </p>

            <div className="divide-y divide-stone-100 dark:divide-zinc-800 text-sm">
              <SummaryRow label="New taxable income" value={formatCurrency(result.newRegime.taxableIncome)} />
              <SummaryRow label="Old taxable income" value={formatCurrency(result.oldRegime.taxableIncome)} />
              {hasSurcharge && (
                <>
                  <SummaryRow label="New regime surcharge" value={formatCurrency(result.newRegime.surcharge)} />
                  <SummaryRow label="Old regime surcharge" value={formatCurrency(result.oldRegime.surcharge)} />
                </>
              )}
              <SummaryRow
                label="New effective rate"
                value={`${result.newRegime.effectiveRate.toFixed(1)}%`}
              />
              <SummaryRow
                label="Old effective rate"
                value={`${result.oldRegime.effectiveRate.toFixed(1)}%`}
              />
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-stone-500 dark:text-stone-400">
              <strong className="text-stone-700 dark:text-stone-300 font-medium">Scope &amp; Exclusions:</strong>{' '}
              Covers normal slab-rate income for resident individuals under 60. Excludes senior citizen 60+/80+ slabs, HUF/NRI status, special-rate capital gains (Sec 111A/112A excluded from 87A/156 rebate), and employer NPS 80CCD(2).
            </p>
          </div>

          <PrimaryCta
            href={buildCalculatorWhatsAppHref(`Income Tax Comparison (FY ${financialYear})`, taxShareSummary)}
            label="TAX RECORD & ESTIMATE QUERY"
          />
        </div>
      </div>

      <TaxComparisonChart
        data={result.chartData}
        bracketData={bracketComparison}
        totalDeductions={result.oldRegime.chapter6ADeductions}
        isSalaried={isSalaried}
        financialYear={financialYear}
      />
    </div>
  );
};
