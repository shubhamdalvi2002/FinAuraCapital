import React, { Suspense, useEffect, useId, useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { lazyWithRetry } from '../../lib/lazyWithRetry';
import { formatCurrency } from '../../lib/utils';
import type {
  DonutSummaryProps,
  GrowthChartProps,
  TaxComparisonChartProps,
} from '../CalculatorCharts';

const LazyGrowthChart = lazyWithRetry(() =>
  import('../CalculatorCharts').then((m) => ({ default: m.GrowthChart }))
);
const LazyDonutSummary = lazyWithRetry(() =>
  import('../CalculatorCharts').then((m) => ({ default: m.DonutSummary }))
);
const LazyTaxComparisonChart = lazyWithRetry(() =>
  import('../CalculatorCharts').then((m) => ({ default: m.TaxComparisonChart }))
);

export const SERIES_PRIMARY = '#2563EB';
export const SERIES_SECONDARY = '#059669';
export const SERIES_TERTIARY = '#D4AF37';

export function buildCalculatorWhatsAppHref(title: string, summary: string): string {
  const text = `Hi FinAura Capital! I reviewed the ${title} on your website and would like to enquire about this calculation:\n\n${summary}`;
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export const ShareButton: React.FC<{ title: string; summary: string }> = ({
  title,
  summary,
}) => {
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
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#0F172A] text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:border-[#059669] hover:text-[#059669] dark:hover:border-[#34D399] dark:hover:text-[#34D399] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      {copied ? (
        <Check size={13} className="text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
      ) : (
        <Share2 size={13} aria-hidden="true" />
      )}
      <span>{copied ? 'Copied' : 'Share'}</span>
    </button>
  );
};

export const ChartLoadingBlock: React.FC<{ heightClass?: string }> = ({
  heightClass = 'h-64',
}) => (
  <div
    aria-hidden="true"
    className={`w-full ${heightClass} rounded-xl bg-slate-100 dark:bg-slate-800/50 flex items-center justify-center`}
  >
    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
      Loading chart...
    </span>
  </div>
);

export const GrowthChart: React.FC<GrowthChartProps> = (props) => (
  <Suspense
    fallback={
      <div className="border-t border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-8 bg-[#F8FAFC] dark:bg-[#0B1120]">
        <ChartLoadingBlock heightClass="h-64" />
      </div>
    }
  >
    <LazyGrowthChart {...props} />
  </Suspense>
);

export const DonutSummary: React.FC<DonutSummaryProps> = (props) => (
  <Suspense fallback={<ChartLoadingBlock heightClass="h-[252px]" />}>
    <LazyDonutSummary {...props} />
  </Suspense>
);

export const TaxComparisonChart: React.FC<TaxComparisonChartProps> = (props) => (
  <Suspense
    fallback={
      <div className="border-t border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-8 bg-[#F8FAFC] dark:bg-[#0B1120]">
        <ChartLoadingBlock heightClass="h-64" />
      </div>
    }
  >
    <LazyTaxComparisonChart {...props} />
  </Suspense>
);

export const SummaryRow: React.FC<{
  label: string;
  value: string;
  emphasized?: boolean;
}> = ({ label, value, emphasized = false }) => (
  <div className="flex items-baseline justify-between gap-4 py-2 min-w-0">
    <span
      className={
        emphasized
          ? 'text-sm font-semibold text-[#0F172A] dark:text-white'
          : 'text-xs sm:text-[13px] text-slate-600 dark:text-slate-400'
      }
    >
      {label}
    </span>
    <span
      className={`tabular-nums text-right shrink-0 ${
        emphasized
          ? 'text-lg sm:text-xl font-bold text-[#059669] dark:text-[#34D399]'
          : 'text-sm sm:text-[15px] font-semibold text-[#0F172A] dark:text-slate-100'
      }`}
    >
      {value}
    </span>
  </div>
);

export const Slider: React.FC<{
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
}> = ({ label, value, onChange, min, max, step, prefix, suffix }) => {
  const id = useId();
  const [inputValue, setInputValue] = useState<string>(value.toString());

  useEffect(() => {
    const parsed = parseFloat(inputValue);
    if (inputValue !== '' && parsed !== value) {
      setInputValue(value.toString());
    }
  }, [value]);

  const clampedValue = Math.max(min, Math.min(max, value));
  const progressPct = max > min ? ((clampedValue - min) / (max - min)) * 100 : 0;
  const showIndianHint = prefix === '₹' && Number.isFinite(value) && value >= 100000;

  return (
    <div className="min-w-0">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="min-w-0">
          <label
            htmlFor={id}
            className="block text-[13px] sm:text-sm font-medium text-[#0F172A] dark:text-slate-200 leading-snug"
          >
            {label}
          </label>
          {showIndianHint && (
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
              {formatCurrency(value)}
            </span>
          )}
        </div>

        <div className="inline-flex items-center gap-1 bg-[#ECFDF5] dark:bg-[#059669]/15 border border-[#059669]/25 dark:border-[#10B981]/30 rounded-lg px-2.5 py-1.5 min-w-[104px] sm:min-w-[122px] max-w-[172px] shrink-0 justify-end focus-within:border-[#059669] focus-within:ring-2 focus-within:ring-[#059669]/20 transition-colors">
          {prefix && (
            <span className="text-sm font-semibold text-[#059669] dark:text-[#34D399] select-none shrink-0">
              {prefix}
            </span>
          )}
          <input
            id={id}
            type="number"
            inputMode="decimal"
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
            className={`${prefix === '₹' ? 'w-24 sm:w-28' : 'w-16 sm:w-20'} bg-transparent text-right text-sm font-semibold tabular-nums text-[#059669] dark:text-[#34D399] focus:outline-none`}
          />
          {suffix && (
            <span className="text-xs sm:text-sm font-semibold text-[#059669] dark:text-[#34D399] select-none shrink-0">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <div className="py-1.5 flex items-center">
        <input
          type="range"
          aria-label={`${label} slider`}
          min={min}
          max={max}
          step={step}
          value={clampedValue}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            setInputValue(val.toString());
            onChange(val);
          }}
          style={{ '--calc-progress': `${progressPct}%` } as React.CSSProperties}
          className="calc-range w-full cursor-pointer"
        />
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 tabular-nums mt-0.5">
        <span>
          {prefix === '₹' ? formatCurrency(min) : `${prefix ?? ''}${min.toLocaleString('en-IN')}${suffix ?? ''}`}
        </span>
        <span>
          {prefix === '₹' ? formatCurrency(max) : `${prefix ?? ''}${max.toLocaleString('en-IN')}${suffix ?? ''}`}
        </span>
      </div>
    </div>
  );
};

export const PrimaryCta: React.FC<{ href: string; label: string }> = ({ href, label }) => {
  const externalTitle =
    href === SITE_CONFIG.investNowUrl
      ? `Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`
      : href.startsWith('https://wa.me')
        ? 'Opens WhatsApp chat with FinAura Capital Business Contact'
        : undefined;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={externalTitle}
      className="w-full inline-flex items-center justify-center bg-[#059669] hover:bg-[#047857] text-white font-semibold text-sm tracking-wide py-3 px-6 rounded-xl transition-colors whitespace-nowrap text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F172A]"
    >
      {label}
    </a>
  );
};
