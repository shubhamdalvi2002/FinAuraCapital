import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  PieChart,
  Pie,
  Cell,
  Sector,
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
} from 'recharts';
import type { PieSectorShapeProps } from 'recharts';
import { formatCurrency, formatCurrencyShort } from '../lib/utils';
import type { TaxBracketComparisonPoint, TaxFinancialYear } from '../lib/calculatorMath';
import {
  computeSafeCornerRadius,
  sanitizeSliceData,
  stepScalarExponential,
  stepVectorExponential,
} from '../lib/donutMotion';

const SERIES_PRIMARY = '#2563EB';
const SERIES_SECONDARY = '#059669';
const SERIES_TERTIARY = '#D4AF37';

function legendBgClass(hex?: string): string {
  if (hex === '#0F172A' || hex === '#1E3A5F') return 'bg-[#0F172A] dark:bg-blue-400';
  if (hex === SERIES_PRIMARY || hex === '#3B82F6') return 'bg-[#2563EB]';
  if (hex === SERIES_TERTIARY || hex === '#C9A84C') return 'bg-[#D4AF37]';
  return 'bg-[#059669]';
}

interface MeasuredChartFrameProps {
  className: string;
  children: (size: { width: number; height: number }) => React.ReactNode;
}

const MeasuredChartFrame: React.FC<MeasuredChartFrameProps> = ({ className, children }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    const updateSize = (rawWidth: number, rawHeight: number) => {
      const nextWidth = Math.floor(rawWidth);
      const nextHeight = Math.floor(rawHeight);
      setSize((prev) => {
        if (nextWidth > 0 && nextHeight > 0) {
          return prev.width === nextWidth && prev.height === nextHeight
            ? prev
            : { width: nextWidth, height: nextHeight };
        }
        return prev.width === 0 && prev.height === 0 ? prev : { width: 0, height: 0 };
      });
    };

    const measure = () => {
      const w = el.clientWidth || el.getBoundingClientRect().width;
      const h = el.clientHeight || el.getBoundingClientRect().height;
      updateSize(w, h);
    };

    measure();
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(measure);
    }

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        updateSize(entry.contentRect.width, entry.contentRect.height);
      });
      observer.observe(el);
      return () => {
        if (rafId && typeof window !== 'undefined') window.cancelAnimationFrame(rafId);
        observer.disconnect();
      };
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', measure);
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', measure);
      };
    }

    return undefined;
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {size.width > 0 && size.height > 0 ? children(size) : null}
    </div>
  );
};

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; stroke?: string; color?: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-700 p-3 rounded-lg shadow-lg text-xs">
        <p className="font-semibold text-[#0F172A] dark:text-white mb-1.5">{label}</p>
        <div className="space-y-1">
          {payload.map((p) => (
            <div key={p.name} className="flex items-center justify-between gap-5">
              <span className="text-slate-600 dark:text-slate-400">{p.name}</span>
              <span className="font-semibold tabular-nums text-[#0F172A] dark:text-white">
                {formatCurrency(p.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export interface GrowthChartProps {
  data: Array<Record<string, string | number>>;
  keys: string[];
  colors: string[];
  title: string;
  description?: string;
  chartType?: 'area' | 'line';
  onChartTypeChange?: (type: 'area' | 'line') => void;
}

export const GrowthChart: React.FC<GrowthChartProps> = ({
  data,
  keys,
  colors,
  title,
  description,
  chartType: controlledChartType,
  onChartTypeChange,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [internalChartType, setInternalChartType] = useState<'area' | 'line'>('area');
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [lockedKey, setLockedKey] = useState<string | null>(null);
  const chartType = controlledChartType ?? internalChartType;

  const activeSeriesKey =
    hoveredKey && keys.includes(hoveredKey)
      ? hoveredKey
      : lockedKey && keys.includes(lockedKey)
        ? lockedKey
        : null;

  useEffect(() => {
    if (lockedKey && !keys.includes(lockedKey)) {
      setLockedKey(null);
    }
  }, [keys, lockedKey]);

  const handleChartTypeChange = (type: 'area' | 'line') => {
    setInternalChartType(type);
    onChartTypeChange?.(type);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-[#E2E8F0] dark:border-slate-800 p-5 sm:p-8 bg-[#F8FAFC] dark:bg-[#0B1120]/70"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">{title}</h3>
          {description && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{description}</p>}
        </div>
        <div className="inline-flex bg-slate-200/70 dark:bg-slate-800 p-0.5 rounded-lg self-start sm:self-center">
          {(['area', 'line'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleChartTypeChange(t)}
              className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                chartType === t
                  ? 'bg-white dark:bg-slate-700 text-[#0F172A] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <MeasuredChartFrame className="h-64 w-full min-w-0 select-none">
        {({ width, height }) => (
        <ResponsiveContainer width={width} height={height}>
          {chartType === 'area' ? (
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <defs>
                {keys.map((key, i) => {
                  const isActive = activeSeriesKey === key;
                  const isDimmed = activeSeriesKey !== null && !isActive;
                  return (
                    <linearGradient
                      id={`groww-grad-${key.replace(/\s+/g, '-')}`}
                      key={key}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor={colors[i] || SERIES_SECONDARY}
                        stopOpacity={isDimmed ? 0.06 : isActive ? 0.34 : 0.22}
                      />
                      <stop offset="95%" stopColor={colors[i] || SERIES_SECONDARY} stopOpacity={0.0} />
                    </linearGradient>
                  );
                })}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} dy={6} />
              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => formatCurrencyShort(v)}
              />
              <RechartsTooltip content={<CustomTooltip />} />
              {keys.map((key, i) => {
                const isActive = activeSeriesKey === key;
                const isDimmed = activeSeriesKey !== null && !isActive;
                return (
                  <Area
                    key={key}
                    type="monotone"
                    dataKey={key}
                    stroke={colors[i] || SERIES_SECONDARY}
                    strokeWidth={isActive ? 2.75 : 2}
                    strokeOpacity={isDimmed ? 0.24 : 1}
                    fillOpacity={1}
                    fill={`url(#groww-grad-${key.replace(/\s+/g, '-')})`}
                    animationDuration={320}
                  />
                );
              })}
            </AreaChart>
          ) : (
            <LineChart data={data} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} dy={6} />
              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => formatCurrencyShort(v)}
              />
              <RechartsTooltip content={<CustomTooltip />} />
              {keys.map((key, i) => {
                const isActive = activeSeriesKey === key;
                const isDimmed = activeSeriesKey !== null && !isActive;
                return (
                  <Line
                    key={key}
                    type="monotone"
                    dataKey={key}
                    stroke={colors[i] || SERIES_SECONDARY}
                    strokeWidth={isActive ? 2.75 : 2}
                    strokeOpacity={isDimmed ? 0.24 : 1}
                    dot={isDimmed ? false : { r: isActive ? 3.2 : 2.5 }}
                    activeDot={isDimmed ? false : { r: 5 }}
                    animationDuration={320}
                  />
                );
              })}
            </LineChart>
          )}
        </ResponsiveContainer>
        )}
      </MeasuredChartFrame>

      <div className="flex flex-wrap gap-2.5 justify-center mt-4">
        {keys.map((key, i) => {
          const isActive = activeSeriesKey === key;
          const isDimmed = activeSeriesKey !== null && !isActive;
          const isLocked = lockedKey === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={isLocked}
              onMouseEnter={() => setHoveredKey(key)}
              onMouseLeave={() => setHoveredKey(null)}
              onFocus={() => setHoveredKey(key)}
              onBlur={() => setHoveredKey(null)}
              onClick={() => setLockedKey((prev) => (prev === key ? null : key))}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border text-xs transition-all cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-[#0F172A] border-[#CBD5E1] dark:border-slate-600 text-[#0F172A] dark:text-white font-semibold shadow-xs'
                  : isDimmed
                    ? 'border-transparent text-slate-400 dark:text-slate-500 opacity-60 hover:opacity-100'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-[#0F172A] hover:border-[#E2E8F0] dark:hover:border-slate-700 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              <span
                className={`w-3 h-1.5 rounded-full transition-transform ${
                  isActive ? 'scale-125' : ''
                } ${legendBgClass(colors[i])}`}
              />
              <span>{key}</span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};

export interface DonutSummaryProps {
  data: Array<{ name: string; value: number; color: string }>;
  centerValue: string;
  centerLabel: string;
}

const PieBreakdownTooltip = ({
  active,
  payload,
  total,
}: {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    payload?: { name: string; value: number; actualValue?: number; color: string };
  }>;
  total: number;
}) => {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  if (!item) return null;
  const displayValue = item.actualValue ?? item.value;
  if (displayValue <= 0) return null;
  const pct = total > 0 ? (displayValue / total) * 100 : 0;

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-700 px-3 py-2.5 rounded-lg shadow-lg text-xs min-w-[175px]">
      <div className="flex items-center gap-2 mb-1">
        <span className={`w-2.5 h-2 rounded-xs ${legendBgClass(item.color)}`} />
        <span className="font-semibold text-[#0F172A] dark:text-white">{item.name}</span>
      </div>
      <div className="flex items-center justify-between gap-4 tabular-nums">
        <span className="font-bold text-[#0F172A] dark:text-white">
          {formatCurrency(displayValue)}
        </span>
        <span className="text-slate-500 dark:text-slate-400 font-medium">
          {pct.toFixed(1)}%
        </span>
      </div>
    </div>
  );
};

interface DonutMotionSnapshot {
  values: number[];
  innerRatio: number;
  popOffsets: number[];
  sweepProgress: number;
}

export const DonutSummary: React.FC<DonutSummaryProps> = ({
  data,
  centerValue,
  centerLabel,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [chartVariant, setChartVariant] = useState<'donut' | 'pie'>('donut');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lockedIndex, setLockedIndex] = useState<number | null>(null);

  const { items: sanitizedData, total } = useMemo(() => sanitizeSliceData(data), [data]);

  const rawActiveIndex =
    hoveredIndex !== null && hoveredIndex < sanitizedData.length
      ? hoveredIndex
      : lockedIndex !== null && lockedIndex < sanitizedData.length
        ? lockedIndex
        : null;

  const activeIndex =
    rawActiveIndex !== null && (sanitizedData[rawActiveIndex]?.value ?? 0) > 0
      ? rawActiveIndex
      : null;

  const activeItem = activeIndex !== null ? sanitizedData[activeIndex] : null;
  const activePct = activeItem && total > 0 ? (activeItem.value / total) * 100 : 0;

  useEffect(() => {
    if (
      lockedIndex !== null &&
      (lockedIndex >= sanitizedData.length || (sanitizedData[lockedIndex]?.value ?? 0) <= 0)
    ) {
      setLockedIndex(null);
    }
  }, [lockedIndex, sanitizedData]);

  const targetValues = useMemo(() => sanitizedData.map((d) => d.value), [sanitizedData]);
  const targetInnerRatio = chartVariant === 'donut' ? 0.62 : 0;
  const targetPopOffsets = useMemo(
    () => sanitizedData.map((d, i) => (activeIndex === i && d.value > 0 ? 6 : 0)),
    [sanitizedData, activeIndex]
  );

  const initialReduced =
    prefersReducedMotion ||
    (typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const [motionState, setMotionState] = useState<DonutMotionSnapshot>(() => ({
    values: targetValues,
    innerRatio: targetInnerRatio,
    popOffsets: targetPopOffsets,
    sweepProgress: initialReduced || total <= 0 ? 1 : 0.08,
  }));

  const animRef = useRef<DonutMotionSnapshot>({
    values: targetValues,
    innerRatio: targetInnerRatio,
    popOffsets: targetPopOffsets,
    sweepProgress: initialReduced || total <= 0 ? 1 : 0.08,
  });
  const targetRef = useRef<{
    values: number[];
    innerRatio: number;
    popOffsets: number[];
    sweepProgress: number;
  }>({
    values: targetValues,
    innerRatio: targetInnerRatio,
    popOffsets: targetPopOffsets,
    sweepProgress: 1,
  });
  const rafIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const prevTotalRef = useRef<number>(total);

  targetRef.current = {
    values: targetValues,
    innerRatio: targetInnerRatio,
    popOffsets: targetPopOffsets,
    sweepProgress: 1,
  };

  useEffect(() => {
    const reduced =
      prefersReducedMotion ||
      (typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const prevTotal = prevTotalRef.current;
    prevTotalRef.current = total;

    const lengthChanged = animRef.current.values.length !== targetValues.length;
    const recoveredFromZero = prevTotal <= 0 && total > 0;

    if (reduced || total <= 0 || lengthChanged || recoveredFromZero) {
      if (rafIdRef.current !== null && typeof window !== 'undefined') {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      lastTimeRef.current = null;
      const snapped: DonutMotionSnapshot = {
        values: [...targetValues],
        innerRatio: targetInnerRatio,
        popOffsets: [...targetPopOffsets],
        sweepProgress: 1,
      };
      animRef.current = snapped;
      setMotionState(snapped);
      return;
    }

    if (rafIdRef.current !== null || typeof window === 'undefined') {
      return;
    }

    const cur = animRef.current;
    const alreadySettled =
      cur.values.length === targetValues.length &&
      cur.values.every((v, i) => Math.abs(v - targetValues[i]) <= 1e-6) &&
      Math.abs(cur.innerRatio - targetInnerRatio) <= 1e-4 &&
      Math.abs(cur.sweepProgress - 1) <= 1e-3 &&
      cur.popOffsets.length === targetPopOffsets.length &&
      cur.popOffsets.every((p, i) => Math.abs(p - targetPopOffsets[i]) <= 1e-3);

    if (alreadySettled) {
      return;
    }

    const tick = (now: number) => {
      const dt = lastTimeRef.current === null ? 0.016 : (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      const curSnap = animRef.current;
      const tgt = targetRef.current;

      const valStep = stepVectorExponential(curSnap.values, tgt.values, dt, 16, 1e-4);
      const innerStep = stepScalarExponential(curSnap.innerRatio, tgt.innerRatio, dt, 18, 0.002);
      const sweepStep = stepScalarExponential(curSnap.sweepProgress, 1, dt, 11, 0.002);

      let popSettled = curSnap.popOffsets.length === tgt.popOffsets.length;
      const nextPops = tgt.popOffsets.map((tPop, idx) => {
        const res = stepScalarExponential(curSnap.popOffsets[idx] ?? tPop, tPop, dt, 22, 0.08);
        if (!res.settled) popSettled = false;
        return res.next;
      });

      const nextSnapshot: DonutMotionSnapshot = {
        values: valStep.next,
        innerRatio: innerStep.next,
        popOffsets: nextPops,
        sweepProgress: sweepStep.next,
      };
      animRef.current = nextSnapshot;
      setMotionState(nextSnapshot);

      if (valStep.settled && innerStep.settled && sweepStep.settled && popSettled) {
        rafIdRef.current = null;
        lastTimeRef.current = null;
        return;
      }

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, [prefersReducedMotion, targetValues, targetInnerRatio, targetPopOffsets, total]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null && typeof window !== 'undefined') {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, []);

  const pieData = sanitizedData.map((d, i) => ({
    ...d,
    value:
      motionState.values.length === sanitizedData.length
        ? Math.max(0, motionState.values[i] ?? d.value)
        : d.value,
    actualValue: d.value,
  }));

  const displayNonZeroCount = pieData.filter((d) => d.value > 1e-4).length;
  const innerRadiusProp =
    motionState.innerRatio > 0.005 ? `${(motionState.innerRatio * 100).toFixed(2)}%` : 0;
  const baseCornerRadius = Math.max(0, (motionState.innerRatio / 0.62) * 3);
  const currentEndAngle = 90 - 360 * Math.max(0.05, Math.min(1, motionState.sweepProgress));

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-full flex flex-col items-center"
    >
      <div className="w-full flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
          {chartVariant === 'pie'
            ? activeItem
              ? `${activeItem.name}: ${formatCurrencyShort(activeItem.value)} (${activePct.toFixed(1)}%)`
              : `${centerLabel}: ${centerValue}`
            : 'Breakdown'}
        </span>
        <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg shrink-0">
          {(
            [
              { id: 'donut', label: 'Donut' },
              { id: 'pie', label: 'Pie' },
            ] as const
          ).map((variant) => (
            <button
              key={variant.id}
              type="button"
              onClick={() => setChartVariant(variant.id)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                chartVariant === variant.id
                  ? 'bg-white dark:bg-slate-700 text-[#0F172A] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              {variant.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-[215px] relative select-none"
      >
        {total > 0 ? (
          <MeasuredChartFrame className="w-full h-full min-w-0">
            {({ width, height }) => (
            <ResponsiveContainer width={width} height={height}>
            <PieChart>
              <Pie
                data={pieData}
                isAnimationActive={false}
                startAngle={90}
                endAngle={currentEndAngle}
                innerRadius={innerRadiusProp}
                outerRadius="82%"
                paddingAngle={displayNonZeroCount > 1 ? 2 : 0}
                dataKey="value"
                stroke="none"
                cx="50%"
                cy="50%"
                onMouseEnter={(_, index) => {
                  if ((sanitizedData[index]?.value ?? 0) > 0) {
                    setHoveredIndex(index);
                  }
                }}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={(_, index) => {
                  if ((sanitizedData[index]?.value ?? 0) > 0) {
                    setLockedIndex((prev) => (prev === index ? null : index));
                  }
                }}
                shape={(props: PieSectorShapeProps, index: number) => {
                  const hasValue = (sanitizedData[index]?.value ?? 0) > 0;
                  const isSelected = hasValue && (activeIndex === index || props.isActive);
                  const hasFocus = activeIndex !== null;
                  const baseOuter = Number.isFinite(props.outerRadius) ? props.outerRadius : 0;
                  const popOffset = hasValue ? (motionState.popOffsets[index] ?? 0) : 0;
                  const cornerRadius = computeSafeCornerRadius(
                    baseCornerRadius,
                    props.startAngle,
                    props.endAngle
                  );

                  return (
                    <Sector
                      cx={props.cx}
                      cy={props.cy}
                      innerRadius={props.innerRadius}
                      outerRadius={baseOuter + popOffset}
                      startAngle={props.startAngle}
                      endAngle={props.endAngle}
                      fill={sanitizedData[index]?.color ?? SERIES_SECONDARY}
                      opacity={hasFocus && !isSelected ? 0.42 : 1}
                      cornerRadius={cornerRadius}
                      className="cursor-pointer transition-opacity duration-150"
                    />
                  );
                }}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip content={<PieBreakdownTooltip total={total} />} />
            </PieChart>
            </ResponsiveContainer>
            )}
          </MeasuredChartFrame>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-36 h-36 rounded-full border-[14px] border-[#E2E8F0] dark:border-slate-800 flex items-center justify-center">
              <span className="text-xs text-slate-400">No data</span>
            </div>
          </div>
        )}

        {motionState.innerRatio > 0.34 && (
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-8 text-center transition-opacity duration-150 ${
              chartVariant === 'donut' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="text-lg font-bold tabular-nums text-[#0F172A] dark:text-white leading-tight">
              {activeItem ? formatCurrencyShort(activeItem.value) : centerValue}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-[125px]">
              {activeItem
                ? `${activeItem.name} (${activePct.toFixed(0)}%)`
                : centerLabel}
            </div>
          </div>
        )}
      </motion.div>

      <div className="w-full space-y-1.5 mt-2">
        {sanitizedData.map((d, index) => {
          const pct = total > 0 ? (d.value / total) * 100 : 0;
          const canFocus = d.value > 0;
          const isSelected = canFocus && activeIndex === index;
          const isDimmed = canFocus && activeIndex !== null && !isSelected;
          const isLocked = canFocus && lockedIndex === index;
          return (
            <button
              key={d.name}
              type="button"
              aria-pressed={isLocked}
              onMouseEnter={() => {
                if (canFocus) setHoveredIndex(index);
              }}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => {
                if (canFocus) setHoveredIndex(index);
              }}
              onBlur={() => setHoveredIndex(null)}
              onClick={() => {
                if (canFocus) setLockedIndex((prev) => (prev === index ? null : index));
              }}
              className={`w-full flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-lg border text-xs transition-all ${
                canFocus ? 'cursor-pointer' : 'cursor-default opacity-65'
              } ${
                isSelected
                  ? 'bg-[#F8FAFC] dark:bg-slate-800/90 border-[#E2E8F0] dark:border-slate-700 text-[#0F172A] dark:text-white shadow-xs'
                  : isDimmed
                    ? 'border-transparent text-slate-400 dark:text-slate-500 opacity-70 hover:opacity-100'
                    : 'border-transparent text-slate-600 dark:text-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-slate-800/40'
              }`}
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <span
                  className={`w-2.5 h-2 rounded-xs shrink-0 transition-transform ${
                    isSelected ? 'scale-125' : ''
                  } ${legendBgClass(d.color)}`}
                />
                <span className="truncate">{d.name}</span>
              </span>
              <span className="inline-flex items-center gap-2 tabular-nums shrink-0">
                <span className="font-semibold text-[#0F172A] dark:text-white">
                  {formatCurrencyShort(d.value)}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 w-10 text-right">
                  {pct.toFixed(1)}%
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};

const BracketTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: TaxBracketComparisonPoint }>;
}) => {
  if (!active || !payload || !payload.length) return null;
  const pt = payload[0].payload;
  const advantageText =
    pt.recommendedRegime === 'new'
      ? `New Regime saves ${formatCurrency(pt.taxSavings)}`
      : pt.recommendedRegime === 'old'
        ? `Old Regime saves ${formatCurrency(pt.taxSavings)}`
        : 'Both regimes yield equal tax';

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-700 p-3 rounded-lg shadow-lg text-xs min-w-[205px]">
      <p className="font-semibold text-[#0F172A] dark:text-white mb-2">
        {pt.name} Gross Income
      </p>
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
            <span className="w-2.5 h-2 rounded-xs bg-[#2563EB]" />
            Old Regime
          </span>
          <span className="font-semibold tabular-nums text-[#0F172A] dark:text-white">
            {formatCurrency(pt['Old Regime'])}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
            <span className="w-2.5 h-2 rounded-xs bg-[#059669]" />
            New Regime
          </span>
          <span className="font-semibold tabular-nums text-[#0F172A] dark:text-white">
            {formatCurrency(pt['New Regime'])}
          </span>
        </div>
      </div>
      <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] font-medium text-[#059669] dark:text-[#34D399]">
        {advantageText}
      </div>
    </div>
  );
};

export interface TaxComparisonChartProps {
  data: Array<Record<string, string | number>>;
  bracketData: TaxBracketComparisonPoint[];
  totalDeductions?: number;
  isSalaried?: boolean;
  financialYear?: TaxFinancialYear;
}

export const TaxComparisonChart: React.FC<TaxComparisonChartProps> = ({
  data,
  bracketData,
  totalDeductions = 0,
  isSalaried = true,
  financialYear = '2026-27',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<'brackets' | 'breakdown'>('brackets');
  const [hoveredRegime, setHoveredRegime] = useState<'Old Regime' | 'New Regime' | null>(null);
  const [lockedRegime, setLockedRegime] = useState<'Old Regime' | 'New Regime' | null>(null);

  const activeRegime = hoveredRegime ?? lockedRegime;
  const oldOpacity = activeRegime === 'New Regime' ? 0.24 : 1;
  const newOpacity = activeRegime === 'Old Regime' ? 0.24 : 1;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-[#E2E8F0] dark:border-slate-800 p-5 sm:p-8 bg-[#F8FAFC] dark:bg-[#0B1120]/70"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base font-semibold text-[#0F172A] dark:text-white">
            {viewMode === 'brackets'
              ? `Old vs. New Regime Across Income Brackets (FY ${financialYear})`
              : `Old vs. New Regime Breakdown (FY ${financialYear})`}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {viewMode === 'brackets'
              ? `Side-by-side estimated tax (incl. surcharge & 4% cess) for FY ${financialYear} (${isSalaried ? 'salaried' : 'self-employed'}) with ${formatCurrency(totalDeductions)} Chapter VI-A deductions.`
              : `Side-by-side FY ${financialYear} comparison of taxable income, estimated tax liability, and net take-home.`}
          </p>
        </div>

        <div className="inline-flex bg-slate-200/70 dark:bg-slate-800 p-0.5 rounded-lg self-start sm:self-center">
          {(
            [
              { id: 'brackets', label: 'Income Brackets' },
              { id: 'breakdown', label: 'Current Income' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === mode.id
                  ? 'bg-white dark:bg-slate-700 text-[#0F172A] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <MeasuredChartFrame className="h-64 w-full min-w-0 select-none">
        {({ width, height }) => (
        <ResponsiveContainer width={width} height={height}>
          {viewMode === 'brackets' ? (
            <BarChart data={bracketData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} dy={6} />
              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => formatCurrencyShort(v)}
              />
              <RechartsTooltip content={<BracketTooltip />} />
              <Bar
                dataKey="Old Regime"
                fill={SERIES_PRIMARY}
                fillOpacity={oldOpacity}
                radius={[4, 4, 0, 0]}
                animationDuration={320}
              />
              <Bar
                dataKey="New Regime"
                fill={SERIES_SECONDARY}
                fillOpacity={newOpacity}
                radius={[4, 4, 0, 0]}
                animationDuration={320}
              />
            </BarChart>
          ) : (
            <BarChart data={data} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} dy={6} />
              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => formatCurrencyShort(v)}
              />
              <RechartsTooltip content={<CustomTooltip />} />
              <Bar
                dataKey="Old Regime"
                fill={SERIES_PRIMARY}
                fillOpacity={oldOpacity}
                radius={[4, 4, 0, 0]}
                animationDuration={320}
              />
              <Bar
                dataKey="New Regime"
                fill={SERIES_SECONDARY}
                fillOpacity={newOpacity}
                radius={[4, 4, 0, 0]}
                animationDuration={320}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
        )}
      </MeasuredChartFrame>

      <div className="flex flex-wrap gap-2.5 justify-center mt-4">
        {(
          [
            { key: 'Old Regime', color: SERIES_PRIMARY },
            { key: 'New Regime', color: SERIES_SECONDARY },
          ] as const
        ).map((item) => {
          const isActive = activeRegime === item.key;
          const isDimmed = activeRegime !== null && !isActive;
          const isLocked = lockedRegime === item.key;
          return (
            <button
              key={item.key}
              type="button"
              aria-pressed={isLocked}
              onMouseEnter={() => setHoveredRegime(item.key)}
              onMouseLeave={() => setHoveredRegime(null)}
              onFocus={() => setHoveredRegime(item.key)}
              onBlur={() => setHoveredRegime(null)}
              onClick={() => setLockedRegime((prev) => (prev === item.key ? null : item.key))}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border text-xs transition-all cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-[#0F172A] border-[#CBD5E1] dark:border-slate-600 text-[#0F172A] dark:text-white font-semibold shadow-xs'
                  : isDimmed
                    ? 'border-transparent text-slate-400 dark:text-slate-500 opacity-60 hover:opacity-100'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-[#0F172A] hover:border-[#E2E8F0] dark:hover:border-slate-700 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              <span
                className={`w-3 h-2 rounded-xs transition-transform ${
                  isActive ? 'scale-125' : ''
                } ${legendBgClass(item.color)}`}
              />
              <span>{item.key}</span>
            </button>
          );
        })}
      </div>

      {viewMode === 'brackets' && bracketData.length > 0 && (
        <div className="mt-5 overflow-x-auto border border-[#E2E8F0] dark:border-slate-800 rounded-xl bg-white dark:bg-[#0F172A]">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#F8FAFC] dark:bg-slate-900/70 border-b border-[#E2E8F0] dark:border-slate-800 text-slate-600 dark:text-slate-400">
              <tr>
                <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Gross Income</th>
                <th
                  className={`py-2.5 px-3 font-semibold text-right whitespace-nowrap transition-opacity ${
                    activeRegime === 'New Regime'
                      ? 'opacity-45'
                      : activeRegime === 'Old Regime'
                        ? 'text-[#2563EB] dark:text-[#60A5FA]'
                        : ''
                  }`}
                >
                  Old Regime Tax
                </th>
                <th
                  className={`py-2.5 px-3 font-semibold text-right whitespace-nowrap transition-opacity ${
                    activeRegime === 'Old Regime'
                      ? 'opacity-45'
                      : activeRegime === 'New Regime'
                        ? 'text-[#059669] dark:text-[#34D399]'
                        : ''
                  }`}
                >
                  New Regime Tax
                </th>
                <th className="py-2.5 px-3 font-semibold text-right whitespace-nowrap">Better Option</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {bracketData.map((row) => (
                <tr
                  key={row.grossIncome}
                  className="hover:bg-[#F8FAFC] dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-2.5 px-3 font-medium text-[#0F172A] dark:text-slate-100 tabular-nums whitespace-nowrap">
                    {row.name}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right tabular-nums whitespace-nowrap transition-opacity ${
                      activeRegime === 'New Regime'
                        ? 'opacity-40 text-slate-500 dark:text-slate-500'
                        : activeRegime === 'Old Regime'
                          ? 'font-semibold text-[#0F172A] dark:text-white'
                          : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {formatCurrency(row['Old Regime'])}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right tabular-nums whitespace-nowrap transition-opacity ${
                      activeRegime === 'Old Regime'
                        ? 'opacity-40 text-slate-500 dark:text-slate-500'
                        : activeRegime === 'New Regime'
                          ? 'font-semibold text-[#0F172A] dark:text-white'
                          : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {formatCurrency(row['New Regime'])}
                  </td>
                  <td className="py-2.5 px-3 text-right tabular-nums font-semibold whitespace-nowrap">
                    {row.recommendedRegime === 'new' ? (
                      <span className="text-[#059669] dark:text-[#34D399]">
                        New (-{formatCurrency(row.taxSavings)})
                      </span>
                    ) : row.recommendedRegime === 'old' ? (
                      <span className="text-[#2563EB] dark:text-[#60A5FA]">
                        Old (-{formatCurrency(row.taxSavings)})
                      </span>
                    ) : (
                      <span className="text-slate-500 dark:text-slate-400">Equal</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
};
