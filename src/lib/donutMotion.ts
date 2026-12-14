export interface SliceDatum {
  name: string;
  value: number;
  color: string;
}

export interface SanitizedSliceResult {
  items: SliceDatum[];
  total: number;
  nonZeroCount: number;
}

export function sanitizeSliceData(data: ReadonlyArray<SliceDatum>): SanitizedSliceResult {
  const items = data.map((d) => ({
    ...d,
    value: Math.max(0, Number.isFinite(d.value) ? d.value : 0),
  }));
  const total = items.reduce((sum, d) => sum + d.value, 0);
  const nonZeroCount = items.filter((d) => d.value > 0).length;
  return { items, total, nonZeroCount };
}

export function stepVectorExponential(
  current: ReadonlyArray<number>,
  target: ReadonlyArray<number>,
  dtSeconds: number,
  speed = 16,
  epsilonRatio = 1e-4
): { next: number[]; settled: boolean } {
  if (current.length !== target.length) {
    return {
      next: target.map((v) => (Number.isFinite(v) ? v : 0)),
      settled: true,
    };
  }

  const targetTotal = target.reduce((sum, v) => sum + Math.max(0, Number.isFinite(v) ? v : 0), 0);
  if (targetTotal <= 0) {
    return {
      next: target.map(() => 0),
      settled: true,
    };
  }

  const clampedDt = Math.max(0.001, Math.min(0.05, Number.isFinite(dtSeconds) ? dtSeconds : 0.016));
  const alpha = 1 - Math.exp(-clampedDt * speed);
  const threshold = Math.max(1, targetTotal) * epsilonRatio;

  let settled = true;
  const next = target.map((rawTarget, i) => {
    const t = Number.isFinite(rawTarget) ? rawTarget : 0;
    const c = Number.isFinite(current[i]) ? current[i] : t;
    const diff = t - c;
    if (Math.abs(diff) <= threshold) {
      return t;
    }
    settled = false;
    return c + diff * alpha;
  });

  return { next, settled };
}

export function stepScalarExponential(
  current: number,
  target: number,
  dtSeconds: number,
  speed = 18,
  epsilon = 0.002
): { next: number; settled: boolean } {
  const safeTarget = Number.isFinite(target) ? target : 0;
  const safeCurrent = Number.isFinite(current) ? current : safeTarget;
  const diff = safeTarget - safeCurrent;

  if (Math.abs(diff) <= epsilon) {
    return { next: safeTarget, settled: true };
  }

  const clampedDt = Math.max(0.001, Math.min(0.05, Number.isFinite(dtSeconds) ? dtSeconds : 0.016));
  const alpha = 1 - Math.exp(-clampedDt * speed);
  return {
    next: safeCurrent + diff * alpha,
    settled: false,
  };
}

export function computeSafeCornerRadius(
  baseCornerRadius: number,
  startAngle: number,
  endAngle: number
): number {
  if (!Number.isFinite(baseCornerRadius) || baseCornerRadius <= 0) return 0;
  const arc = Math.abs(endAngle - startAngle);
  if (arc >= 359.9 || arc <= 8) return 0;
  if (arc < 16) {
    return baseCornerRadius * ((arc - 8) / 8);
  }
  return baseCornerRadius;
}
