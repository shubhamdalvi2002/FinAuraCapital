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
      <div className="rounded-2xl border border-gold/20 bg-surface-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
              Financial Glossary ({GLOSSARY_TERMS.length} Terms)
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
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
              className="text-xs font-semibold text-gold-dim dark:text-gold hover:underline self-start sm:self-center cursor-pointer whitespace-nowrap"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Search & Category Select */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search financial glossary terms"
              placeholder="Search term, acronym (NAV, KFS, GSTIN, UAN, DICGC), or definition..."
              className="w-full rounded-xl border border-gold/25 bg-bg-dark dark:bg-zinc-900/70 pl-10 pr-9 py-2.5 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear glossary search"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-stone-900 dark:hover:text-white cursor-pointer"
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
              className="w-full rounded-xl border border-gold/25 bg-bg-dark dark:bg-zinc-900/70 px-3.5 py-2.5 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold"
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
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              letterFilter === 'ALL'
                ? 'bg-gold text-stone-950'
                : 'bg-bg-dark-2 dark:bg-zinc-900 text-muted-foreground hover:text-stone-900 dark:hover:text-white'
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
              className={`min-w-[28px] px-2 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                letterFilter === letter
                  ? 'bg-gold text-stone-950'
                  : 'bg-bg-dark-2 dark:bg-zinc-900 text-muted-foreground hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs font-medium text-muted-foreground px-1">
        Showing {filteredTerms.length} of {GLOSSARY_TERMS.length} glossary terms
      </div>

      {filteredTerms.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gold/30 bg-surface-card p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-stone-900 dark:text-white">
            No glossary terms matched your active search or filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategoryFilter('all');
              setLetterFilter('ALL');
            }}
            className="px-4 py-2 rounded-xl bg-gold text-stone-950 text-xs font-bold cursor-pointer"
          >
            Show All {GLOSSARY_TERMS.length} Terms
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTerms.map((term) => {
            const cat = getKnowledgeCategory(term.categorySlug);
            const linkedArticles = term.relatedArticleIds
              .map((id) => getArticleById(id))
              .filter(Boolean);
            const linkedCalcs = term.relatedCalculatorIds
              .map((id) => getCalculatorEntry(id))
              .filter((calc): calc is NonNullable<typeof calc> => Boolean(calc));

            return (
              <article
                key={term.id}
                className="rounded-2xl border border-gold/20 bg-surface-card p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground mb-1.5">
                    <span className="font-semibold text-gold-dim dark:text-gold">
                      {cat?.shortName}
                    </span>
                    {term.shortCode && (
                      <span className="font-mono text-[11px] font-semibold text-stone-700 dark:text-stone-300">
                        {term.shortCode}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white mb-2">
                    {term.term}
                  </h3>
                  <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    {term.definition}
                  </p>
                  {term.example && (
                    <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed pt-2 border-t border-gold/10">
                      <strong className="text-stone-800 dark:text-stone-200">Example: </strong>
                      {term.example}
                    </p>
                  )}
                </div>

                {(linkedArticles.length > 0 || linkedCalcs.length > 0) && (
                  <div className="pt-3 border-t border-gold/10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                    {linkedArticles.slice(0, 1).map(
                      (art) =>
                        art && (
                          <Link
                            key={art.id}
                            to={`/knowledge/${art.categorySlug}/${art.slug}`}
                            className="inline-flex items-center gap-1 font-semibold text-gold-dim dark:text-gold hover:underline"
                          >
                            <span>Read guide</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        )
                    )}
                    {linkedCalcs.slice(0, 2).map((calc) => (
                      <Link
                        key={calc.id}
                        to={`/calculators/${calc.id}`}
                        className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium hover:underline"
                      >
                        <Calculator className="w-3 h-3" />
                        <span>{calc.shortLabel} Calculator</span>
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
