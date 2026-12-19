import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, Download, Info } from 'lucide-react';
import { CalcType } from '../../lib/calculatorMath';
import {
  CALCULATOR_CATEGORIES,
  CALCULATOR_REGISTRY,
  CalculatorRegistryEntry,
} from '../../lib/calculatorRegistry';
import { FinancialServiceItem } from '../../data/servicesData';
import { SITE_CONFIG } from '../../config/site';
import { CalculatorIconBadge } from './calculatorIcons';

interface CalculatorPageShellProps {
  activeEntry: CalculatorRegistryEntry;
  relatedCalculators: CalculatorRegistryEntry[];
  relatedServices: FinancialServiceItem[];
  onSelectCalculator: (id: CalcType) => void;
  onOpenBulkPdf: () => void;
  children: React.ReactNode;
}

export const CalculatorPageShell: React.FC<CalculatorPageShellProps> = ({
  activeEntry,
  relatedCalculators,
  relatedServices,
  onSelectCalculator,
  onOpenBulkPdf,
  children,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16">
      {/* Top Breadcrumb & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 min-w-0">
            <li className="shrink-0">
              <Link to="/" className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="shrink-0">
              <ChevronRight size={13} className="text-slate-400 dark:text-slate-600" />
            </li>
            <li className="shrink-0">
              <Link
                to="/calculators"
                className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
              >
                Calculators
              </Link>
            </li>
            <li aria-hidden="true" className="shrink-0">
              <ChevronRight size={13} className="text-slate-400 dark:text-slate-600" />
            </li>
            <li
              className="font-medium text-[#0F172A] dark:text-slate-200 truncate"
              aria-current="page"
            >
              {activeEntry.shortLabel}
            </li>
          </ol>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/calculators"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#0F172A] text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:border-[#059669] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>All Calculators</span>
          </Link>
          <button
            type="button"
            onClick={onOpenBulkPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download size={13} aria-hidden="true" />
            <span>Bulk PDF ({CALCULATOR_REGISTRY.length})</span>
          </button>
        </div>
      </div>

      {/* Calculator Header + Compact Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 pb-6 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="flex items-start gap-4 min-w-0 max-w-3xl">
          <CalculatorIconBadge id={activeEntry.id} category={activeEntry.category} size="lg" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span className="font-medium text-[#059669] dark:text-[#34D399]">
                {activeEntry.category}
              </span>
              {activeEntry.badgeText && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#9A7418] dark:text-[#D4AF37]">
                    {activeEntry.badgeText}
                  </span>
                </>
              )}
              {activeEntry.hasPdfExport && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>PDF report included</span>
                </>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white leading-tight [text-wrap:balance]">
              {activeEntry.name}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {activeEntry.description}
            </p>
          </div>
        </div>

        {/* Clean grouped dropdown switcher replacing crowded multi-row tabs */}
        <div className="w-full sm:w-auto lg:w-64 shrink-0">
          <label
            htmlFor="calc-quick-switcher"
            className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5"
          >
            Switch calculator
          </label>
          <select
            id="calc-quick-switcher"
            value={activeEntry.id}
            onChange={(e) => onSelectCalculator(e.target.value as CalcType)}
            className="w-full h-10 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-[#0F172A] px-3 text-xs sm:text-sm font-medium text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15 cursor-pointer"
          >
            {CALCULATOR_CATEGORIES.map((category) => (
              <optgroup key={category} label={category}>
                {CALCULATOR_REGISTRY.filter((c) => c.category === category).map((calc) => (
                  <option key={calc.id} value={calc.id}>
                    {calc.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {/* Main Calculator Workspace */}
      <div>{children}</div>

      {/* Related Calculators */}
      {relatedCalculators.length > 0 && (
        <section className="mt-10" aria-labelledby="related-calculators-heading">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h2
              id="related-calculators-heading"
              className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white"
            >
              Related Calculators
            </h2>
            <Link
              to="/calculators"
              className="text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline whitespace-nowrap"
            >
              Browse all {CALCULATOR_REGISTRY.length}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {relatedCalculators.map((rel) => (
              <Link
                key={rel.id}
                to={`/calculators/${rel.id}`}
                onClick={() => onSelectCalculator(rel.id)}
                className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 hover:border-[#059669]/60 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <CalculatorIconBadge id={rel.id} category={rel.category} size="sm" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#0F172A] dark:text-white group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors leading-snug">
                      {rel.shortLabel}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {rel.category}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="truncate pr-2">{rel.name}</span>
                  <ArrowRight
                    size={13}
                    className="text-slate-400 group-hover:text-[#059669] dark:group-hover:text-[#34D399] shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related FinAura Services */}
      {relatedServices.length > 0 && (
        <section className="mt-8" aria-labelledby="related-services-heading">
          <h2
            id="related-services-heading"
            className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white mb-4"
          >
            Related FinAura Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {relatedServices.map((svc) => (
              <Link
                key={svc.id}
                to={`/services/${svc.verticalSlug}/${svc.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 hover:border-[#059669]/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                    <span
                      className={
                        svc.authorization.verified
                          ? 'font-medium text-[#059669] dark:text-[#34D399]'
                          : 'font-medium text-slate-500 dark:text-slate-400'
                      }
                    >
                      {svc.authorization.verified ? 'Verified MFD' : 'Literacy Guide'}
                    </span>
                    <ArrowRight
                      size={13}
                      className="text-slate-400 group-hover:text-[#059669] dark:group-hover:text-[#34D399] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-sm font-semibold text-[#0F172A] dark:text-white group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors">
                    {svc.name}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {svc.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Regulatory & Calculation Disclosure */}
      <footer className="mt-10 pt-6 border-t border-[#E2E8F0] dark:border-slate-800 flex items-start gap-2.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        <Info className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="text-[#0F172A] dark:text-slate-200 font-semibold">
            {activeEntry.name} — Regulatory &amp; Calculation Note:
          </strong>{' '}
          {activeEntry.disclosure}{' '}
          Mutual Fund distribution (Regular Plans) is provided by {SITE_CONFIG.founderName} under AMFI {SITE_CONFIG.amfiArn} via NJ Wealth (Direct Plans remain available separately). Outputs are mathematical illustrations, not personalized investment, insurance, tax, or legal advice.
        </p>
      </footer>
    </div>
  );
};
