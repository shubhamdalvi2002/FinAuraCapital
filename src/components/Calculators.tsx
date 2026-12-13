import React, { useEffect, useId, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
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
import { formatCurrency, formatCurrencyShort } from '../lib/utils';
import { Share2, Check, Info } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  CalcType,
  calculateSIP,
  calculateSWP,
  calculateSTP,
  calculateRetirement,
  calculateEMI,
  calculateGoal,
  calculateEPF,
  calculateIncomeTax,
  SIPTiming,
} from '../lib/calculatorMath';

const CALC_TABS: Array<{ id: CalcType; label: string }> = [
  { id: 'sip', label: 'SIP' },
  { id: 'swp', label: 'SWP' },
  { id: 'stp', label: 'STP' },
  { id: 'retirement', label: 'Retirement' },
  { id: 'emi', label: 'Loan EMI' },
  { id: 'goal', label: 'Goal SIP' },
  { id: 'epf', label: 'EPF / PF' },
  { id: 'tax', label: 'Income Tax' },
];

const SERIES_PRIMARY = '#5367FF';
const SERIES_SECONDARY = '#00B386';
const SERIES_TERTIARY = '#F59E0B';

interface CalculatorsProps {
  initialTab?: CalcType;
}

export const Calculators: React.FC<CalculatorsProps> = ({ initialTab }) => {
  const [activeTab, setActiveTab] = useState<CalcType>(initialTab ?? 'sip');

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  return (
    <section id="calculators" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-white mb-2">
          Financial Calculators
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
          Simple, interactive planning calculators for SIP, SWP, STP, Retirement, Loan EMI, Goals, EPF, and Income Tax.
        </p>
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
                onClick={() => setActiveTab(tab.id)}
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

      {activeTab === 'sip' && <SIPCalculator key="sip" />}
      {activeTab === 'swp' && <SWPCalculator key="swp" />}
      {activeTab === 'stp' && <STPCalculator key="stp" />}
      {activeTab === 'retirement' && <RetirementCalculator key="retirement" />}
      {activeTab === 'emi' && <EMICalculator key="emi" />}
      {activeTab === 'goal' && <GoalCalculator key="goal" />}
      {activeTab === 'epf' && <EPFCalculator key="epf" />}
      {activeTab === 'tax' && <TaxCalculator key="tax" />}

      <div className="mt-6 flex items-start gap-2.5 text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
        <Info className="w-4 h-4 text-[#00B386] shrink-0 mt-0.5" />
        <p>
          <strong className="text-stone-700 dark:text-stone-300 font-medium">Illustrative Note:</strong>{' '}
          Outputs are mathematical estimates based on your inputs and do not guarantee future mutual fund or market returns. Mutual Fund investments are subject to market risks.
        </p>
      </div>
    </section>
  );
};

const ShareButton = ({ title, summary }: { title: string; summary: string }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const text = `FinAura Capital — ${title}\n\n${summary}\n\n${SITE_CONFIG.siteUrl}/#calculators`;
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
      <div className="bg-white dark:bg-[#181A20] border border-stone-200 dark:border-zinc-700 p-3 rounded-lg shadow-lg text-xs">
        <p className="font-semibold text-stone-900 dark:text-white mb-1.5">{label}</p>
        <div className="space-y-1">
          {payload.map((p) => (
            <div key={p.name} className="flex items-center justify-between gap-5">
              <span className="text-stone-600 dark:text-stone-400">{p.name}</span>
              <span className="font-semibold tabular-nums text-stone-900 dark:text-white">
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

const GrowthChart = ({
  data,
  keys,
  colors,
  title,
  description,
}: {
  data: Array<Record<string, string | number>>;
  keys: string[];
  colors: string[];
  title: string;
  description?: string;
}) => {
  const [chartType, setChartType] = useState<'area' | 'line'>('area');

  return (
    <div className="border-t border-stone-200 dark:border-zinc-800 p-6 sm:p-8 bg-stone-50/50 dark:bg-[#111317]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base font-semibold text-stone-900 dark:text-white">{title}</h3>
          {description && <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">{description}</p>}
        </div>
        <div className="inline-flex bg-stone-200/70 dark:bg-zinc-800 p-0.5 rounded-lg self-start sm:self-center">
          {(['area', 'line'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setChartType(t)}
              className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                chartType === t
                  ? 'bg-white dark:bg-zinc-700 text-stone-900 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 w-full select-none">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <defs>
                {keys.map((key, i) => (
                  <linearGradient
                    id={`groww-grad-${key.replace(/\s+/g, '-')}`}
                    key={key}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor={colors[i] || SERIES_SECONDARY} stopOpacity={0.22} />
                    <stop offset="95%" stopColor={colors[i] || SERIES_SECONDARY} stopOpacity={0.0} />
                  </linearGradient>
                ))}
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
              {keys.map((key, i) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={colors[i] || SERIES_SECONDARY}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill={`url(#groww-grad-${key.replace(/\s+/g, '-')})`}
                />
              ))}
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
              {keys.map((key, i) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={colors[i] || SERIES_SECONDARY}
                  strokeWidth={2}
                  dot={{ r: 2.5 }}
                  activeDot={{ r: 4.5 }}
                />
              ))}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap gap-5 justify-center mt-4">
        {keys.map((key, i) => (
          <div key={key} className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
            <span className={`w-3 h-1.5 rounded-full ${legendBgClass(colors[i])}`} />
            <span>{key}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

function legendBgClass(hex?: string): string {
  if (hex === SERIES_PRIMARY) return 'bg-[#5367FF]';
  if (hex === SERIES_TERTIARY) return 'bg-amber-500';
  return 'bg-[#00B386]';
}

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

const DonutSummary = ({
  data,
  centerValue,
  centerLabel,
}: {
  data: Array<{ name: string; value: number; color: string }>;
  centerValue: string;
  centerLabel: string;
}) => (
  <div className="w-full flex flex-col items-center">
    <div className="flex flex-wrap justify-center gap-5 mb-3">
      {data.map((d) => (
        <div key={d.name} className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-300">
          <span className={`w-3 h-2 rounded-xs ${legendBgClass(d.color)}`} />
          <span>{d.name}</span>
        </div>
      ))}
    </div>
    <div className="w-full h-[220px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius="64%"
            outerRadius="88%"
            paddingAngle={2}
            dataKey="value"
            stroke="none"
            cx="50%"
            cy="50%"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-lg font-bold tabular-nums text-stone-900 dark:text-white">{centerValue}</div>
        <div className="text-[11px] text-stone-500 dark:text-stone-400">{centerLabel}</div>
      </div>
    </div>
  </div>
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
              if (!Number.isNaN(parsed)) onChange(parsed);
            }}
            onBlur={() => {
              const parsed = parseFloat(inputValue);
              const safe = Number.isNaN(parsed) ? min : Math.max(min, Math.min(max, parsed));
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

const PrimaryCta = ({ href, label }: { href: string; label: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-full sm:w-auto inline-flex items-center justify-center bg-[#00B386] hover:bg-[#009E75] text-white text-sm font-semibold px-7 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0"
  >
    {label}
  </a>
);

const SIPCalculator = () => {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);
  const [timing, setTiming] = useState<SIPTiming>('beginning');

  const { futureValue: fv, totalInvested: invested, estimatedReturns: returns, chartData } = calculateSIP(
    amount,
    rate,
    years,
    timing
  );

  const data = [
    { name: 'Invested amount', value: invested, color: SERIES_PRIMARY },
    { name: 'Est. returns', value: Math.max(0, returns), color: SERIES_SECONDARY },
  ];

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <div className="inline-flex bg-stone-100 dark:bg-zinc-800 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setTiming('beginning')}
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
                  onClick={() => setTiming('end')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    timing === 'end'
                      ? 'bg-[#EBF9F5] dark:bg-[#00B386]/20 text-[#009E75] dark:text-[#00D09C]'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  End of Month
                </button>
              </div>
              <ShareButton
                title="SIP Calculator"
                summary={`Monthly SIP: ${formatCurrency(amount)}\nExpected Return: ${rate}% p.a.\nTime Period: ${years} yrs\nTotal Value: ${formatCurrency(fv)}`}
              />
            </div>

            <div className="space-y-7">
              <Slider
                label="Monthly investment"
                value={amount}
                onChange={setAmount}
                min={500}
                max={200000}
                step={500}
                prefix="₹"
              />
              <Slider
                label="Expected return rate (p.a)"
                value={rate}
                onChange={setRate}
                min={1}
                max={25}
                step={0.5}
                suffix="%"
              />
              <Slider
                label="Time period"
                value={years}
                onChange={setYears}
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
        title="SIP Growth Trajectory"
        description="Cumulative invested amount vs projected portfolio value over time."
      />
    </div>
  );
};

const SWPCalculator = () => {
  const [corpus, setCorpus] = useState(2000000);
  const [withdrawal, setWithdrawal] = useState(15000);
  const [rate, setRate] = useState(8);

  const {
    remainingBalance,
    totalWithdrawn,
    yearsActive,
    remainingMonthsActive,
    isSustainableIndefinitely,
    reachedMaxHorizon,
    chartData,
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

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center justify-between gap-3 mb-7">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-white">SWP Calculator</h2>
              <ShareButton
                title="SWP Calculator"
                summary={`Total Investment: ${formatCurrency(corpus)}\nWithdrawal/mo: ${formatCurrency(withdrawal)}\nReturn: ${rate}% p.a.\nPayout Horizon: ${durationDisplay}`}
              />
            </div>

            <div className="space-y-7">
              <Slider
                label="Total investment"
                value={corpus}
                onChange={setCorpus}
                min={100000}
                max={100000000}
                step={100000}
                prefix="₹"
              />
              <Slider
                label="Withdrawal per month"
                value={withdrawal}
                onChange={setWithdrawal}
                min={1000}
                max={500000}
                step={1000}
                prefix="₹"
              />
              <Slider
                label="Expected return rate (p.a)"
                value={rate}
                onChange={setRate}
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
          <PrimaryCta href={SITE_CONFIG.whatsappHref} label="DISCUSS STRATEGY" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Balance', 'Withdrawn']}
        colors={[SERIES_SECONDARY, SERIES_PRIMARY]}
        title="SWP Corpus Sustainability"
        description="Remaining investment balance vs cumulative payouts up to a 50-year simulation cap."
      />
    </div>
  );
};

const STPCalculator = () => {
  const [lump, setLump] = useState(500000);
  const [transfer, setTransfer] = useState(25000);
  const [srcRate, setSrcRate] = useState(6.5);
  const [tgtRate, setTgtRate] = useState(12);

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
                onChange={setLump}
                min={50000}
                max={100000000}
                step={50000}
                prefix="₹"
              />
              <Slider
                label="Monthly transfer"
                value={transfer}
                onChange={setTransfer}
                min={1000}
                max={1000000}
                step={1000}
                prefix="₹"
              />
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Source return (p.a)"
                  value={srcRate}
                  onChange={setSrcRate}
                  min={0}
                  max={12}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Target return (p.a)"
                  value={tgtRate}
                  onChange={setTgtRate}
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
        description="Illustrative transfer from source debt/liquid fund to target equity scheme."
      />
    </div>
  );
};

const RetirementCalculator = () => {
  const [currentAge, setCurrentAge] = useState(30);
  const [retireAge, setRetireAge] = useState(60);
  const [expenses, setExpenses] = useState(50000);
  const [inflation, setInflation] = useState(6);
  const [preReturn, setPreReturn] = useState(12);
  const [postReturn, setPostReturn] = useState(8);
  const [payoutYears, setPayoutYears] = useState(25);

  const safeRetireAge = Math.max(currentAge + 1, retireAge);

  const {
    corpusRequired,
    monthlySavingsRequired,
    monthlyExpensesAtRetire,
    investedCapital,
    estimatedReturnGrowth,
    chartData,
  } = calculateRetirement(currentAge, safeRetireAge, expenses, inflation, preReturn, postReturn, payoutYears);

  const data = [
    { name: 'Invested', value: investedCapital, color: SERIES_PRIMARY },
    { name: 'Growth', value: Math.max(0, estimatedReturnGrowth), color: SERIES_SECONDARY },
  ];

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center justify-between gap-3 mb-7">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-white">Retirement Planner</h2>
              <ShareButton
                title="Retirement Plan"
                summary={`Retire at Age ${safeRetireAge}\nMonthly Expense Today: ${formatCurrency(expenses)}\nCorpus Required: ${formatCurrency(corpusRequired)}\nMonthly SIP Needed: ${formatCurrency(monthlySavingsRequired)}`}
              />
            </div>

            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Current age"
                  value={currentAge}
                  onChange={(v) => {
                    setCurrentAge(v);
                    if (retireAge <= v) setRetireAge(v + 1);
                  }}
                  min={18}
                  max={60}
                  step={1}
                  suffix="Yr"
                />
                <Slider
                  label="Retirement age"
                  value={safeRetireAge}
                  onChange={setRetireAge}
                  min={currentAge + 1}
                  max={75}
                  step={1}
                  suffix="Yr"
                />
              </div>
              <Slider
                label="Monthly expenses today"
                value={expenses}
                onChange={setExpenses}
                min={10000}
                max={500000}
                step={5000}
                prefix="₹"
              />
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Inflation rate (p.a)"
                  value={inflation}
                  onChange={setInflation}
                  min={1}
                  max={12}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Pre-retire return"
                  value={preReturn}
                  onChange={setPreReturn}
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
                  onChange={setPostReturn}
                  min={4}
                  max={14}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Retirement duration"
                  value={payoutYears}
                  onChange={setPayoutYears}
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
            <SummaryRow label="Monthly SIP needed" value={formatCurrency(monthlySavingsRequired)} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Target retirement corpus" value={formatCurrency(corpusRequired)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary
            data={data}
            centerValue={formatCurrencyShort(corpusRequired)}
            centerLabel="Target corpus"
          />
          <PrimaryCta href={SITE_CONFIG.investNowUrl} label="PLAN RETIREMENT" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title="Pre-Retirement Accumulation Path"
        description="Illustrative corpus build-up toward retirement age."
      />
    </div>
  );
};

const EMICalculator = () => {
  const [loanAmount, setLoanAmount] = useState(2500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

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
                onChange={setLoanAmount}
                min={50000}
                max={50000000}
                step={50000}
                prefix="₹"
              />
              <Slider
                label="Rate of interest (p.a)"
                value={interestRate}
                onChange={setInterestRate}
                min={0}
                max={24}
                step={0.1}
                suffix="%"
              />
              <Slider
                label="Loan tenure"
                value={tenure}
                onChange={setTenure}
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
          <PrimaryCta href={SITE_CONFIG.whatsappHref} label="ENQUIRE FOR LOANS" />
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

const GoalCalculator = () => {
  const [target, setTarget] = useState(2000000);
  const [years, setYears] = useState(10);
  const [returns, setReturns] = useState(12);
  const [inflationRate, setInflationRate] = useState(6);

  const {
    adjustedTargetAmount,
    monthlySavingsNeeded,
    totalSavingsInvested,
    estimatedGrowthReturns,
    chartData,
  } = calculateGoal(target, years, returns, inflationRate);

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
                title="Goal Plan Summary"
                summary={`Goal Cost Today: ${formatCurrency(target)}\nInflation-Adjusted Target: ${formatCurrency(adjustedTargetAmount)}\nMonthly SIP Needed: ${formatCurrency(monthlySavingsNeeded)}`}
              />
            </div>

            <div className="space-y-7">
              <Slider
                label="Goal cost (today's value)"
                value={target}
                onChange={setTarget}
                min={100000}
                max={100000000}
                step={100000}
                prefix="₹"
              />
              <Slider
                label="Time period"
                value={years}
                onChange={setYears}
                min={1}
                max={35}
                step={1}
                suffix="Yr"
              />
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Expected return (p.a)"
                  value={returns}
                  onChange={setReturns}
                  min={0}
                  max={25}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Goal inflation (p.a)"
                  value={inflationRate}
                  onChange={setInflationRate}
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
            <SummaryRow label="Total principal invested" value={formatCurrency(totalSavingsInvested)} />
            <div className="mt-1 pt-2 border-t border-stone-100 dark:border-zinc-800">
              <SummaryRow label="Monthly SIP needed" value={formatCurrency(monthlySavingsNeeded)} emphasized />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-stone-100 dark:border-zinc-800 flex flex-col items-center justify-between gap-6">
          <DonutSummary
            data={data}
            centerValue={formatCurrencyShort(adjustedTargetAmount)}
            centerLabel="Adjusted goal"
          />
          <PrimaryCta href={SITE_CONFIG.investNowUrl} label="START GOAL SIP" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title="Goal Milestone Curve"
        description="Illustrative trajectory toward your inflation-adjusted milestone."
      />
    </div>
  );
};

const EPFCalculator = () => {
  const [basicSalary, setBasicSalary] = useState(45000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(8.25);
  const [employeePct, setEmployeePct] = useState(12);
  const [employerEpfPct, setEmployerEpfPct] = useState(3.67);
  const [salaryGrowth, setSalaryGrowth] = useState(5);
  const [existingBalance, setExistingBalance] = useState(150000);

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
                  onChange={setBasicSalary}
                  min={10000}
                  max={300000}
                  step={2500}
                  prefix="₹"
                />
                <Slider
                  label="Existing EPF balance"
                  value={existingBalance}
                  onChange={setExistingBalance}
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
                  onChange={setYears}
                  min={1}
                  max={40}
                  step={1}
                  suffix="Yr"
                />
                <Slider
                  label="EPF interest rate (p.a)"
                  value={rate}
                  onChange={setRate}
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
                  onChange={setEmployeePct}
                  min={10}
                  max={25}
                  step={0.5}
                  suffix="%"
                />
                <Slider
                  label="Employer share"
                  value={employerEpfPct}
                  onChange={setEmployerEpfPct}
                  min={0}
                  max={12}
                  step={0.01}
                  suffix="%"
                />
                <Slider
                  label="Salary growth"
                  value={salaryGrowth}
                  onChange={setSalaryGrowth}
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
          <PrimaryCta href={SITE_CONFIG.whatsappHref} label="EPFO ASSISTANCE" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Contributions', 'Total Corpus']}
        colors={[SERIES_PRIMARY, SERIES_SECONDARY]}
        title="EPF Compounding Schedule"
        description="Illustrative accumulation across employee, employer share, and annual EPFO interest credits."
      />
    </div>
  );
};

const TaxCalculator = () => {
  const [grossIncome, setGrossIncome] = useState(1400000);
  const [section80C, setSection80C] = useState(150000);
  const [section80D, setSection80D] = useState(25000);
  const [otherDeductions, setOtherDeductions] = useState(150000);
  const [isSalaried, setIsSalaried] = useState(true);

  const result = calculateIncomeTax(
    grossIncome,
    section80C,
    section80D,
    otherDeductions,
    isSalaried
  );

  const recommendationLabel =
    result.recommendedRegime === 'new'
      ? `New Regime saves ${formatCurrency(result.taxSavings)}`
      : result.recommendedRegime === 'old'
        ? `Old Regime saves ${formatCurrency(result.taxSavings)}`
        : 'Both regimes yield equal tax';

  return (
    <div className="bg-white dark:bg-[#14161A] border border-stone-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <div className="inline-flex bg-stone-100 dark:bg-zinc-800 p-1 rounded-lg">
                {[
                  { label: 'Salaried', value: true },
                  { label: 'Self-Employed', value: false },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setIsSalaried(opt.value)}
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
              <ShareButton
                title="Income Tax Comparison"
                summary={`Gross Income: ${formatCurrency(grossIncome)}\nNew Regime Tax: ${formatCurrency(result.newRegime.totalTax)}\nOld Regime Tax: ${formatCurrency(result.oldRegime.totalTax)}\n${recommendationLabel}`}
              />
            </div>

            <div className="space-y-6">
              <Slider
                label="Gross annual income"
                value={grossIncome}
                onChange={setGrossIncome}
                min={300000}
                max={5000000}
                step={25000}
                prefix="₹"
              />
              <div className="grid sm:grid-cols-2 gap-6">
                <Slider
                  label="Section 80C (ELSS / PF)"
                  value={section80C}
                  onChange={setSection80C}
                  min={0}
                  max={150000}
                  step={5000}
                  prefix="₹"
                />
                <Slider
                  label="Section 80D (Health)"
                  value={section80D}
                  onChange={setSection80D}
                  min={0}
                  max={100000}
                  step={5000}
                  prefix="₹"
                />
              </div>
              <Slider
                label="Other deductions (HRA / NPS / 24b)"
                value={otherDeductions}
                onChange={setOtherDeductions}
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
              FY 2025-26 Breakdown
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mb-6">
              Includes {isSalaried ? '₹75,000 (New) / ₹50,000 (Old) standard deduction' : 'self-employed rules'} for resident &lt; 60 yrs.
            </p>

            <div className="divide-y divide-stone-100 dark:divide-zinc-800 text-sm">
              <SummaryRow label="New taxable income" value={formatCurrency(result.newRegime.taxableIncome)} />
              <SummaryRow label="Old taxable income" value={formatCurrency(result.oldRegime.taxableIncome)} />
              <SummaryRow
                label="New effective rate"
                value={`${result.newRegime.effectiveRate.toFixed(1)}%`}
              />
              <SummaryRow
                label="Old effective rate"
                value={`${result.oldRegime.effectiveRate.toFixed(1)}%`}
              />
            </div>
          </div>

          <PrimaryCta href={SITE_CONFIG.whatsappHref} label="TAX & ITR CONSULTATION" />
        </div>
      </div>

      <div className="border-t border-stone-200 dark:border-zinc-800 p-6 sm:p-8 bg-stone-50/50 dark:bg-[#111317]">
        <div className="mb-5">
          <h3 className="text-base font-semibold text-stone-900 dark:text-white">
            Old vs. New Regime Comparison
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
            Side-by-side comparison of taxable income, estimated tax liability, and net take-home.
          </p>
        </div>
        <div className="h-64 w-full select-none">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={result.chartData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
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
              <Bar dataKey="New Regime" fill={SERIES_SECONDARY} radius={[4, 4, 0, 0]} />
              <Bar dataKey="Old Regime" fill={SERIES_PRIMARY} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
