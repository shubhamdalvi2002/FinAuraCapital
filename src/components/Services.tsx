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
    <section
      id="services"
      className="finaura-explore w-full bg-[#F7F8FA] dark:bg-[#0A0D14] text-[#0F2342] dark:text-[#F8FAFC] -mt-20 pt-24 sm:pt-28 pb-16 -mb-8 min-h-[calc(100vh-72px)] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Compact Explore Header */}
        <header className="space-y-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#64748B] dark:text-[#94A3B8]"
          >
            <Link
              to="/"
              className="hover:text-[#008A68] dark:hover:text-[#00B386] transition-colors font-medium"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            {activeVertical ? (
              <>
                <Link
                  to="/services"
                  className="hover:text-[#008A68] dark:hover:text-[#00B386] transition-colors font-medium"
                >
                  Services
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                <span className="text-[#0F2342] dark:text-[#F8FAFC] font-semibold" aria-current="page">
                  {activeVertical.name}
                </span>
              </>
            ) : (
              <span className="text-[#0F2342] dark:text-[#F8FAFC] font-semibold" aria-current="page">
                Services
              </span>
            )}
          </nav>

          {/* Title & Short Intro */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                <span className="text-[#008A68] dark:text-[#00B386] font-semibold">
                  FinAura Explore
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>{SERVICE_VERTICALS.length} Verticals</span>
                <span aria-hidden="true">&middot;</span>
                <span>{SERVICE_CATALOG.length} Services &amp; Guides</span>
                <span aria-hidden="true">&middot;</span>
                <span>AMFI {SITE_CONFIG.amfiArn}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2342] dark:text-[#F8FAFC]">
                Explore Financial Services
              </h1>
              <p className="text-sm sm:text-[15px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Regular Plan mutual fund distribution via NJ Wealth ({SITE_CONFIG.amfiArn}) alongside structured educational guides across Insurance, Banking, Loans, Tax/GST &amp; Accounts, and PF/EPFO.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs shrink-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#008A68]/25 bg-[#008A68]/8 text-[#007356] dark:border-[#00B386]/35 dark:bg-[#00B386]/12 dark:text-[#34D399] font-semibold tabular-nums">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{verifiedCount} Investment</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#C9A84C]/35 bg-[#C9A84C]/10 text-[#7A6124] dark:border-[#C9A84C]/35 dark:bg-[#C9A84C]/12 dark:text-[#E8C97A] font-semibold tabular-nums">
                <span>{SERVICE_CATALOG.length - verifiedCount} Learning</span>
              </span>
            </div>
          </div>

          {/* Universal Search & Availability Filter Bar */}
          <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-3 sm:p-3.5 flex flex-col lg:flex-row lg:items-center gap-3 shadow-[0_1px_2px_rgba(15,35,66,0.04)]">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search financial services"
                placeholder="Search any service (e.g. Mutual Funds, SIP, Health Insurance, Home Loan, ITR, GST, UAN)..."
                className="w-full bg-[#F7F8FA] dark:bg-[#0A0D14] border border-[#E2E8F0] dark:border-white/10 focus:border-[#008A68] dark:focus:border-[#00B386] rounded-xl pl-10 pr-9 py-2.5 text-sm text-[#0F2342] dark:text-[#F8FAFC] placeholder:text-[#64748B] dark:placeholder:text-[#64748B] outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F2342] dark:hover:text-white p-1 cursor-pointer"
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
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008A68] ${
                      active
                        ? 'bg-[#0F2342] border-[#0F2342] text-white dark:bg-[#008A68] dark:border-[#008A68]'
                        : 'bg-[#F7F8FA] dark:bg-[#0A0D14] border-[#E2E8F0] dark:border-white/10 text-[#475569] dark:text-[#94A3B8] hover:border-[#008A68]/50 hover:text-[#0F2342] dark:hover:text-white'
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
                  className="px-2.5 py-2 text-xs font-semibold text-[#008A68] dark:text-[#00B386] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Horizontally Scrollable Category Tabs */}
          <CategoryTabs selectedView={selectedView} onSelect={handleSelectView} />
        </header>

        {/* Main Dynamic Content */}
        <AnimatePresence mode="wait">
          {isFiltering ? (
            <motion.div
              key="filtered-results"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-[#0F2342] dark:text-[#F8FAFC] tabular-nums">
                  Showing{' '}
                  <strong className="font-bold text-[#008A68] dark:text-[#00B386]">
                    {matchingServices.length}
                  </strong>{' '}
                  of {activeVertical ? getServicesByVertical(activeVertical.slug).length : SERVICE_CATALOG.length}{' '}
                  service{matchingServices.length === 1 ? '' : 's'}
                  {searchQuery.trim() ? (
                    <span className="text-[#64748B] dark:text-[#94A3B8]">
                      {' '}
                      for &ldquo;{searchQuery.trim()}&rdquo;
                    </span>
                  ) : null}
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-[#008A68] dark:text-[#00B386] hover:underline cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>

              {matchingServices.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-10 text-center space-y-3">
                  <p className="text-base font-semibold text-[#0F2342] dark:text-[#F8FAFC]">
                    No matching services found
                  </p>
                  <p className="text-sm text-[#475569] dark:text-[#94A3B8] max-w-md mx-auto">
                    Try searching a broader term like SIP, Health, FD, Home Loan, ITR, GST, or UAN, or reset your filters to view all {SERVICE_CATALOG.length} entries.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex items-center gap-2 bg-[#008A68] hover:bg-[#007356] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
                    >
                      Show All {SERVICE_CATALOG.length} Services
                    </button>
                  </div>
                </div>
              )}

              <FinancialToolsSection />
            </motion.div>
          ) : !activeVertical ? (
            <motion.div
              key="all-overview"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="space-y-12"
            >
              {/* Angel One-inspired Quick Service Access Grid */}
              <QuickAccessGrid />

              {/* Popular Services Section (no fake metrics) */}
              <PopularServicesSection />

              {/* Six Compact Premium Category Sections */}
              <div className="space-y-10">
                {SERVICE_VERTICALS.map((vertical) => {
                  const items = getServicesByVertical(vertical.slug);
                  const authKey =
                    vertical.slug === 'taxation-gst-accounting'
                      ? 'taxation'
                      : vertical.slug;
                  const authMeta = SITE_CONFIG.serviceAuthorizations[authKey];
                  const isInvestments = vertical.slug === 'investments';

                  return (
                    <section
                      key={vertical.slug}
                      id={`vertical-${vertical.slug}`}
                      aria-labelledby={`heading-${vertical.slug}`}
                      className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${
                        isInvestments
                          ? 'bg-white dark:bg-[#111622] border-[#008A68]/30 dark:border-[#00B386]/30'
                          : 'bg-white/75 dark:bg-[#111622]/70 border-[#E2E8F0] dark:border-white/10'
                      }`}
                    >
                      {/* Section Header */}
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#E2E8F0] dark:border-white/10 pb-4">
                        <div className="flex items-start gap-3.5 max-w-3xl">
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${getVerticalIconSurface(
                              vertical.slug
                            )}`}
                          >
                            <VerticalIcon slug={vertical.slug} className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2
                                id={`heading-${vertical.slug}`}
                                className="text-xl font-bold text-[#0F2342] dark:text-[#F8FAFC] tracking-tight"
                              >
                                {vertical.name}
                              </h2>
                              <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                                {items.length} services
                              </span>
                            </div>
                            <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                              {vertical.tagline}
                            </p>
                            <p
                              className={`text-[11px] font-medium ${
                                authMeta.verified
                                  ? 'text-[#007356] dark:text-[#34D399]'
                                  : 'text-[#7A6124] dark:text-[#E8C97A]'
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
                              className="inline-flex items-center gap-1.5 bg-[#008A68] hover:bg-[#007356] text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors whitespace-nowrap"
                            >
                              <span>Start Investing</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleSelectView(vertical.slug)}
                            className="inline-flex items-center gap-1.5 border border-[#E2E8F0] dark:border-white/15 bg-[#F7F8FA] dark:bg-[#0A0D14] hover:border-[#008A68]/50 text-[#0F2342] dark:text-[#F8FAFC] text-xs font-semibold px-4 py-2 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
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
                  );
                })}
              </div>

              {/* Financial Tools Integration */}
              <FinancialToolsSection />

              {/* Compact Regulatory Footer Note */}
              <div className="rounded-2xl border border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#111622] p-4 sm:p-5 flex items-start gap-3 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                <Info
                  className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  <strong className="text-[#0F2342] dark:text-[#F8FAFC]">
                    Regulatory Disclosure:
                  </strong>{' '}
                  {SITE_CONFIG.regulatoryDisclosures.sebiAmfiMandatoryWarning}{' '}
                  {SITE_CONFIG.regulatoryDisclosures.notSebiRia}
                </p>
              </div>
            </motion.div>
          ) : (
            /* Single Vertical Dedicated View */
            <motion.div
              key={activeVertical.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Compact Vertical Overview Card */}
              <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 sm:p-7 space-y-5">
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
                        <span className="font-semibold text-[#64748B] dark:text-[#94A3B8]">
                          Vertical {activeVertical.number}
                        </span>
                        <span aria-hidden="true" className="text-[#CBD5E1] dark:text-white/20">
                          &middot;
                        </span>
                        <span
                          className={`font-semibold ${
                            activeAuthMeta?.verified
                              ? 'text-[#008A68] dark:text-[#34D399]'
                              : 'text-[#7A6124] dark:text-[#E8C97A]'
                          }`}
                        >
                          {activeVertical.badge}
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2342] dark:text-[#F8FAFC] tracking-tight">
                        {activeVertical.name}
                      </h2>
                      <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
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
                        className="inline-flex items-center gap-1.5 bg-[#008A68] hover:bg-[#007356] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                      >
                        <span>Start Investing</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <Link
                      to={`/contact?service=${encodeURIComponent(activeVertical.contactServiceValue)}`}
                      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap ${
                        activeVertical.hasNjWealthActions
                          ? 'border border-[#E2E8F0] dark:border-white/15 bg-[#F7F8FA] dark:bg-[#0A0D14] text-[#0F2342] dark:text-[#F8FAFC] hover:border-[#008A68]/50'
                          : 'bg-[#008A68] hover:bg-[#007356] text-white'
                      }`}
                    >
                      <span>Enquire</span>
                    </Link>
                    <a
                      href={buildWhatsAppUrl(activeVertical.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#008A68]/30 bg-[#008A68]/8 hover:bg-[#008A68]/15 text-[#007356] dark:text-[#34D399] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Scope Notice */}
                {activeAuthMeta && (
                  <div
                    className={`rounded-xl border p-4 flex items-start gap-3 text-xs leading-relaxed ${
                      activeAuthMeta.verified
                        ? 'border-[#008A68]/25 bg-[#008A68]/5 text-[#0F2342] dark:text-[#E2E8F0]'
                        : 'border-[#C9A84C]/35 bg-[#C9A84C]/8 text-[#0F2342] dark:text-[#E2E8F0]'
                    }`}
                  >
                    <Info
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        activeAuthMeta.verified
                          ? 'text-[#008A68] dark:text-[#34D399]'
                          : 'text-[#8A6F30] dark:text-[#E8C97A]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="font-semibold">
                        {activeAuthMeta.scopeLabel}{' '}
                        <span className="font-normal text-[#64748B] dark:text-[#94A3B8]">
                          &middot; {activeAuthMeta.registrationLabel}
                        </span>
                      </p>
                      <p className="text-[#475569] dark:text-[#94A3B8]">{activeAuthMeta.notice}</p>
                    </div>
                  </div>
                )}

                {/* Related Calculators + Collapsible Readiness Checklist */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0] dark:border-white/10">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#64748B] dark:text-[#94A3B8]">
                      Calculators:
                    </span>
                    {activeVertical.relatedCalculators.map((calc) => (
                      <Link
                        key={calc.tab}
                        to={`/calculators/${calc.tab}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F7F8FA] dark:bg-[#0A0D14] border border-[#E2E8F0] dark:border-white/10 text-[#0F2342] dark:text-[#E2E8F0] hover:border-[#008A68]/50 hover:text-[#008A68] dark:hover:text-[#00B386] font-medium transition-colors whitespace-nowrap"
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
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008A68] dark:text-[#00B386] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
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
                      transition={{ duration: 0.16 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
                    >
                      {activeVertical.checklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F8FA] dark:bg-[#0A0D14] border border-[#E2E8F0] dark:border-white/8 text-xs text-[#334155] dark:text-[#CBD5E1] leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#008A68] dark:text-[#00B386] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* Active Vertical Services Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                    All {activeVertical.name} ({getServicesByVertical(activeVertical.slug).length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleSelectView('all')}
                    className="text-xs font-semibold text-[#008A68] dark:text-[#00B386] hover:underline cursor-pointer"
                  >
                    View all 6 verticals
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getServicesByVertical(activeVertical.slug).map((svc, idx) => (
                    <ServiceCard key={svc.id} item={svc} index={idx} />
                  ))}
                </div>
              </div>

              {/* Support Desk Strip */}
              <div className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <h3 className="text-base font-bold text-[#0F2342] dark:text-[#F8FAFC]">
                    Need clarity on {activeVertical.name}?
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    Reach {SITE_CONFIG.founderName} (AMFI {SITE_CONFIG.amfiArn}) for mutual fund distribution queries or general educational literacy. Never share OTPs, PINs, or passwords.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1.5 bg-[#0F2342] hover:bg-[#16315B] dark:bg-[#008A68] dark:hover:bg-[#00B386] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Call {SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <Link
                    to={`/contact?service=${encodeURIComponent(activeVertical.contactServiceValue)}`}
                    className="inline-flex items-center gap-1.5 border border-[#E2E8F0] dark:border-white/15 text-[#0F2342] dark:text-[#F8FAFC] hover:border-[#008A68]/50 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <span>Send Enquiry</span>
                  </Link>
                </div>
              </div>

              <FinancialToolsSection />

              <div className="rounded-2xl border border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#111622] p-4 sm:p-5 flex items-start gap-3 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                <Info className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong className="text-[#0F2342] dark:text-[#F8FAFC]">
                    Regulatory &amp; Scope Disclosure:
                  </strong>{' '}
                  {activeVertical.disclosure}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
