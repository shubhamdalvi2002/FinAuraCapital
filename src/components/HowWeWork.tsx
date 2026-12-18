import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MessageSquare, Compass, TrendingUp, RefreshCw, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface WorkStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}

const WORK_STEPS: WorkStep[] = [
  {
    number: '01',
    title: 'Discuss',
    summary: 'Clarify cash flow, horizon, and priorities',
    detail:
      'We start with a structured conversation around your monthly surplus, liquidity needs, horizon, and mutual fund distribution preferences.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Estimate',
    summary: 'Model target corpus and monthly SIP needs',
    detail:
      'Use transparent mathematical calculators to illustrate SIP, STP, or SWP numbers alongside basic emergency-buffer awareness.',
    icon: Compass,
  },
  {
    number: '03',
    title: 'Invest',
    summary: 'Regular Plan execution via NJ Wealth',
    detail:
      'Complete digital KYC and execute Regular Plan mutual fund SIPs, STP migrations, or SWP payouts under AMFI Registration ARN-353581.',
    icon: TrendingUp,
  },
  {
    number: '04',
    title: 'Review',
    summary: 'Track progress and adjust as timelines shift',
    detail:
      'Periodic execution check-ins help keep your distributed mutual fund folios aligned with your own evolving goals and risk comfort.',
    icon: RefreshCw,
  },
];

export const HowWeWork: React.FC = () => {
  return (
    <section id="how-we-work" className="py-20 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-emerald-brand dark:text-gold text-xs tracking-[0.2em] uppercase font-bold mb-3">
              How We Work
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-black text-navy dark:text-white leading-tight">
              A Disciplined Path From Goal to Portfolio
            </h2>
          </div>
          <p className="text-sm md:text-base text-muted-foreground max-w-md leading-relaxed">
            Every mutual fund allocation follows a repeatable four-step rhythm so decisions stay anchored to your real timelines, not market headlines.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORK_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group bg-surface-card border border-navy/12 dark:border-gold/18 hover:border-emerald-brand/50 dark:hover:border-gold/45 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-bold tracking-[0.14em] text-emerald-brand dark:text-gold tabular-nums">
                      STEP {step.number}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-navy/6 dark:bg-gold/12 border border-navy/12 dark:border-gold/25 group-hover:border-emerald-brand/45 group-hover:scale-105 flex items-center justify-center text-navy dark:text-gold transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy dark:text-white mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs font-semibold text-gold-dim dark:text-gold mb-3">
                    {step.summary}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-navy/10 dark:border-gold/15">
          <p className="text-sm text-muted-foreground">
            Ready to map your first goal or review an existing mutual fund portfolio?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-emerald-brand hover:bg-emerald-bright text-white font-bold px-6 py-2.5 rounded-full text-sm transition-colors whitespace-nowrap"
            >
              <span>Send an Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={SITE_CONFIG.investNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Opens external NJ Wealth portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`}
              className="inline-flex items-center gap-2 border border-navy/20 dark:border-gold/30 text-navy dark:text-white font-semibold px-5 py-2.5 rounded-full text-sm hover:border-emerald-brand hover:text-emerald-brand dark:hover:border-gold dark:hover:text-gold transition-colors whitespace-nowrap"
            >
              <span>NJ Wealth Portal (External)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
