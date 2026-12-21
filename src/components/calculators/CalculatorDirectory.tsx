import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Download, Search, X } from 'lucide-react';
import { CalcType } from '../../lib/calculatorMath';
import {
  CALCULATOR_CATEGORIES,
  CALCULATOR_REGISTRY,
  CalculatorCategory,
  CalculatorRegistryEntry,
  searchCalculators,
} from '../../lib/calculatorRegistry';
import { SITE_CONFIG } from '../../config/site';
import { CalculatorIconBadge } from './calculatorIcons';
import { RevealText, useDesktopSpotlight } from '../premium';

interface CalculatorDirectoryProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: CalculatorCategory | 'All';
  onCategoryChange: (cat: CalculatorCategory | 'All') => void;
  onSelectCalculator: (id: CalcType) => void;
  onOpenBulkPdf: () => void;
}

const DirectoryCard: React.FC<{
  calc: CalculatorRegistryEntry;
  onSelect: (id: CalcType) => void;
}> = ({ calc, onSelect }) => {
  const spotlightHandlers = useDesktopSpotlight();
  return (
    <Link
      {...spotlightHandlers}
      to={`/calculators/${calc.id}`}
      onClick={() => onSelect(calc.id)}
      className="premium-spotlight group flex flex-col justify-between h-full rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1C1C1E] p-5 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#059669]/50 dark:hover:border-[#059669]/55 hover:shadow-[0_12px_28px_-20px_rgba(15,23,42,0.18)] dark:hover:shadow-[0_12px_28px_-20px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <CalculatorIconBadge id={calc.id} category={calc.category} size="md" />
          {(calc.badgeText || calc.hasPdfExport) && (
            <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] pt-1 text-right whitespace-nowrap shrink-0">
              {calc.badgeText ? (
                <span className="text-[#9A7418] dark:text-[#D4AF37]">{calc.badgeText}</span>
              ) : (
                <span className="text-[#059669] dark:text-[#34D399]">PDF Report</span>
              )}
            </span>
          )}
        </div>

        <h3 className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors">
          {calc.name}
        </h3>
        <p className="text-xs sm:text-[13px] text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed mt-1.5 line-clamp-3">
          {calc.description}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#E5E7EB] dark:border-white/8 flex items-center justify-between gap-2 text-xs">
        <span className="text-[#6E6E73] dark:text-[#A1A1A6] truncate">{calc.category}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#059669] dark:text-[#34D399] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          <span>Open</span>
          <ArrowRight size={13} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
};

export const CalculatorDirectory: React.FC<CalculatorDirectoryProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onSelectCalculator,
  onOpenBulkPdf,
}) => {
  const filteredCalculators = useMemo(
    () => searchCalculators(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const groupedByCategory = useMemo(() => {
    if (selectedCategory !== 'All' || searchQuery.trim().length > 0) {
      return null;
    }
    return CALCULATOR_CATEGORIES.map((category) => ({
      category,
      items: CALCULATOR_REGISTRY.filter((c) => c.category === category),
    })).filter((g) => g.items.length > 0);
  }, [selectedCategory, searchQuery]);

  const isFiltered = selectedCategory !== 'All' || searchQuery.trim().length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
          <li>
            <Link to="/" className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight size={13} className="opacity-60" />
          </li>
          <li className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]" aria-current="page">
            Calculators
          </li>
        </ol>
      </nav>

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 border-b border-[#E5E7EB] dark:border-white/10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#059669] dark:text-[#34D399] mb-2 tabular-nums">
            {CALCULATOR_REGISTRY.length} Financial Calculators · {CALCULATOR_CATEGORIES.length} Categories
          </p>
          <RevealText
            as="h1"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] [text-wrap:balance]"
          >
            Plan every rupee with precision
          </RevealText>
          <p className="mt-2.5 text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
            Interactive tools for mutual funds, banking deposits, life protection, loan EMIs, income tax, GST, goal planning, and EPF — with instant charts and downloadable PDF summaries.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenBulkPdf}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-[#0F172A] dark:bg-[#059669] dark:hover:bg-[#047857] text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
        >
          <Download size={15} aria-hidden="true" />
          <span>Bulk PDF Report ({CALCULATOR_REGISTRY.length})</span>
        </button>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="py-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search financial calculators"
              placeholder="Search SIP, Step-up, FD, PPF, Tax, GST, EMI, Retirement..."
              className="w-full h-11 pl-10 pr-10 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1C1C1E] text-sm text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#6E6E73]/80 dark:placeholder:text-[#A1A1A6]/80 focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#6E6E73] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 sm:ml-auto">
            <span className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums whitespace-nowrap">
              Showing {filteredCalculators.length} of {CALCULATOR_REGISTRY.length} calculators
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  onCategoryChange('All');
                }}
                className="text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline whitespace-nowrap cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Single-row Horizontally Scrollable Category Tabs */}
        <div
          role="group"
          aria-label="Filter calculators by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          <button
            type="button"
            onClick={() => onCategoryChange('All')}
            aria-pressed={selectedCategory === 'All'}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
              selectedCategory === 'All'
                ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white dark:bg-[#059669] dark:border-[#059669]'
                : 'bg-[#FFFFFF] dark:bg-[#1C1C1E] border-[#E5E7EB] dark:border-white/10 text-[#6E6E73] dark:text-[#A1A1A6] hover:border-[#059669]/50 hover:text-[#059669] dark:hover:text-[#34D399]'
            }`}
          >
            All ({CALCULATOR_REGISTRY.length})
          </button>
          {CALCULATOR_CATEGORIES.map((category) => {
            const count = CALCULATOR_REGISTRY.filter((c) => c.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                aria-pressed={active}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white dark:bg-[#059669] dark:border-[#059669]'
                    : 'bg-[#FFFFFF] dark:bg-[#1C1C1E] border-[#E5E7EB] dark:border-white/10 text-[#6E6E73] dark:text-[#A1A1A6] hover:border-[#059669]/50 hover:text-[#059669] dark:hover:text-[#34D399]'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Directory Grid */}
      {filteredCalculators.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-[#E5E7EB] dark:border-white/15 bg-[#FFFFFF] dark:bg-[#1C1C1E] px-6 py-14 text-center">
          <p className="text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            No calculators match your search
          </p>
          <p className="mt-1.5 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
            No results for &ldquo;{searchQuery}&rdquo;
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}. Try a term like SIP, PPF, GST, or EMI.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('All');
            }}
            className="mt-5 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#059669] hover:bg-[#047857] text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Show all {CALCULATOR_REGISTRY.length} calculators
          </button>
        </div>
      ) : groupedByCategory ? (
        <div className="space-y-12 pt-2">
          {groupedByCategory.map(({ category, items }) => (
            <section key={category} aria-labelledby={`cat-heading-${category.replace(/\s+/g, '-')}`}>
              <div className="flex items-baseline justify-between gap-4 pb-3 mb-5 border-b border-[#E5E7EB] dark:border-white/10">
                <h2
                  id={`cat-heading-${category.replace(/\s+/g, '-')}`}
                  className="text-lg sm:text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]"
                >
                  {category}
                </h2>
                <span className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] tabular-nums shrink-0">
                  {items.length} {items.length === 1 ? 'tool' : 'tools'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                {items.map((calc) => (
                  <DirectoryCard key={calc.id} calc={calc} onSelect={onSelectCalculator} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredCalculators.map((calc) => (
            <DirectoryCard key={calc.id} calc={calc} onSelect={onSelectCalculator} />
          ))}
        </div>
      )}

      {/* Quiet Regulatory Note */}
      <div className="mt-12 pt-6 border-t border-[#E5E7EB] dark:border-white/10 text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed max-w-4xl">
        <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
          Illustrative tools only:
        </strong>{' '}
        All calculators provide mathematical projections under constant assumed rates and do not constitute personalized investment, insurance, tax, or legal advice. Mutual Fund distribution (Regular Plans) is provided by {SITE_CONFIG.founderName} under AMFI {SITE_CONFIG.amfiArn} via NJ Wealth. Mutual fund investments are subject to market risks; read all scheme-related documents carefully.
      </div>
    </div>
  );
};
