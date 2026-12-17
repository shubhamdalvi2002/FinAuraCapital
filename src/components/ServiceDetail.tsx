import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  HelpCircle,
  Info,
  ListChecks,
  MessageCircle,
  PhoneCall,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import {
  FinancialServiceItem,
  ServiceVertical,
  getServiceById,
} from '../data/servicesData';
import {
  ServiceIcon,
  getAvailabilityBadgeClasses,
  getVerticalAccentClasses,
} from './VerticalIcon';

interface ServiceDetailProps {
  vertical: ServiceVertical;
  service: FinancialServiceItem;
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({ vertical, service }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const relatedServices = service.relatedServiceIds
    .map((id) => getServiceById(id))
    .filter((item): item is FinancialServiceItem => Boolean(item));

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    service.whatsappText
  )}`;

  const isVerifiedMf = service.authorization.verified;

  return (
    <article className="py-16 md:py-20 px-6 max-w-6xl mx-auto space-y-10">
      {/* 1. Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-gold-dim dark:hover:text-gold transition-colors font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
        <Link to="/services" className="hover:text-gold-dim dark:hover:text-gold transition-colors font-medium">
          Services
        </Link>
        <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
        <Link
          to={`/services/${vertical.slug}`}
          className="hover:text-gold-dim dark:hover:text-gold transition-colors font-medium"
        >
          {vertical.name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
        <span className="text-navy dark:text-white font-semibold" aria-current="page">
          {service.name}
        </span>
      </nav>

      {/* 2. Hero Header + Availability Badge + Primary Action Bar */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="bg-surface-card border border-gold/25 rounded-[28px] p-7 md:p-10 shadow-xl space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 ${getVerticalAccentClasses(
                service.verticalSlug
              )}`}
            >
              <ServiceIcon name={service.iconName} className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] font-bold text-gold-dim dark:text-gold">
                  {vertical.number} &middot; {vertical.name}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${getAvailabilityBadgeClasses(
                    service.authorization.status
                  )}`}
                >
                  {service.authorization.badgeLabel}
                </span>
              </div>

              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy dark:text-white leading-tight">
                {service.name}
              </h1>
              <p className="text-sm md:text-base text-muted-foreground max-w-3xl leading-relaxed">
                {service.shortDescription}
              </p>
            </div>
          </div>

          <Link
            to={`/services/${vertical.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:underline shrink-0 self-start"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {vertical.shortName}</span>
          </Link>
        </div>

        {/* Scope & Authorization Status Banner */}
        <div
          className={`p-4 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed ${
            isVerifiedMf
              ? 'bg-emerald-500/5 border-emerald-500/25 text-stone-800 dark:text-stone-200'
              : 'bg-amber-500/10 border-amber-500/30 text-stone-900 dark:text-stone-100'
          }`}
        >
          <Info
            className={`w-4 h-4 shrink-0 mt-0.5 ${
              isVerifiedMf
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-amber-600 dark:text-amber-400'
            }`}
          />
          <div className="space-y-1">
            <div className="font-bold uppercase tracking-wider text-[11px]">
              Service Scope: {service.authorization.status} &mdash; {service.authorization.providerScope}
            </div>
            <p className="text-muted-foreground">{service.disclosure}</p>
            {service.authorization.pendingOwnerAction && (
              <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                Verification Note: {service.authorization.pendingOwnerAction}
              </p>
            )}
          </div>
        </div>

        {/* Security Warning Banner for Sensitive Portals (EPFO / Income Tax / GST) */}
        {service.requiresSensitiveCredentialWarning && (
          <div className="p-4 rounded-2xl border border-red-500/30 bg-red-500/5 flex items-start gap-3 text-xs text-stone-800 dark:text-stone-200 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <div>
              <strong className="uppercase tracking-wider text-[11px] text-red-700 dark:text-red-400">
                Strict Credential Privacy Rule:
              </strong>{' '}
              {SITE_CONFIG.regulatoryDisclosures.neverShareCredentials}
            </div>
          </div>
        )}

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {service.supportsNjPortal && (
            <a
              href={SITE_CONFIG.investNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`}
              className="inline-flex items-center gap-2 bg-gold text-stone-950 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-gold-light transition-colors"
            >
              <span>Start Investing (NJ Portal)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          <Link
            to={`/contact?service=${encodeURIComponent(service.enquiryValue)}`}
            className={`inline-flex items-center gap-2 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors ${
              service.supportsNjPortal
                ? 'border border-gold/35 text-navy dark:text-white hover:border-gold'
                : 'bg-gold text-stone-950 hover:bg-gold-light'
            }`}
          >
            <span>Enquire About This Service</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-emerald-500/35 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Enquiry</span>
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 border border-gold/25 text-muted-foreground hover:text-stone-900 dark:hover:text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Call Desk</span>
          </a>
        </div>
      </motion.header>

      {/* 3. Service Overview & 4. Key Features */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-7 space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-gold-dim dark:text-gold font-bold">
            Service Overview
          </div>
          <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
            Understanding {service.name}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{service.overview}</p>
        </div>

        <div className="lg:col-span-5 bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-7 space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-gold-dim dark:text-gold font-bold">
            Key Features &amp; Mechanics
          </div>
          <ul className="space-y-3 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
            {service.keyFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Who May Benefit & 6. Eligibility Considerations */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-7 space-y-4">
          <div className="flex items-center gap-2 text-gold-dim dark:text-gold">
            <Users className="w-4 h-4" />
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] font-bold">
              Who May Benefit
            </h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {service.whoMayBenefit.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="text-gold-dim dark:text-gold font-bold" aria-hidden="true">
                  &bull;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-7 space-y-4">
          <div className="flex items-center gap-2 text-gold-dim dark:text-gold">
            <ListChecks className="w-4 h-4" />
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] font-bold">
              Eligibility &amp; Readiness Considerations
            </h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {service.eligibilityConsiderations.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="text-gold-dim dark:text-gold font-bold" aria-hidden="true">
                  &bull;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Typical Document Checklist & 8. Step-by-Step Process */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-7 space-y-4">
          <div className="flex items-center gap-2 text-gold-dim dark:text-gold">
            <FileText className="w-4 h-4" />
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] font-bold">
              Typical Documents &amp; Inputs
            </h2>
          </div>
          <ul className="space-y-3">
            {service.requiredDocuments.map((doc) => (
              <li
                key={doc}
                className="p-3.5 rounded-2xl bg-surface-elevated border border-gold/10 text-xs text-stone-800 dark:text-stone-200 leading-relaxed flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-7 space-y-5">
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-gold-dim dark:text-gold font-bold">
              Workflow Overview
            </div>
            <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
              Step-by-Step Process
            </h2>
          </div>

          <ol className="space-y-3.5">
            {service.processSteps.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-surface-elevated border border-gold/10 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed"
              >
                <span className="w-6 h-6 rounded-full bg-gold/15 border border-gold/30 text-gold-dim dark:text-gold font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          {service.officialResources && service.officialResources.length > 0 && (
            <div className="pt-3 border-t border-navy/12 dark:border-gold/18 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-bold uppercase tracking-wider text-muted-foreground text-[11px]">
                Official Portals:
              </span>
              {service.officialResources.map((res) => (
                <a
                  key={res.url}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-gold/25 bg-surface-elevated text-gold-dim dark:text-gold font-semibold hover:border-gold transition-colors"
                >
                  <span>{res.label}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Exclusions, Risks & Regulatory Limitations */}
      <section className="bg-surface-card border border-amber-500/25 rounded-3xl p-7 space-y-3">
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <h2 className="text-xs font-mono uppercase tracking-[0.14em] font-bold">
            Key Exclusions, Risks &amp; Scope Boundaries
          </h2>
        </div>
        <ul className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {service.exclusionsOrRisks.map((risk) => (
            <li
              key={risk}
              className="p-3.5 rounded-2xl bg-surface-elevated border border-amber-500/15 flex items-start gap-2.5"
            >
              <span className="text-amber-600 dark:text-amber-400 font-bold" aria-hidden="true">
                !
              </span>
              <span>{risk}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 9. Related Financial Calculators */}
      {service.relatedCalculators.length > 0 && (
        <section className="bg-surface-card border border-gold/20 rounded-3xl p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-gold-dim dark:text-gold font-bold mb-1">
              Interactive Mathematical Estimators
            </div>
            <h2 className="font-serif text-xl font-bold text-navy dark:text-white">
              Related Financial Calculators
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {service.relatedCalculators.map((calc) => (
              <Link
                key={`${calc.tab}-${calc.label}`}
                to={`/calculators/${calc.tab}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-navy/20 dark:border-gold/30 bg-surface-elevated text-xs font-bold uppercase tracking-wider text-navy dark:text-gold hover:bg-emerald-brand hover:border-emerald-brand hover:text-white transition-colors whitespace-nowrap"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>{calc.label}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 10. Frequently Asked Questions */}
      {service.faqs.length > 0 && (
        <section className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-7 space-y-4">
          <div className="flex items-center gap-2 text-gold-dim dark:text-gold">
            <HelpCircle className="w-4 h-4" />
            <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2.5">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-navy/12 dark:border-gold/18 bg-surface-elevated overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-gold/5 transition-colors"
                  >
                    <span className="text-sm font-semibold text-navy dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-gold-dim dark:text-gold shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-gold/10 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 11. Related Services */}
      {relatedServices.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
              Related Financial Services &amp; Guides
            </h2>
            <Link
              to="/services"
              className="text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:underline"
            >
              Browse Full Catalogue
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                to={`/services/${rel.verticalSlug}/${rel.slug}`}
                className="group bg-surface-card border border-navy/12 dark:border-gold/18 hover:border-gold/45 rounded-2xl p-5 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gold-dim dark:text-gold font-bold">
                      {rel.verticalSlug.replace(/-/g, ' ')}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider ${getAvailabilityBadgeClasses(
                        rel.authorization.status
                      )}`}
                    >
                      {rel.authorization.status}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-navy dark:text-white group-hover:text-gold-dim dark:group-hover:text-gold transition-colors">
                    {rel.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {rel.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-gold-dim dark:text-gold">
                  <span>Open Service Guide</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 13. Service-Specific Regulatory Disclosure Footer */}
      <footer className="p-5 rounded-2xl bg-surface-elevated border border-navy/12 dark:border-gold/18 flex items-start gap-3 text-xs text-muted-foreground leading-relaxed">
        <Info className="w-4 h-4 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
        <p>
          <strong className="text-navy dark:text-white">Regulatory &amp; Scope Disclosure:</strong>{' '}
          {service.disclosure}
        </p>
      </footer>
    </article>
  );
};
