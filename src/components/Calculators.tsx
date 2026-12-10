import React, { useId, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip } from 'recharts';
import { formatCurrency, formatCurrencyShort } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Share2, Check, Info } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  calculateSIP,
  calculateSWP,
  calculateSTP,
  calculateRetirement,
  calculateEMI,
  calculateGoal,
  SIPTiming,
} from '../lib/calculatorMath';

type CalcType = 'sip' | 'swp' | 'stp' | 'retirement' | 'emi' | 'goal';

const RETURN_PRESETS = [
  { label: 'Conservative (6%)', rate: 6 },
  { label: 'Balanced (10%)', rate: 10 },
  { label: 'Growth (12%)', rate: 12 },
];

export const Calculators: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CalcType>('sip');

  return (
    <section id="calculators" className="py-20 px-6 relative overflow-hidden">
      <div className="text-center mb-10">
        <div className="text-[0.72rem] tracking-[0.14em] uppercase text-gold-dim dark:text-gold font-bold mb-2">
          Illustrative Planning Tools
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-stone-900 dark:text-white">
          Financial Calculators
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
          Explore illustrative compounding, systematic withdrawal, phased transfer, and EMI schedules using adjustable return assumptions.
        </p>
      </div>

      <div className="flex justify-center mb-10">
        <div
          role="tablist"
          aria-label="Financial calculator types"
          className="flex overflow-x-auto no-scrollbar max-w-full border border-gold/25 rounded-2xl md:rounded-full bg-surface-card p-1 gap-1 shadow-xs"
        >
          {(['sip', 'swp', 'stp', 'retirement', 'emi', 'goal'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 md:px-7 py-2.5 rounded-xl md:rounded-full text-[0.7rem] md:text-xs font-bold transition-colors uppercase tracking-widest flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab
                  ? 'bg-gold text-stone-950 shadow-sm'
                  : 'text-muted-foreground hover:bg-gold/10 hover:text-gold-dim dark:hover:text-gold'
              }`}
            >
              {tab === 'emi' ? 'Loan EMI' : tab}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'sip' && <SIPCalculator key="sip" />}
          {activeTab === 'swp' && <SWPCalculator key="swp" />}
          {activeTab === 'stp' && <STPCalculator key="stp" />}
          {activeTab === 'retirement' && <RetirementCalculator key="retirement" />}
          {activeTab === 'emi' && <EMICalculator key="emi" />}
          {activeTab === 'goal' && <GoalCalculator key="goal" />}
        </AnimatePresence>

        <div className="mt-6 p-4 rounded-2xl bg-surface-elevated border border-gold/15 flex items-start gap-3 text-xs text-muted-foreground leading-relaxed">
          <Info className="w-4 h-4 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
          <p>
            <strong className="text-stone-900 dark:text-white">Illustrative Disclaimer:</strong>{' '}
            Figures generated above are purely mathematical illustrations based on your chosen inputs and do not guarantee future mutual fund or market returns. Mutual Fund investments are subject to market risks. Read all scheme related documents carefully.
          </p>
        </div>
      </div>
    </section>
  );
};

const ShareButton = ({ title, summary }: { title: string; summary: string }) => {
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
      className="flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-gold/25 text-[10px] uppercase tracking-widest font-bold hover:bg-gold/10 transition-colors text-muted-foreground hover:text-gold-dim dark:hover:text-gold cursor-pointer"
    >
      {copied ? <Check size={13} /> : <Share2 size={13} />}
      <span>{copied ? 'Copied' : 'Share'}</span>
    </button>
  );
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; stroke?: string; color?: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-[#0f1115] border border-gold/25 p-3.5 rounded-xl shadow-xl text-xs font-sans">
        <p className="font-bold text-gold-dim dark:text-gold mb-2 uppercase tracking-wider">{label}</p>
        <div className="space-y-1">
          {payload.map((p) => (
            <div key={p.name} className="flex items-center justify-between gap-6 py-0.5">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.stroke || p.color }} />
                {p.name}:
              </span>
              <span className="font-mono font-bold tabular-nums text-stone-900 dark:text-white">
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
  const [chartType, setChartType] = useState<'line' | 'area'>('area');

  return (
    <div className="border-t border-gold/15 p-6 md:p-10 bg-surface-elevated/60">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h4 className="font-serif text-xl font-bold text-stone-900 dark:text-white mb-1">{title}</h4>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
        <div className="flex bg-gold/10 border border-gold/20 p-1 rounded-xl self-start sm:self-center">
          {(['area', 'line'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setChartType(t)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                chartType === t
                  ? 'bg-gold text-stone-950 font-extrabold'
                  : 'text-muted-foreground hover:text-gold-dim dark:hover:text-gold'
              }`}
            >
              {t} Chart
            </button>
          ))}
        </div>
      </div>
      <div className="h-72 w-full select-none">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                {keys.map((key, i) => (
                  <linearGradient id={`grad-${key.replace(/\s+/g, '-')}`} key={key} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors[i] || '#C9A84C'} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={colors[i] || '#C9A84C'} stopOpacity={0.02} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(138, 111, 48, 0.14)" vertical={false} />
              <XAxis dataKey="name" stroke="#88857c" fontSize={10} tickLine={false} axisLine={false} dy={8} />
              <YAxis stroke="#88857c" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => formatCurrencyShort(v)} />
              <RechartsTooltip content={<CustomTooltip />} />
              {keys.map((key, i) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={colors[i] || '#C9A84C'}
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill={`url(#grad-${key.replace(/\s+/g, '-')})`}
                />
              ))}
            </AreaChart>
          ) : (
            <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(138, 111, 48, 0.14)" vertical={false} />
              <XAxis dataKey="name" stroke="#88857c" fontSize={10} tickLine={false} axisLine={false} dy={8} />
              <YAxis stroke="#88857c" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => formatCurrencyShort(v)} />
              <RechartsTooltip content={<CustomTooltip />} />
              {keys.map((key, i) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={colors[i] || '#C9A84C'}
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-6 justify-center mt-5">
        {keys.map((key, i) => (
          <div key={key} className="flex items-center gap-2">
            <div className="w-3 h-1.5 rounded-full" style={{ backgroundColor: colors[i] }} />
            <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">{key}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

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
    { name: 'Invested', value: invested, color: '#8A6F30' },
    { name: 'Growth', value: Math.max(0, returns), color: '#C9A84C' },
  ];

  const multiplier = invested > 0 ? (fv / invested).toFixed(2) : '0.00';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="bg-surface-card border border-gold/15 rounded-[32px] overflow-hidden shadow-xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-gold/15">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-1">
                SIP Calculator
              </h3>
              <p className="text-sm text-muted-foreground">Systematic Investment Plan illustration.</p>
            </div>
            <ShareButton
              title="SIP Illustration"
              summary={`Monthly SIP: ${formatCurrency(amount)}\nRate: ${rate}% p.a.\nHorizon: ${years} yrs\nProjected Value: ${formatCurrency(fv)}`}
            />
          </div>

          <div className="space-y-6">
            <Slider
              label="Monthly SIP Amount"
              value={amount}
              onChange={setAmount}
              min={500}
              max={200000}
              step={500}
              format={(v) => formatCurrency(v)}
            />

            <div className="p-4 rounded-2xl bg-surface-elevated border border-gold/15 flex flex-col gap-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-gold-dim dark:text-gold">
                Illustrative Return Presets
              </div>
              <div className="flex flex-wrap gap-2">
                {RETURN_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setRate(preset.rate)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      rate === preset.rate
                        ? 'bg-gold text-stone-950 border-gold'
                        : 'bg-white/60 dark:bg-bg-dark-2 border-gold/20 text-stone-800 dark:text-stone-200 hover:border-gold'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gold/10 text-xs">
                <span className="font-semibold text-muted-foreground">Installment Timing</span>
                <div className="flex gap-1 bg-white/60 dark:bg-bg-dark-2 p-1 rounded-lg border border-gold/15">
                  <button
                    type="button"
                    onClick={() => setTiming('beginning')}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                      timing === 'beginning' ? 'bg-gold text-stone-950' : 'text-muted-foreground'
                    }`}
                  >
                    Start of Month
                  </button>
                  <button
                    type="button"
                    onClick={() => setTiming('end')}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                      timing === 'end' ? 'bg-gold text-stone-950' : 'text-muted-foreground'
                    }`}
                  >
                    End of Month
                  </button>
                </div>
              </div>
            </div>

            <Slider
              label="Assumed Return (p.a.)"
              value={rate}
              onChange={setRate}
              min={0}
              max={25}
              step={0.5}
              format={(v) => `${v}%`}
            />
            <Slider
              label="Investment Period"
              value={years}
              onChange={setYears}
              min={1}
              max={40}
              step={1}
              format={(v) => `${v} yrs`}
            />
          </div>

          <div className="mt-8">
            <a
              href={SITE_CONFIG.investNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gold text-stone-950 px-8 py-3.5 rounded-2xl font-bold hover:bg-gold-light transition-colors shadow-lg shadow-gold/15"
            >
              <span>Start SIP via Partner Portal</span>
              <span>→</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 md:p-10 bg-gold/5 flex flex-col items-center justify-between gap-8">
          <div className="w-full space-y-4">
            <ResultBox label="Illustrative Total Value" value={formatCurrency(fv)} highlight />
            <div className="grid grid-cols-2 gap-4">
              <ResultBox label="Total Invested" value={formatCurrency(invested)} />
              <ResultBox label="Est. Net Gain" value={formatCurrency(returns)} />
            </div>
          </div>

          <DonutSummary data={data} centerValue={formatCurrencyShort(fv)} centerLabel="Value" />

          <div className="w-full p-5 bg-white/70 dark:bg-white/5 border border-gold/15 rounded-2xl text-xs text-muted-foreground leading-relaxed text-center">
            {formatCurrencyShort(invested)} invested equals an illustrative{' '}
            <span className="text-gold-dim dark:text-gold font-bold">{multiplier}x</span> multiple at {rate}% p.a.
          </div>
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={['#8A6F30', '#C9A84C']}
        title="SIP Accumulation Trajectory"
        description="Comparison of cumulative principal contributed vs compounded corpus over time."
      />
    </motion.div>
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
    { name: 'Remaining', value: remainingBalance, color: '#C9A84C' },
    { name: 'Withdrawn', value: totalWithdrawn, color: '#8A6F30' },
  ];

  const durationDisplay = isSustainableIndefinitely
    ? 'Perpetual (Yield ≥ Payout)'
    : reachedMaxHorizon
      ? '50+ Years (Slowly Depleting)'
      : `${yearsActive}y ${remainingMonthsActive}m`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="bg-surface-card border border-gold/15 rounded-[32px] overflow-hidden shadow-xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-gold/15">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-1">
                SWP Calculator
              </h3>
              <p className="text-sm text-muted-foreground">Systematic Withdrawal Plan sustainability model.</p>
            </div>
            <ShareButton
              title="SWP Illustration"
              summary={`Corpus: ${formatCurrency(corpus)}\nMonthly Payout: ${formatCurrency(withdrawal)}\nAssumed Return: ${rate}% p.a.\nDuration: ${durationDisplay}`}
            />
          </div>

          <div className="space-y-6">
            <Slider label="Initial Investment Corpus" value={corpus} onChange={setCorpus} min={100000} max={100000000} step={100000} format={formatCurrency} />
            <Slider label="Monthly Withdrawal" value={withdrawal} onChange={setWithdrawal} min={1000} max={500000} step={1000} format={formatCurrency} />
            <Slider label="Assumed Annual Return (p.a.)" value={rate} onChange={setRate} min={0} max={20} step={0.5} format={(v) => `${v}%`} />
          </div>

          <div className="mt-8">
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gold text-stone-950 px-8 py-3.5 rounded-2xl font-bold hover:bg-gold-light transition-colors shadow-lg shadow-gold/15"
            >
              <span>Discuss Income Strategy</span>
              <span>→</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 md:p-10 bg-gold/5 flex flex-col items-center justify-between gap-8">
          <div className="w-full space-y-4">
            <ResultBox label="Payout Horizon" value={durationDisplay} highlight />
            <div className="grid grid-cols-2 gap-4">
              <ResultBox label="Total Withdrawn" value={formatCurrency(totalWithdrawn)} />
              <ResultBox label="Ending Corpus" value={formatCurrency(remainingBalance)} />
            </div>
          </div>

          <DonutSummary data={data} centerValue={formatCurrencyShort(remainingBalance)} centerLabel="Remaining" />

          <div className="w-full p-5 bg-white/70 dark:bg-white/5 border border-gold/15 rounded-2xl text-xs text-muted-foreground leading-relaxed text-center">
            {isSustainableIndefinitely
              ? 'Initial monthly yield matches or exceeds your monthly payout at the assumed return.'
              : reachedMaxHorizon
                ? 'Corpus still remains after 50 years, though withdrawals exceed monthly yield.'
                : `Estimated exhaustion after ${yearsActive} years and ${remainingMonthsActive} months.`}
          </div>
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Balance', 'Withdrawn']}
        colors={['#C9A84C', '#8A6F30']}
        title="SWP Corpus Sustainability"
        description="Remaining investment balance vs cumulative payouts up to a 50-year simulation cap."
      />
    </motion.div>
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
    { name: 'Target Fund', value: targetFundFinal, color: '#C9A84C' },
    { name: 'Source Remaining', value: sourceFundRemaining, color: '#8A6F30' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="bg-surface-card border border-gold/15 rounded-[32px] overflow-hidden shadow-xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-gold/15">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-1">
                STP Calculator
              </h3>
              <p className="text-sm text-muted-foreground">Systematic Transfer Plan phased allocation model.</p>
            </div>
            <ShareButton
              title="STP Illustration"
              summary={`Lumpsum: ${formatCurrency(lump)}\nMonthly Transfer: ${formatCurrency(transfer)}\nSource Rate: ${srcRate}% | Target Rate: ${tgtRate}%\nEnding Target Fund: ${formatCurrency(targetFundFinal)}`}
            />
          </div>

          <div className="space-y-6">
            <Slider label="Initial Lumpsum" value={lump} onChange={setLump} min={50000} max={100000000} step={50000} format={formatCurrency} />
            <Slider label="Monthly Transfer" value={transfer} onChange={setTransfer} min={1000} max={1000000} step={1000} format={formatCurrency} />
            <Slider label="Source Fund Return (p.a.)" value={srcRate} onChange={setSrcRate} min={0} max={12} step={0.5} format={(v) => `${v}%`} />
            <Slider label="Target Fund Return (p.a.)" value={tgtRate} onChange={setTgtRate} min={0} max={25} step={0.5} format={(v) => `${v}%`} />
          </div>
        </div>

        <div className="lg:col-span-5 p-6 md:p-10 bg-gold/5 flex flex-col items-center justify-between gap-8">
          <div className="w-full space-y-4">
            <ResultBox label="Target Fund Value" value={formatCurrency(targetFundFinal)} highlight />
            <div className="grid grid-cols-2 gap-4">
              <ResultBox label="Transfer Duration" value={`${yearsActive}y ${remainingMonthsActive}m`} />
              <ResultBox label="Source Rem." value={formatCurrency(sourceFundRemaining)} />
            </div>
          </div>

          <DonutSummary data={data} centerValue={formatCurrencyShort(targetFundFinal)} centerLabel="Target" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Source Fund', 'Target Fund', 'Total Portfolio']}
        colors={['#8A6F30', '#C9A84C', '#22C55E']}
        title="STP Phased Migration Curve"
        description="Illustrative balance shift from source debt/liquid fund to target equity scheme."
      />
    </motion.div>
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
    { name: 'Invested', value: investedCapital, color: '#8A6F30' },
    { name: 'Growth', value: Math.max(0, estimatedReturnGrowth), color: '#C9A84C' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="bg-surface-card border border-gold/15 rounded-[32px] overflow-hidden shadow-xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-gold/15">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-1">
                Retirement Planner
              </h3>
              <p className="text-sm text-muted-foreground">Estimate inflation-adjusted retirement corpus &amp; monthly SIP.</p>
            </div>
            <ShareButton
              title="Retirement Plan Illustration"
              summary={`Retire at Age ${safeRetireAge}\nMonthly Expense Today: ${formatCurrency(expenses)}\nCorpus Required: ${formatCurrency(corpusRequired)}\nMonthly SIP Needed: ${formatCurrency(monthlySavingsRequired)}`}
            />
          </div>

          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <Slider label="Current Age" value={currentAge} onChange={(v) => { setCurrentAge(v); if (retireAge <= v) setRetireAge(v + 1); }} min={18} max={60} step={1} format={(v) => `${v} yrs`} />
              <Slider label="Retirement Age" value={safeRetireAge} onChange={setRetireAge} min={currentAge + 1} max={75} step={1} format={(v) => `${v} yrs`} />
            </div>
            <Slider label="Current Monthly Expenses" value={expenses} onChange={setExpenses} min={10000} max={500000} step={5000} format={formatCurrency} />
            <div className="grid sm:grid-cols-2 gap-6">
              <Slider label="Inflation Rate (p.a.)" value={inflation} onChange={setInflation} min={1} max={12} step={0.5} format={(v) => `${v}%`} />
              <Slider label="Pre-Retire Return" value={preReturn} onChange={setPreReturn} min={4} max={20} step={0.5} format={(v) => `${v}%`} />
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <Slider label="Post-Retire Return" value={postReturn} onChange={setPostReturn} min={4} max={14} step={0.5} format={(v) => `${v}%`} />
              <Slider label="Retirement Duration" value={payoutYears} onChange={setPayoutYears} min={10} max={40} step={1} format={(v) => `${v} yrs`} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 md:p-10 bg-gold/5 flex flex-col items-center justify-between gap-8">
          <div className="w-full space-y-4">
            <ResultBox label="Target Retirement Corpus" value={formatCurrency(corpusRequired)} highlight />
            <ResultBox label="Monthly SIP Needed" value={formatCurrency(monthlySavingsRequired)} />
          </div>

          <DonutSummary data={data} centerValue={formatCurrencyShort(corpusRequired)} centerLabel="Corpus" />

          <div className="w-full p-5 bg-white/70 dark:bg-white/5 border border-gold/15 rounded-2xl text-xs text-muted-foreground leading-relaxed text-center">
            At {inflation}% inflation, {formatCurrency(expenses)}/mo grows to{' '}
            <span className="text-gold-dim dark:text-gold font-bold">{formatCurrency(monthlyExpensesAtRetire)}/mo</span> by age {safeRetireAge}.
          </div>
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={['#8A6F30', '#C9A84C']}
        title="Pre-Retirement Accumulation Path"
        description="Illustrative corpus build-up toward retirement age."
      />
    </motion.div>
  );
};

const EMICalculator = () => {
  const [loanAmount, setLoanAmount] = useState(2500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const { monthlyEMI, totalPayment, totalInterest, interestPercentage, chartData } = calculateEMI(
    loanAmount,
    interestRate,
    tenure
  );

  const data = [
    { name: 'Principal', value: loanAmount, color: '#8A6F30' },
    { name: 'Interest', value: totalInterest, color: '#C9A84C' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="bg-surface-card border border-gold/15 rounded-[32px] overflow-hidden shadow-xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-gold/15">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-1">
                Loan EMI Calculator
              </h3>
              <p className="text-sm text-muted-foreground">Amortization breakdown including 0% no-cost EMI support.</p>
            </div>
            <ShareButton
              title="Loan EMI Summary"
              summary={`Loan: ${formatCurrency(loanAmount)}\nInterest: ${interestRate}% p.a.\nTenure: ${tenure} yrs\nMonthly EMI: ${formatCurrency(monthlyEMI)}`}
            />
          </div>

          <div className="space-y-6">
            <Slider label="Loan Principal" value={loanAmount} onChange={setLoanAmount} min={50000} max={50000000} step={50000} format={formatCurrency} />
            <Slider label="Interest Rate (p.a.)" value={interestRate} onChange={setInterestRate} min={0} max={24} step={0.1} format={(v) => `${v}%`} />
            <Slider label="Loan Tenure" value={tenure} onChange={setTenure} min={1} max={30} step={1} format={(v) => `${v} yrs`} />
          </div>
        </div>

        <div className="lg:col-span-5 p-6 md:p-10 bg-gold/5 flex flex-col items-center justify-between gap-8">
          <div className="w-full space-y-4">
            <ResultBox label="Monthly EMI" value={formatCurrency(monthlyEMI)} highlight />
            <div className="grid grid-cols-2 gap-4">
              <ResultBox label="Total Interest" value={formatCurrency(totalInterest)} />
              <ResultBox label="Total Outflow" value={formatCurrency(totalPayment)} />
            </div>
          </div>

          <DonutSummary data={data} centerValue={formatCurrencyShort(totalPayment)} centerLabel="Total" />

          <div className="w-full p-5 bg-white/70 dark:bg-white/5 border border-gold/15 rounded-2xl text-xs text-muted-foreground leading-relaxed text-center">
            Interest comprises{' '}
            <span className="text-gold-dim dark:text-gold font-bold tabular-nums">{interestPercentage.toFixed(1)}%</span>{' '}
            of total repayment.
          </div>
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Principal Paid', 'Balance']}
        colors={['#C9A84C', '#8A6F30']}
        title="Loan Amortization Balance"
        description="Principal repaid vs remaining balance across your loan tenure."
      />
    </motion.div>
  );
};

const GoalCalculator = () => {
  const [target, setTarget] = useState(2000000);
  const [years, setYears] = useState(10);
  const [returns, setReturns] = useState(12);
  const [inflationRate, setInflationRate] = useState(6);

  const { adjustedTargetAmount, monthlySavingsNeeded, totalSavingsInvested, estimatedGrowthReturns, chartData } =
    calculateGoal(target, years, returns, inflationRate);

  const data = [
    { name: 'Invested', value: totalSavingsInvested, color: '#8A6F30' },
    { name: 'Growth', value: Math.max(0, estimatedGrowthReturns), color: '#C9A84C' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="bg-surface-card border border-gold/15 rounded-[32px] overflow-hidden shadow-xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-gold/15">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-stone-900 dark:text-white mb-1">
                Goal SIP Planner
              </h3>
              <p className="text-sm text-muted-foreground">Reverse-calculate monthly SIP with optional inflation adjustment.</p>
            </div>
            <ShareButton
              title="Goal Plan Illustration"
              summary={`Today's Goal Cost: ${formatCurrency(target)}\nInflation-Adjusted Goal: ${formatCurrency(adjustedTargetAmount)}\nMonthly SIP Needed: ${formatCurrency(monthlySavingsNeeded)}`}
            />
          </div>

          <div className="space-y-6">
            <Slider label="Goal Cost (Today's Value)" value={target} onChange={setTarget} min={100000} max={100000000} step={100000} format={formatCurrency} />
            <Slider label="Years to Goal" value={years} onChange={setYears} min={1} max={35} step={1} format={(v) => `${v} yrs`} />
            <div className="grid sm:grid-cols-2 gap-6">
              <Slider label="Assumed Return (p.a.)" value={returns} onChange={setReturns} min={0} max={25} step={0.5} format={(v) => `${v}%`} />
              <Slider label="Goal Inflation (p.a.)" value={inflationRate} onChange={setInflationRate} min={0} max={12} step={0.5} format={(v) => `${v}%`} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 md:p-10 bg-gold/5 flex flex-col items-center justify-between gap-8">
          <div className="w-full space-y-4">
            <ResultBox label="Monthly SIP Needed" value={formatCurrency(monthlySavingsNeeded)} highlight />
            <div className="grid grid-cols-2 gap-4">
              <ResultBox label="Adjusted Target" value={formatCurrency(adjustedTargetAmount)} />
              <ResultBox label="Total Principal" value={formatCurrency(totalSavingsInvested)} />
            </div>
          </div>

          <DonutSummary data={data} centerValue={formatCurrencyShort(adjustedTargetAmount)} centerLabel="Target" />
        </div>
      </div>

      <GrowthChart
        data={chartData}
        keys={['Invested', 'Value']}
        colors={['#8A6F30', '#C9A84C']}
        title="Goal Milestone Curve"
        description="Illustrative trajectory toward your inflation-adjusted milestone."
      />
    </motion.div>
  );
};

const DonutSummary = ({
  data,
  centerValue,
  centerLabel,
}: {
  data: Array<{ name: string; value: number; color: string }>;
  centerValue: string;
  centerLabel: string;
}) => (
  <div className="w-full flex flex-col items-center justify-center">
    <div className="w-full h-[220px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} innerRadius="65%" outerRadius="85%" paddingAngle={6} dataKey="value" stroke="none" cx="50%" cy="50%">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-xl font-serif font-bold tabular-nums text-stone-900 dark:text-white">{centerValue}</div>
        <div className="text-[10px] uppercase tracking-widest text-gold-dim dark:text-gold font-bold">{centerLabel}</div>
      </div>
    </div>
    <div className="flex justify-center gap-6 mt-2">
      {data.map((d) => (
        <div key={d.name} className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
          <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">{d.name}</span>
        </div>
      ))}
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
  format,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
}) => {
  const id = useId();
  const [inputValue, setInputValue] = useState<string>(value.toString());

  React.useEffect(() => {
    const parsed = parseFloat(inputValue);
    if (inputValue !== '' && parsed !== value) {
      setInputValue(value.toString());
    }
  }, [value]);

  return (
    <div className="group">
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <label htmlFor={id} className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {label}
        </label>
        <div className="flex items-center gap-2.5">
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
            className="w-28 bg-surface-elevated border border-gold/25 rounded-xl px-3 py-1.5 text-right text-sm font-mono font-bold tabular-nums text-stone-900 dark:text-gold focus:outline-none focus:border-gold"
          />
          <span className="text-xs font-mono font-semibold tabular-nums text-muted-foreground w-20 text-right hidden sm:inline">
            {format(value)}
          </span>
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
        className="w-full h-1.5 bg-gold/20 rounded-full appearance-none cursor-pointer accent-gold"
      />
      <div className="flex justify-between text-[10px] font-medium text-muted-foreground/70 mt-1.5">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
};

const ResultBox = ({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) => (
  <div
    className={`p-5 rounded-2xl border transition-colors flex flex-col items-center justify-center text-center ${
      highlight
        ? 'bg-gold text-stone-950 border-transparent shadow-lg shadow-gold/20'
        : 'bg-surface-card border-gold/20 shadow-xs'
    }`}
  >
    <div className={`text-[10px] font-bold uppercase tracking-widest mb-1.5 ${highlight ? 'text-stone-900/75' : 'text-muted-foreground'}`}>
      {label}
    </div>
    <div className={`text-lg md:text-2xl font-serif font-black tabular-nums ${highlight ? 'text-stone-950' : 'text-stone-900 dark:text-white'}`}>
      {value}
    </div>
  </div>
);
