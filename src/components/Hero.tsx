import React from 'react';
import { Link } from 'react-router-dom';
import { HeroBackground } from './HeroBackground';
import { motion } from 'motion/react';
import { FinauraLogo } from './FinauraLogo';
import { SITE_CONFIG } from '../config/site';
import { SERVICE_VERTICALS, ServiceVerticalSlug } from '../data/servicesData';
import { VerticalIcon } from './VerticalIcon';

const SUPPORTING_SERVICE_CUES: Record<ServiceVerticalSlug, string> = {
  investments: 'Regular Plan Mutual Funds & SIP',
  insurance: 'Protection Awareness Guide',
  banking: 'Liquidity & Emergency Buffer',
  loans: 'Credit Readiness & EMI Guide',
  'taxation-gst-accounting': 'Tax Estimates & Doc Prep',
  'pf-epfo': 'UAN & EPFO Literacy',
};

export const Hero: React.FC = () => {
  const supportingVerticals = SERVICE_VERTICALS.filter(
    (v) => v.slug !== 'investments'
  );

  return (
    <section
      id="hero"
      className="flex flex-col items-center justify-center text-center px-6 pt-28 md:pt-32 pb-16 md:pb-20 relative overflow-hidden"
    >
      <HeroBackground />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="flex justify-center mb-6"
        >
          <FinauraLogo
            variant="full"
            className="w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_30px_rgba(201,168,76,0.28)]"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-gold-dim dark:text-gold text-xs tracking-[0.18em] uppercase font-bold mb-5"
        >
          {SITE_CONFIG.platformTagline} &bull; AMFI {SITE_CONFIG.amfiArn}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 text-stone-900 dark:text-white"
        >
          <span className="block">
            Goal-Focused <span className="text-gold-dim dark:text-gold">Mutual Funds,</span>
          </span>
          <span className="block">Invest With Clarity</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="text-muted-foreground text-base md:text-xl max-w-2xl mx-auto mb-9 font-light leading-relaxed"
        >
          Build disciplined long-term wealth through{' '}
          <strong className="text-stone-900 dark:text-white font-semibold">
            Regular Plan Mutual Fund SIPs, STP &amp; SWP
          </strong>{' '}
          executed digitally via NJ Wealth (AMFI Registered Distributor) — paired with educational protection, liquidity, credit, tax, and EPFO literacy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex flex-wrap justify-center gap-3.5">
            <a
              href={SITE_CONFIG.investNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold text-stone-950 px-8 py-3.5 rounded-full font-bold hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold/25 transition-all"
            >
              Start Mutual Fund SIP
            </a>
            <Link
              to="/calculators/goal"
              className="border border-gold/40 bg-surface-card text-stone-900 dark:text-white px-7 py-3.5 rounded-full font-bold hover:border-gold hover:text-gold-dim dark:hover:text-gold transition-colors"
            >
              Estimate Goal SIP
            </Link>
          </div>
          <p className="text-[11px] text-muted-foreground/85">
            &ldquo;Start Mutual Fund SIP&rdquo; opens external NJ Wealth partner portal (Partner Code {SITE_CONFIG.njPartnerCode} • Regular Plans; trail commission applies).
          </p>
          <div className="flex flex-wrap justify-center items-center gap-5 pt-1 text-xs uppercase tracking-wider font-bold">
            <Link
              to="/services/investments"
              className="inline-flex items-center gap-1.5 text-gold-dim dark:text-gold hover:underline"
            >
              Explore Mutual Fund Distribution
            </Link>
            <span className="text-gold/30" aria-hidden="true">|</span>
            <Link
              to="/calculators"
              className="text-muted-foreground hover:text-stone-900 dark:hover:text-white transition-colors"
            >
              10 Financial Calculators
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Supporting Services Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.44 }}
        className="mt-14 pt-8 border-t border-gold/15 w-full max-w-5xl relative z-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Educational Financial Verticals &amp; Support
          </p>
          <Link
            to="/services"
            className="text-xs font-semibold text-gold-dim dark:text-gold hover:underline inline-flex items-center gap-1"
          >
            View all 6 verticals
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {supportingVerticals.map((v, idx) => (
            <SupportingServiceCard
              key={v.slug}
              slug={v.slug}
              label={v.shortName}
              cue={SUPPORTING_SERVICE_CUES[v.slug]}
              index={idx}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

interface SupportingServiceCardProps {
  slug: ServiceVerticalSlug;
  label: string;
  cue: string;
  index: number;
}

const SupportingServiceCard: React.FC<SupportingServiceCardProps> = ({
  slug,
  label,
  cue,
  index,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.4,
      delay: 0.48 + index * 0.05,
      ease: [0.22, 1, 0.36, 1],
    }}
    whileHover={{ y: -3 }}
  >
    <Link
      to={`/services/${slug}`}
      className="h-full flex flex-col items-start justify-between p-3.5 rounded-xl bg-surface-card border border-gold/15 hover:border-gold/50 hover:bg-gold/5 transition-colors group text-left"
    >
      <div className="flex items-center gap-2 text-gold-dim dark:text-gold mb-1.5">
        <VerticalIcon slug={slug} className="w-4 h-4 group-hover:scale-110 transition-transform" />
        <span className="text-xs font-bold text-stone-900 dark:text-white tracking-wide leading-tight">
          {label}
        </span>
      </div>
      <span className="text-[11px] text-muted-foreground leading-snug">
        {cue}
      </span>
    </Link>
  </motion.div>
);

