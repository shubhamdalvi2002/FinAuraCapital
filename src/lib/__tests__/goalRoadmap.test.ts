import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LIFE_MILESTONES,
  DEFAULT_ROADMAP_MONTHLY_BUDGET,
  LifeMilestone,
  computeGoalRoadmap,
} from '../goalRoadmap';

describe('Goal Milestone Roadmap Planner Engine', () => {
  it('sorts milestones chronologically and sums required monthly SIP accurately', () => {
    const reversed = [...DEFAULT_LIFE_MILESTONES].reverse();
    const summary = computeGoalRoadmap(reversed, DEFAULT_ROADMAP_MONTHLY_BUDGET, 'priority');

    expect(summary.milestones.map((m) => m.targetYears)).toEqual([3, 6, 12]);
    const sumRequired = summary.milestones.reduce((acc, m) => acc + m.requiredMonthlySip, 0);
    expect(summary.totalRequiredMonthlySip).toBeCloseTo(sumRequired, 6);
    expect(summary.maxHorizonYears).toBe(12);
  });

  it('allocates earliest-first priority accurately when budget has a partial shortfall', () => {
    const milestones: LifeMilestone[] = [
      {
        id: 'late',
        title: 'Long Term',
        category: 'education',
        targetYears: 10,
        costToday: 2000000,
        existingSavings: 0,
        expectedReturn: 12,
        inflationRate: 6,
      },
      {
        id: 'early',
        title: 'Near Term',
        category: 'vehicle',
        targetYears: 2,
        costToday: 500000,
        existingSavings: 0,
        expectedReturn: 10,
        inflationRate: 5,
      },
    ];

    const baseline = computeGoalRoadmap(milestones, 0, 'priority');
    const nearReq = baseline.milestones[0].requiredMonthlySip;
    const budget = nearReq + 5000;

    const evaluated = computeGoalRoadmap(milestones, budget, 'priority');
    expect(evaluated.milestones[0].status).toBe('on-track');
    expect(evaluated.milestones[0].allocatedMonthlySip).toBeCloseTo(nearReq, 4);
    expect(evaluated.milestones[1].status).toBe('partial');
    expect(evaluated.milestones[1].allocatedMonthlySip).toBeCloseTo(5000, 4);
    expect(evaluated.monthlySurplusOrShortfall).toBeLessThan(0);
  });

  it('allocates proportionally across milestones and computes surplus when over-funded', () => {
    const halfBudget = 20000;
    const proportional = computeGoalRoadmap(DEFAULT_LIFE_MILESTONES, halfBudget, 'proportional');

    const ratio = halfBudget / proportional.totalRequiredMonthlySip;
    for (const m of proportional.milestones) {
      expect(m.allocatedMonthlySip).toBeCloseTo(m.requiredMonthlySip * ratio, 4);
      expect(m.status).toBe('partial');
    }

    const overBudget = Math.ceil(proportional.totalRequiredMonthlySip) + 10000;
    const surplusRun = computeGoalRoadmap(DEFAULT_LIFE_MILESTONES, overBudget, 'proportional');
    expect(surplusRun.onTrackCount).toBe(DEFAULT_LIFE_MILESTONES.length);
    expect(surplusRun.monthlySurplusOrShortfall).toBeCloseTo(
      overBudget - surplusRun.totalRequiredMonthlySip,
      4
    );
  });

  it('handles pre-funded goals and empty milestone lists cleanly', () => {
    const empty = computeGoalRoadmap([], 25000, 'priority');
    expect(empty.milestones).toHaveLength(0);
    expect(empty.totalRequiredMonthlySip).toBe(0);
    expect(empty.monthlySurplusOrShortfall).toBe(25000);

    const preFunded: LifeMilestone[] = [
      {
        id: 'covered',
        title: 'Pre-Funded Goal',
        category: 'home',
        targetYears: 5,
        costToday: 500000,
        existingSavings: 1000000,
        expectedReturn: 10,
        inflationRate: 6,
      },
    ];
    const result = computeGoalRoadmap(preFunded, 0, 'priority');
    expect(result.milestones[0].requiredMonthlySip).toBe(0);
    expect(result.milestones[0].status).toBe('on-track');
    expect(result.milestones[0].fundedPercent).toBe(100);
    expect(result.milestones[0].projectedCorpusAtTarget).toBeGreaterThan(
      result.milestones[0].adjustedTargetAmount
    );
  });
});
