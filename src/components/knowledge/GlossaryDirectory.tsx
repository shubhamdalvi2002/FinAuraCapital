import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Search, X } from 'lucide-react';
import {
  GLOSSARY_TERMS,
  getGlossaryLetters,
  searchGlossary,
} from '../../data/knowledge/glossary';
import { SUBJECT_CATEGORIES, getKnowledgeCategory } from '../../data/knowledge/categories';
import { KnowledgeSubjectCategorySlug } from '../../data/knowledge/types';
import { getArticleById } from '../../data/knowledge/articles';
import { getCalculatorEntry } from '../../lib/calculatorRegistry';
import { PremiumCard } from '../premium';

export const GlossaryDirectory: React.FC = () => {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<KnowledgeSubjectCategorySlug | 'all'>('all');
  const [letterFilter, setLetterFilter] = useState<string>('ALL');

  const letters = useMemo(() => getGlossaryLetters(), []);
  const filteredTerms = useMemo(
    () =>
      searchGlossary({
        query,
        categorySlug: categoryFilter,
        letter: letterFilter,
      }),
    [query, categoryFilter, letterFilter]
  );

  return (
    <div className="space-y-6">
      <PremiumCard className="p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Financial Glossary ({GLOSSARY_TERMS.length} Terms)
            </h2>
            <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mt-1">
              Plain-language definitions across Indian mutual funds, insurance, banking, loans, taxation, GST, and EPFO.
            </p>
          </div>
          {(query || categoryFilter !== 'all' || letterFilter !== 'ALL') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategoryFilter('all');
                setLetterFilter('ALL');
              }}
              className="text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline self-start sm:self-center cursor-pointer whitespace-nowrap"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Search & Category Select */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 text-[#6E6E73] dark:text-[#A1A1A6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search financial glossary terms"
              placeholder="Search term, acronym (NAV, KFS, GSTIN, UAN, DICGC), or definition..."
              className="w-full h-11 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] pl-10 pr-9 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#6E6E73]/80 focus:outline-none focus:border-[#059669] transition-colors"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear glossary search"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-5">
            <select
              aria-label="Filter glossary by category"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as KnowledgeSubjectCategorySlug | 'all')
              }
              className="w-full h-11 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] px-3.5 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:border-[#059669] transition-colors"
            >
              <option value="all">All 7 Subject Categories</option>
              {SUBJECT_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Alphabetical Index */}
        <div
          className="flex flex-wrap items-center gap-1.5 pt-1"
          role="group"
          aria-label="Alphabetical glossary filter"
        >
          <button
            type="button"
            onClick={() => setLetterFilter('ALL')}
            aria-pressed={letterFilter === 'ALL'}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              letterFilter === 'ALL'
                ? 'bg-[#1D1D1F] text-white dark:bg-[#059669]'
                : 'bg-[#F5F5F7] dark:bg-[#161618] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
            }`}
          >
            All
          </button>
          {letters.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setLetterFilter(letter)}
              aria-pressed={letterFilter === letter}
              className={`min-w-[30px] px-2 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                letterFilter === letter
                  ? 'bg-[#1D1D1F] text-white dark:bg-[#059669]'
                  : 'bg-[#F5F5F7] dark:bg-[#161618] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </PremiumCard>

      {/* Results Count */}
      <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] px-1 tabular-nums">
        Showing {filteredTerms.length} of {GLOSSARY_TERMS.length} glossary terms
      </div>

      {filteredTerms.length === 0 ? (
        <PremiumCard className="p-10 sm:p-14 text-center space-y-3 border-dashed">
          <p className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            No glossary terms matched your active search or filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategoryFilter('all');
              setLetterFilter('ALL');
            }}
            className="px-5 py-2.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            Show All {GLOSSARY_TERMS.length} Terms
          </button>
        </PremiumCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {filteredTerms.map((term) => {
            const cat = getKnowledgeCategory(term.categorySlug);
            const linkedArticles = term.relatedArticleIds
              .map((id) => getArticleById(id))
              .filter(Boolean);
            const linkedCalcs = term.relatedCalculatorIds
              .map((id) => getCalculatorEntry(id))
              .filter((calc): calc is NonNullable<typeof calc> => Boolean(calc));

            return (
              <PremiumCard
                key={term.id}
                as="article"
                className="p-5 sm:p-6 flex flex-col justify-between gap-3 rounded-2xl"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
                    <span className="font-semibold text-[#059669] dark:text-[#34D399]">
                      {cat?.shortName}
                    </span>
                    {term.shortCode && (
                      <span className="font-mono text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {term.shortCode}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                    {term.term}
                  </h3>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                    {term.definition}
                  </p>
                  {term.example && (
                    <p className="mt-3 text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed pt-2.5 border-t border-[#E5E7EB] dark:border-white/8">
                      <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        Example:{' '}
                      </strong>
                      {term.example}
                    </p>
                  )}
                </div>

                {(linkedArticles.length > 0 || linkedCalcs.length > 0) && (
                  <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/8 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                    {linkedArticles.slice(0, 1).map(
                      (art) =>
                        art && (
                          <Link
                            key={art.id}
                            to={`/knowledge/${art.categorySlug}/${art.slug}`}
                            className="inline-flex items-center gap-1 font-semibold text-[#9A7418] dark:text-[#D4AF37] hover:underline"
                          >
                            <span>Read guide</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        )
                    )}
                    {linkedCalcs.slice(0, 2).map((calc) => (
                      <Link
                        key={calc.id}
                        to={`/calculators/${calc.id}`}
                        className="inline-flex items-center gap-1 text-[#059669] dark:text-[#34D399] font-medium hover:underline"
                      >
                        <Calculator className="w-3 h-3" aria-hidden="true" />
                        <span>{calc.shortLabel} Calculator</span>
                      </Link>
                    ))}
                  </div>
                )}
              </PremiumCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
