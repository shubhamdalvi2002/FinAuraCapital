import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Calculator,
  CheckCircle,
  ExternalLink,
  Info,
  LayoutGrid,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';
import { ActivePage, NavigateOptions } from '../App';
import {
  SERVICE_VERTICALS,
  ServiceVertical,
  ServiceVerticalSlug,
  getVerticalBySlug,
} from '../data/servicesData';
import { VerticalIcon, getVerticalAccentClasses } from './VerticalIcon';

interface ServicesProps {
  activeVerticalSlug?: ServiceVerticalSlug;
  onNavigate?: (page: ActivePage, options?: NavigateOptions) => void;
}

export const Services: React.FC<ServicesProps> = ({ activeVerticalSlug, onNavigate }) => {
  const [selectedView, setSelectedView] = useState<'all' | ServiceVerticalSlug>(
    activeVerticalSlug ?? 'all'
  );

  useEffect(() => {
    setSelectedView(activeVerticalSlug ?? 'all');
  }, [activeVerticalSlug]);

  const handleSelectView = (view: 'all' | ServiceVerticalSlug) => {
    setSelectedView(view);
    if (onNavigate) {
      onNavigate('services', view === 'all' ? undefined : { serviceSlug: view });
    }
  };

  const go = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: ActivePage,
    options?: NavigateOptions
  ) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page, options);
  };

  const activeVertical: ServiceVertical | undefined =
    selectedView === 'all' ? undefined : getVerticalBySlug(selectedView);

  return (
    <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="text-[0.72rem] tracking-[0.16em] uppercase text-gold-dim dark:text-gold font-bold mb-2">
          Integrated Financial Services
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-stone-900 dark:text-white">
          Six Specialized Financial Verticals
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Explore structured wealth distribution via NJ Wealth alongside protection, banking liquidity, loans, taxation/GST, and EPFO advisory under one unified roof.
        </p>
      </div>

      {/* Vertical Filter Bar */}
      <div className="flex justify-center mb-10">
        <div
          role="tablist"
          aria-label="Financial service verticals"
          className="flex overflow-x-auto no-scrollbar max-w-full border border-gold/25 rounded-2xl lg:rounded-full bg-surface-card p-1.5 gap-1 shadow-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedView === 'all'}
            onClick={() => handleSelectView('all')}
            className={`px-4 py-2.5 rounded-xl lg:rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedView === 'all'
                ? 'bg-gold text-stone-950 shadow-sm'
                : 'text-muted-foreground hover:bg-gold/10 hover:text-gold-dim dark:hover:text-gold'
            }`}
          >
            <LayoutGrid size={14} />
            <span>All 6 Verticals</span>
          </button>

          {SERVICE_VERTICALS.map((vertical) => {
            const isActive = selectedView === vertical.slug;
            return (
              <button
                key={vertical.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectView(vertical.slug)}
                className={`px-4 py-2.5 rounded-xl lg:rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-gold text-stone-950 shadow-sm'
                    : 'text-muted-foreground hover:bg-gold/10 hover:text-gold-dim dark:hover:text-gold'
                }`}
              >
                <VerticalIcon slug={vertical.slug} className="w-3.5 h-3.5" />
                <span>{vertical.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode 1: All 6 Verticals Overview */}
      {!activeVertical ? (
        <div className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_VERTICALS.map((vertical, idx) => (
              <motion.article
                key={vertical.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="bg-surface-card border border-gold/15 rounded-3xl p-7 flex flex-col justify-between shadow-sm hover:border-gold/45 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${getVerticalAccentClasses(
                        vertical.slug
                      )}`}
                    >
                      <VerticalIcon slug={vertical.slug} className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2.5 py-1 rounded-full bg-gold/10 text-gold-dim dark:text-gold border border-gold/20">
                      {vertical.number} &bull; {vertical.offerings.length} Services
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white mb-1.5">
                    {vertical.name}
                  </h2>
                  <p className="text-xs font-semibold text-gold-dim dark:text-gold mb-3">
                    {vertical.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                    {vertical.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {vertical.offerings.map((off) => (
                      <span
                        key={off.title}
                        className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-surface-elevated border border-gold/15 text-stone-700 dark:text-stone-300"
                      >
                        {off.title}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gold/10 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectView(vertical.slug)}
                    className="inline-flex items-center gap-1.5 bg-gold text-stone-950 font-bold text-[11px] uppercase tracking-wider px-4 py-2.5 rounded-full hover:bg-gold-light transition-colors cursor-pointer"
                  >
                    <span>Explore Details</span>
                    <ArrowRight size={13} />
                  </button>

                  <a
                    href={`#contact?service=${encodeURIComponent(vertical.contactServiceValue)}`}
                    onClick={(e) =>
                      go(e, 'contact', { contactService: vertical.contactServiceValue })
                    }
                    className="text-[11px] font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:underline px-2 py-1"
                  >
                    Enquire Now
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      ) : (
        /* Mode 2: Detailed Vertical Spotlight */
        <motion.div
          key={activeVertical.slug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-8"
        >
          {/* Spotlight Hero Card */}
          <div className="bg-surface-card border border-gold/25 rounded-[32px] p-7 md:p-10 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center ${getVerticalAccentClasses(
                      activeVertical.slug
                    )}`}
                  >
                    <VerticalIcon slug={activeVertical.slug} className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-gold/10 text-gold-dim dark:text-gold border border-gold/20">
                    Vertical {activeVertical.number} &bull; {activeVertical.badge}
                  </span>
                </div>

                <h2 className="font-serif text-2xl md:text-4xl font-bold text-stone-900 dark:text-white">
                  {activeVertical.name}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {activeVertical.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                {activeVertical.hasNjWealthActions && (
                  <>
                    <a
                      href={SITE_CONFIG.investNowUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gold text-stone-950 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-gold-light transition-colors"
                    >
                      <span>Start Investing</span>
                      <ExternalLink size={13} />
                    </a>
                    <a
                      href={SITE_CONFIG.clientLoginUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-gold/40 text-gold-dim dark:text-gold font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full hover:bg-gold/10 transition-colors"
                    >
                      <span>Client Login</span>
                      <ExternalLink size={13} />
                    </a>
                  </>
                )}

                <a
                  href={`#contact?service=${encodeURIComponent(activeVertical.contactServiceValue)}`}
                  onClick={(e) =>
                    go(e, 'contact', { contactService: activeVertical.contactServiceValue })
                  }
                  className={`inline-flex items-center gap-2 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors ${
                    activeVertical.hasNjWealthActions
                      ? 'border border-gold/30 text-stone-900 dark:text-white hover:border-gold'
                      : 'bg-gold text-stone-950 hover:bg-gold-light'
                  }`}
                >
                  <span>Enquire on Form</span>
                  <ArrowRight size={14} />
                </a>

                <a
                  href={buildWhatsAppUrl(activeVertical.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-emerald-500/35 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-colors"
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>

            {activeVertical.relatedCalculators.length > 0 && (
              <div className="mt-6 pt-5 border-t border-gold/15 flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mr-1">
                  Related Calculators:
                </span>
                {activeVertical.relatedCalculators.map((calc) => (
                  <a
                    key={calc.tab}
                    href={`#calculators/${calc.tab}`}
                    onClick={(e) => go(e, 'calculators', { calcTab: calc.tab })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-surface-elevated border border-gold/20 text-stone-800 dark:text-stone-200 hover:border-gold hover:text-gold-dim dark:hover:text-gold transition-colors"
                  >
                    <Calculator size={12} className="text-gold-dim dark:text-gold" />
                    <span>{calc.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Sub-Offerings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeVertical.offerings.map((item) => (
              <article
                key={item.title}
                className="bg-surface-card border border-gold/15 rounded-3xl p-7 flex flex-col justify-between shadow-sm hover:border-gold/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2.5 py-1 rounded-full bg-gold/10 text-gold-dim dark:text-gold border border-gold/20">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-white mb-2.5">
                    {item.title}
                  </h3>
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
              </article>
            ))}
          </div>

          {/* Readiness Checklist & Direct Advisor Call */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-surface-card border border-gold/15 rounded-3xl p-7">
              <div className="text-[10px] font-mono uppercase tracking-widest text-gold-dim dark:text-gold font-bold mb-1.5">
                Preparation Guide
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-white mb-4">
                {activeVertical.checklistTitle}
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {activeVertical.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-surface-elevated border border-gold/10 text-xs text-stone-800 dark:text-stone-200 leading-relaxed"
                  >
                    <CheckCircle className="w-4 h-4 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-surface-card border border-gold/20 rounded-3xl p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-gold-dim dark:text-gold font-bold mb-1.5">
                  Need Personalized Guidance?
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-white mb-2">
                  Speak With Our Advisory Desk
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Discuss your {activeVertical.name.toLowerCase()} requirements directly with{' '}
                  <strong className="text-stone-900 dark:text-white">{SITE_CONFIG.founderName}</strong>{' '}
                  or share details via WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 bg-gold text-stone-950 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full hover:bg-gold-light transition-colors"
                >
                  <PhoneCall size={14} />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleSelectView('all')}
                  className="inline-flex items-center gap-2 border border-gold/30 text-stone-900 dark:text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full hover:border-gold transition-colors cursor-pointer"
                >
                  <span>View All 6 Verticals</span>
                </button>
              </div>
            </div>
          </div>

          {/* Vertical-Specific Regulatory Disclosure */}
          <div className="p-4 rounded-2xl bg-surface-elevated border border-gold/15 flex items-start gap-3 text-xs text-muted-foreground leading-relaxed">
            <Info className="w-4 h-4 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
            <p>
              <strong className="text-stone-900 dark:text-white">Regulatory &amp; Service Note:</strong>{' '}
              {activeVertical.disclosure}
            </p>
          </div>
        </motion.div>
      )}

      {/* Bottom Calculators & NJ Wealth Banner */}
      <div className="mt-10 bg-surface-card border border-gold/20 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
            Want to model SIP, Loan EMI, EPF Corpus, or Income Tax?
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Use our 8 illustrative planning calculators or open an investment account online via NJ Wealth ({SITE_CONFIG.amfiArn}).
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 shrink-0">
          <a
            href="#calculators"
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
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};
