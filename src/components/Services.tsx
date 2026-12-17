import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Calculator,
  CheckCircle,
  Info,
  LayoutGrid,
  MessageCircle,
  PhoneCall,
  Search,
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
import { CALCULATOR_REGISTRY } from '../lib/calculatorRegistry';
import {
  ServiceIcon,
  VerticalIcon,
  getAvailabilityBadgeClasses,
  getVerticalAccentClasses,
} from './VerticalIcon';

const VERTICAL_IMAGE_PATHS: Record<ServiceVerticalSlug, string> = {
  investments: '/images/services/investments.webp',
  insurance: '/images/services/insurance.webp',
  banking: '/images/services/banking.webp',
  loans: '/images/services/loans.webp',
  'taxation-gst-accounting': '/images/services/taxation-gst-accounting.webp',
  'pf-epfo': '/images/services/pf-epfo.webp',
};

const STATUS_FILTER_OPTIONS: Array<{
  value: ServiceAvailabilityStatus | 'all';
  label: string;
}> = [
  { value: 'all', label: 'All Scopes' },
  { value: 'Partner Assistance — Verified', label: 'Verified Distribution' },
  { value: 'Educational Information', label: 'Educational Guides' },
  { value: 'Coming Soon', label: 'Coming Soon' },
];

interface CinematicServiceImageProps {
  slug: ServiceVerticalSlug;
  alt: string;
  className?: string;
}

const CinematicServiceImage: React.FC<CinematicServiceImageProps> = ({
  slug,
  alt,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-deep via-navy to-navy-light ${className}`}
      >
        <div
          className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${getVerticalAccentClasses(
            slug
          )}`}
        >
          <VerticalIcon slug={slug} className="w-7 h-7" />
        </div>
      </div>
    );
  }

  return (
    <img
      src={VERTICAL_IMAGE_PATHS[slug]}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};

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

  useEffect(() => {
    setSelectedView(activeVerticalSlug ?? 'all');
  }, [activeVerticalSlug]);

  const handleSelectView = (view: 'all' | ServiceVerticalSlug) => {
    setSelectedView(view);
    setSearchQuery('');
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

  const activeVerticalServices = useMemo(() => {
    if (!activeVertical) return [];
    return isFiltering
      ? matchingServices
      : getServicesByVertical(activeVertical.slug);
  }, [activeVertical, isFiltering, matchingServices]);

  return (
    <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="text-[0.72rem] tracking-[0.16em] uppercase text-emerald-brand dark:text-gold font-bold mb-2">
          Complete Financial Service Catalogue ({SERVICE_CATALOG.length} Services)
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-navy dark:text-white">
          Six Specialized Financial Verticals
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Explore Regular Plan Mutual Fund Distribution via NJ Wealth (AMFI ARN-353581) alongside structured guides across Protection, Banking Liquidity, Credit Readiness, Tax/GST/Accounting, and PF/EPFO procedures.
        </p>
      </div>

      {/* Vertical Filter Tabs */}
      <div className="flex justify-center mb-6">
        <div
          role="tablist"
          aria-label="Financial service verticals"
          className="flex overflow-x-auto no-scrollbar max-w-full border border-navy/15 dark:border-gold/25 rounded-2xl lg:rounded-full bg-surface-card p-1.5 gap-1 shadow-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedView === 'all'}
            onClick={() => handleSelectView('all')}
            className={`px-4 py-2.5 rounded-xl lg:rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedView === 'all'
                ? 'bg-emerald-brand text-white shadow-sm'
                : 'text-muted-foreground hover:bg-emerald-brand/10 hover:text-emerald-brand dark:hover:text-gold'
            }`}
          >
            <LayoutGrid size={14} />
            <span>All 6 Verticals ({SERVICE_CATALOG.length})</span>
          </button>

          {SERVICE_VERTICALS.map((vertical) => {
            const isActive = selectedView === vertical.slug;
            const verticalCount = getServicesByVertical(vertical.slug).length;
            return (
              <button
                key={vertical.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectView(vertical.slug)}
                className={`px-4 py-2.5 rounded-xl lg:rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-emerald-brand text-white shadow-sm'
                    : 'text-muted-foreground hover:bg-emerald-brand/10 hover:text-emerald-brand dark:hover:text-gold'
                }`}
              >
                <VerticalIcon slug={vertical.slug} className="w-3.5 h-3.5" />
                <span>
                  {vertical.shortName} ({verticalCount})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Instant Service Search & Availability Filter Bar */}
      <div className="mb-10 bg-surface-card border border-navy/15 dark:border-gold/20 rounded-2xl p-3.5 sm:p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 shadow-xs">
        <div className="relative flex-1 flex items-center">
          <Search className="w-4 h-4 text-emerald-brand dark:text-gold absolute left-3.5 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search individual financial services"
            placeholder="Search any service (e.g. Step-up SIP, Super Top-up, Home Loan, GSTR-2B, Date of Exit, UAN)..."
            className="w-full bg-surface-elevated border border-navy/15 dark:border-gold/20 focus:border-emerald-brand rounded-xl pl-10 pr-9 py-2.5 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute right-3 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_FILTER_OPTIONS.map((opt) => {
            const active = statusFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatusFilter(opt.value)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-navy dark:bg-emerald-brand text-white border-navy dark:border-emerald-brand'
                    : 'bg-surface-elevated border-navy/12 dark:border-gold/20 text-muted-foreground hover:border-emerald-brand/45 hover:text-foreground'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode 1: All 6 Verticals Overview OR Active Filtered Results */}
      {!activeVertical ? (
        <div className="space-y-14">
          {isFiltering ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-semibold text-navy dark:text-white">
                  Showing <span className="text-gold-dim dark:text-gold font-bold">{matchingServices.length}</span>{' '}
                  matching service{matchingServices.length === 1 ? '' : 's'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                  }}
                  className="text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>

              {matchingServices.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {matchingServices.map((item) => {
                    const parentVertical = getVerticalBySlug(item.verticalSlug);
                    return (
                      <article
                        key={item.id}
                        className="bg-surface-card border border-navy/12 dark:border-gold/18 hover:border-gold/45 rounded-3xl p-6 flex flex-col justify-between gap-4 shadow-sm transition-colors"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div
                              className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${getVerticalAccentClasses(
                                item.verticalSlug
                              )}`}
                            >
                              <ServiceIcon name={item.iconName} className="w-5 h-5" />
                            </div>
                            <span
                              className={`px-2.5 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider text-right ${getAvailabilityBadgeClasses(
                                item.authorization.status
                              )}`}
                            >
                              {item.authorization.status}
                            </span>
                          </div>
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-gold-dim dark:text-gold font-bold mb-1">
                              {parentVertical?.name}
                            </p>
                            <h2 className="font-serif text-xl font-bold text-navy dark:text-white leading-snug">
                              <Link
                                to={`/services/${item.verticalSlug}/${item.slug}`}
                                className="hover:text-gold-dim dark:hover:text-gold transition-colors"
                              >
                                {item.name}
                              </Link>
                            </h2>
                          </div>
                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                            {item.shortDescription}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-gold/10 flex items-center justify-between gap-2">
                          <Link
                            to={`/services/${item.verticalSlug}/${item.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:underline"
                          >
                            <span>View Full Guide</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            to={`/contact?service=${encodeURIComponent(item.enquiryValue)}`}
                            className="text-[11px] font-semibold text-muted-foreground hover:text-stone-900 dark:hover:text-white"
                          >
                            Enquire
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-10 text-center space-y-3">
                  <p className="text-sm text-muted-foreground">
                    No services matched your current search or scope filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setStatusFilter('all');
                    }}
                    className="inline-flex items-center gap-2 bg-gold text-stone-950 font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-gold-light transition-colors cursor-pointer"
                  >
                    Show All {SERVICE_CATALOG.length} Services
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* 6 Vertical Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICE_VERTICALS.map((vertical, idx) => {
                  const verticalServices = getServicesByVertical(vertical.slug);
                  return (
                    <motion.article
                      key={vertical.slug}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -4 }}
                      className="group bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl overflow-hidden flex flex-col justify-between shadow-sm hover:border-gold/45 transition-colors"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => handleSelectView(vertical.slug)}
                          aria-label={`Open ${vertical.name} details`}
                          className="relative block w-full aspect-video overflow-hidden bg-stone-950 cursor-pointer text-left"
                        >
                          <CinematicServiceImage
                            slug={vertical.slug}
                            alt={`${vertical.name} — ${vertical.tagline}`}
                            className="group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                          />
                          <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                            <div>
                              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light">
                                {vertical.number} &middot; {verticalServices.length} Services
                              </p>
                              <h2 className="font-serif text-2xl font-bold text-white leading-tight mt-0.5">
                                {vertical.name}
                              </h2>
                            </div>
                          </div>
                        </button>

                        <div className="p-6 pb-4 space-y-3">
                          <p className="text-xs font-semibold text-gold-dim dark:text-gold">
                            {vertical.tagline}
                          </p>
                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                            {vertical.summary}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {verticalServices.slice(0, 4).map((svc) => (
                              <Link
                                key={svc.id}
                                to={`/services/${vertical.slug}/${svc.slug}`}
                                className="text-[11px] px-2.5 py-1 rounded-full border border-gold/20 bg-surface-elevated text-stone-800 dark:text-stone-200 hover:border-gold hover:text-gold-dim dark:hover:text-gold transition-colors"
                              >
                                {svc.name}
                              </Link>
                            ))}
                            {verticalServices.length > 4 && (
                              <button
                                type="button"
                                onClick={() => handleSelectView(vertical.slug)}
                                className="text-[11px] px-2.5 py-1 rounded-full bg-gold/10 text-gold-dim dark:text-gold font-semibold cursor-pointer hover:bg-gold/20"
                              >
                                +{verticalServices.length - 4} more
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-navy/10 dark:border-gold/12 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleSelectView(vertical.slug)}
                          className="inline-flex items-center gap-1.5 bg-navy hover:bg-navy-light dark:bg-emerald-brand dark:hover:bg-emerald-bright text-white font-bold text-[11px] uppercase tracking-wider px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                        >
                          <span>Explore {verticalServices.length} Services</span>
                        </button>

                        <Link
                          to={`/contact?service=${encodeURIComponent(vertical.contactServiceValue)}`}
                          className="text-[11px] font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:underline px-2 py-1"
                        >
                          Enquire Now
                        </Link>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Complete A–Z / Vertical Service Directory Index for Direct Discovery */}
              <div className="bg-surface-card border border-gold/20 rounded-3xl p-7 md:p-9 space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-navy/12 dark:border-gold/18 pb-4">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-gold-dim dark:text-gold font-bold mb-1">
                      Complete Directory Index
                    </div>
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy dark:text-white">
                      All {SERVICE_CATALOG.length} Financial Services &amp; Guides
                    </h2>
                  </div>
                  <p className="text-xs text-muted-foreground max-w-md">
                    Click any service below to view its overview, eligibility considerations, documents checklist, step-by-step process, FAQs, and regulatory scope.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {SERVICE_VERTICALS.map((vertical) => {
                    const items = getServicesByVertical(vertical.slug);
                    return (
                      <div
                        key={vertical.slug}
                        className="rounded-2xl border border-navy/12 dark:border-gold/18 bg-surface-elevated p-5 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-gold/10 pb-2.5">
                          <Link
                            to={`/services/${vertical.slug}`}
                            className="flex items-center gap-2 font-serif text-lg font-bold text-navy dark:text-white hover:text-gold-dim dark:hover:text-gold transition-colors"
                          >
                            <VerticalIcon slug={vertical.slug} className="w-4 h-4 text-gold-dim dark:text-gold" />
                            <span>{vertical.name}</span>
                          </Link>
                          <span className="text-[10px] font-mono font-bold text-muted-foreground">
                            {items.length}
                          </span>
                        </div>
                        <ul className="space-y-1.5">
                          {items.map((svc) => (
                            <li key={svc.id}>
                              <Link
                                to={`/services/${svc.verticalSlug}/${svc.slug}`}
                                className="group flex items-center justify-between gap-2 py-1 text-xs text-stone-800 dark:text-stone-200 hover:text-gold-dim dark:hover:text-gold transition-colors"
                              >
                                <span className="truncate font-medium">{svc.name}</span>
                                <span
                                  className={`shrink-0 px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase ${getAvailabilityBadgeClasses(
                                    svc.authorization.status
                                  )}`}
                                >
                                  {svc.authorization.verified
                                    ? 'Verified'
                                    : svc.authorization.status === 'Coming Soon'
                                      ? 'Soon'
                                      : 'Guide'}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        /* Mode 2: Detailed Vertical Spotlight */
        <motion.div
          key={activeVertical.slug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-8"
        >
          {/* Spotlight Hero Card with Cinematic Backdrop Split */}
          <div className="bg-surface-card border border-gold/25 rounded-[32px] overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[280px] lg:min-h-full overflow-hidden bg-stone-950">
                <CinematicServiceImage
                  slug={activeVertical.slug}
                  alt={`${activeVertical.name} — ${activeVertical.tagline}`}
                  className="lg:h-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-black/35 lg:via-black/25 lg:to-black/60"
                />
                <div className="absolute bottom-5 left-6 right-6 lg:bottom-7 lg:left-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] font-bold text-gold-light">
                    Vertical {activeVertical.number} &middot; {activeVertical.badge}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 p-7 md:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-gold-dim dark:text-gold uppercase tracking-[0.14em]">
                    {activeVertical.tagline}
                  </p>
                  <h2 className="font-serif text-2xl md:text-4xl font-bold text-navy dark:text-white">
                    {activeVertical.name}
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {activeVertical.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {activeVertical.hasNjWealthActions && (
                    <a
                      href={SITE_CONFIG.investNowUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`}
                      className="inline-flex items-center gap-2 bg-gold text-stone-950 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-gold-light transition-colors"
                    >
                      <span>Start Investing (NJ Portal)</span>
                    </a>
                  )}

                  <Link
                    to={`/contact?service=${encodeURIComponent(activeVertical.contactServiceValue)}`}
                    className={`inline-flex items-center gap-2 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors ${
                      activeVertical.hasNjWealthActions
                        ? 'border border-gold/30 text-navy dark:text-white hover:border-gold'
                        : 'bg-emerald-brand hover:bg-emerald-bright text-white'
                    }`}
                  >
                    <span>Enquire on Form</span>
                  </Link>

                  <a
                    href={buildWhatsAppUrl(activeVertical.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-emerald-500/35 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-colors"
                  >
                    <MessageCircle size={14} />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>

                {activeVertical.relatedCalculators.length > 0 && (
                  <div className="pt-5 border-t border-navy/12 dark:border-gold/18 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-muted-foreground">
                      Related Calculators:
                    </span>
                    {activeVertical.relatedCalculators.map((calc) => (
                      <Link
                        key={calc.tab}
                        to={`/calculators/${calc.tab}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-gold-dim dark:text-gold hover:underline"
                      >
                        <Calculator size={12} />
                        <span>{calc.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Explicit Regulatory Scope & Authorization Banner */}
          {activeAuthMeta && (
            <div
              className={`p-5 rounded-2xl border flex items-start gap-3.5 text-xs leading-relaxed ${
                activeAuthMeta.verified
                  ? 'bg-emerald-500/5 border-emerald-500/25 text-stone-800 dark:text-stone-200'
                  : 'bg-amber-500/10 border-amber-500/30 text-stone-900 dark:text-stone-100'
              }`}
            >
              <Info
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  activeAuthMeta.verified
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-bold uppercase tracking-wider text-[11px]">
                  <span>{activeAuthMeta.scopeLabel}</span>
                  <span className="text-muted-foreground font-mono font-semibold">
                    &bull; {activeAuthMeta.registrationLabel}
                  </span>
                </div>
                <p className="text-muted-foreground">{activeAuthMeta.notice}</p>
              </div>
            </div>
          )}

          {/* Individual Discoverable Services Grid for Active Vertical */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-2xl font-bold text-navy dark:text-white">
                {activeVertical.name} Directory ({activeVerticalServices.length} Service{activeVerticalServices.length === 1 ? '' : 's'})
              </h3>
              {isFiltering && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                  }}
                  className="text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:underline cursor-pointer"
                >
                  Clear Filter
                </button>
              )}
            </div>

            {activeVerticalServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeVerticalServices.map((item) => (
                  <article
                    key={item.id}
                    className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:border-gold/45 transition-colors gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${getVerticalAccentClasses(
                            item.verticalSlug
                          )}`}
                        >
                          <ServiceIcon name={item.iconName} className="w-5 h-5" />
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider text-right ${getAvailabilityBadgeClasses(
                            item.authorization.status
                          )}`}
                        >
                          {item.authorization.status}
                        </span>
                      </div>

                      <h4 className="font-serif text-xl font-bold text-navy dark:text-white leading-snug">
                        <Link
                          to={`/services/${item.verticalSlug}/${item.slug}`}
                          className="hover:text-gold-dim dark:hover:text-gold transition-colors"
                        >
                          {item.name}
                        </Link>
                      </h4>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {item.shortDescription}
                      </p>

                      <ul className="space-y-1.5 pt-2 border-t border-gold/10 text-xs text-stone-700 dark:text-stone-300">
                        {item.keyFeatures.slice(0, 2).map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span className="text-gold-dim dark:text-gold font-bold" aria-hidden="true">
                              &mdash;
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-navy/10 dark:border-gold/12 flex flex-wrap items-center justify-between gap-2">
                      <Link
                        to={`/services/${item.verticalSlug}/${item.slug}`}
                        className="inline-flex items-center gap-1.5 bg-navy hover:bg-navy-light dark:bg-emerald-brand dark:hover:bg-emerald-bright text-white font-bold text-[11px] uppercase tracking-wider px-4 py-2 rounded-full transition-colors"
                      >
                        <span>View Full Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={`/contact?service=${encodeURIComponent(item.enquiryValue)}`}
                        className="text-[11px] font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:underline px-2 py-1"
                      >
                        Enquire
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-8 text-center text-sm text-muted-foreground">
                No {activeVertical.name} services matched &ldquo;{searchQuery}&rdquo;.
              </div>
            )}
          </div>

          {/* Readiness Checklist & Support Desk */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-surface-card border border-navy/12 dark:border-gold/18 rounded-3xl p-7">
              <div className="text-[10px] font-mono uppercase tracking-widest text-gold-dim dark:text-gold font-bold mb-1.5">
                Preparation Guide
              </div>
              <h3 className="font-serif text-xl font-bold text-navy dark:text-white mb-4">
                {activeVertical.checklistTitle}
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {activeVertical.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-surface-elevated border border-gold/10 text-xs text-stone-800 dark:text-stone-200 leading-relaxed"
                  >
                    <CheckCircle className="w-4 h-4 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-surface-card border border-gold/20 rounded-3xl p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-gold-dim dark:text-gold font-bold mb-1.5">
                  Questions on This Vertical?
                </div>
                <h3 className="font-serif text-xl font-bold text-navy dark:text-white mb-2">
                  Speak With Our Support Desk
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Connect with{' '}
                  <strong className="text-navy dark:text-white">{SITE_CONFIG.founderName}</strong>{' '}
                  (AMFI {SITE_CONFIG.amfiArn}) for mutual fund distribution queries or general educational clarity—never share OTPs or passwords.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 bg-gold text-stone-950 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full hover:bg-gold-light transition-colors"
                >
                  <PhoneCall size={14} />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleSelectView('all')}
                  className="inline-flex items-center gap-2 border border-gold/30 text-navy dark:text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full hover:border-gold transition-colors cursor-pointer"
                >
                  <span>View All 6 Verticals</span>
                </button>
              </div>
            </div>
          </div>

          {/* Vertical-Specific Regulatory Disclosure */}
          <div className="p-4 rounded-2xl bg-surface-elevated border border-gold/15 flex items-start gap-3 text-xs text-muted-foreground leading-relaxed">
            <Info className="w-4 h-4 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
            <p>
              <strong className="text-stone-900 dark:text-white">Regulatory &amp; Scope Disclosure:</strong>{' '}
              {activeVertical.disclosure}
            </p>
          </div>
        </motion.div>
      )}

      {/* Bottom Calculators & NJ Wealth Banner */}
      <div className="mt-10 bg-surface-card border border-navy/15 dark:border-gold/20 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="font-serif text-2xl font-bold text-navy dark:text-white">
            Want to model SIP, PPF, GST, Loan EMI, EPF, or Income Tax?
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Use our {CALCULATOR_REGISTRY.length} illustrative financial calculators or open a Regular Plan mutual fund account externally via NJ Wealth ({SITE_CONFIG.amfiArn}; not a SEBI RIA).
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 shrink-0">
          <Link
            to="/calculators"
            className="inline-flex items-center gap-2 border border-navy/25 dark:border-gold/40 text-navy dark:text-gold font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:border-emerald-brand hover:text-emerald-brand dark:hover:bg-gold/10 transition-colors whitespace-nowrap"
          >
            <span>Open Calculators</span>
          </Link>
          <a
            href={SITE_CONFIG.investNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`}
            className="inline-flex items-center gap-2 bg-emerald-brand hover:bg-emerald-bright text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors whitespace-nowrap"
          >
            <span>Start Investing (NJ Portal)</span>
          </a>
        </div>
      </div>
    </section>
  );
};
