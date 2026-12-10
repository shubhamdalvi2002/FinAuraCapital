import React from 'react';
import { HeroBackground } from './HeroBackground';
import { motion } from 'motion/react';
import { FinauraLogo } from './FinauraLogo';
import { SITE_CONFIG } from '../config/site';
import { ActivePage, NavigateOptions } from '../App';
import { SERVICE_VERTICALS, ServiceVerticalSlug } from '../data/servicesData';
import { VerticalIcon } from './VerticalIcon';

interface HeroProps {
  onNavigate?: (page: ActivePage, options?: NavigateOptions) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const go = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: ActivePage,
    options?: NavigateOptions
  ) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page, options);
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-20 relative overflow-hidden"
    >
      <HeroBackground />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex justify-center mb-6"
        >
          <FinauraLogo
            variant="full"
            className="w-28 h-28 md:w-36 md:h-36 drop-shadow-[0_0_30px_rgba(201,168,76,0.28)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-block border border-gold/30 text-gold-dim dark:text-gold text-[0.72rem] tracking-[0.12em] uppercase font-bold px-5 py-1.5 rounded-full bg-gold/10 mb-7"
        >
          Integrated Financial Platform &bull; AMFI {SITE_CONFIG.amfiArn}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.12] mb-6 text-stone-900 dark:text-white"
        >
          <span className="block">
            Grow With <span className="text-gold-dim dark:text-gold">Clarity,</span>
          </span>
          <span className="block">Invest With Confidence</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="text-muted-foreground text-base md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          Your integrated partner for <strong className="text-stone-900 dark:text-white font-semibold">Investments</strong>,{' '}
          <strong className="text-stone-900 dark:text-white font-semibold">Insurance</strong>,{' '}
          <strong className="text-stone-900 dark:text-white font-semibold">Banking</strong>,{' '}
          <strong className="text-stone-900 dark:text-white font-semibold">Loans</strong>,{' '}
          <strong className="text-stone-900 dark:text-white font-semibold">Tax &amp; GST</strong>, and{' '}
          <strong className="text-stone-900 dark:text-white font-semibold">PF/EPFO</strong> &mdash; backed by NJ Wealth execution and transparent planning tools.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={SITE_CONFIG.investNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold text-stone-950 px-8 py-3.5 rounded-full font-bold hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold/25 transition-all"
            >
              Start Investing Now
            </a>
            <a
              href={SITE_CONFIG.clientLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gold/45 text-gold-dim dark:text-gold px-8 py-3.5 rounded-full font-bold hover:bg-gold/10 transition-colors"
            >
              Client Login
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#services"
              onClick={(e) => go(e, 'services')}
              className="border border-gold/30 text-stone-900 dark:text-white px-6 py-2.5 rounded-full hover:border-gold hover:text-gold-dim dark:hover:text-gold transition-colors text-xs uppercase tracking-wider font-bold"
            >
              Explore 6 Verticals
            </a>
            <a
              href="#calculators"
              onClick={(e) => go(e, 'calculators')}
              className="border border-gold/30 text-stone-900 dark:text-white px-6 py-2.5 rounded-full hover:border-gold hover:text-gold-dim dark:hover:text-gold transition-colors text-xs uppercase tracking-wider font-bold"
            >
              Open Calculators
            </a>
          </div>
        </motion.div>
      </div>

      {/* Six-Vertical Quick Launch Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.5 }}
        className="mt-16 pt-8 border-t border-gold/15 w-full max-w-5xl relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
      >
        {SERVICE_VERTICALS.map((v) => (
          <VerticalPill
            key={v.slug}
            slug={v.slug}
            number={v.number}
            label={v.shortName}
            onClick={(e) => go(e, 'services', { serviceSlug: v.slug })}
          />
        ))}
      </motion.div>
    </section>
  );
};

const VerticalPill = ({
  slug,
  number,
  label,
  onClick,
}: {
  slug: ServiceVerticalSlug;
  number: string;
  label: string;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) => (
  <a
    href={`#services/${slug}`}
    onClick={onClick}
    className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-surface-card border border-gold/15 hover:border-gold/50 hover:bg-gold/5 transition-all group"
  >
    <div className="flex items-center gap-1.5 text-gold-dim dark:text-gold mb-1.5">
      <VerticalIcon slug={slug} className="w-4 h-4 group-hover:scale-110 transition-transform" />
      <span className="font-mono text-[10px] font-bold opacity-80">{number}</span>
    </div>
    <div className="text-[11px] font-bold text-stone-900 dark:text-white tracking-wide text-center leading-tight">
      {label}
    </div>
  </a>
);
