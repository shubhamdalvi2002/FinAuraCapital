import React, { Suspense, useEffect, useId, useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { lazyWithRetry } from '../../lib/lazyWithRetry';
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
export const SERIES_SECONDARY = '#00B386';
export const SERIES_TERTIARY = '#C9A84C';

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
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-navy/15 dark:border-gold/25 text-xs font-medium text-navy/80 dark:text-slate-300 hover:border-emerald-brand hover:text-emerald-brand dark:hover:border-emerald-bright dark:hover:text-emerald-bright transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      {copied ? <Check size={13} className="text-emerald-brand dark:text-emerald-bright" /> : <Share2 size={13} />}
      <span>{copied ? 'Copied' : 'Share'}</span>
    </button>
  );
};

export const ChartLoadingBlock: React.FC<{ heightClass?: string }> = ({
  heightClass = 'h-64',
}) => (
  <div
    aria-hidden="true"
    className={`w-full ${heightClass} rounded-xl bg-navy/5 dark:bg-white/5 flex items-center justify-center`}
  >
    <span className="text-xs font-medium text-muted-foreground">
      Loading chart...
    </span>
  </div>
);

export const GrowthChart: React.FC<GrowthChartProps> = (props) => (
  <Suspense
    fallback={
      <div className="border-t border-navy/10 dark:border-gold/15 p-6 sm:p-8 bg-bg-dark-2/70">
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
      <div className="border-t border-navy/10 dark:border-gold/15 p-6 sm:p-8 bg-bg-dark-2/70">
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
  <div className="flex items-center justify-between gap-4 py-2">
    <span
      className={
        emphasized
          ? 'text-sm font-semibold text-navy dark:text-white'
          : 'text-sm text-muted-foreground'
      }
    >
      {label}
    </span>
    <span
      className={`tabular-nums text-right ${
        emphasized
          ? 'text-lg sm:text-xl font-bold text-navy dark:text-white'
          : 'text-sm sm:text-base font-semibold text-navy dark:text-slate-100'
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

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-3">
        <label htmlFor={id} className="text-sm font-medium text-navy/85 dark:text-slate-200">
          {label}
        </label>
        <div className="inline-flex items-center gap-1 bg-emerald-brand/10 dark:bg-emerald-brand/15 border border-emerald-brand/20 rounded-lg px-2.5 py-1.5 min-w-[112px] justify-end focus-within:ring-2 focus-within:ring-emerald-bright/50">
          {prefix && (
            <span className="text-sm font-semibold text-emerald-brand dark:text-emerald-glow select-none">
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
            className="w-24 bg-transparent text-right text-sm font-semibold tabular-nums text-emerald-brand dark:text-emerald-glow focus:outline-none"
          />
          {suffix && (
            <span className="text-sm font-semibold text-emerald-brand dark:text-emerald-glow select-none">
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
        className="w-full h-1.5 bg-navy/12 dark:bg-white/15 rounded-full appearance-none cursor-pointer accent-emerald-bright"
      />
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
      className="w-full inline-flex items-center justify-center bg-emerald-brand hover:bg-emerald-bright text-white font-semibold text-sm tracking-wide py-3.5 px-6 rounded-xl transition-colors whitespace-nowrap text-center shadow-sm"
    >
      {label}
    </a>
  );
};
