import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Quote, Target, Award, Lightbulb, ShieldCheck, Globe, Mail } from 'lucide-react';
import { FinauraLogo } from './FinauraLogo';
import { SITE_CONFIG } from '../config/site';
import { useAmfiModal } from '../context/AmfiModalContext';

export const About: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);
  const { openModal } = useAmfiModal();

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Founder Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-28"
          >
            <div className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-[32px] p-8 shadow-xl flex flex-col gap-6 items-center">
              <div className="relative w-full max-w-xs aspect-[4/5] rounded-2xl overflow-hidden border border-gold/30 bg-surface-elevated flex items-center justify-center">
                {!imgFailed ? (
                  <img
                    src={SITE_CONFIG.founderImagePath}
                    alt={`${SITE_CONFIG.founderName}, Founder of ${SITE_CONFIG.brandName}`}
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-navy/10 via-surface-elevated to-emerald-brand/10 dark:from-gold/15 dark:to-navy-light/30">
                    <div className="w-24 h-24 rounded-full border-2 border-gold/45 bg-navy/10 dark:bg-gold/10 flex items-center justify-center mb-4">
                      <span className="font-serif text-3xl font-black text-navy dark:text-gold">SD</span>
                    </div>
                    <p className="font-serif text-lg font-bold text-navy dark:text-white">
                      {SITE_CONFIG.founderFullName}
                    </p>
                    <p className="text-[11px] uppercase tracking-widest text-emerald-brand dark:text-gold font-semibold mt-1">
                      NISM Series V-A Certified
                    </p>
                  </div>
                )}
              </div>

              <div className="text-center w-full flex flex-col items-center">
                <h1 className="font-serif text-2xl font-bold text-navy dark:text-white mb-1">
                  {SITE_CONFIG.founderName}
                </h1>
                <p className="text-xs uppercase tracking-widest text-emerald-brand dark:text-gold font-bold mb-4">
                  Founder, {SITE_CONFIG.brandName}
                </p>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-xs">
                  AMFI Registered Mutual Fund Distributor dedicated to helping investors navigate Regular Plan mutual fund execution and financial literacy with clarity.
                </p>

                <div className="flex gap-3 justify-center w-full">
                  <a
                    href={SITE_CONFIG.founderPortfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-5 rounded-xl bg-navy/6 dark:bg-gold/10 border border-navy/15 dark:border-gold/25 text-navy dark:text-gold hover:bg-navy hover:text-white dark:hover:bg-gold dark:hover:text-stone-950 transition-colors text-xs flex items-center gap-1.5 font-semibold"
                  >
                    <Globe size={14} />
                    <span>Portfolio</span>
                  </a>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="py-2.5 px-5 rounded-xl bg-emerald-brand/10 border border-emerald-brand/25 text-emerald-brand dark:text-emerald-bright hover:bg-emerald-brand hover:text-white transition-colors text-xs flex items-center gap-1.5 font-semibold"
                  >
                    <Mail size={14} />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col gap-10"
          >
            <div>
              <div className="text-[0.72rem] tracking-[0.2em] uppercase text-emerald-brand dark:text-gold font-bold mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-emerald-brand/60 dark:bg-gold/60" />
                <span>Founder&apos;s Perspective</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-[1.15] text-navy dark:text-white">
                Making Wealth Creation{' '}
                <span className="text-emerald-brand dark:text-gold italic">Simple &amp; Accessible</span>
              </h2>
              <div className="relative mt-6">
                <Quote className="text-gold/35 w-10 h-10 mb-2" />
                <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed mb-5 italic">
                  &ldquo;Building FinAura Capital isn&apos;t just about managing numbers; it&apos;s about empowering every individual with the clarity to navigate their financial future with confidence.&rdquo;
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                Financial freedom is built through disciplined saving, clear risk awareness, and matching investment options to real-life timelines. FinAura Capital simplifies mutual fund investing and financial education for everyday investors.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-emerald-brand/10 flex items-center justify-center border border-emerald-brand/25 mb-4">
                  <Target className="text-emerald-brand dark:text-emerald-bright w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-bold text-navy dark:text-white mb-2">The Mission</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Promote financial literacy and provide transparent Regular Plan mutual fund distribution supported by illustrative calculators.
                </p>
              </div>

              <div className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-gold/12 flex items-center justify-center border border-gold/25 mb-4">
                  <Lightbulb className="text-gold-dim dark:text-gold w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-bold text-navy dark:text-white mb-2">Our Goal</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Deliver a responsive, privacy-first digital experience where transparency, risk awareness, and regulatory clarity come first.
                </p>
              </div>
            </div>

            <div className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-[32px] p-6 md:p-10 shadow-xl">
              <div className="flex items-center justify-between mb-6 border-b border-navy/10 dark:border-gold/15 pb-4">
                <h3 className="font-serif text-2xl font-bold text-navy dark:text-white">Core Principles</h3>
                <FinauraLogo variant="icon" className="h-7 w-7" />
              </div>

              <div className="grid gap-3.5">
                {[
                  { id: '01', title: 'Disciplined Process', desc: 'Systematic SIP/STP execution tailored to goals rather than short-term market noise.' },
                  { id: '02', title: 'Clarity Over Complexity', desc: 'Plain-language explanations of risks, waiting periods, exit loads, and horizons.' },
                  { id: '03', title: 'Long-Term Focus', desc: 'Patient compounding and goal-aligned asset allocation rather than chasing short-term yield.' },
                ].map((belief) => (
                  <div key={belief.id} className="flex gap-4 p-4 rounded-xl bg-surface-elevated border border-navy/8 dark:border-gold/12">
                    <span className="font-mono text-xs font-bold text-emerald-brand dark:text-gold shrink-0 bg-emerald-brand/10 dark:bg-gold/10 w-8 h-8 rounded-full flex items-center justify-center border border-emerald-brand/25 dark:border-gold/25 tabular-nums">
                      {belief.id}
                    </span>
                    <div>
                      <h4 className="text-navy dark:text-white font-semibold text-sm mb-1">{belief.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{belief.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-5 mt-8 pt-6 border-t border-navy/10 dark:border-gold/15">
                <div className="p-5 bg-emerald-brand/6 dark:bg-emerald-brand/8 border border-emerald-brand/25 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-emerald-brand dark:text-emerald-bright mb-2.5">
                      <ShieldCheck className="w-5 h-5 shrink-0" />
                      <span className="font-bold text-xs uppercase tracking-widest">Verified Credentials</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-sm text-navy dark:text-white font-semibold">NISM Series V-A</span>
                      <a
                        href={SITE_CONFIG.nismCertificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] bg-emerald-brand/15 text-emerald-brand dark:text-emerald-bright px-2.5 py-0.5 rounded border border-emerald-brand/30 hover:bg-emerald-brand hover:text-white transition-colors font-semibold whitespace-nowrap"
                      >
                        View Certificate
                      </a>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      AMFI Registered Mutual Fund Distributor (Regular Plans via NJ Wealth) &mdash; NOT a SEBI Registered Investment Adviser. NISM certification and AMFI ARN are separate credentials.
                    </p>
                  </div>
                  <div className="pt-2 border-t border-emerald-brand/20 text-[11px] font-mono font-bold text-navy dark:text-gold space-y-1 tabular-nums">
                    <div>AMFI No: {SITE_CONFIG.amfiArn}</div>
                    <div>NJ Partner Code: {SITE_CONFIG.njPartnerCode}</div>
                    <div className="pt-1 flex flex-wrap items-center gap-2 font-sans">
                      <button
                        type="button"
                        onClick={() => openModal('registry')}
                        className="text-xs font-semibold text-emerald-brand dark:text-gold hover:underline cursor-pointer"
                      >
                        Verify ARN-353581 Validity &amp; EUIN
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-gold/8 border border-gold/25 rounded-2xl flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-gold-dim dark:text-gold mb-2.5">
                    <Award className="w-5 h-5 shrink-0" />
                    <span className="font-bold text-xs uppercase tracking-widest">Our Commitment</span>
                  </div>
                  <p className="text-sm text-navy dark:text-slate-200 leading-relaxed italic">
                    &ldquo;Smart Investing, Disciplined Learning, and Long-Term Wealth.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
