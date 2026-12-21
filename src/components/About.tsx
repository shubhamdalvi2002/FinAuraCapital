import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  ChevronRight,
  ExternalLink,
  Globe,
  Lightbulb,
  Mail,
  Quote,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { FinauraLogo } from './FinauraLogo';
import { SITE_CONFIG } from '../config/site';
import { useAmfiModal } from '../context/AmfiModalContext';
import {
  AnimatedSection,
  BentoGrid,
  EditorialSection,
  ImageReveal,
  PremiumCard,
  PremiumPageLayout,
  RevealText,
  ScrollStorySection,
  StickyShowcase,
} from './premium';

const CORE_PRINCIPLES = [
  {
    id: '01',
    title: 'Disciplined Process',
    desc: 'Systematic SIP/STP execution tailored to goals rather than short-term market noise.',
  },
  {
    id: '02',
    title: 'Clarity Over Complexity',
    desc: 'Plain-language explanations of risks, waiting periods, exit loads, and horizons.',
  },
  {
    id: '03',
    title: 'Long-Term Focus',
    desc: 'Patient compounding and goal-aligned asset allocation rather than chasing short-term yield.',
  },
] as const;

export const About: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);
  const { openModal } = useAmfiModal();

  return (
    <PremiumPageLayout id="about" as="div" tone="primary">
      {/* Editorial Hero */}
      <EditorialSection
        tone="primary"
        className="pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[#E5E7EB] dark:border-white/10"
      >
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-8"
        >
          <Link to="/" className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]" aria-current="page">
            About
          </span>
        </nav>

        <div className="max-w-4xl space-y-5">
          <RevealText
            as="p"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34D399]"
          >
            Founder&apos;s Perspective &middot; {SITE_CONFIG.brandName}
          </RevealText>
          <RevealText
            as="h1"
            masked
            delay={0.05}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F] dark:text-[#F5F5F7] [text-wrap:balance]"
          >
            Making Wealth Creation{' '}
            <span className="text-[#059669] dark:text-[#34D399]">Simple &amp; Accessible</span>
          </RevealText>
          <RevealText
            as="p"
            delay={0.1}
            className="text-base sm:text-xl text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed max-w-2xl"
          >
            Financial freedom is built through disciplined saving, clear risk awareness, and matching investment options to real-life timelines. FinAura Capital simplifies mutual fund investing and financial education for everyday investors.
          </RevealText>
        </div>
      </EditorialSection>

      {/* Asymmetric Sticky Founder Story */}
      <EditorialSection tone="secondary" className="border-b border-[#E5E7EB] dark:border-white/10">
        <StickyShowcase
          lead={
            <ImageReveal>
              <PremiumCard className="p-6 sm:p-8 flex flex-col items-center text-center gap-6">
                <div className="relative w-full max-w-[280px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#E5E7EB] dark:border-white/12 bg-[#F5F5F7] dark:bg-[#161618] flex items-center justify-center">
                  {!imgFailed ? (
                    <img
                      src={SITE_CONFIG.founderImagePath}
                      alt={`${SITE_CONFIG.founderName}, Founder of ${SITE_CONFIG.brandName}`}
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F5F5F7] dark:bg-[#161618]">
                      <div className="w-24 h-24 rounded-full border border-[#D4AF37]/50 bg-[#FFFFFF] dark:bg-[#1C1C1E] flex items-center justify-center mb-4">
                        <span className="font-serif text-3xl font-bold text-[#0F172A] dark:text-[#D4AF37]">
                          SD
                        </span>
                      </div>
                      <p className="font-serif text-lg font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {SITE_CONFIG.founderFullName}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#059669] dark:text-[#D4AF37] font-semibold mt-1">
                        NISM Series V-A Certified
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2 max-w-xs">
                  <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {SITE_CONFIG.founderName}
                  </h2>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#059669] dark:text-[#D4AF37]">
                    Founder, {SITE_CONFIG.brandName}
                  </p>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed pt-1">
                    AMFI Registered Mutual Fund Distributor dedicated to helping investors navigate Regular Plan mutual fund execution and financial literacy with clarity.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2.5 w-full pt-1">
                  <a
                    href={SITE_CONFIG.founderPortfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold border border-[#E5E7EB] dark:border-white/15 bg-[#FFFFFF] dark:bg-[#0B0B0D] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/60 hover:text-[#059669] dark:hover:text-[#34D399] transition-colors whitespace-nowrap"
                  >
                    <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Portfolio</span>
                  </a>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold bg-[#059669] hover:bg-[#047857] text-white transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </div>
              </PremiumCard>
            </ImageReveal>
          }
        >
          <div className="space-y-12">
            {/* Editorial Pull Quote */}
            <AnimatedSection>
              <div className="space-y-5">
                <Quote className="w-9 h-9 text-[#D4AF37]/70" aria-hidden="true" />
                <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[34px] leading-[1.35] text-[#1D1D1F] dark:text-[#F5F5F7] italic tracking-[-0.01em]">
                  &ldquo;Building FinAura Capital isn&apos;t just about managing numbers; it&apos;s about empowering every individual with the clarity to navigate their financial future with confidence.&rdquo;
                </blockquote>
                <p className="text-sm font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
                  &mdash; {SITE_CONFIG.founderName}, {SITE_CONFIG.amfiArn}
                </p>
              </div>
            </AnimatedSection>

            {/* Mission & Goal Asymmetric Grid */}
            <BentoGrid columns={2}>
              <AnimatedSection delay={0.04}>
                <PremiumCard spotlight interactive className="h-full p-7 sm:p-8 space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#059669]/10 dark:bg-[#059669]/15 flex items-center justify-center text-[#059669] dark:text-[#34D399]">
                    <Target className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    The Mission
                  </h3>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                    Promote financial literacy and provide transparent Regular Plan mutual fund distribution supported by illustrative calculators.
                  </p>
                </PremiumCard>
              </AnimatedSection>

              <AnimatedSection delay={0.08}>
                <PremiumCard spotlight interactive className="h-full p-7 sm:p-8 space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/12 dark:bg-[#D4AF37]/15 flex items-center justify-center text-[#9A7418] dark:text-[#D4AF37]">
                    <Lightbulb className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Our Goal
                  </h3>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                    Deliver a responsive, privacy-first digital experience where transparency, risk awareness, and regulatory clarity come first.
                  </p>
                </PremiumCard>
              </AnimatedSection>
            </BentoGrid>

            {/* Core Principles Storytelling */}
            <ScrollStorySection>
              <PremiumCard className="p-7 sm:p-10 space-y-7">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E5E7EB] dark:border-white/10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E73] dark:text-[#A1A1A6] mb-1">
                      Philosophy
                    </p>
                    <h3 className="text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                      Core Principles
                    </h3>
                  </div>
                  <FinauraLogo variant="icon" className="h-8 w-8 shrink-0" />
                </div>

                <div className="divide-y divide-[#E5E7EB] dark:divide-white/10">
                  {CORE_PRINCIPLES.map((belief, idx) => (
                    <AnimatedSection key={belief.id} delay={idx * 0.05} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex items-start gap-5">
                        <span className="font-mono text-xs font-bold text-[#059669] dark:text-[#D4AF37] tabular-nums pt-1 shrink-0">
                          {belief.id}
                        </span>
                        <div className="space-y-1">
                          <h4 className="text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                            {belief.title}
                          </h4>
                          <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                            {belief.desc}
                          </p>
                        </div>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </PremiumCard>
            </ScrollStorySection>
          </div>
        </StickyShowcase>
      </EditorialSection>

      {/* Verified Credentials & Commitment */}
      <EditorialSection tone="primary">
        <div className="max-w-3xl mb-10 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#059669] dark:text-[#34D399]">
            Transparency &amp; Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
            Verified registration, clearly distinguished
          </h2>
          <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
            AMFI Mutual Fund Distributor registration and NISM Series V-A certification are separate credentials. FinAura Capital is NOT a SEBI Registered Investment Adviser.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <AnimatedSection className="lg:col-span-7">
            <PremiumCard spotlight className="h-full p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-[#059669] dark:text-[#34D399]">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-[0.16em]">
                      Verified Credentials
                    </span>
                  </div>
                  <a
                    href={SITE_CONFIG.nismCertificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline whitespace-nowrap"
                  >
                    <span>View NISM Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    NISM Series V-A &middot; {SITE_CONFIG.amfiArn}
                  </h3>
                  <p className="mt-2 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                    AMFI Registered Mutual Fund Distributor (Regular Plans via NJ Wealth) &mdash; NOT a SEBI Registered Investment Adviser. NISM certification and AMFI ARN are separate credentials.
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E5E7EB] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
                  <span>AMFI No: {SITE_CONFIG.amfiArn}</span>
                  <span>NJ Partner Code: {SITE_CONFIG.njPartnerCode}</span>
                </div>
                <button
                  type="button"
                  onClick={() => openModal('registry')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#D4AF37] hover:underline cursor-pointer whitespace-nowrap self-start sm:self-auto"
                >
                  <span>Verify ARN-353581 Validity &amp; EUIN</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </PremiumCard>
          </AnimatedSection>

          <AnimatedSection delay={0.07} className="lg:col-span-5">
            <PremiumCard
              tone="subtle"
              className="h-full p-7 sm:p-9 flex flex-col justify-between gap-6 border-[#D4AF37]/30 dark:border-[#D4AF37]/25"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[#9A7418] dark:text-[#D4AF37]">
                  <Award className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em]">
                    Our Commitment
                  </span>
                </div>
                <p className="font-serif text-xl sm:text-2xl text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug italic">
                  &ldquo;Smart Investing, Disciplined Learning, and Long-Term Wealth.&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-[#E5E7EB] dark:border-white/10">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-[#1D1D1F] hover:bg-[#0F172A] dark:bg-[#F5F5F7] dark:hover:bg-white text-white dark:text-[#1D1D1F] transition-colors whitespace-nowrap"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/calculators"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border border-[#E5E7EB] dark:border-white/15 bg-[#FFFFFF] dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/50 transition-colors whitespace-nowrap"
                >
                  <span>Open Calculators</span>
                </Link>
              </div>
            </PremiumCard>
          </AnimatedSection>
        </div>
      </EditorialSection>
    </PremiumPageLayout>
  );
};
