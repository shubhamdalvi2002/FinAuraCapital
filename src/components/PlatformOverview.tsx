import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calculator, ExternalLink } from 'lucide-react';
import { SERVICE_VERTICALS, ServiceVerticalSlug } from '../data/servicesData';
import { SITE_CONFIG } from '../config/site';
import { ActivePage, NavigateOptions } from '../App';
import { CalcType } from '../lib/calculatorMath';
import { VerticalIcon, getVerticalAccentClasses } from './VerticalIcon';

interface PlatformOverviewProps {
  onNavigate?: (page: ActivePage, options?: NavigateOptions) => void;
}

export const PlatformOverview: React.FC<PlatformOverviewProps> = ({ onNavigate }) => {
  const goToVertical = (e: React.MouseEvent<HTMLAnchorElement>, slug: ServiceVerticalSlug) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate('services', { serviceSlug: slug });
  };

  const goToCalc = (e: React.MouseEvent<HTMLAnchorElement>, tab?: CalcType) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate('calculators', tab ? { calcTab: tab } : undefined);
  };

  return (
    <section id="platform-overview" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <div className="text-[0.72rem] tracking-[0.16em] uppercase text-gold-dim dark:text-gold font-bold mb-2">
          Six-Pillar Financial Ecosystem
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-stone-900 dark:text-white">
          One Integrated Platform for Every Financial Milestone
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          From AMFI-registered mutual fund wealth creation via NJ Wealth to protection, banking liquidity, credit structuring, tax/GST compliance, and EPFO services.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {SERVICE_VERTICALS.map((vertical, idx) => (
          <motion.article
            key={vertical.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="bg-surface-card border border-gold/15 rounded-3xl p-7 flex flex-col justify-between shadow-sm hover:border-gold/45 hover:shadow-xl hover:shadow-gold/5 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-transform group-hover:scale-105 ${getVerticalAccentClasses(
                    vertical.slug
                  )}`}
                >
                  <VerticalIcon slug={vertical.slug} className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-gold-dim dark:text-gold">
                    {vertical.number}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2.5 py-1 rounded-full bg-gold/10 text-gold-dim dark:text-gold border border-gold/20">
                    {vertical.badge.split('•')[0].trim()}
                  </span>
                </div>
              </div>

              <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-white mb-1.5">
                {vertical.name}
              </h3>
              <p className="text-xs font-semibold text-gold-dim dark:text-gold mb-3">
                {vertical.tagline}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                {vertical.summary}
              </p>

              <ul className="space-y-2 mb-6">
                {vertical.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-stone-700 dark:text-stone-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-gold/10 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`#services/${vertical.slug}`}
                onClick={(e) => goToVertical(e, vertical.slug)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:text-stone-900 dark:hover:text-white transition-colors"
              >
                <span>Explore {vertical.shortName}</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </a>

              {vertical.hasNjWealthActions ? (
                <a
                  href={SITE_CONFIG.investNowUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-full bg-gold text-stone-950 hover:bg-gold-light transition-colors"
                >
                  <span>Invest Now</span>
                  <ExternalLink size={11} />
                </a>
              ) : vertical.relatedCalculators[0] ? (
                <a
                  href={`#calculators/${vertical.relatedCalculators[0].tab}`}
                  onClick={(e) => goToCalc(e, vertical.relatedCalculators[0].tab)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold px-3 py-1.5 rounded-full border border-gold/25 text-muted-foreground hover:text-gold-dim dark:hover:text-gold hover:border-gold/50 transition-colors"
                >
                  <Calculator size={11} />
                  <span>{vertical.relatedCalculators[0].label}</span>
                </a>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Quick Tools & NJ Wealth Strip */}
      <div className="bg-surface-card border border-gold/20 rounded-3xl p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center lg:text-left">
          <div className="text-[10px] font-mono uppercase tracking-widest text-gold-dim dark:text-gold font-bold">
            Calculators &amp; Digital Onboarding
          </div>
          <h3 className="font-serif text-xl md:text-2xl font-bold text-stone-900 dark:text-white">
            Simulate SIP, EMI, EPF &amp; Income Tax — or Launch NJ Wealth
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            8 illustrative planning calculators across wealth, loans, EPFO, and tax, plus direct NJ Wealth client access.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 shrink-0">
          <a
            href="#calculators"
            onClick={(e) => goToCalc(e)}
            className="inline-flex items-center gap-2 border border-gold/40 text-gold-dim dark:text-gold font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full hover:bg-gold/10 transition-colors"
          >
            <Calculator size={14} />
            <span>All 8 Calculators</span>
          </a>
          <a
            href={SITE_CONFIG.investNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-stone-950 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full hover:bg-gold-light transition-colors"
          >
            <span>Start Investing</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
};
