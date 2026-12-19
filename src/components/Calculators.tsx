import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Download,
  FileText,
  Info,
  Search,
  X,
} from 'lucide-react';
import { formatCurrency, formatCurrencyShort } from '../lib/utils';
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
import {
  ALL_CALC_TABS,
  CALCULATOR_CATEGORIES,
  CALCULATOR_REGISTRY,
  CalculatorCategory,
  getCalculatorEntry,
  searchCalculators,
} from '../lib/calculatorRegistry';
import { getServiceById } from '../data/servicesData';
import {
  CAGRCalculator,
  EmergencyFundCalculator,
  FDCalculator,
  GSTCalculator,
  HLVCalculator,
  InflationCalculator,
  PPFCalculator,
  RDCalculator,
  StepUpSIPCalculator,
} from './calculators/AdvancedCalculators';
import { GoalMilestoneRoadmap } from './calculators/GoalMilestoneRoadmap';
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
  TaxComparisonChart,
  buildCalculatorWhatsAppHref,
} from './calculators/CalculatorPrimitives';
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

interface CalculatorsProps {
  initialTab?: CalcType;
}

export const Calculators: React.FC<CalculatorsProps> = ({ initialTab }) => {
  const navigate = useNavigate();
  const startTab: CalcType = initialTab ?? 'sip';
  const [activeTab, setActiveTab] = useState<CalcType>(startTab);
  const [visitedTabs, setVisitedTabs] = useState<CalcType[]>([startTab]);
  const [plans, setPlans] = useState<CalculatorPlansState>(DEFAULT_CALCULATOR_PLANS_STATE);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CalculatorCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const selectTab = (tab: CalcType) => {
    setActiveTab(tab);
    setVisitedTabs((prev) => (prev.includes(tab) ? prev : [...prev, tab]));
    navigate(`/calculators/${tab}`, { replace: false });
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

  const filteredCalculators = useMemo(
    () => searchCalculators(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const activeEntry = getCalculatorEntry(activeTab) ?? CALCULATOR_REGISTRY[0];

  const relatedCalculators = useMemo(
    () =>
      activeEntry.relatedCalculatorIds
        .map((id) => getCalculatorEntry(id))
        .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)),
    [activeEntry]
  );

  const relatedServices = useMemo(
    () =>
      activeEntry.relatedServiceIds
        .map((id) => getServiceById(id))
        .filter((svc): svc is NonNullable<typeof svc> => Boolean(svc)),
    [activeEntry]
  );

  return (
    <section id="calculators" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-brand dark:text-emerald-glow mb-1.5">
            {CALCULATOR_REGISTRY.length} Interactive Financial Tools &middot; {CALCULATOR_CATEGORIES.length} Categories
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-navy dark:text-white mb-2">
            Financial Calculator Hub
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Interactive calculators for Mutual Funds (SIP, Step-up SIP, Lumpsum, ELSS, SWP, STP, CAGR), Banking (FD, RD, PPF), Insurance (HLV), Loans (EMI), Taxation (Income Tax &amp; GST), Planning (Retirement, Goal, Inflation, Emergency Fund), and EPF.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowBulkModal(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-light dark:bg-emerald-brand dark:hover:bg-emerald-bright text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
        >
          <Download size={14} />
          <span>Bulk PDF Report ({CALCULATOR_REGISTRY.length})</span>
        </button>
      </div>

      {/* Hub Search & 7 Category Filters */}
      <div className="space-y-3 mb-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-brand dark:text-gold pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search calculators"
              placeholder="Search calculators (FD, RD, PPF, GST, CAGR, HLV, Inflation, Emergency Fund, Step-up SIP, Tax...)"
              className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-navy/15 dark:border-gold/20 bg-surface-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear calculator search"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-navy dark:hover:text-white cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="text-xs font-medium text-muted-foreground shrink-0 px-1 tabular-nums">
            Showing {filteredCalculators.length} of {CALCULATOR_REGISTRY.length} calculators
          </div>
        </div>

        <div
          role="group"
          aria-label="Calculator categories"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'border-emerald-brand bg-emerald-brand/12 text-emerald-brand dark:text-emerald-glow'
                : 'border-navy/12 dark:border-gold/18 bg-surface-card text-muted-foreground hover:border-emerald-brand/45 hover:text-navy dark:hover:text-white'
            }`}
          >
            All ({CALCULATOR_REGISTRY.length})
          </button>
          {CALCULATOR_CATEGORIES.map((cat) => {
            const count = CALCULATOR_REGISTRY.filter((c) => c.category === cat).length;
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  const firstInCat = CALCULATOR_REGISTRY.find((c) => c.category === cat);
                  if (firstInCat && activeEntry.category !== cat) {
                    selectTab(firstInCat.id);
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-emerald-brand bg-emerald-brand/12 text-emerald-brand dark:text-emerald-glow font-semibold'
                    : 'border-navy/12 dark:border-gold/18 bg-surface-card text-muted-foreground hover:border-emerald-brand/45 hover:text-navy dark:hover:text-white'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Calculator Selector Tabs */}
      <div className="border-b border-navy/12 dark:border-gold/15 mb-6">
        {filteredCalculators.length > 0 ? (
          <div
            role="tablist"
            aria-label="Financial calculator types"
            className="flex flex-wrap gap-2 pb-3"
          >
            {filteredCalculators.map((calc) => {
              const isActive = activeTab === calc.id;
              return (
                <button
                  key={calc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTab(calc.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                    isActive
                      ? 'border-emerald-brand bg-emerald-brand text-white shadow-xs'
                      : 'border-navy/12 dark:border-gold/18 bg-surface-card text-navy/85 dark:text-slate-300 hover:border-emerald-brand/60 hover:text-emerald-brand dark:hover:text-emerald-glow'
                  }`}
                >
                  {calc.shortLabel}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="py-4 flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>No calculators matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}.</span>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-emerald-brand dark:text-emerald-glow font-semibold underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Active Calculator Banner */}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-lg sm:text-xl font-bold text-navy dark:text-white">
              {activeEntry.name}
            </h2>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-navy/8 dark:bg-gold/15 text-navy dark:text-gold-light">
              {activeEntry.category}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
            {activeEntry.description}
          </p>
        </div>
      </div>

      {activeTab === 'sip' && (
        <SIPCalculator
          state={plans.sip}
          onChange={(patch) => updatePlan('sip', patch)}
        />
      )}
      {activeTab === 'step-up-sip' && (
        <StepUpSIPCalculator
          state={plans['step-up-sip']}
          onChange={(patch) => updatePlan('step-up-sip', patch)}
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
      {activeTab === 'fd' && (
        <FDCalculator
          state={plans.fd}
          onChange={(patch) => updatePlan('fd', patch)}
        />
      )}
      {activeTab === 'rd' && (
        <RDCalculator
          state={plans.rd}
          onChange={(patch) => updatePlan('rd', patch)}
        />
      )}
      {activeTab === 'ppf' && (
        <PPFCalculator
          state={plans.ppf}
          onChange={(patch) => updatePlan('ppf', patch)}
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
      {activeTab === 'gst' && (
        <GSTCalculator
          state={plans.gst}
          onChange={(patch) => updatePlan('gst', patch)}
        />
      )}
      {activeTab === 'cagr' && (
        <CAGRCalculator
          state={plans.cagr}
          onChange={(patch) => updatePlan('cagr', patch)}
        />
      )}
      {activeTab === 'hlv' && (
        <HLVCalculator
          state={plans.hlv}
          onChange={(patch) => updatePlan('hlv', patch)}
        />
      )}
      {activeTab === 'inflation' && (
        <InflationCalculator
          state={plans.inflation}
          onChange={(patch) => updatePlan('inflation', patch)}
        />
      )}
      {activeTab === 'emergency-fund' && (
        <EmergencyFundCalculator
          state={plans['emergency-fund']}
          onChange={(patch) => updatePlan('emergency-fund', patch)}
        />
      )}

      {/* Related Calculators & Related Services Cross-Links */}
      {(relatedCalculators.length > 0 || relatedServices.length > 0) && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {relatedCalculators.length > 0 && (
            <div className="rounded-2xl border border-navy/12 dark:border-gold/18 bg-surface-card p-5 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                Related Calculators
              </h3>
              <div className="space-y-2">
                {relatedCalculators.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => selectTab(rel.id)}
                    className="w-full flex items-center justify-between gap-3 rounded-xl border border-navy/10 dark:border-gold/15 px-3.5 py-2.5 text-left hover:border-emerald-brand transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-navy dark:text-white group-hover:text-emerald-brand dark:group-hover:text-emerald-glow">
                        {rel.name}
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate">
                        {rel.category}
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-muted-foreground group-hover:text-emerald-brand shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {relatedServices.length > 0 && (
            <div className="rounded-2xl border border-navy/12 dark:border-gold/18 bg-surface-card p-5 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                Related FinAura Services
              </h3>
              <div className="space-y-2">
                {relatedServices.map((svc) => (
                  <Link
                    key={svc.id}
                    to={`/services/${svc.verticalSlug}/${svc.slug}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-navy/10 dark:border-gold/15 px-3.5 py-2.5 hover:border-emerald-brand transition-colors group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-navy dark:text-white group-hover:text-emerald-brand dark:group-hover:text-emerald-glow truncate">
                          {svc.name}
                        </span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0 ${
                            svc.authorization.verified
                              ? 'bg-emerald-brand/12 text-emerald-brand dark:text-emerald-glow'
                              : 'bg-navy/8 dark:bg-white/10 text-muted-foreground'
                          }`}
                        >
                          {svc.authorization.verified ? 'Verified MFD' : 'Literacy Guide'}
                        </span>
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate mt-0.5">
                        {svc.shortDescription}
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-muted-foreground group-hover:text-emerald-brand shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
        <Info className="w-4 h-4 text-emerald-brand shrink-0 mt-0.5" />
        <p>
          <strong className="text-stone-700 dark:text-stone-300 font-medium">
            {activeEntry.name} — Regulatory &amp; Calculation Note:
          </strong>{' '}
          {activeEntry.disclosure}{' '}
          Mutual Fund distribution (Regular Plans) is provided by {SITE_CONFIG.founderName} under AMFI {SITE_CONFIG.amfiArn} via NJ Wealth (Direct Plans remain available separately). Outputs are mathematical illustrations, not personalized investment, insurance, tax, or legal advice.
        </p>
      </div>

      <BulkExportModal
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
        plans={plans}
        visitedTabs={visitedTabs}
        tabOrder={ALL_CALC_TABS}
      />
    </section>
  );
};

// Shared UI primitives (ShareButton, GrowthChart, DonutSummary, TaxComparisonChart, Slider, SummaryRow, PrimaryCta)
// are imported from ./calculators/CalculatorPrimitives.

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
                  disabled={pdfDownloading || amount <= 0 || years <= 0}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={amount <= 0 || years <= 0}
                  onClick={() => setShowExportModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                  disabled={pdfDownloading || principal <= 0 || years <= 0}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={principal <= 0 || years <= 0}
                  onClick={() => setShowExportModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                  disabled={pdfDownloading || activeAmount <= 0 || years <= 0}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={activeAmount <= 0 || years <= 0}
                  onClick={() => setShowExportModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                  disabled={pdfDownloading || corpus <= 0 || withdrawal <= 0}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pdfSaved ? <Check size={13} /> : <Download size={13} />}
                  <span>
                    {pdfDownloading ? 'Generating...' : pdfSaved ? 'PDF Saved' : 'Download PDF'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={corpus <= 0 || withdrawal <= 0}
                  onClick={() => setShowExportModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#00B386] hover:text-[#00B386] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                  disabled={pdfDownloading || expenses <= 0 || safeRetireAge <= currentAge || payoutYears <= 0}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

      <GoalMilestoneRoadmap
        activeGoal={{
          target,
          years,
          returns,
          inflationRate,
          existingSavings,
        }}
        onLoadIntoCalculator={(milestone) => {
          onChange({
            target: milestone.costToday,
            years: milestone.targetYears,
            returns: milestone.expectedReturn,
            inflationRate: milestone.inflationRate,
            existingSavings: milestone.existingSavings,
          });
        }}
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
                  disabled={pdfDownloading || grossIncome <= 0}
                  onClick={handleDirectPdfDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EBF9F5] dark:bg-[#00B386]/15 border border-[#00B386]/30 text-xs font-semibold text-[#008A68] dark:text-[#00D09C] hover:bg-[#00B386] hover:text-white dark:hover:bg-[#00B386] dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
