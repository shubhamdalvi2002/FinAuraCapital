import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Repeat, Wallet, ArrowRightLeft, Layers, BarChart3, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { ActivePage } from '../App';

interface ServicesProps {
  onNavigate?: (page: ActivePage) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, page: ActivePage) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page);
  };

  const offerings = [
    {
      title: 'Mutual Funds Distribution',
      tag: 'Diversified Portfolios',
      icon: <Layers className="w-6 h-6 text-gold-dim dark:text-gold" />,
      desc: 'Access equity, hybrid, and debt mutual fund schemes aligned to your risk profile, liquidity needs, and holding horizon under AMFI ARN-353581.',
      points: ['Equity, Hybrid & Debt categories', 'Scheme documentation & riskometer review', 'Paperless digital onboarding'],
    },
    {
      title: 'SIP (Systematic Investment Plan)',
      tag: 'Disciplined Accumulation',
      icon: <Repeat className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
      desc: 'Build wealth gradually through periodic monthly contributions, using rupee cost averaging across market cycles instead of lump-sum timing.',
      points: ['Flexible monthly installments', 'Supports goal-based timelines', 'Pause or adjust as cash flows change'],
    },
    {
      title: 'SWP (Systematic Withdrawal Plan)',
      tag: 'Structured Cash Flow',
      icon: <Wallet className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      desc: 'Withdraw fixed amounts at chosen intervals from existing mutual fund holdings for retirement or regular cash-flow planning.',
      points: ['Customizable monthly payouts', 'Remaining corpus stays invested', 'Model sustainability in our SWP Calculator'],
    },
    {
      title: 'STP (Systematic Transfer Plan)',
      tag: 'Phased Asset Allocation',
      icon: <ArrowRightLeft className="w-6 h-6 text-amber-600 dark:text-amber-400" />,
      desc: 'Deploy a lump sum systematically from a lower-volatility source scheme into a target scheme within the same fund house over time.',
      points: ['Staggers market entry risk', 'Scheduled intra-AMC transfers', 'Simulate migration in our STP tool'],
    },
    {
      title: 'ETFs & Index Tracking',
      tag: 'Passive Exposure',
      icon: <BarChart3 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      desc: 'Understand how exchange-traded funds track indices like Nifty 50 or Gold benchmarks with exchange liquidity via Demat accounts.',
      points: ['Transparent index tracking', 'Intraday exchange liquidity', 'Cost-conscious passive structure'],
    },
    {
      title: 'Goal & Direct Equity Orientation',
      tag: 'Financial Literacy',
      icon: <TrendingUp className="w-6 h-6 text-rose-600 dark:text-rose-400" />,
      desc: 'Foundational education on asset allocation, emergency reserves, direct equities vs mutual funds, and risk diversification before committing capital.',
      points: ['Risk & horizon alignment', 'Emergency fund prioritization', 'Educational support for new investors'],
    },
  ];

  return (
    <section id="services" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <div className="text-[0.72rem] tracking-[0.14em] uppercase text-gold-dim dark:text-gold font-bold mb-2">
          Financial Services &amp; Solutions
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-stone-900 dark:text-white">
          Transparent Wealth Distribution
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
          FinAura Capital helps individuals understand mutual fund mechanisms, plan asset allocation, and onboard seamlessly through NJ Wealth infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {offerings.map((item, idx) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="bg-surface-card border border-gold/15 rounded-3xl p-7 flex flex-col justify-between shadow-sm hover:border-gold/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-surface-elevated border border-gold/15 flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2.5 py-1 rounded-full bg-gold/10 text-gold-dim dark:text-gold border border-gold/20">
                  {item.tag}
                </span>
              </div>
              <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-white mb-2.5">
                {item.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                {item.desc}
              </p>
            </div>

            <ul className="space-y-1.5 pt-4 border-t border-gold/10 text-xs text-stone-700 dark:text-stone-300">
              {item.points.map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <div className="bg-surface-card border border-gold/20 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
            Want to test SIP, SWP, or Retirement scenarios?
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Use our illustrative interactive calculators or open a mutual fund account online. Mutual Fund investments are subject to market risks.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 shrink-0">
          <a
            href="/calculators"
            onClick={(e) => go(e, 'calculators')}
            className="inline-flex items-center gap-2 border border-gold/40 text-gold-dim dark:text-gold font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-gold/10 transition-colors"
          >
            <span>Open Calculators</span>
            <ArrowRight size={14} />
          </a>
          <a
            href={SITE_CONFIG.investNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-stone-950 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-gold-light transition-colors"
          >
            <span>Start Investing</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};
