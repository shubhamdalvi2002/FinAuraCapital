import { calculateGoal, calculateSIP } from './calculatorMath';

export type MilestoneCategory =
  | 'home'
  | 'education'
  | 'vehicle'
  | 'wedding'
  | 'healthcare'
  | 'retirement'
  | 'wealth'
  | 'custom';

export type AllocationMode = 'priority' | 'proportional';

export type MilestoneFundingStatus = 'on-track' | 'partial' | 'shortfall';

export interface LifeMilestone {
  id: string;
  title: string;
  category: MilestoneCategory;
  targetYears: number;
  costToday: number;
  existingSavings: number;
  expectedReturn: number;
  inflationRate: number;
}

export interface EvaluatedMilestone extends LifeMilestone {
  adjustedTargetAmount: number;
  existingSavingsFutureValue: number;
  goalShortfall: number;
  requiredMonthlySip: number;
  allocatedMonthlySip: number;
  monthlyGap: number;
  fundedPercent: number;
  projectedCorpusAtTarget: number;
  corpusGapAtTarget: number;
  status: MilestoneFundingStatus;
}

export interface GoalRoadmapSummary {
  milestones: EvaluatedMilestone[];
  totalCostToday: number;
  totalAdjustedTarget: number;
  totalExistingSavings: number;
  totalRequiredMonthlySip: number;
  monthlyBudget: number;
  totalAllocatedMonthlySip: number;
  monthlySurplusOrShortfall: number;
  overallFundedPercent: number;
  maxHorizonYears: number;
  onTrackCount: number;
  partialCount: number;
  shortfallCount: number;
}

export const MILESTONE_CATEGORY_LABELS: Record<MilestoneCategory, string> = {
  home: 'Home & Property',
  education: 'Education',
  vehicle: 'Vehicle',
  wedding: 'Family Wedding',
  healthcare: 'Health Reserve',
  retirement: 'Retirement',
  wealth: 'Wealth Corpus',
  custom: 'Custom Goal',
};

export const DEFAULT_LIFE_MILESTONES: LifeMilestone[] = [
  {
    id: 'milestone-vehicle',
    title: 'Family Car Upgrade',
    category: 'vehicle',
    targetYears: 3,
    costToday: 1000000,
    existingSavings: 150000,
    expectedReturn: 10,
    inflationRate: 6,
  },
  {
    id: 'milestone-home',
    title: 'Home Down Payment',
    category: 'home',
    targetYears: 6,
    costToday: 2000000,
    existingSavings: 250000,
    expectedReturn: 11,
    inflationRate: 7,
  },
  {
    id: 'milestone-education',
    title: 'Child Higher Education',
    category: 'education',
    targetYears: 12,
    costToday: 2500000,
    existingSavings: 200000,
    expectedReturn: 12,
    inflationRate: 8,
  },
];

export const LIFE_MILESTONE_PRESETS: Array<Omit<LifeMilestone, 'id'>> = [
  {
    title: 'Family Wedding Fund',
    category: 'wedding',
    targetYears: 8,
    costToday: 1500000,
    existingSavings: 100000,
    expectedReturn: 11,
    inflationRate: 7,
  },
  {
    title: 'Parent Medical Buffer',
    category: 'healthcare',
    targetYears: 4,
    costToday: 800000,
    existingSavings: 150000,
    expectedReturn: 8.5,
    inflationRate: 8,
  },
  {
    title: 'Sabbatical / Seed Fund',
    category: 'wealth',
    targetYears: 5,
    costToday: 1200000,
    existingSavings: 100000,
    expectedReturn: 11.5,
    inflationRate: 6,
  },
  {
    title: 'Early Retirement Bridge',
    category: 'retirement',
    targetYears: 15,
    costToday: 5000000,
    existingSavings: 500000,
    expectedReturn: 12,
    inflationRate: 6.5,
  },
];

export const DEFAULT_ROADMAP_MONTHLY_BUDGET = 45000;

export function computeGoalRoadmap(
  milestones: LifeMilestone[],
  monthlyBudget: number,
  mode: AllocationMode = 'priority'
): GoalRoadmapSummary {
  const safeBudget = Number.isFinite(monthlyBudget) && monthlyBudget > 0 ? monthlyBudget : 0;

  if (milestones.length === 0) {
    return {
      milestones: [],
      totalCostToday: 0,
      totalAdjustedTarget: 0,
      totalExistingSavings: 0,
      totalRequiredMonthlySip: 0,
      monthlyBudget: safeBudget,
      totalAllocatedMonthlySip: 0,
      monthlySurplusOrShortfall: safeBudget,
      overallFundedPercent: 0,
      maxHorizonYears: 10,
      onTrackCount: 0,
      partialCount: 0,
      shortfallCount: 0,
    };
  }

  const chronological = milestones
    .map((item, originalIndex) => {
      const safeYears =
        Number.isFinite(item.targetYears) && item.targetYears > 0
          ? Math.min(35, Math.max(1, Math.round(item.targetYears)))
          : 1;
      const safeCost = Number.isFinite(item.costToday) && item.costToday > 0 ? item.costToday : 0;
      const safeExisting =
        Number.isFinite(item.existingSavings) && item.existingSavings > 0
          ? item.existingSavings
          : 0;
      const safeReturn = Number.isFinite(item.expectedReturn)
        ? Math.max(0, Math.min(25, item.expectedReturn))
        : 0;
      const safeInflation = Number.isFinite(item.inflationRate)
        ? Math.max(0, Math.min(12, item.inflationRate))
        : 0;

      const calc = calculateGoal(
        safeCost,
        safeYears,
        safeReturn,
        safeInflation,
        safeExisting
      );

      return {
        originalIndex,
        milestone: {
          ...item,
          targetYears: safeYears,
          costToday: safeCost,
          existingSavings: safeExisting,
          expectedReturn: safeReturn,
          inflationRate: safeInflation,
        },
        calc,
      };
    })
    .sort((a, b) => {
      if (a.milestone.targetYears !== b.milestone.targetYears) {
        return a.milestone.targetYears - b.milestone.targetYears;
      }
      return a.originalIndex - b.originalIndex;
    });

  const totalRequiredMonthlySip = chronological.reduce(
    (sum, entry) => sum + entry.calc.monthlySavingsNeeded,
    0
  );

  let remainingBudget = safeBudget;
  const proportionalRatio =
    totalRequiredMonthlySip > 0 ? Math.min(1, safeBudget / totalRequiredMonthlySip) : 1;

  const evaluated: EvaluatedMilestone[] = chronological.map(({ milestone, calc }) => {
    const required = calc.monthlySavingsNeeded;
    let allocated = 0;

    if (required > 0) {
      if (mode === 'priority') {
        allocated = Math.min(remainingBudget, required);
        remainingBudget = Math.max(0, remainingBudget - allocated);
      } else {
        allocated = required * proportionalRatio;
      }
    }

    const monthlyGap = Math.max(0, required - allocated);
    const fundedPercent =
      required <= 0 ? 100 : Math.min(100, (allocated / required) * 100);

    const sipAtTarget =
      allocated > 0
        ? calculateSIP(allocated, milestone.expectedReturn, milestone.targetYears, 'beginning')
            .futureValue
        : 0;
    const projectedCorpusAtTarget = calc.existingSavingsFutureValue + sipAtTarget;
    const corpusGapAtTarget = Math.max(0, calc.adjustedTargetAmount - projectedCorpusAtTarget);

    let status: MilestoneFundingStatus = 'shortfall';
    if (required <= 0 || fundedPercent >= 99.5) {
      status = 'on-track';
    } else if (allocated > 0) {
      status = 'partial';
    }

    return {
      ...milestone,
      adjustedTargetAmount: calc.adjustedTargetAmount,
      existingSavingsFutureValue: calc.existingSavingsFutureValue,
      goalShortfall: calc.goalShortfall,
      requiredMonthlySip: required,
      allocatedMonthlySip: allocated,
      monthlyGap,
      fundedPercent,
      projectedCorpusAtTarget,
      corpusGapAtTarget,
      status,
    };
  });

  const totalCostToday = evaluated.reduce((sum, m) => sum + m.costToday, 0);
  const totalAdjustedTarget = evaluated.reduce((sum, m) => sum + m.adjustedTargetAmount, 0);
  const totalExistingSavings = evaluated.reduce((sum, m) => sum + m.existingSavings, 0);
  const totalAllocatedMonthlySip = evaluated.reduce((sum, m) => sum + m.allocatedMonthlySip, 0);
  const monthlySurplusOrShortfall = safeBudget - totalRequiredMonthlySip;
  const overallFundedPercent =
    totalRequiredMonthlySip <= 0
      ? 100
      : Math.min(100, (totalAllocatedMonthlySip / totalRequiredMonthlySip) * 100);
  const maxHorizonYears = evaluated.reduce(
    (max, m) => Math.max(max, m.targetYears),
    1
  );

  return {
    milestones: evaluated,
    totalCostToday,
    totalAdjustedTarget,
    totalExistingSavings,
    totalRequiredMonthlySip,
    monthlyBudget: safeBudget,
    totalAllocatedMonthlySip,
    monthlySurplusOrShortfall,
    overallFundedPercent,
    maxHorizonYears,
    onTrackCount: evaluated.filter((m) => m.status === 'on-track').length,
    partialCount: evaluated.filter((m) => m.status === 'partial').length,
    shortfallCount: evaluated.filter((m) => m.status === 'shortfall').length,
  };
}
