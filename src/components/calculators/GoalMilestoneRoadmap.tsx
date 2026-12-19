import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  GraduationCap,
  HeartPulse,
  Home,
  Layers,
  Plus,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { formatCurrency, formatCurrencyShort } from '../../lib/utils';
import {
  AllocationMode,
  DEFAULT_LIFE_MILESTONES,
  DEFAULT_ROADMAP_MONTHLY_BUDGET,
  EvaluatedMilestone,
  LIFE_MILESTONE_PRESETS,
  LifeMilestone,
  MILESTONE_CATEGORY_LABELS,
  MilestoneCategory,
  MilestoneFundingStatus,
  computeGoalRoadmap,
} from '../../lib/goalRoadmap';

export interface ActiveGoalParams {
  target: number;
  years: number;
  returns: number;
  inflationRate: number;
  existingSavings: number;
}

interface GoalMilestoneRoadmapProps {
  activeGoal: ActiveGoalParams;
  onLoadIntoCalculator: (milestone: EvaluatedMilestone) => void;
}

const CATEGORY_ICONS: Record<MilestoneCategory, React.FC<{ className?: string }>> = {
  home: Home,
  education: GraduationCap,
  vehicle: Car,
  wedding: Sparkles,
  healthcare: HeartPulse,
  retirement: Clock,
  wealth: TrendingUp,
  custom: Target,
};

const STATUS_META: Record<
  MilestoneFundingStatus,
  {
    label: string;
    textClass: string;
    barClass: string;
    nodeClass: string;
    Icon: React.FC<{ className?: string }>;
  }
> = {
  'on-track': {
    label: 'On Track',
    textClass: 'text-emerald-700 dark:text-emerald-400',
    barClass: 'bg-emerald-600 dark:bg-emerald-500',
    nodeClass: 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-300',
    Icon: CheckCircle2,
  },
  partial: {
    label: 'Partial Gap',
    textClass: 'text-amber-700 dark:text-amber-400',
    barClass: 'bg-amber-500 dark:bg-amber-400',
    nodeClass: 'border-amber-500 bg-amber-50 text-amber-700 dark:border-amber-400 dark:bg-amber-950/70 dark:text-amber-300',
    Icon: Clock,
  },
  shortfall: {
    label: 'Shortfall',
    textClass: 'text-rose-700 dark:text-rose-400',
    barClass: 'bg-rose-600 dark:bg-rose-500',
    nodeClass: 'border-rose-500 bg-rose-50 text-rose-700 dark:border-rose-400 dark:bg-rose-950/70 dark:text-rose-300',
    Icon: AlertTriangle,
  },
};

interface MilestoneFormState {
  title: string;
  category: MilestoneCategory;
  targetYears: string;
  costToday: string;
  existingSavings: string;
  expectedReturn: string;
  inflationRate: string;
}

function toFormState(m?: Partial<LifeMilestone>): MilestoneFormState {
  return {
    title: m?.title ?? '',
    category: m?.category ?? 'custom',
    targetYears: String(m?.targetYears ?? 5),
    costToday: String(m?.costToday ?? 1500000),
    existingSavings: String(m?.existingSavings ?? 0),
    expectedReturn: String(m?.expectedReturn ?? 12),
    inflationRate: String(m?.inflationRate ?? 6),
  };
}

export const GoalMilestoneRoadmap: React.FC<GoalMilestoneRoadmapProps> = ({
  activeGoal,
  onLoadIntoCalculator,
}) => {
  const [milestones, setMilestones] = useState<LifeMilestone[]>(DEFAULT_LIFE_MILESTONES);
  const [monthlyBudget, setMonthlyBudget] = useState<number>(DEFAULT_ROADMAP_MONTHLY_BUDGET);
  const [budgetInput, setBudgetInput] = useState<string>(String(DEFAULT_ROADMAP_MONTHLY_BUDGET));
  const [allocationMode, setAllocationMode] = useState<AllocationMode>('priority');
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState<MilestoneFormState>(() => toFormState());
  const [formError, setFormError] = useState<string | null>(null);

  const summary = useMemo(
    () => computeGoalRoadmap(milestones, monthlyBudget, allocationMode),
    [milestones, monthlyBudget, allocationMode]
  );

  const handleBudgetChange = (raw: string) => {
    setBudgetInput(raw);
    const parsed = parseFloat(raw);
    if (Number.isFinite(parsed) && parsed >= 0) {
      setMonthlyBudget(Math.min(10000000, Math.round(parsed)));
    } else if (raw === '') {
      setMonthlyBudget(0);
    }
  };

  const handleMatchRequiredSip = () => {
    const matched = Math.ceil(summary.totalRequiredMonthlySip);
    setMonthlyBudget(matched);
    setBudgetInput(String(matched));
  };

  const openAddForm = (prefill?: Omit<LifeMilestone, 'id'>) => {
    setEditingId(null);
    setForm(toFormState(prefill));
    setFormError(null);
    setIsAdding(true);
  };

  const openEditForm = (m: EvaluatedMilestone) => {
    setIsAdding(false);
    setEditingId(m.id);
    setForm(toFormState(m));
    setFormError(null);
  };

  const closeForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormError(null);
  };

  const handleCaptureActiveGoal = () => {
    const newId = `milestone-${Date.now()}`;
    const captured: LifeMilestone = {
      id: newId,
      title: `Goal Plan (${activeGoal.years} Yr)`,
      category: 'wealth',
      targetYears: activeGoal.years,
      costToday: activeGoal.target,
      existingSavings: activeGoal.existingSavings,
      expectedReturn: activeGoal.returns,
      inflationRate: activeGoal.inflationRate,
    };
    setMilestones((prev) => [...prev, captured]);
    setSelectedMilestoneId(newId);
    closeForm();
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const title = form.title.trim();
    const targetYears = Math.round(parseFloat(form.targetYears));
    const costToday = parseFloat(form.costToday);
    const existingSavings = parseFloat(form.existingSavings || '0');
    const expectedReturn = parseFloat(form.expectedReturn);
    const inflationRate = parseFloat(form.inflationRate);

    if (!title) {
      setFormError('Enter a milestone title.');
      return;
    }
    if (!Number.isFinite(targetYears) || targetYears < 1 || targetYears > 35) {
      setFormError('Target horizon must be between 1 and 35 years.');
      return;
    }
    if (!Number.isFinite(costToday) || costToday <= 0) {
      setFormError("Today's cost must be greater than ₹0.");
      return;
    }
    if (!Number.isFinite(existingSavings) || existingSavings < 0) {
      setFormError('Existing savings cannot be negative.');
      return;
    }
    if (!Number.isFinite(expectedReturn) || expectedReturn < 0 || expectedReturn > 25) {
      setFormError('Expected return must be between 0% and 25%.');
      return;
    }
    if (!Number.isFinite(inflationRate) || inflationRate < 0 || inflationRate > 12) {
      setFormError('Inflation rate must be between 0% and 12%.');
      return;
    }

    if (editingId) {
      setMilestones((prev) =>
        prev.map((m) =>
          m.id === editingId
            ? {
                ...m,
                title,
                category: form.category,
                targetYears,
                costToday,
                existingSavings,
                expectedReturn,
                inflationRate,
              }
            : m
        )
      );
      setSelectedMilestoneId(editingId);
    } else {
      const id = `milestone-${Date.now()}`;
      setMilestones((prev) => [
        ...prev,
        {
          id,
          title,
          category: form.category,
          targetYears,
          costToday,
          existingSavings,
          expectedReturn,
          inflationRate,
        },
      ]);
      setSelectedMilestoneId(id);
    }
    closeForm();
  };

  const handleAddPreset = (preset: Omit<LifeMilestone, 'id'>) => {
    const id = `milestone-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setMilestones((prev) => [...prev, { ...preset, id }]);
    setSelectedMilestoneId(id);
  };

  const handleRemove = (id: string) => {
    setMilestones((prev) => prev.filter((m) => m.id !== id));
    if (selectedMilestoneId === id) setSelectedMilestoneId(null);
    if (editingId === id) setEditingId(null);
  };

  const handleResetDefaults = () => {
    setMilestones(DEFAULT_LIFE_MILESTONES);
    setMonthlyBudget(DEFAULT_ROADMAP_MONTHLY_BUDGET);
    setBudgetInput(String(DEFAULT_ROADMAP_MONTHLY_BUDGET));
    setAllocationMode('priority');
    setSelectedMilestoneId(null);
    closeForm();
  };

  const surplusPositive = summary.monthlySurplusOrShortfall >= -0.5;

  return (
    <div className="border-t border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1120] p-6 sm:p-8 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#9A7418] dark:text-[#D4AF37] mb-1">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Life Milestone Roadmap Planner</span>
          </div>
          <h3 className="text-lg font-semibold text-[#0F172A] dark:text-white">
            Track Monthly SIP Commitments Across Life Goals
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl">
            Combine multiple life milestones on a chronological timeline to see whether your monthly SIP budget covers every inflation-adjusted target.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCaptureActiveGoal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#0F172A] dark:text-slate-200 hover:border-[#D4AF37] hover:text-[#9A7418] dark:hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Capture Sliders</span>
          </button>
          <button
            type="button"
            onClick={() => openAddForm()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add Milestone</span>
          </button>
          <button
            type="button"
            onClick={handleResetDefaults}
            title="Restore default sample milestones"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-slate-800 text-xs font-medium text-muted-foreground hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* KPI Summary & Monthly Budget Control Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4">
          <p className="text-xs text-muted-foreground mb-1">Total Required Monthly SIP</p>
          <p className="text-xl font-bold tabular-nums text-[#0F172A] dark:text-white">
            {formatCurrency(summary.totalRequiredMonthlySip)}
            <span className="text-xs font-normal text-muted-foreground">/mo</span>
          </p>
          <p className="text-[11px] text-muted-foreground mt-1.5 tabular-nums">
            {summary.milestones.length} {summary.milestones.length === 1 ? 'milestone' : 'milestones'} &middot; {summary.onTrackCount} on track
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="roadmap-monthly-budget" className="text-xs text-muted-foreground">
              Your Monthly SIP Budget
            </label>
            {summary.totalRequiredMonthlySip > 0 && Math.abs(summary.monthlySurplusOrShortfall) >= 1 && (
              <button
                type="button"
                onClick={handleMatchRequiredSip}
                className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Match Required
              </button>
            )}
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 px-2.5 py-1.5 focus-within:border-emerald-500">
            <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">₹</span>
            <input
              id="roadmap-monthly-budget"
              type="number"
              inputMode="numeric"
              min={0}
              max={10000000}
              step={1000}
              value={budgetInput}
              onChange={(e) => handleBudgetChange(e.target.value)}
              onBlur={() => setBudgetInput(String(monthlyBudget))}
              className="w-full bg-transparent text-base font-bold tabular-nums text-[#0F172A] dark:text-white focus:outline-none"
            />
            <span className="text-xs text-muted-foreground shrink-0">/mo</span>
          </div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4">
          <p className="text-xs text-muted-foreground mb-1">Monthly Balance Status</p>
          <div className="flex items-center gap-1.5">
            {surplusPositive ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" aria-hidden="true" />
            )}
            <p
              className={`text-xl font-bold tabular-nums ${
                surplusPositive
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {surplusPositive ? '+' : '-'}
              {formatCurrency(Math.abs(summary.monthlySurplusOrShortfall))}
              <span className="text-xs font-normal text-muted-foreground">/mo</span>
            </p>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1.5 tabular-nums">
            {surplusPositive
              ? summary.monthlySurplusOrShortfall >= 1
                ? 'Unallocated monthly surplus'
                : 'Fully allocated across goals'
              : `Overall ${summary.overallFundedPercent.toFixed(0)}% of required SIP funded`}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4">
          <p className="text-xs text-muted-foreground mb-1">Total Future Goal Corpus</p>
          <p className="text-xl font-bold tabular-nums text-[#0F172A] dark:text-white">
            {formatCurrency(summary.totalAdjustedTarget)}
          </p>
          <p className="text-[11px] text-muted-foreground mt-1.5 tabular-nums">
            Today: {formatCurrency(summary.totalCostToday)} &middot; Max {summary.maxHorizonYears} Yrs
          </p>
        </div>
      </div>

      {/* Allocation Strategy & Quick Templates Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground mr-1">Allocation rule:</span>
          <div
            role="group"
            aria-label="SIP allocation strategy"
            className="inline-flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-800"
          >
            <button
              type="button"
              onClick={() => setAllocationMode('priority')}
              aria-pressed={allocationMode === 'priority'}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                allocationMode === 'priority'
                  ? 'bg-white dark:bg-slate-800 text-[#0F172A] dark:text-white shadow-sm'
                  : 'text-muted-foreground hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              Earliest First
            </button>
            <button
              type="button"
              onClick={() => setAllocationMode('proportional')}
              aria-pressed={allocationMode === 'proportional'}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                allocationMode === 'proportional'
                  ? 'bg-white dark:bg-slate-800 text-[#0F172A] dark:text-white shadow-sm'
                  : 'text-muted-foreground hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              Proportional Split
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted-foreground mr-1">Quick templates:</span>
          {LIFE_MILESTONE_PRESETS.map((preset) => (
            <button
              key={preset.title}
              type="button"
              onClick={() => handleAddPreset(preset)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:border-[#D4AF37] hover:text-[#9A7418] dark:hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3 h-3" aria-hidden="true" />
              <span>{preset.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Add / Edit Inline Form */}
      {(isAdding || editingId) && (
        <form
          onSubmit={handleSaveForm}
          className="rounded-xl border border-[#D4AF37]/50 bg-white dark:bg-[#0F172A] p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-[#0F172A] dark:text-white">
              {editingId ? 'Edit Life Milestone' : 'Add New Life Milestone'}
            </h4>
            <button
              type="button"
              onClick={closeForm}
              aria-label="Close milestone form"
              className="p-1 rounded-md text-muted-foreground hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="sm:col-span-2">
              <label htmlFor="ms-title" className="block text-xs font-medium text-muted-foreground mb-1">
                Milestone name
              </label>
              <input
                id="ms-title"
                type="text"
                maxLength={60}
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="e.g., Daughter Undergraduate Degree"
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 px-3 py-2 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label htmlFor="ms-category" className="block text-xs font-medium text-muted-foreground mb-1">
                Category
              </label>
              <select
                id="ms-category"
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({ ...f, category: e.target.value as MilestoneCategory }))
                }
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 px-3 py-2 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-emerald-500"
              >
                {Object.entries(MILESTONE_CATEGORY_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ms-years" className="block text-xs font-medium text-muted-foreground mb-1">
                Target year (1–35 Yrs)
              </label>
              <input
                id="ms-years"
                type="number"
                min={1}
                max={35}
                step={1}
                value={form.targetYears}
                onChange={(e) => setForm((f) => ({ ...f, targetYears: e.target.value }))}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 px-3 py-2 text-sm tabular-nums text-[#0F172A] dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label htmlFor="ms-cost" className="block text-xs font-medium text-muted-foreground mb-1">
                Goal cost today (₹)
              </label>
              <input
                id="ms-cost"
                type="number"
                min={10000}
                max={500000000}
                step={25000}
                value={form.costToday}
                onChange={(e) => setForm((f) => ({ ...f, costToday: e.target.value }))}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 px-3 py-2 text-sm tabular-nums text-[#0F172A] dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label htmlFor="ms-existing" className="block text-xs font-medium text-muted-foreground mb-1">
                Existing savings (₹)
              </label>
              <input
                id="ms-existing"
                type="number"
                min={0}
                max={100000000}
                step={10000}
                value={form.existingSavings}
                onChange={(e) => setForm((f) => ({ ...f, existingSavings: e.target.value }))}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 px-3 py-2 text-sm tabular-nums text-[#0F172A] dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label htmlFor="ms-return" className="block text-xs font-medium text-muted-foreground mb-1">
                Expected return (% p.a.)
              </label>
              <input
                id="ms-return"
                type="number"
                min={0}
                max={25}
                step={0.5}
                value={form.expectedReturn}
                onChange={(e) => setForm((f) => ({ ...f, expectedReturn: e.target.value }))}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 px-3 py-2 text-sm tabular-nums text-[#0F172A] dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label htmlFor="ms-inflation" className="block text-xs font-medium text-muted-foreground mb-1">
                Inflation (% p.a.)
              </label>
              <input
                id="ms-inflation"
                type="number"
                min={0}
                max={12}
                step={0.5}
                value={form.inflationRate}
                onChange={(e) => setForm((f) => ({ ...f, inflationRate: e.target.value }))}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 px-3 py-2 text-sm tabular-nums text-[#0F172A] dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {formError && (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
              {formError}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={closeForm}
              className="px-4 py-2 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{editingId ? 'Save Changes' : 'Add to Roadmap'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Empty State or Visual Horizon Timeline + Chronological Roadmap */}
      {summary.milestones.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-[#0F172A] p-8 text-center space-y-3">
          <Briefcase className="w-8 h-8 mx-auto text-[#9A7418] dark:text-[#D4AF37]" aria-hidden="true" />
          <h4 className="text-base font-semibold text-[#0F172A] dark:text-white">
            No life milestones in your roadmap yet
          </h4>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            Add specific financial milestones—such as education, a home down payment, or medical reserves—to plan required monthly SIPs against your budget.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => openAddForm()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add First Milestone</span>
            </button>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold text-[#0F172A] dark:text-slate-200 hover:border-[#D4AF37] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Load Sample Roadmap</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Visual Horizontal Horizon Track (Desktop & Tablet) */}
          <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5">
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-xs font-semibold text-[#0F172A] dark:text-slate-200">
                Visual Milestone Timeline (Year 0 – Year {summary.maxHorizonYears})
              </span>
              <span className="text-xs tabular-nums text-muted-foreground">
                Budget coverage: {summary.overallFundedPercent.toFixed(0)}%
              </span>
            </div>

            <div className="overflow-x-auto pb-1">
              <div className="min-w-[560px] pt-2 pb-1">
                <div className="relative px-4">
                  {/* Track Rail */}
                  <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                      style={{ width: `${summary.overallFundedPercent}%` }}
                    />
                  </div>

                  {/* Proportional Horizon Markers */}
                  <div className="relative mt-4 grid gap-3" style={{ gridTemplateColumns: `repeat(${summary.milestones.length}, minmax(130px, 1fr))` }}>
                    {summary.milestones.map((m) => {
                      const statusMeta = STATUS_META[m.status];
                      const StatusIcon = statusMeta.Icon;
                      const CategoryIcon = CATEGORY_ICONS[m.category];
                      const isSelected = selectedMilestoneId === m.id;

                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() =>
                            setSelectedMilestoneId((prev) => (prev === m.id ? null : m.id))
                          }
                          className={`text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-[#D4AF37] bg-[#FEFCE8] dark:bg-[#D4AF37]/10'
                              : 'border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/40 hover:border-[#CBD5E1] dark:hover:border-slate-600'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-[11px] font-bold tabular-nums text-[#9A7418] dark:text-[#D4AF37]">
                              Year {m.targetYears}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-semibold ${statusMeta.textClass}`}
                            >
                              <StatusIcon className="w-3 h-3 shrink-0" aria-hidden="true" />
                              <span>{Math.round(m.fundedPercent)}%</span>
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 mb-1">
                            <CategoryIcon className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                            <span className="text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                              {m.title}
                            </span>
                          </div>
                          <div className="text-[11px] tabular-nums text-muted-foreground">
                            SIP {formatCurrencyShort(m.requiredMonthlySip)}/mo &middot; Goal {formatCurrencyShort(m.adjustedTargetAmount)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chronological Detailed Milestone Cards */}
          <div className="relative pl-5 sm:pl-7 space-y-4">
            <div
              className="absolute left-2 sm:left-3 top-3 bottom-3 w-px bg-[#E2E8F0] dark:bg-slate-700"
              aria-hidden="true"
            />

            {summary.milestones.map((m) => {
              const statusMeta = STATUS_META[m.status];
              const StatusIcon = statusMeta.Icon;
              const CategoryIcon = CATEGORY_ICONS[m.category];
              const isSelected = selectedMilestoneId === m.id;

              return (
                <div key={m.id} className="relative">
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-5 sm:-left-7 top-5 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center ${statusMeta.nodeClass}`}
                    aria-hidden="true"
                  >
                    <StatusIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </div>

                  <div
                    className={`rounded-xl border bg-white dark:bg-[#0F172A] p-4 sm:p-5 transition-colors ${
                      isSelected
                        ? 'border-[#D4AF37]'
                        : 'border-[#E2E8F0] dark:border-slate-800'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-1">
                          <span className="font-semibold text-[#0F172A] dark:text-slate-200 tabular-nums">
                            Year {m.targetYears}
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="inline-flex items-center gap-1">
                            <CategoryIcon className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{MILESTONE_CATEGORY_LABELS[m.category]}</span>
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="tabular-nums">{m.inflationRate}% inflation</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="tabular-nums">{m.expectedReturn}% est. return</span>
                        </div>
                        <h4 className="text-base font-semibold text-[#0F172A] dark:text-white">
                          {m.title}
                        </h4>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${statusMeta.textClass}`}
                        >
                          <StatusIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{statusMeta.label}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onLoadIntoCalculator(m)}
                          title="Load this milestone into the Goal SIP sliders above"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Load in Sliders</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditForm(m)}
                          aria-label={`Edit ${m.title}`}
                          className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-muted-foreground hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemove(m.id)}
                          aria-label={`Remove ${m.title}`}
                          className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-muted-foreground hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Quantitative Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pb-4 border-b border-[#E2E8F0]/80 dark:border-slate-800/80">
                      <div>
                        <p className="text-[11px] text-muted-foreground">Monthly SIP Required</p>
                        <p className="text-base font-bold tabular-nums text-[#0F172A] dark:text-white">
                          {m.requiredMonthlySip === 0
                            ? '₹0 (Covered by Savings)'
                            : `${formatCurrency(m.requiredMonthlySip)}/mo`}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-muted-foreground">Allocated from Budget</p>
                        <p className={`text-base font-bold tabular-nums ${statusMeta.textClass}`}>
                          {formatCurrency(m.allocatedMonthlySip)}/mo
                          {m.monthlyGap >= 1 && (
                            <span className="text-xs font-medium text-muted-foreground ml-1.5">
                              (Gap {formatCurrency(m.monthlyGap)}/mo)
                            </span>
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-muted-foreground">
                          Inflation-Adjusted Target
                        </p>
                        <p className="text-base font-bold tabular-nums text-[#0F172A] dark:text-white">
                          {formatCurrency(m.adjustedTargetAmount)}
                          <span className="text-xs font-normal text-muted-foreground ml-1.5">
                            (Today {formatCurrencyShort(m.costToday)})
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Funding Progress Bar */}
                    <div className="pt-3.5 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          SIP Coverage: {m.fundedPercent.toFixed(0)}%
                        </span>
                        <span className="text-muted-foreground">
                          Projected at Yr {m.targetYears}:{' '}
                          <strong className="text-[#0F172A] dark:text-white">
                            {formatCurrency(m.projectedCorpusAtTarget)}
                          </strong>
                          {m.existingSavings > 0 && ` (incl. ${formatCurrencyShort(m.existingSavings)} saved)`}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${statusMeta.barClass}`}
                          style={{ width: `${m.fundedPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <p className="text-[11px] text-muted-foreground leading-relaxed">
        Illustrative planning roadmap only. Calculations use beginning-of-month SIP compounding and constant annual inflation/return assumptions; actual mutual fund returns are market-linked and not guaranteed.
      </p>
    </div>
  );
};
