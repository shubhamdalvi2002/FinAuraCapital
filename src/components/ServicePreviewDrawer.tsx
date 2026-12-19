import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  ExternalLink,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { FinancialServiceItem, getVerticalBySlug } from '../data/servicesData';
import { getCalculatorEntry } from '../lib/calculatorRegistry';

interface ServicePreviewDrawerProps {
  service: FinancialServiceItem | null;
  displayIndex: string;
  position: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function getScopeTone(service: FinancialServiceItem): {
  type: 'investment' | 'learning';
  label: 'Investment' | 'Learning';
  badgeClass: string;
} {
  if (service.authorization.verified) {
    return {
      type: 'investment',
      label: 'Investment',
      badgeClass: 'border-emerald-400/45 bg-emerald-500/12 text-emerald-300',
    };
  }
  return {
    type: 'learning',
    label: 'Learning',
    badgeClass: 'border-[#C9A84C]/40 bg-[#C9A84C]/12 text-[#E8C97A]',
  };
}

export const ServicePreviewDrawer: React.FC<ServicePreviewDrawerProps> = ({
  service,
  displayIndex,
  position,
  total,
  onClose,
  onPrev,
  onNext,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!service) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isFormElement =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (!isFormElement && total > 1) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          event.preventDefault();
          onNext();
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          event.preventDefault();
          onPrev();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [Boolean(service), onClose, onNext, onPrev, total]);

  const vertical = service ? getVerticalBySlug(service.verticalSlug) : undefined;
  const scope = service ? getScopeTone(service) : null;
  const whatsappHref = service
    ? `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(
        service.whatsappText
      )}`
    : '';

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-[260] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-drawer-title"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Slide-over editorial folio */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full sm:max-w-xl h-full bg-[#0D0D11] text-[#F5F1E8] border-l border-[#C9A84C]/25 flex flex-col shadow-2xl"
          >
            {/* Sticky Top Bar */}
            <div className="px-6 sm:px-8 py-4 border-b border-[#C9A84C]/18 flex items-center justify-between gap-4 shrink-0 bg-[#0D0D11]">
              <div className="flex items-center gap-2 text-xs text-[#A39E93] tabular-nums min-w-0">
                <span className="font-mono text-[#E2C36F]">No. {displayIndex}</span>
                <span aria-hidden="true">&middot;</span>
                <span className="truncate">{vertical?.name ?? service.verticalSlug}</span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={total <= 1}
                  aria-label="Previous service"
                  className="w-9 h-9 flex items-center justify-center text-[#D2CEC5] hover:text-[#E2C36F] hover:bg-[#C9A84C]/10 disabled:opacity-35 transition-colors cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-[#E2C36F]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-mono tabular-nums text-[#A39E93] px-1">
                  {position + 1}/{total}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={total <= 1}
                  aria-label="Next service"
                  className="w-9 h-9 flex items-center justify-center text-[#D2CEC5] hover:text-[#E2C36F] hover:bg-[#C9A84C]/10 disabled:opacity-35 transition-colors cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-[#E2C36F]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="w-px h-5 bg-[#C9A84C]/20 mx-1" aria-hidden="true" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close service preview"
                  className="w-9 h-9 flex items-center justify-center text-[#D2CEC5] hover:text-[#E2C36F] hover:bg-[#C9A84C]/10 transition-colors cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-[#E2C36F]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Preview Body */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-6 sm:px-8 py-7 space-y-8">
              {/* Heading & Scope Line */}
              <div className="space-y-3 border-b border-[#C9A84C]/18 pb-6">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  {scope && (
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] font-medium whitespace-nowrap ${scope.badgeClass}`}
                    >
                      {scope.type === 'investment' ? (
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{scope.label}</span>
                    </span>
                  )}
                  <span className="text-[#A39E93]">{service.authorization.badgeLabel}</span>
                </div>

                <h2
                  id="service-drawer-title"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F1E8] leading-[1.15] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {service.name}
                </h2>

                <p className="text-sm sm:text-[15px] text-[#D2CEC5] leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              {/* Sensitive Credential Notice (EPFO / Tax / GST) */}
              {service.requiresSensitiveCredentialWarning && (
                <div className="py-3.5 px-4 border border-red-500/35 bg-red-950/30 flex items-start gap-3 text-xs leading-relaxed text-[#F5D5D5]">
                  <ShieldAlert className="w-4 h-4 text-red-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <strong className="text-red-200 font-semibold">Credential privacy rule:</strong>{' '}
                    {SITE_CONFIG.regulatoryDisclosures.neverShareCredentials}
                  </p>
                </div>
              )}

              {/* Overview */}
              <section className="space-y-2.5">
                <h3 className="text-xs font-medium tracking-[0.08em] text-[#E2C36F]">
                  Overview
                </h3>
                <p className="text-sm text-[#D2CEC5] leading-relaxed">
                  {service.overview}
                </p>
              </section>

              {/* Key Features */}
              {service.keyFeatures.length > 0 && (
                <section className="space-y-3 border-t border-[#C9A84C]/14 pt-6">
                  <h3 className="text-xs font-medium tracking-[0.08em] text-[#E2C36F]">
                    Key highlights
                  </h3>
                  <ul className="space-y-2.5">
                    {service.keyFeatures.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#E5E1D8] leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Typical Documents */}
              {service.requiredDocuments.length > 0 && (
                <section className="space-y-3 border-t border-[#C9A84C]/14 pt-6">
                  <h3 className="text-xs font-medium tracking-[0.08em] text-[#E2C36F]">
                    Typical documents and inputs
                  </h3>
                  <ol className="divide-y divide-[#C9A84C]/12 border-t border-b border-[#C9A84C]/12">
                    {service.requiredDocuments.slice(0, 5).map((doc, idx) => (
                      <li
                        key={doc}
                        className="py-2.5 flex items-baseline gap-3 text-xs sm:text-sm text-[#D2CEC5] leading-relaxed"
                      >
                        <span className="font-mono text-[11px] tabular-nums text-[#E2C36F] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {/* Related Calculators & Official Portals */}
              {(service.relatedCalculators.some((c) => Boolean(getCalculatorEntry(c.tab))) ||
                (service.officialResources && service.officialResources.length > 0)) && (
                <section className="space-y-4 border-t border-[#C9A84C]/14 pt-6">
                  {service.relatedCalculators.some((c) => Boolean(getCalculatorEntry(c.tab))) && (
                    <div className="space-y-2">
                      <h3 className="text-xs font-medium tracking-[0.08em] text-[#E2C36F]">
                        Related calculators
                      </h3>
                      <div className="flex flex-wrap gap-x-5 gap-y-2">
                        {service.relatedCalculators
                          .filter((calc) => Boolean(getCalculatorEntry(calc.tab)))
                          .map((calc) => (
                            <Link
                              key={`${calc.tab}-${calc.label}`}
                              to={`/calculators/${calc.tab}`}
                              className="inline-flex items-center gap-1.5 text-sm text-[#F5F1E8] hover:text-[#E2C36F] border-b border-[#C9A84C]/30 hover:border-[#E2C36F] pb-0.5 transition-colors whitespace-nowrap"
                            >
                              <Calculator className="w-3.5 h-3.5 text-[#C9A84C]" aria-hidden="true" />
                              <span>{calc.label}</span>
                            </Link>
                          ))}
                      </div>
                    </div>
                  )}

                  {service.officialResources && service.officialResources.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <h3 className="text-xs font-medium tracking-[0.08em] text-[#E2C36F]">
                        Official portals
                      </h3>
                      <div className="flex flex-wrap gap-x-5 gap-y-2">
                        {service.officialResources.map((res) => (
                          <a
                            key={res.url}
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs sm:text-sm text-[#D2CEC5] hover:text-[#E2C36F] underline underline-offset-4 decoration-[#C9A84C]/35 transition-colors"
                          >
                            <span>{res.label}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* Regulatory Scope Note */}
              <section className="border-t border-[#C9A84C]/18 pt-5 space-y-1.5 text-xs text-[#A39E93] leading-relaxed">
                <p className="text-[#D2CEC5] font-medium">
                  Regulatory scope &middot; {service.authorization.providerScope}
                </p>
                <p>{service.disclosure}</p>
                {service.authorization.pendingOwnerAction && (
                  <p className="text-amber-300/90">
                    Verification note: {service.authorization.pendingOwnerAction}
                  </p>
                )}
              </section>
            </div>

            {/* Sticky Action Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-[#C9A84C]/22 bg-[#111116] shrink-0 space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <Link
                  to={`/services/${service.verticalSlug}/${service.slug}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C9A84C] hover:bg-[#E2C36F] text-[#0A0A0D] font-semibold text-sm px-5 py-2.5 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#E2C36F]"
                >
                  <span>Open full guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.enquiryValue)}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#C9A84C]/40 hover:border-[#E2C36F] text-[#F5F1E8] hover:text-[#E2C36F] font-medium text-sm px-5 py-2.5 transition-colors whitespace-nowrap"
                >
                  <span>Enquire</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp enquiry</span>
                </a>

                {service.supportsNjPortal && (
                  <a
                    href={SITE_CONFIG.investNowUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} · Regular Plans)`}
                    className="inline-flex items-center gap-1 text-[#E2C36F] hover:text-[#F5DF98] transition-colors whitespace-nowrap"
                  >
                    <span>Start investing (NJ Portal)</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
