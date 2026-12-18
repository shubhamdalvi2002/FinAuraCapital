import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

export interface MarketTickerItem {
  id: string;
  symbol: string;
  value: string;
  change: string;
  direction: 'up' | 'down';
}

export const INDICATIVE_MARKET_INDICES: MarketTickerItem[] = [
  {
    id: 'sensex',
    symbol: 'SENSEX',
    value: '81,425.60',
    change: '+412.35 (+0.51%)',
    direction: 'up',
  },
  {
    id: 'nifty50',
    symbol: 'NIFTY 50',
    value: '24,812.40',
    change: '+124.80 (+0.51%)',
    direction: 'up',
  },
  {
    id: 'gold',
    symbol: 'GOLD (10g)',
    value: '₹78,450',
    change: '+₹340 (+0.44%)',
    direction: 'up',
  },
  {
    id: 'usdinr',
    symbol: 'USD / INR',
    value: '₹84.62',
    change: '-0.08 (-0.09%)',
    direction: 'down',
  },
];

const TickerSequence: React.FC<{ hiddenFromScreenReaders?: boolean }> = ({
  hiddenFromScreenReaders = false,
}) => (
  <div
    className="flex items-center shrink-0"
    aria-hidden={hiddenFromScreenReaders ? 'true' : undefined}
  >
    {INDICATIVE_MARKET_INDICES.map((item) => {
      const isUp = item.direction === 'up';
      return (
        <div
          key={item.id}
          className="flex items-center gap-2 px-4 sm:px-5 border-r border-white/10 whitespace-nowrap shrink-0"
        >
          <span className="text-[11px] font-semibold tracking-wider text-stone-300">
            {item.symbol}
          </span>
          <span className="text-[11px] font-mono font-semibold tabular-nums text-white">
            {item.value}
          </span>
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-mono font-medium tabular-nums ${
              isUp ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            <span aria-hidden="true" className="text-[9px] leading-none">
              {isUp ? '▲' : '▼'}
            </span>
            <span>{item.change}</span>
          </span>
        </div>
      );
    })}
  </div>
);

export const MarketTickerBar: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      role="region"
      aria-label="Indicative market indices ticker"
      className="h-8 bg-stone-950 dark:bg-[#060608] text-stone-100 border-b border-gold/20 px-[4%] sm:px-[6%] flex items-center gap-3 overflow-hidden"
    >
      <div className="hidden sm:flex items-center pr-3 border-r border-gold/20 shrink-0">
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light whitespace-nowrap">
          Market Snapshot
        </span>
      </div>

      <div className="market-ticker-container relative flex-1 min-w-0 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-stone-950 dark:from-[#060608] to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-stone-950 dark:from-[#060608] to-transparent z-10"
          aria-hidden="true"
        />

        <div
          className="market-ticker-track"
          data-paused={isPaused ? 'true' : 'false'}
        >
          {/* First half: 2 sequences ensure gap-free width across 1440px+ viewports; only first sequence exposed to screen readers */}
          <div className="flex items-center shrink-0">
            <TickerSequence hiddenFromScreenReaders={false} />
            <TickerSequence hiddenFromScreenReaders={true} />
          </div>
          {/* Second identical half for seamless -50% CSS translate3d loop */}
          <div className="flex items-center shrink-0" aria-hidden="true">
            <TickerSequence hiddenFromScreenReaders={true} />
            <TickerSequence hiddenFromScreenReaders={true} />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 pl-2 border-l border-gold/20 shrink-0">
        <span
          className="hidden md:inline text-[10px] text-stone-400 whitespace-nowrap"
          title="Illustrative daily index values for informational reference only"
        >
          Indicative
        </span>
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          aria-label={isPaused ? 'Resume market ticker' : 'Pause market ticker'}
          title={isPaused ? 'Resume market ticker' : 'Pause market ticker'}
          className="p-1 rounded text-stone-300 hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold transition-colors cursor-pointer shrink-0"
        >
          {isPaused ? <Play size={11} /> : <Pause size={11} />}
        </button>
      </div>
    </div>
  );
};
