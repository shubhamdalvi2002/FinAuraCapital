import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Info,
  MessageCircle,
  PhoneCall,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  SITE_CONFIG,
  ServiceAvailabilityStatus,
  buildWhatsAppUrl,
} from '../config/site';
import {
  SERVICE_CATALOG,
  SERVICE_VERTICALS,
  ServiceVertical,
  ServiceVerticalSlug,
  getServicesByVertical,
  getVerticalBySlug,
  searchServices,
} from '../data/servicesData';
import { VerticalIcon } from './VerticalIcon';
import { CategoryTabs } from './services/CategoryTabs';
import { FinancialToolsSection } from './services/FinancialToolsSection';
import { PopularServicesSection } from './services/PopularServicesSection';
import { QuickAccessGrid } from './services/QuickAccessGrid';
import { ServiceCard, getVerticalIconSurface } from './services/ServiceCard';
import {
  APPLE_EASE,
  AnimatedCounter,
  AnimatedSection,
  PremiumButton,
  PremiumCard,
  PremiumPageLayout,
  RevealText,
} from './premium';

const STATUS_FILTER_OPTIONS: Array<{
  value: ServiceAvailabilityStatus | 'all';
  label: string;
}> = [
  { value: 'all', label: 'All Scopes' },
  { value: 'Partner Assistance — Verified', label: 'Investment · Verified' },
  { value: 'Educational Information', label: 'Learning · Guides' },
  { value: 'Coming Soon', label: 'Coming Soon' },
];

interface ServicesProps {
  activeVerticalSlug?: ServiceVerticalSlug;
}

export const Services: React.FC<ServicesProps> = ({ activeVerticalSlug }) => {
  const navigate = useNavigate();
  const [selectedView, setSelectedView] = useState<'all' | ServiceVerticalSlug>(
    activeVerticalSlug ?? 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ServiceAvailabilityStatus | 'all'>('all');
  const [checklistOpen, setChecklistOpen] = useState(false);

  useEffect(() => {
    setSelectedView(activeVerticalSlug ?? 'all');
    setChecklistOpen(false);
  }, [activeVerticalSlug]);

  const handleSelectView = (view: 'all' | ServiceVerticalSlug) => {
    setSelectedView(view);
    setChecklistOpen(false);
    navigate(view === 'all' ? '/services' : `/services/${view}`);
  };

  const activeVertical: ServiceVertical | undefined =
    selectedView === 'all' ? undefined : getVerticalBySlug(selectedView);

  const activeAuthMeta = activeVertical
    ? SITE_CONFIG.serviceAuthorizations[
        activeVertical.slug === 'taxation-gst-accounting'
          ? 'taxation'
          : activeVertical.slug
      ]
    : undefined;

  const isFiltering = searchQuery.trim() !== '' || statusFilter !== 'all';

  const matchingServices = useMemo(
    () =>
      searchServices({
        query: searchQuery,
        verticalSlug: selectedView,
        status: statusFilter,
      }),
    [searchQuery, selectedView, statusFilter]
  );

  const verifiedCount = useMemo(
    () => SERVICE_CATALOG.filter((s) => s.authorization.verified).length,
    []
  );

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
  };

  return (
    <PremiumPageLayout id="services" as="section" tone="secondary">
      {/* Crisp Editorial Header Band */}
      <div className="w-full bg-[#FFFFFF] dark:bg-[#0B0B0D] border-b border-[#E5E7EB] dark:border-white/10 pt-8 sm:pt-12 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6]"
          >
            <Link
              to="/"
              className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors font-medium"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            {activeVertical ? (
              <>
                <Link
                  to="/services"
                  className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors font-medium"
                >
                  Services
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                <span className="text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold" aria-current="page">
                  {activeVertical.name}
                </span>
              </>
            ) : (
              <span className="text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold" aria-current="page">
                Services
              </span>
            )}
          </nav>

          {/* Title & Short Intro */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
                <span className="text-[#059669] dark:text-[#34D399] font-semibold uppercase tracking-[0.14em]">
                  FinAura Explore
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>
                  <AnimatedCounter value={SERVICE_VERTICALS.length} /> Verticals
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>
                  <AnimatedCounter value={SERVICE_CATALOG.length} /> Services &amp; Guides
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>AMFI {SITE_CONFIG.amfiArn}</span>
              </div>
              <RevealText
                as="h1"
                masked
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#1D1D1F] dark:text-[#F5F5F7]"
              >
                Explore Financial Services
              </RevealText>
              <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                Regular Plan mutual fund distribution via NJ Wealth ({SITE_CONFIG.amfiArn}) alongside structured educational guides across Insurance, Banking, Loans, Tax/GST &amp; Accounts, and PF/EPFO.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs shrink-0 pb-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#059669]/25 bg-[#059669]/8 text-[#047857] dark:border-[#34D399]/30 dark:bg-[#059669]/15 dark:text-[#34D399] font-semibold tabular-nums">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  <AnimatedCounter value={verifiedCount} /> Investment
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#8A6A16] dark:border-[#D4AF37]/35 dark:bg-[#D4AF37]/12 dark:text-[#E8C97A] font-semibold tabular-nums">
                <span>
                  <AnimatedCounter value={SERVICE_CATALOG.length - verifiedCount} /> Learning
                </span>
              </span>
            </div>
          </div>

          {/* Universal Search & Availability Filter Bar */}
          <div className="bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 rounded-2xl p-2.5 sm:p-3 flex flex-col lg:flex-row lg:items-center gap-2.5">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-[#6E6E73] dark:text-[#A1A1A6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search financial services"
                placeholder="Search any service (e.g. Mutual Funds, SIP, Health Insurance, Home Loan, ITR, GST, UAN)..."
                className="w-full bg-[#FFFFFF] dark:bg-[#1C1C1E] border border-[#E5E7EB] dark:border-white/10 focus:border-[#059669] dark:focus:border-[#34D399] rounded-xl pl-10 pr-9 py-2.5 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#6E6E73] dark:placeholder:text-[#A1A1A6]/80 outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F] dark:hover:text-white p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {STATUS_FILTER_OPTIONS.map((opt) => {
                const active = statusFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setStatusFilter(opt.value)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#059669] ${
                      active
                        ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white dark:bg-[#059669] dark:border-[#059669]'
                        : 'bg-[#FFFFFF] dark:bg-[#1C1C1E] border-[#E5E7EB] dark:border-white/10 text-[#6E6E73] dark:text-[#A1A1A6] hover:border-[#059669]/45 hover:text-[#1D1D1F] dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}

              {isFiltering && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-2.5 py-2 text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Horizontally Scrollable Category Tabs */}
          <CategoryTabs selectedView={selectedView} onSelect={handleSelectView} />
        </div>
      </div>

      {/* Main Dynamic Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <AnimatePresence mode="wait">
          {isFiltering ? (
            <motion.div
              key="filtered-results"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
                  Showing{' '}
                  <strong className="font-bold text-[#059669] dark:text-[#34D399]">
                    {matchingServices.length}
                  </strong>{' '}
                  of {activeVertical ? getServicesByVertical(activeVertical.slug).length : SERVICE_CATALOG.length}{' '}
                  service{matchingServices.length === 1 ? '' : 's'}
                  {searchQuery.trim() ? (
                    <span className="text-[#6E6E73] dark:text-[#A1A1A6]">
                      {' '}
                      for &ldquo;{searchQuery.trim()}&rdquo;
                    </span>
                  ) : null}
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>

              {matchingServices.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {matchingServices.map((item, idx) => {
                    const parent = getVerticalBySlug(item.verticalSlug);
                    return (
                      <ServiceCard
                        key={item.id}
                        item={item}
                        verticalLabel={parent?.name}
                        index={idx}
                      />
                    );
                  })}
                </div>
              ) : (
                <PremiumCard className="p-10 sm:p-14 text-center space-y-3">
                  <p className="text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    No matching services found
                  </p>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] max-w-md mx-auto">
                    Try searching a broader term like SIP, Health, FD, Home Loan, ITR, GST, or UAN, or reset your filters to view all {SERVICE_CATALOG.length} entries.
                  </p>
                  <div className="pt-2">
                    <PremiumButton variant="primary" onClick={clearFilters}>
                      Show All {SERVICE_CATALOG.length} Services
                    </PremiumButton>
                  </div>
                </PremiumCard>
              )}

              <FinancialToolsSection />
            </motion.div>
          ) : !activeVertical ? (
            <motion.div
              key="all-overview"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: APPLE_EASE }}
              className="space-y-14"
            >
              {/* Quick Service Access Grid */}
              <AnimatedSection>
                <QuickAccessGrid />
              </AnimatedSection>

              {/* Popular Services Section */}
              <AnimatedSection delay={0.04}>
                <PopularServicesSection />
              </AnimatedSection>

              {/* Six Editorial Category Sections */}
              <div className="space-y-8">
                {SERVICE_VERTICALS.map((vertical) => {
                  const items = getServicesByVertical(vertical.slug);
                  const authKey =
                    vertical.slug === 'taxation-gst-accounting'
                      ? 'taxation'
                      : vertical.slug;
                  const authMeta = SITE_CONFIG.serviceAuthorizations[authKey];
                  const isInvestments = vertical.slug === 'investments';

                  return (
                    <AnimatedSection key={vertical.slug}>
                      <section
                        id={`vertical-${vertical.slug}`}
                        aria-labelledby={`heading-${vertical.slug}`}
                        className={`rounded-3xl border p-6 sm:p-8 space-y-6 ${
                          isInvestments
                            ? 'bg-[#FFFFFF] dark:bg-[#1C1C1E] border-[#059669]/30 dark:border-[#059669]/35'
                            : 'bg-[#FFFFFF] dark:bg-[#1C1C1E] border-[#E5E7EB] dark:border-white/10'
                        }`}
                      >
                        {/* Section Header */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#E5E7EB] dark:border-white/10 pb-5">
                          <div className="flex items-start gap-4 max-w-3xl">
                            <div
                              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${getVerticalIconSurface(
                                vertical.slug
                              )}`}
                            >
                              <VerticalIcon slug={vertical.slug} className="w-5 h-5" />
                            </div>
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <h2
                                  id={`heading-${vertical.slug}`}
                                  className="text-xl sm:text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight"
                                >
                                  {vertical.name}
                                </h2>
                                <span className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums">
                                  {items.length} services
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                                {vertical.tagline}
                              </p>
                              <p
                                className={`text-[11px] font-semibold pt-0.5 ${
                                  authMeta.verified
                                    ? 'text-[#059669] dark:text-[#34D399]'
                                    : 'text-[#8A6A16] dark:text-[#E8C97A]'
                                }`}
                              >
                                {authMeta.scopeLabel}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            {vertical.hasNjWealthActions && (
                              <a
                                href={SITE_CONFIG.investNowUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} · Regular Plans)`}
                                className="inline-flex items-center gap-1.5 bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors whitespace-nowrap"
                              >
                                <span>Start Investing</span>
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => handleSelectView(vertical.slug)}
                              className="inline-flex items-center gap-1.5 border border-[#E5E7EB] dark:border-white/15 bg-[#F5F5F7] dark:bg-[#161618] hover:border-[#059669]/50 text-[#1D1D1F] dark:text-[#F5F5F7] text-xs font-semibold px-4 py-2.5 rounded-full transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <span>Explore Section</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        {/* Services Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                          {items.map((svc, idx) => (
                            <ServiceCard key={svc.id} item={svc} index={idx} />
                          ))}
                        </div>
                      </section>
                    </AnimatedSection>
                  );
                })}
              </div>

              {/* Financial Tools Integration */}
              <AnimatedSection>
                <FinancialToolsSection />
              </AnimatedSection>

              {/* Regulatory Footer Note */}
              <PremiumCard className="p-5 sm:p-6 flex items-start gap-3 text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                <Info
                  className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Regulatory Disclosure:
                  </strong>{' '}
                  {SITE_CONFIG.regulatoryDisclosures.sebiAmfiMandatoryWarning}{' '}
                  {SITE_CONFIG.regulatoryDisclosures.notSebiRia}
                </p>
              </PremiumCard>
            </motion.div>
          ) : (
            /* Single Vertical Dedicated View */
            <motion.div
              key={activeVertical.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: APPLE_EASE }}
              className="space-y-8"
            >
              {/* Vertical Overview Card */}
              <PremiumCard className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="flex items-start gap-4 max-w-3xl">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${getVerticalIconSurface(
                        activeVertical.slug
                      )}`}
                    >
                      <VerticalIcon slug={activeVertical.slug} className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
                          Vertical {activeVertical.number}
                        </span>
                        <span aria-hidden="true" className="text-[#E5E7EB] dark:text-white/20">
                          &middot;
                        </span>
                        <span
                          className={`font-semibold ${
                            activeAuthMeta?.verified
                              ? 'text-[#059669] dark:text-[#34D399]'
                              : 'text-[#8A6A16] dark:text-[#E8C97A]'
                          }`}
                        >
                          {activeVertical.badge}
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
                        {activeVertical.name}
                      </h2>
                      <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                        {activeVertical.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    {activeVertical.hasNjWealthActions && (
                      <a
                        href={SITE_CONFIG.investNowUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} · Regular Plans)`}
                        className="inline-flex items-center gap-1.5 bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
                      >
                        <span>Start Investing</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <Link
                      to={`/contact?service=${encodeURIComponent(activeVertical.contactServiceValue)}`}
                      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap ${
                        activeVertical.hasNjWealthActions
                          ? 'border border-[#E5E7EB] dark:border-white/15 bg-[#F5F5F7] dark:bg-[#161618] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/50'
                          : 'bg-[#059669] hover:bg-[#047857] text-white'
                      }`}
                    >
                      <span>Enquire</span>
                    </Link>
                    <a
                      href={buildWhatsAppUrl(activeVertical.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#059669]/30 bg-[#059669]/8 hover:bg-[#059669]/15 text-[#047857] dark:text-[#34D399] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Scope Notice */}
                {activeAuthMeta && (
                  <div
                    className={`rounded-2xl border p-4 flex items-start gap-3 text-xs leading-relaxed ${
                      activeAuthMeta.verified
                        ? 'border-[#059669]/25 bg-[#059669]/6 text-[#1D1D1F] dark:text-[#F5F5F7]'
                        : 'border-[#D4AF37]/35 bg-[#D4AF37]/8 text-[#1D1D1F] dark:text-[#F5F5F7]'
                    }`}
                  >
                    <Info
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        activeAuthMeta.verified
                          ? 'text-[#059669] dark:text-[#34D399]'
                          : 'text-[#9A7418] dark:text-[#D4AF37]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="font-semibold">
                        {activeAuthMeta.scopeLabel}{' '}
                        <span className="font-normal text-[#6E6E73] dark:text-[#A1A1A6]">
                          &middot; {activeAuthMeta.registrationLabel}
                        </span>
                      </p>
                      <p className="text-[#6E6E73] dark:text-[#A1A1A6]">{activeAuthMeta.notice}</p>
                    </div>
                  </div>
                )}

                {/* Related Calculators + Collapsible Readiness Checklist */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#E5E7EB] dark:border-white/10">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
                      Calculators:
                    </span>
                    {activeVertical.relatedCalculators.map((calc) => (
                      <Link
                        key={calc.tab}
                        to={`/calculators/${calc.tab}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/50 hover:text-[#059669] dark:hover:text-[#34D399] font-medium transition-colors whitespace-nowrap"
                      >
                        <Calculator className="w-3 h-3" aria-hidden="true" />
                        <span>{calc.label}</span>
                      </Link>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setChecklistOpen((prev) => !prev)}
                    aria-expanded={checklistOpen}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                  >
                    <span>{activeVertical.checklistTitle}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        checklistOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {checklistOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: APPLE_EASE }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
                    >
                      {activeVertical.checklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/8 text-xs text-[#1D1D1F] dark:text-[#F5F5F7] leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </PremiumCard>

              {/* Active Vertical Services Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
                    All {activeVertical.name} ({getServicesByVertical(activeVertical.slug).length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleSelectView('all')}
                    className="text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline cursor-pointer"
                  >
                    View all 6 verticals
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {getServicesByVertical(activeVertical.slug).map((svc, idx) => (
                    <ServiceCard key={svc.id} item={svc} index={idx} />
                  ))}
                </div>
              </div>

              {/* Support Desk Strip */}
              <PremiumCard className="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Need clarity on {activeVertical.name}?
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                    Reach {SITE_CONFIG.founderName} (AMFI {SITE_CONFIG.amfiArn}) for mutual fund distribution queries or general educational literacy. Never share OTPs, PINs, or passwords.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1.5 bg-[#1D1D1F] hover:bg-[#0F172A] dark:bg-[#059669] dark:hover:bg-[#047857] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Call {SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <Link
                    to={`/contact?service=${encodeURIComponent(activeVertical.contactServiceValue)}`}
                    className="inline-flex items-center gap-1.5 border border-[#E5E7EB] dark:border-white/15 text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/50 text-xs font-semibold px-4 py-2.5 rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>Send Enquiry</span>
                  </Link>
                </div>
              </PremiumCard>

              <FinancialToolsSection />

              <PremiumCard className="p-5 flex items-start gap-3 text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Regulatory &amp; Scope Disclosure:
                  </strong>{' '}
                  {activeVertical.disclosure}
                </p>
              </PremiumCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PremiumPageLayout>
  );
};
