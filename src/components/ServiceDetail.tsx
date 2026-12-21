import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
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
import {
  AnimatedSection,
  PremiumAccordion,
  PremiumCard,
  PremiumPageLayout,
  RevealText,
  ScrollStorySection,
} from './premium';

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
    <PremiumPageLayout as="article" tone="secondary" showProgressBar>
      {/* Editorial Header Band */}
      <div className="w-full bg-[#FFFFFF] dark:bg-[#0B0B0D] border-b border-[#E5E7EB] dark:border-white/10 pt-8 sm:pt-12 pb-10 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6E6E73] dark:text-[#A1A1A6]"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <Link
                to="/"
                className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors font-medium"
              >
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              <Link
                to="/services"
                className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors font-medium"
              >
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              <Link
                to={`/services/${vertical.slug}`}
                className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors font-medium"
              >
                {vertical.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              <span className="text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold" aria-current="page">
                {service.name}
              </span>
            </div>

            <Link
              to={`/services/${vertical.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to {vertical.shortName}</span>
            </Link>
          </nav>

          {/* Service Hero */}
          <div className="flex items-start gap-4 sm:gap-5 max-w-4xl">
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 ${getVerticalIconSurface(
                service.verticalSlug
              )}`}
            >
              <ServiceIcon name={service.iconName} className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
                  {vertical.name}
                </span>
                <ServiceTypeBadge item={service} />
              </div>

              <RevealText
                as="h1"
                masked
                className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F] dark:text-[#F5F5F7]"
              >
                {service.name}
              </RevealText>

              <p className="text-sm sm:text-lg text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                {service.shortDescription}
              </p>
            </div>
          </div>

          {/* Scope & Authorization Status Bar */}
          <div
            className={`p-4 sm:p-5 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed ${
              isVerified
                ? 'border-[#059669]/25 bg-[#059669]/6 text-[#1D1D1F] dark:text-[#F5F5F7]'
                : 'border-[#D4AF37]/35 bg-[#D4AF37]/8 text-[#1D1D1F] dark:text-[#F5F5F7]'
            }`}
          >
            <Info
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                isVerified
                  ? 'text-[#059669] dark:text-[#34D399]'
                  : 'text-[#9A7418] dark:text-[#D4AF37]'
              }`}
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-semibold">
                {service.authorization.status} &mdash; {service.authorization.providerScope}
              </p>
              <p className="text-[#6E6E73] dark:text-[#A1A1A6]">{service.disclosure}</p>
              {service.authorization.pendingOwnerAction && (
                <p className="text-[#8A6A16] dark:text-[#E8C97A] font-medium">
                  Verification Note: {service.authorization.pendingOwnerAction}
                </p>
              )}
            </div>
          </div>

          {/* Sensitive Credential Warning */}
          {service.requiresSensitiveCredentialWarning && (
            <div className="p-4 rounded-2xl border border-red-500/30 bg-red-500/6 flex items-start gap-3 text-xs leading-relaxed text-[#7F1D1D] dark:text-[#FECACA]">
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
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {service.supportsNjPortal && (
              <a
                href={SITE_CONFIG.investNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} · Regular Plans)`}
                className="inline-flex items-center gap-2 bg-[#059669] hover:bg-[#047857] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
              >
                <span>Start Investing (NJ Portal)</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            <Link
              to={`/contact?service=${encodeURIComponent(service.enquiryValue)}`}
              className={`inline-flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-full transition-colors whitespace-nowrap ${
                service.supportsNjPortal
                  ? 'border border-[#E5E7EB] dark:border-white/15 bg-[#F5F5F7] dark:bg-[#161618] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/50'
                  : 'bg-[#059669] hover:bg-[#047857] text-white'
              }`}
            >
              <span>Enquire About This Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#059669]/30 bg-[#059669]/8 hover:bg-[#059669]/15 text-[#047857] dark:text-[#34D399] font-semibold text-sm px-4 py-2.5 rounded-full transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 border border-[#E5E7EB] dark:border-white/15 text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white font-semibold text-sm px-4 py-2.5 rounded-full transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>Call Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content + Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Primary Column */}
          <div className="lg:col-span-8 space-y-6 min-w-0">
            {/* Overview */}
            <AnimatedSection id="overview" className="scroll-mt-24">
              <PremiumCard className="p-6 sm:p-8 space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
                  Service Overview
                </h2>
                <p className="text-sm sm:text-[15.5px] text-[#6E6E73] dark:text-[#A1A1A6] leading-[1.72]">
                  {service.overview}
                </p>
              </PremiumCard>
            </AnimatedSection>

            {/* Features & Benefits */}
            <AnimatedSection id="features" className="scroll-mt-24">
              <PremiumCard className="p-6 sm:p-8 space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
                  Features &amp; Benefits
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/8 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </PremiumCard>
            </AnimatedSection>

            {/* Who May Benefit & Eligibility */}
            <AnimatedSection id="eligibility" className="scroll-mt-24">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <PremiumCard className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center gap-2 text-[#1D1D1F] dark:text-[#F5F5F7]">
                    <Users className="w-4 h-4 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                    <h2 className="text-base font-bold">Who May Benefit</h2>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                    {service.whoMayBenefit.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#059669] dark:text-[#34D399] font-bold" aria-hidden="true">
                          &bull;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </PremiumCard>

                <PremiumCard className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center gap-2 text-[#1D1D1F] dark:text-[#F5F5F7]">
                    <ListChecks className="w-4 h-4 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                    <h2 className="text-base font-bold">Eligibility Considerations</h2>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                    {service.eligibilityConsiderations.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#059669] dark:text-[#34D399] font-bold" aria-hidden="true">
                          &bull;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </PremiumCard>
              </div>
            </AnimatedSection>

            {/* Required Documents */}
            <AnimatedSection id="documents" className="scroll-mt-24">
              <PremiumCard className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                  <h2 className="text-lg sm:text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
                    Required Documents &amp; Inputs
                  </h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.requiredDocuments.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/8 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </PremiumCard>
            </AnimatedSection>

            {/* Process & Steps */}
            <ScrollStorySection id="process" className="scroll-mt-24">
              <PremiumCard className="p-6 sm:p-8 space-y-5">
                <h2 className="text-lg sm:text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
                  Process &amp; Steps
                </h2>
                <ol className="divide-y divide-[#E5E7EB] dark:divide-white/10">
                  {service.processSteps.map((step, index) => (
                    <li
                      key={step}
                      className="py-4 first:pt-0 last:pb-0 flex items-start gap-4 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#1D1D1F] dark:bg-[#059669] text-white text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-[#1D1D1F] dark:text-[#F5F5F7]">{step}</span>
                    </li>
                  ))}
                </ol>
              </PremiumCard>
            </ScrollStorySection>

            {/* Key Exclusions & Risks */}
            <AnimatedSection id="risks">
              <PremiumCard className="p-6 sm:p-8 space-y-4 border-[#D4AF37]/35 dark:border-[#D4AF37]/30">
                <div className="flex items-center gap-2 text-[#8A6A16] dark:text-[#E8C97A]">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h2 className="text-base font-bold">
                    Key Exclusions, Risks &amp; Scope Boundaries
                  </h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                  {service.exclusionsOrRisks.map((risk) => (
                    <li
                      key={risk}
                      className="p-4 rounded-2xl bg-[#D4AF37]/6 border border-[#D4AF37]/20 flex items-start gap-2.5"
                    >
                      <span className="text-[#9A7418] dark:text-[#D4AF37] font-bold" aria-hidden="true">
                        !
                      </span>
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </PremiumCard>
            </AnimatedSection>

            {/* FAQs */}
            {service.faqs.length > 0 && (
              <AnimatedSection id="faqs" className="scroll-mt-24">
                <PremiumCard className="p-6 sm:p-8 space-y-3">
                  <h2 className="text-lg sm:text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
                    Frequently Asked Questions
                  </h2>
                  <div className="border-t border-[#E5E7EB] dark:border-white/10">
                    {service.faqs.map((faq, idx) => (
                      <PremiumAccordion
                        key={faq.question}
                        title={faq.question}
                        isOpen={openFaqIndex === idx}
                        onToggle={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                      >
                        {faq.answer}
                      </PremiumAccordion>
                    ))}
                  </div>
                </PremiumCard>
              </AnimatedSection>
            )}
          </div>

          {/* Sticky Right Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* Assistance Box */}
            <PremiumCard className="p-6 space-y-4">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399]">
                  Enquiry &amp; Assistance
                </p>
                <h2 className="text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Speak with FinAura Capital
                </h2>
                <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                  Reach {SITE_CONFIG.founderName} (AMFI {SITE_CONFIG.amfiArn}) for Regular Plan mutual fund distribution or general educational clarity.
                </p>
              </div>
              <div className="space-y-2.5">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.enquiryValue)}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1D1D1F] hover:bg-[#0F172A] dark:bg-[#059669] dark:hover:bg-[#047857] text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full transition-colors"
                >
                  <span>Request Assistance</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#059669]/30 bg-[#059669]/8 hover:bg-[#059669]/15 text-[#047857] dark:text-[#34D399] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </PremiumCard>

            {/* Related Calculators */}
            {service.relatedCalculators.length > 0 && (
              <PremiumCard className="p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                  <h2 className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Related Calculators
                  </h2>
                </div>
                <div className="space-y-2">
                  {service.relatedCalculators.map((calc) => (
                    <Link
                      key={`${calc.tab}-${calc.label}`}
                      to={`/calculators/${calc.tab}`}
                      className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/8 hover:border-[#059669]/50 text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                    >
                      <span>{calc.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </PremiumCard>
            )}

            {/* Related Educational Articles (Knowledge Centre) */}
            {relatedArticles.length > 0 && (
              <PremiumCard className="p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <h2 className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Related Educational Articles
                  </h2>
                </div>
                <div className="space-y-2">
                  {relatedArticles.map((article) => (
                    <Link
                      key={article.id}
                      to={`/knowledge/${article.categorySlug}/${article.slug}`}
                      className="block p-3.5 rounded-xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/8 hover:border-[#D4AF37]/55 transition-colors space-y-1"
                    >
                      <span className="block text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                        {article.title}
                      </span>
                      <span className="block text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">
                        {article.readingTimeMinutes} min read &middot; {article.difficulty}
                      </span>
                    </Link>
                  ))}
                </div>
              </PremiumCard>
            )}

            {/* Official Portals */}
            {service.officialResources && service.officialResources.length > 0 && (
              <PremiumCard className="p-6 space-y-3">
                <h2 className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Official Portals
                </h2>
                <ul className="space-y-2">
                  {service.officialResources.map((res) => (
                    <li key={res.url}>
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline"
                      >
                        <span>{res.label}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </PremiumCard>
            )}
          </aside>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="space-y-4 pt-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
                Related Services
              </h2>
              <Link
                to="/services"
                className="text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline"
              >
                Explore all services
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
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

        {/* Regulatory Disclosure Footer */}
        <PremiumCard as="aside" className="p-5 sm:p-6 flex items-start gap-3 text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
          <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Regulatory &amp; Scope Disclosure:
            </strong>{' '}
            {service.disclosure}
          </p>
        </PremiumCard>
      </div>
    </PremiumPageLayout>
  );
};
