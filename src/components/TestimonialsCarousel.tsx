import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Pause, Play, ArrowRight } from 'lucide-react';
import { ServiceVerticalSlug } from '../data/servicesData';

interface IllustrativeScenario {
  id: string;
  shortLabel: string;
  scenarioProfile: string;
  verticalSlug: ServiceVerticalSlug;
  verticalLabel: string;
  goalFocus: string;
  summaryTitle: string;
  description: string;
  approach: string;
  executionTool: string;
}

const ILLUSTRATIVE_SCENARIOS: IllustrativeScenario[] = [
  {
    id: 'goal-sip-discipline',
    shortLabel: 'Home Down Payment',
    scenarioProfile: 'A salaried professional saving for a home down payment',
    verticalSlug: 'investments',
    verticalLabel: 'Mutual Funds & Goal Investing',
    goalFocus: '5–7 Year Goal Horizon',
    summaryTitle: 'Structuring monthly cash flow into goal-tagged SIPs',
    description:
      'Instead of selecting funds ad hoc each quarter, monthly surplus is first evaluated alongside a 6-month liquid emergency cushion. Remaining cash flow can be invested into Regular Plan equity and hybrid mutual fund SIPs via NJ Wealth.',
    approach: '6-month liquid reserve awareness + stepped-up equity & hybrid SIPs',
    executionTool: 'NJ Wealth EWA • Goal SIP Estimator',
  },
  {
    id: 'protection-before-compounding',
    shortLabel: 'Family Protection',
    scenarioProfile: 'A young family evaluating medical protection alongside education goals',
    verticalSlug: 'insurance',
    verticalLabel: 'Protection Literacy & Portfolio Alignment',
    goalFocus: 'Protection Concept + Child Education',
    summaryTitle: 'Separating pure risk cover concepts from mutual fund compounding',
    description:
      'Before locking long-term savings, households learn how term life cover and family floater mediclaim differ from investment-linked products—so medical shocks are less likely to interrupt long-term mutual fund SIPs. Licensed policies are evaluated directly with IRDAI-authorized entities.',
    approach: 'Educational protection gap checklist alongside equity SIPs',
    executionTool: 'Coverage Awareness • HLV & Goal SIP Calculators',
  },
  {
    id: 'phased-stp-transition',
    shortLabel: 'Lumpsum via STP',
    scenarioProfile: 'An investor deploying an annual bonus or maturity payout',
    verticalSlug: 'investments',
    verticalLabel: 'STP & Lumpsum Structuring',
    goalFocus: 'Phased Lumpsum Deployment',
    summaryTitle: 'Staging lump-sum capital gradually via a Systematic Transfer Plan',
    description:
      'When deploying a one-time maturity payout or bonus without committing everything to equity on a single day, capital can be held in a lower-volatility liquid fund and transferred automatically each month into an equity fund over 12 months via STP.',
    approach: 'Source liquid scheme with 12-month automated equity STP',
    executionTool: 'NJ Wealth STP Mandate • STP Simulator',
  },
  {
    id: 'epfo-retirement-clarity',
    shortLabel: 'EPFO & Retirement',
    scenarioProfile: 'A mid-career employee reviewing past employer PF records',
    verticalSlug: 'pf-epfo',
    verticalLabel: 'PF Literacy & Retirement Readiness',
    goalFocus: 'UAN Merger Awareness & Corpus Estimate',
    summaryTitle: 'Organizing past PF records alongside an illustrative retirement SIP',
    description:
      'Employees review official EPFO UAN KYC, date-of-exit, and Form 13 transfer workflows directly on the EPFO member portal (without sharing passwords or OTPs). Projected EPF balances can then be modelled beside a supplemental mutual fund SIP.',
    approach: 'Self-service EPFO portal checklist + retirement corpus illustration',
    executionTool: 'EPF Corpus & Retirement Calculators',
  },
  {
    id: 'tax-lamf-coordination',
    shortLabel: 'Tax & Liquidity Concepts',
    scenarioProfile: 'An independent consultant reviewing tax regimes and cash flow',
    verticalSlug: 'taxation-gst-accounting',
    verticalLabel: 'Tax Estimation & Liquidity Concepts',
    goalFocus: 'Regime Comparison & Cash-Flow Awareness',
    summaryTitle: 'Reviewing tax regime math while keeping long-term funds invested',
    description:
      'When temporary liquidity is needed, investors often compare the cost of redeeming mutual funds (and capital gains impact) against lender-offered Loan Against Mutual Funds terms (subject to bank/NBFC KFS and LTV rules), alongside Old vs. New tax regime illustrations.',
    approach: 'Regime tax estimation + awareness of exit loads & lender KFS terms',
    executionTool: 'Income Tax Estimator • NJ Wealth',
  },
];

const AUTO_ADVANCE_MS = 7000;

export const TestimonialsCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const totalScenarios = ILLUSTRATIVE_SCENARIOS.length;
  const activeScenario = ILLUSTRATIVE_SCENARIOS[activeIndex];

  const goTo = useCallback(
    (nextIndex: number) => {
      const wrapped = ((nextIndex % totalScenarios) + totalScenarios) % totalScenarios;
      if (wrapped === activeIndex) return;
      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex, totalScenarios]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % totalScenarios);
  }, [totalScenarios]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + totalScenarios) % totalScenarios);
  }, [totalScenarios]);

  useEffect(() => {
    if (isPaused || isHovered || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % totalScenarios);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, prefersReducedMotion, totalScenarios]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      id="example-scenarios"
      aria-label="How we help — example scenarios"
      className="py-20 md:py-24 px-6 border-t border-navy/10 dark:border-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-emerald-brand dark:text-gold text-xs tracking-[0.2em] uppercase font-bold mb-3">
              Illustrative Scenarios
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-black text-navy dark:text-white leading-tight">
              How we help &mdash; example scenarios
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-end">
            <span className="font-mono text-xs font-bold text-navy dark:text-gold tabular-nums mr-1">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(totalScenarios).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume scenario rotation' : 'Pause scenario rotation'}
              className="w-10 h-10 rounded-full border border-navy/15 dark:border-gold/25 bg-surface-card text-navy dark:text-slate-300 hover:border-emerald-brand hover:text-emerald-brand dark:hover:border-gold dark:hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
              title={isPaused ? 'Resume auto-advance' : 'Pause auto-advance'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous scenario"
              className="px-4 h-10 rounded-full border border-navy/15 dark:border-gold/25 bg-surface-card text-navy dark:text-white hover:border-emerald-brand hover:text-emerald-brand dark:hover:border-gold dark:hover:text-gold flex items-center justify-center text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next scenario"
              className="px-4 h-10 rounded-full border border-navy/15 dark:border-gold/25 bg-surface-card text-navy dark:text-white hover:border-emerald-brand hover:text-emerald-brand dark:hover:border-gold dark:hover:text-gold flex items-center justify-center text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </motion.div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="How we help — example scenarios"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          className="outline-none focus-visible:ring-2 focus-visible:ring-emerald-bright/60 rounded-2xl"
        >
          <div className="relative overflow-hidden rounded-2xl border border-navy/15 dark:border-gold/20 bg-surface-card shadow-sm">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={activeScenario.id}
                custom={direction}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? 24 : -24 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? -24 : 24 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="p-7 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Left / Main Scenario */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-brand dark:text-gold mb-4">
                      <span>{activeScenario.verticalLabel}</span>
                      <span className="text-gold/50" aria-hidden="true">
                        &bull;
                      </span>
                      <span className="text-muted-foreground font-semibold normal-case tracking-normal">
                        {activeScenario.goalFocus}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-gold-dim dark:text-gold-light mb-2">
                      {activeScenario.scenarioProfile}
                    </p>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy dark:text-white leading-snug mb-5">
                      {activeScenario.summaryTitle}
                    </h3>

                    <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                      {activeScenario.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-navy/10 dark:border-gold/15 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-navy dark:text-white">
                        Example Scenario {String(activeIndex + 1).padStart(2, '0')}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activeScenario.goalFocus}
                      </p>
                    </div>

                    <Link
                      to={`/services/${activeScenario.verticalSlug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-brand dark:text-gold hover:underline"
                    >
                      <span>Explore {activeScenario.verticalLabel.split('&')[0].trim()}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right / Structured Scenario Snapshot */}
                <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-navy/10 dark:border-gold/15 pt-6 lg:pt-0 lg:pl-8 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] font-bold text-muted-foreground mb-1.5">
                      Illustrative Approach
                    </p>
                    <p className="text-sm font-medium text-navy dark:text-white leading-relaxed">
                      {activeScenario.approach}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-navy/8 dark:border-gold/10">
                    <p className="text-[11px] uppercase tracking-[0.16em] font-bold text-muted-foreground mb-1.5">
                      Tools &amp; Infrastructure
                    </p>
                    <p className="text-sm font-semibold text-emerald-brand dark:text-gold">
                      {activeScenario.executionTool}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-navy/8 dark:border-gold/10">
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center w-full bg-navy hover:bg-navy-light dark:bg-emerald-brand dark:hover:bg-emerald-bright text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-full transition-colors whitespace-nowrap"
                    >
                      Start an Enquiry
                    </Link>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Scenario Selector Tabs */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Select example scenario">
              {ILLUSTRATIVE_SCENARIOS.map((scenario, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Scenario ${idx + 1}: ${scenario.shortLabel}`}
                    onClick={() => goTo(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      isSelected
                        ? 'w-8 bg-emerald-brand dark:bg-gold'
                        : 'w-2.5 bg-navy/20 dark:bg-gold/25 hover:bg-emerald-brand/60'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
              {ILLUSTRATIVE_SCENARIOS.map((scenario, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className={`transition-colors cursor-pointer py-1 ${
                      isSelected
                        ? 'font-bold text-navy dark:text-white'
                        : 'hover:text-emerald-brand dark:hover:text-gold'
                    }`}
                  >
                    {scenario.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="mt-6 text-[11px] text-muted-foreground leading-relaxed">
          Illustrative examples only; they are not client testimonials and do not indicate future results.
        </p>
      </div>
    </section>
  );
};
