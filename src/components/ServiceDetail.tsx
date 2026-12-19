import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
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
  getVerticalBySlug,
} from '../data/servicesData';
import { KNOWLEDGE_ARTICLES } from '../data/knowledge/articles';
import { ServiceIcon } from './VerticalIcon';
import {
  ServiceCard,
  ServiceTypeBadge,
  getVerticalIconSurface,
} from './services/ServiceCard';

interface ServiceDetailProps {
  vertical: ServiceVertical;
  service: FinancialServiceItem;
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({ vertical, service }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaqIndex(0);
  }, [service.id]);

  const relatedServices = useMemo(
    () =>
      service.relatedServiceIds
        .map((id) => getServiceById(id))
        .filter((item): item is FinancialServiceItem => Boolean(item)),
    [service.relatedServiceIds]
  );

  const relatedArticles = useMemo(
    () =>
      KNOWLEDGE_ARTICLES.filter((article) =>
        article.relatedServiceIds.includes(service.id)
      ).slice(0, 4),
    [service.id]
  );

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    service.whatsappText
  )}`;

  const isVerified = service.authorization.verified;

  return (
    <article className="finaura-explore w-full bg-[#F7F8FA] dark:bg-[#0A0D14] text-[#0F2342] dark:text-[#F8FAFC] -mt-20 pt-24 sm:pt-28 pb-16 -mb-8 min-h-[calc(100vh-72px)] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* 1. Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#94A3B8]"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <Link
              to="/"
              className="hover:text-[#008A68] dark:hover:text-[#00B386] transition-colors font-medium"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <Link
              to="/services"
              className="hover:text-[#008A68] dark:hover:text-[#00B386] transition-colors font-medium"
            >
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <Link
              to={`/services/${vertical.slug}`}
              className="hover:text-[#008A68] dark:hover:text-[#00B386] transition-colors font-medium"
            >
              {vertical.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <span className="text-[#0F2342] dark:text-[#F8FAFC] font-semibold" aria-current="page">
              {service.name}
            </span>
          </div>

          <Link
            to={`/services/${vertical.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008A68] dark:text-[#00B386] hover:underline whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to {vertical.shortName}</span>
          </Link>
        </nav>

        {/* 2. Header Card */}
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
            <div className="flex items-start gap-4 max-w-3xl">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${getVerticalIconSurface(
                  service.verticalSlug
                )}`}
              >
                <ServiceIcon name={service.iconName} className="w-6 h-6" />
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    {vertical.name}
                  </span>
                  <ServiceTypeBadge item={service} />
                </div>

                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2342] dark:text-[#F8FAFC] leading-tight">
                  {service.name}
                </h1>

                <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>
            </div>
          </div>

          {/* Scope & Authorization Status Bar */}
          <div
            className={`p-4 rounded-xl border flex items-start gap-3 text-xs leading-relaxed ${
              isVerified
                ? 'border-[#008A68]/25 bg-[#008A68]/6 text-[#0F2342] dark:text-[#E2E8F0]'
                : 'border-[#C9A84C]/35 bg-[#C9A84C]/8 text-[#0F2342] dark:text-[#E2E8F0]'
            }`}
          >
            <Info
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                isVerified
                  ? 'text-[#008A68] dark:text-[#34D399]'
                  : 'text-[#8A6F30] dark:text-[#E8C97A]'
              }`}
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-semibold">
                {service.authorization.status} &mdash; {service.authorization.providerScope}
              </p>
              <p className="text-[#475569] dark:text-[#94A3B8]">{service.disclosure}</p>
              {service.authorization.pendingOwnerAction && (
                <p className="text-[#7A6124] dark:text-[#E8C97A] font-medium">
                  Verification Note: {service.authorization.pendingOwnerAction}
                </p>
              )}
            </div>
          </div>

          {/* Sensitive Credential Warning */}
          {service.requiresSensitiveCredentialWarning && (
            <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/6 flex items-start gap-3 text-xs leading-relaxed text-[#7F1D1D] dark:text-[#FECACA]">
              <ShieldAlert
                className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                <strong className="font-semibold">Credential Privacy Rule:</strong>{' '}
                {SITE_CONFIG.regulatoryDisclosures.neverShareCredentials}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {service.supportsNjPortal && (
              <a
                href={SITE_CONFIG.investNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} · Regular Plans)`}
                className="inline-flex items-center gap-2 bg-[#008A68] hover:bg-[#007356] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
              >
                <span>Start Investing (NJ Portal)</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            <Link
              to={`/contact?service=${encodeURIComponent(service.enquiryValue)}`}
              className={`inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap ${
                service.supportsNjPortal
                  ? 'border border-[#E2E8F0] dark:border-white/15 bg-[#F7F8FA] dark:bg-[#0A0D14] text-[#0F2342] dark:text-[#F8FAFC] hover:border-[#008A68]/50'
                  : 'bg-[#008A68] hover:bg-[#007356] text-white'
              }`}
            >
              <span>Enquire About This Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#008A68]/30 bg-[#008A68]/8 hover:bg-[#008A68]/15 text-[#007356] dark:text-[#34D399] font-semibold text-sm px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 border border-[#E2E8F0] dark:border-white/15 text-[#475569] dark:text-[#CBD5E1] hover:text-[#0F2342] dark:hover:text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Call Desk</span>
            </a>
          </div>
        </motion.header>

        {/* 3. Main Content + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Primary Column */}
          <div className="lg:col-span-8 space-y-6 min-w-0">
            {/* Overview */}
            <section
              id="overview"
              className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 space-y-3 scroll-mt-24"
            >
              <h2 className="text-lg font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                Service Overview
              </h2>
              <p className="text-sm sm:text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                {service.overview}
              </p>
            </section>

            {/* Features & Benefits */}
            <section
              id="features"
              className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 space-y-4 scroll-mt-24"
            >
              <h2 className="text-lg font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                Features &amp; Benefits
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0A0D14] border border-[#E2E8F0] dark:border-white/8 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#008A68] dark:text-[#00B386] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Who May Benefit & Eligibility */}
            <section
              id="eligibility"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 scroll-mt-24"
            >
              <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 space-y-3.5">
                <div className="flex items-center gap-2 text-[#0F2342] dark:text-[#F8FAFC]">
                  <Users className="w-4 h-4 text-[#008A68] dark:text-[#00B386]" aria-hidden="true" />
                  <h2 className="text-base font-bold">Who May Benefit</h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {service.whoMayBenefit.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#008A68] dark:text-[#00B386] font-bold" aria-hidden="true">
                        &bull;
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 space-y-3.5">
                <div className="flex items-center gap-2 text-[#0F2342] dark:text-[#F8FAFC]">
                  <ListChecks className="w-4 h-4 text-[#008A68] dark:text-[#00B386]" aria-hidden="true" />
                  <h2 className="text-base font-bold">Eligibility Considerations</h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {service.eligibilityConsiderations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#008A68] dark:text-[#00B386] font-bold" aria-hidden="true">
                        &bull;
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Required Documents */}
            <section
              id="documents"
              className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 space-y-4 scroll-mt-24"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#008A68] dark:text-[#00B386]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                  Required Documents &amp; Inputs
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.requiredDocuments.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0A0D14] border border-[#E2E8F0] dark:border-white/8 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#008A68] dark:text-[#00B386] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Process & Steps */}
            <section
              id="process"
              className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 space-y-4 scroll-mt-24"
            >
              <h2 className="text-lg font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                Process &amp; Steps
              </h2>
              <ol className="space-y-3">
                {service.processSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0A0D14] border border-[#E2E8F0] dark:border-white/8 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#0F2342] dark:bg-[#008A68] text-white text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Key Exclusions & Risks */}
            <section
              id="risks"
              className="bg-white dark:bg-[#111622] border border-[#C9A84C]/35 rounded-2xl p-6 space-y-3.5"
            >
              <div className="flex items-center gap-2 text-[#7A6124] dark:text-[#E8C97A]">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h2 className="text-base font-bold">
                  Key Exclusions, Risks &amp; Scope Boundaries
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                {service.exclusionsOrRisks.map((risk) => (
                  <li
                    key={risk}
                    className="p-3.5 rounded-xl bg-[#C9A84C]/6 border border-[#C9A84C]/20 flex items-start gap-2.5"
                  >
                    <span className="text-[#8A6F30] dark:text-[#E8C97A] font-bold" aria-hidden="true">
                      !
                    </span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* FAQs */}
            {service.faqs.length > 0 && (
              <section
                id="faqs"
                className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 space-y-4 scroll-mt-24"
              >
                <h2 className="text-lg font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                  Frequently Asked Questions
                </h2>
                <div className="divide-y divide-[#E2E8F0] dark:divide-white/10 border-t border-b border-[#E2E8F0] dark:border-white/10">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:text-[#008A68] dark:hover:text-[#00B386] transition-colors"
                        >
                          <span className="text-sm font-semibold text-[#0F2342] dark:text-[#F8FAFC]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.15 }}
                              className="pb-4 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed"
                            >
                              {faq.answer}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Right Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* Assistance Box */}
            <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-5 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#008A68] dark:text-[#00B386]">
                  Enquiry &amp; Assistance
                </p>
                <h2 className="text-base font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                  Speak with FinAura Capital
                </h2>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  Reach {SITE_CONFIG.founderName} (AMFI {SITE_CONFIG.amfiArn}) for Regular Plan mutual fund distribution or general educational clarity.
                </p>
              </div>
              <div className="space-y-2">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.enquiryValue)}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0F2342] hover:bg-[#16315B] dark:bg-[#008A68] dark:hover:bg-[#00B386] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>Request Assistance</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#008A68]/30 bg-[#008A68]/8 hover:bg-[#008A68]/15 text-[#007356] dark:text-[#34D399] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Related Calculators */}
            {service.relatedCalculators.length > 0 && (
              <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-[#008A68] dark:text-[#00B386]" aria-hidden="true" />
                  <h2 className="text-sm font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                    Related Calculators
                  </h2>
                </div>
                <div className="space-y-2">
                  {service.relatedCalculators.map((calc) => (
                    <Link
                      key={`${calc.tab}-${calc.label}`}
                      to={`/calculators/${calc.tab}`}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0A0D14] border border-[#E2E8F0] dark:border-white/8 hover:border-[#008A68]/50 text-xs font-semibold text-[#0F2342] dark:text-[#E2E8F0] hover:text-[#008A68] dark:hover:text-[#00B386] transition-colors"
                    >
                      <span>{calc.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Related Educational Articles (Knowledge Centre) */}
            {relatedArticles.length > 0 && (
              <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#C9A84C]" aria-hidden="true" />
                  <h2 className="text-sm font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                    Related Educational Articles
                  </h2>
                </div>
                <div className="space-y-2">
                  {relatedArticles.map((article) => (
                    <Link
                      key={article.id}
                      to={`/knowledge/${article.categorySlug}/${article.slug}`}
                      className="block p-3 rounded-xl bg-[#F7F8FA] dark:bg-[#0A0D14] border border-[#E2E8F0] dark:border-white/8 hover:border-[#C9A84C]/55 transition-colors space-y-1"
                    >
                      <span className="block text-xs font-semibold text-[#0F2342] dark:text-[#F8FAFC] leading-snug">
                        {article.title}
                      </span>
                      <span className="block text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                        {article.readingTimeMinutes} min read &middot; {article.difficulty}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Official Portals */}
            {service.officialResources && service.officialResources.length > 0 && (
              <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-5 space-y-3">
                <h2 className="text-sm font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                  Official Portals
                </h2>
                <ul className="space-y-2">
                  {service.officialResources.map((res) => (
                    <li key={res.url}>
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008A68] dark:text-[#00B386] hover:underline"
                      >
                        <span>{res.label}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* 4. Related Services */}
        {relatedServices.length > 0 && (
          <section className="space-y-4 pt-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                Related Services
              </h2>
              <Link
                to="/services"
                className="text-xs font-semibold text-[#008A68] dark:text-[#00B386] hover:underline"
              >
                Explore all services
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedServices.map((rel, idx) => (
                <ServiceCard
                  key={rel.id}
                  item={rel}
                  verticalLabel={getVerticalBySlug(rel.verticalSlug)?.name}
                  index={idx}
                />
              ))}
            </div>
          </section>
        )}

        {/* 5. Regulatory Disclosure Footer */}
        <footer className="rounded-2xl border border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#111622] p-5 flex items-start gap-3 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
          <Info className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#0F2342] dark:text-[#F8FAFC]">
              Regulatory &amp; Scope Disclosure:
            </strong>{' '}
            {service.disclosure}
          </p>
        </footer>
      </div>
    </article>
  );
};
