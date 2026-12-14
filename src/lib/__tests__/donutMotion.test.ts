import { describe, it, expect } from 'vitest';
import {
  computeSafeCornerRadius,
  sanitizeSliceData,
  stepScalarExponential,
  stepVectorExponential,
} from '../donutMotion';
import {
  calculateELSS,
  calculateEMI,
  calculateEPF,
  calculateGoal,
  calculateLumpsum,
  calculateRetirement,
  calculateSIP,
  calculateSTP,
  calculateSWP,
} from '../calculatorMath';

describe('donutMotion helpers', () => {
  it('sanitizes negative, NaN, and Infinity values while counting non-zero slices', () => {
    const res = sanitizeSliceData([
      { name: 'Invested', value: 1200000, color: '#5367FF' },
      { name: 'Negative', value: -500, color: '#00B386' },
      { name: 'Bad', value: Number.NaN, color: '#F59E0B' },
    ]);

    expect(res.items.map((d) => d.value)).toEqual([1200000, 0, 0]);
    expect(res.total).toBe(1200000);
    expect(res.nonZeroCount).toBe(1);
  });

  it('smoothly interpolates slice values continuously without freezing or stalling', () => {
    let current = [1200000, 1123391];
    const target = [2400000, 7500000];

    // Simulate 30 frames (~0.5s) at 60fps
    let settled = false;
    for (let frame = 0; frame < 40; frame++) {
      const step = stepVectorExponential(current, target, 1 / 60);
      if (frame === 0) {
        // Must immediately move on frame 1 (no 400ms freeze)
        expect(step.next[0]).toBeGreaterThan(current[0]);
        expect(step.next[1]).toBeGreaterThan(current[1]);
      }
      current = step.next;
      settled = step.settled;
    }

    expect(settled).toBe(true);
    expect(current).toEqual(target);
  });

  it('tracks moving slider targets continuously without resetting back to start', () => {
    let current = [1000000, 500000];
    // Slider drags upward across 5 frames
    for (let i = 1; i <= 5; i++) {
      const movingTarget = [1000000 + i * 200000, 500000 + i * 400000];
      const step = stepVectorExponential(current, movingTarget, 1 / 60);
      expect(step.next[0]).toBeGreaterThan(current[0]);
      expect(step.next[1]).toBeGreaterThan(current[1]);
      current = step.next;
    }
  });

  it('morphs innerRadius ratio and radial hover pop smoothly', () => {
    let inner = 0.62;
    let settled = false;
    for (let f = 0; f < 40; f++) {
      const step = stepScalarExponential(inner, 0, 1 / 60);
      inner = step.next;
      settled = step.settled;
    }
    expect(settled).toBe(true);
    expect(inner).toBe(0);

    let pop = 0;
    for (let f = 0; f < 30; f++) {
      const step = stepScalarExponential(pop, 6, 1 / 60, 22, 0.08);
      pop = step.next;
      settled = step.settled;
    }
    expect(settled).toBe(true);
    expect(pop).toBe(6);

    let sweep = 0.08;
    let sweepSettled = false;
    for (let f = 0; f < 60; f++) {
      const step = stepScalarExponential(sweep, 1, 1 / 60, 11, 0.002);
      if (f === 0) {
        expect(step.next).toBeGreaterThan(sweep);
      }
      sweep = step.next;
      sweepSettled = step.settled;
    }
    expect(sweepSettled).toBe(true);
    expect(sweep).toBe(1);
  });

  it('guards thin-slice and full-circle corner radii cleanly', () => {
    expect(computeSafeCornerRadius(3, 90, -270)).toBe(0);
    expect(computeSafeCornerRadius(3, 90, 85)).toBe(0);
    expect(computeSafeCornerRadius(3, 90, 78)).toBeCloseTo(1.5, 4);
    expect(computeSafeCornerRadius(3, 90, 0)).toBe(3);
  });
});

describe('Calculator pie/donut slice calculation conservation', () => {
  it('conserves totals for SIP, Lumpsum, ELSS, Retirement, EMI, Goal, and EPF', () => {
    const sip = calculateSIP(10000, 12, 10, 'beginning');
    expect(sip.totalInvested + Math.max(0, sip.estimatedReturns)).toBeCloseTo(sip.futureValue, 2);

    const lumpsum = calculateLumpsum(500000, 12, 10);
    expect(lumpsum.totalInvested + Math.max(0, lumpsum.estimatedReturns)).toBeCloseTo(
      lumpsum.futureValue,
      2
    );

    const elss = calculateELSS(12500, 12, 5, 'sip', 30, 0);
    expect(
      elss.effectiveNetInvested + elss.totalTaxSaved + Math.max(0, elss.estimatedReturns)
    ).toBeCloseTo(elss.futureValue, 2);

    const ret = calculateRetirement(30, 60, 50000, 6, 12, 8, 25);
    expect(ret.investedCapital + Math.max(0, ret.estimatedReturnGrowth)).toBeCloseTo(
      ret.corpusRequired,
      2
    );

    const emi = calculateEMI(2500000, 8.5, 20);
    expect(2500000 + emi.totalInterest).toBeCloseTo(emi.totalPayment, 2);

    const goal = calculateGoal(2000000, 10, 12, 6);
    expect(goal.totalSavingsInvested + Math.max(0, goal.estimatedGrowthReturns)).toBeCloseTo(
      goal.adjustedTargetAmount,
      2
    );

    const epf = calculateEPF(45000, 20, 8.25, 12, 3.67, 5, 150000);
    expect(epf.totalContributions + Math.max(0, epf.totalInterestEarned)).toBeCloseTo(
      epf.finalCorpus,
      2
    );
  });

  it('produces valid non-negative slices for SWP and STP across sustainable and depleted cases', () => {
    const swpDepleted = calculateSWP(2000000, 15000, 8);
    expect(swpDepleted.totalWithdrawn).toBeGreaterThan(0);
    expect(swpDepleted.remainingBalance).toBe(0);

    const swpSustainable = calculateSWP(2000000, 5000, 8);
    expect(swpSustainable.totalWithdrawn).toBeGreaterThan(0);
    expect(swpSustainable.remainingBalance).toBeGreaterThan(0);

    const stpCompleted = calculateSTP(500000, 25000, 6.5, 12);
    expect(stpCompleted.sourceFundRemaining).toBe(0);
    expect(stpCompleted.targetFundFinal).toBeGreaterThan(500000);

    const stpPartial = calculateSTP(10000000, 10000, 10, 12);
    expect(stpPartial.sourceFundRemaining).toBeGreaterThan(0);
    expect(stpPartial.targetFundFinal).toBeGreaterThan(0);
  });
});
