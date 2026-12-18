import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { ShieldCheck, Award, Landmark } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useAmfiModal } from '../context/AmfiModalContext';
import { SERVICE_CATALOG, SERVICE_VERTICALS } from '../data/servicesData';
import { CALCULATOR_CATEGORIES, CALCULATOR_REGISTRY } from '../lib/calculatorRegistry';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  padZero?: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  prefix = '',
  suffix = '',
  padZero = false,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const motionValue = useMotionValue(prefersReducedMotion ? target : 0);
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReducedMotion ? target : 0
  );

  useEffect(() => {
    const unsubscribe = motionValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });
    return unsubscribe;
  }, [motionValue]);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      motionValue.set(target);
      setDisplayValue(target);
      return;
    }

    const controls = animate(motionValue, target, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [isInView, target, motionValue, prefersReducedMotion]);

  const formatted =
    padZero && displayValue < 10 ? `0${displayValue}` : `${displayValue}`;

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface TrustBadgeItem {
  id: string;
  eyebrow: string;
  title: string;
  actionLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  to?: string;
  href?: string;
  opensAmfiModal?: boolean;
}

const TRUST_BADGES: TrustBadgeItem[] = [
  {
    id: 'amfi',
    eyebrow: `AMFI ${SITE_CONFIG.amfiArn}`,
    title: 'Registered Mutual Fund Distributor (Not SEBI RIA)',
    actionLabel: 'Verify ARN-353581 & validity',
    icon: ShieldCheck,
    opensAmfiModal: true,
    to: '/legal',
  },
  {
    id: 'nism',
    eyebrow: 'NISM Series V-A Certified',
    title: 'Distributor Certification Exam Credential',
    actionLabel: 'View certificate copy',
    icon: Award,
    href: SITE_CONFIG.nismCertificateUrl,
  },
  {
    id: 'nj-wealth',
    eyebrow: `NJ Wealth Partner • Code ${SITE_CONFIG.njPartnerCode}`,
    title: 'Paperless Regular Plan Execution',
    actionLabel: 'Open NJ Wealth portal',
    icon: Landmark,
    href: SITE_CONFIG.investNowUrl,
  },
];

interface PlatformStatItem {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  padZero?: boolean;
  label: string;
  detail: string;
}

const PLATFORM_STATS: PlatformStatItem[] = [
  {
    id: 'services',
    target: SERVICE_CATALOG.length,
    padZero: true,
    label: `Services in ${SERVICE_VERTICALS.length} Verticals`,
    detail: 'MF Distribution + Insurance, Banking, Loans, Tax/GST & EPFO guides',
  },
  {
    id: 'calculators',
    target: CALCULATOR_REGISTRY.length,
    padZero: true,
    label: `Financial Calculators`,
    detail: `${CALCULATOR_CATEGORIES.length} categories incl. SIP, Step-up SIP, PPF, FD/RD, GST, HLV & Tax`,
  },
  {
    id: 'min-sip',
    target: 500,
    prefix: '₹',
    label: 'Typical Min. SIP',
    detail: 'Scheme-dependent starting point for systematic investing',
  },
  {
    id: 'process',
    target: 4,
    padZero: true,
    label: 'Step Process',
    detail: 'Discuss, Estimate, Execute & Periodic Review',
  },
];

export const TrustStrip: React.FC = () => {
  const { openModal } = useAmfiModal();

  return (
    <section
      aria-label="Regulatory credentials and platform metrics"
      className="border-y border-navy/10 dark:border-gold/15 bg-bg-dark-2/85"
    >
      <div className="max-w-6xl mx-auto px-6 py-9 space-y-7">
        {/* Verified Credential Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TRUST_BADGES.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="group rounded-2xl border border-navy/12 dark:border-gold/18 bg-surface-card hover:border-emerald-brand/45 dark:hover:border-gold/45 p-5 flex items-start gap-3.5 transition-all shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 dark:bg-gold/12 border border-emerald-brand/25 dark:border-gold/25 flex items-center justify-center shrink-0 text-emerald-brand dark:text-gold transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.14em] font-bold text-emerald-brand dark:text-gold">
                    {badge.eyebrow}
                  </p>
                  <p className="text-sm font-semibold text-navy dark:text-white mt-0.5">
                    {badge.title}
                  </p>
                  {badge.opensAmfiModal ? (
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <button
                        type="button"
                        onClick={() => openModal('registry')}
                        className="text-xs text-emerald-brand dark:text-gold hover:underline transition-colors inline-flex items-center gap-1 font-semibold cursor-pointer"
                      >
                        <span>{badge.actionLabel}</span>
                      </button>
                      {badge.to && (
                        <>
                          <span aria-hidden="true" className="text-xs text-muted-foreground/50">
                            &middot;
                          </span>
                          <Link
                            to={badge.to}
                            className="text-xs text-muted-foreground hover:text-emerald-brand dark:hover:text-gold transition-colors font-medium"
                          >
                            Disclosures
                          </Link>
                        </>
                      )}
                    </div>
                  ) : badge.to ? (
                    <Link
                      to={badge.to}
                      className="text-xs text-muted-foreground hover:text-emerald-brand dark:hover:text-gold transition-colors mt-1.5 inline-flex items-center gap-1 font-medium"
                    >
                      <span>{badge.actionLabel}</span>
                    </Link>
                  ) : (
                    <a
                      href={badge.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted-foreground hover:text-emerald-brand dark:hover:text-gold transition-colors mt-1.5 inline-flex items-center gap-1 font-medium"
                    >
                      <span>{badge.actionLabel}</span>
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Verified Platform Counters */}
        <div className="pt-6 border-t border-navy/10 dark:border-gold/15 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PLATFORM_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.42,
                delay: 0.1 + idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -2 }}
              className="group rounded-xl border border-navy/10 dark:border-gold/15 bg-surface-card hover:border-emerald-brand/40 dark:hover:border-gold/40 p-4 transition-colors"
            >
              <div className="font-serif text-2xl sm:text-3xl font-black text-navy dark:text-gold leading-none mb-1.5">
                <AnimatedCounter
                  target={stat.target}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  padZero={stat.padZero}
                />
              </div>
              <p className="text-xs sm:text-sm font-bold text-navy dark:text-white">
                {stat.label}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
