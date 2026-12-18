import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  ChevronRight,
  GraduationCap,
  HelpCircle,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  KNOWLEDGE_ARTICLES,
  getArticlesByCategory,
  getFeaturedArticles,
  searchArticles,
} from '../data/knowledge/articles';
import {
  KNOWLEDGE_CATEGORIES,
  getKnowledgeCategory,
} from '../data/knowledge/categories';
import { GLOSSARY_TERMS, searchGlossary } from '../data/knowledge/glossary';
import { GUIDE_CHECKLISTS, searchGuides } from '../data/knowledge/guides';
import {
  KnowledgeCategorySlug,
  KnowledgeDifficulty,
  KnowledgeSubjectCategorySlug,
} from '../data/knowledge/types';
import { KnowledgeArticleCard } from './knowledge/KnowledgeArticleCard';
import { GlossaryDirectory } from './knowledge/GlossaryDirectory';
import { GuidesChecklistPanel } from './knowledge/GuidesChecklistPanel';
import { FinancialQuizzesPanel } from './knowledge/FinancialQuizzesPanel';

export type KnowledgeHubTab = 'articles' | 'glossary' | 'guides' | 'quizzes';

interface KnowledgeCentreProps {
  initialCategorySlug?: KnowledgeCategorySlug;
  initialTab?: KnowledgeHubTab;
}

export const KnowledgeCentre: React.FC<KnowledgeCentreProps> = ({
  initialCategorySlug,
  initialTab = 'articles',
}) => {
  const navigate = useNavigate();
  const resolvedInitialTab: KnowledgeHubTab =
    initialCategorySlug === 'glossary' ? 'glossary' : initialTab;

  const [activeTab, setActiveTab] = useState<KnowledgeHubTab>(resolvedInitialTab);
  const [selectedCategory, setSelectedCategory] = useState<
    KnowledgeSubjectCategorySlug | 'all'
  >(
    initialCategorySlug && initialCategorySlug !== 'glossary'
      ? initialCategorySlug
      : 'all'
  );
  const [difficulty, setDifficulty] = useState<KnowledgeDifficulty | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialCategorySlug === 'glossary') {
      setActiveTab('glossary');
      setSelectedCategory('all');
    } else if (initialCategorySlug) {
      setActiveTab('articles');
      setSelectedCategory(initialCategorySlug);
    } else {
      setActiveTab(initialTab);
      setSelectedCategory('all');
    }
  }, [initialCategorySlug, initialTab]);

  const activeCategoryMeta =
    selectedCategory !== 'all' ? getKnowledgeCategory(selectedCategory) : undefined;

  const featuredArticles = useMemo(() => getFeaturedArticles().slice(0, 3), []);

  const filteredArticles = useMemo(
    () =>
      searchArticles({
        query: searchQuery,
        categorySlug: selectedCategory,
        difficulty,
      }),
    [searchQuery, selectedCategory, difficulty]
  );

  const matchingGlossaryPreview = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchGlossary({
      query: searchQuery,
      categorySlug: selectedCategory,
    }).slice(0, 4);
  }, [searchQuery, selectedCategory]);

  const matchingGuidesPreview = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchGuides(searchQuery, selectedCategory).slice(0, 3);
  }, [searchQuery, selectedCategory]);

  const handleCategoryClick = (slug: KnowledgeCategorySlug) => {
    if (slug === 'glossary') {
      setActiveTab('glossary');
      setSelectedCategory('all');
      navigate('/knowledge/glossary');
      return;
    }
    setActiveTab('articles');
    setSelectedCategory(slug);
    navigate(`/knowledge/${slug}`);
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-10">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-gold-dim dark:hover:text-gold transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link
          to="/knowledge"
          onClick={() => {
            setActiveTab('articles');
            setSelectedCategory('all');
          }}
          className={
            activeCategoryMeta || activeTab !== 'articles'
              ? 'hover:text-gold-dim dark:hover:text-gold transition-colors'
              : 'font-semibold text-stone-900 dark:text-white'
          }
        >
          Knowledge Centre
        </Link>
        {activeCategoryMeta && (
          <>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-semibold text-stone-900 dark:text-white">
              {activeCategoryMeta.name}
            </span>
          </>
        )}
        {!activeCategoryMeta && activeTab !== 'articles' && (
          <>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-semibold text-stone-900 dark:text-white capitalize">
              {activeTab === 'glossary'
                ? 'Financial Glossary'
                : activeTab === 'guides'
                  ? 'Guides & Checklists'
                  : 'Literacy Quizzes'}
            </span>
          </>
        )}
      </nav>

      {/* Editorial Hero Header */}
      <div className="rounded-3xl border border-gold/25 bg-surface-card p-6 sm:p-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dim dark:text-gold">
              FinAura Financial Knowledge Centre &middot; Educational Resource Hub
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 dark:text-white leading-tight [text-wrap:balance]">
              {activeCategoryMeta
                ? activeCategoryMeta.name
                : 'Clear Financial Education Built for Indian Households'}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {activeCategoryMeta
                ? activeCategoryMeta.description
                : `Explore ${KNOWLEDGE_ARTICLES.length} structured educational articles, ${GLOSSARY_TERMS.length} plain-language glossary definitions, ${GUIDE_CHECKLISTS.length} interactive document checklists, and 7 category literacy quizzes—completely open access without registration.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground shrink-0">
            <span className="tabular-nums font-semibold text-stone-800 dark:text-stone-200">
              {KNOWLEDGE_ARTICLES.length} Articles
            </span>
            <span aria-hidden="true">&middot;</span>
            <span className="tabular-nums font-semibold text-stone-800 dark:text-stone-200">
              {GLOSSARY_TERMS.length} Terms
            </span>
            <span aria-hidden="true">&middot;</span>
            <span className="tabular-nums font-semibold text-stone-800 dark:text-stone-200">
              {GUIDE_CHECKLISTS.length} Checklists
            </span>
            <span aria-hidden="true">&middot;</span>
            <span className="tabular-nums font-semibold text-stone-800 dark:text-stone-200">
              7 Quizzes
            </span>
          </div>
        </div>

        {/* Mode Tabs */}
        <div
          role="tablist"
          aria-label="Knowledge Centre sections"
          className="flex flex-wrap items-center gap-2 pt-2 border-t border-gold/15"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'articles'}
            onClick={() => {
              setActiveTab('articles');
              if (initialCategorySlug === 'glossary') navigate('/knowledge');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'articles'
                ? 'bg-gold text-stone-950 font-bold'
                : 'bg-bg-dark dark:bg-zinc-900/70 text-stone-700 dark:text-stone-300 border border-gold/20 hover:border-gold/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Educational Articles ({KNOWLEDGE_ARTICLES.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'glossary'}
            onClick={() => {
              setActiveTab('glossary');
              navigate('/knowledge/glossary');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'glossary'
                ? 'bg-gold text-stone-950 font-bold'
                : 'bg-bg-dark dark:bg-zinc-900/70 text-stone-700 dark:text-stone-300 border border-gold/20 hover:border-gold/50'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Financial Glossary ({GLOSSARY_TERMS.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'guides'}
            onClick={() => {
              setActiveTab('guides');
              navigate('/knowledge/guides');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'guides'
                ? 'bg-gold text-stone-950 font-bold'
                : 'bg-bg-dark dark:bg-zinc-900/70 text-stone-700 dark:text-stone-300 border border-gold/20 hover:border-gold/50'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Guides &amp; Checklists ({GUIDE_CHECKLISTS.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quizzes'}
            onClick={() => {
              setActiveTab('quizzes');
              navigate('/knowledge/quizzes');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'quizzes'
                ? 'bg-gold text-stone-950 font-bold'
                : 'bg-bg-dark dark:bg-zinc-900/70 text-stone-700 dark:text-stone-300 border border-gold/20 hover:border-gold/50'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Literacy Quizzes (7)</span>
          </button>
        </div>
      </div>

      {/* Articles & Hub Discovery View */}
      {activeTab === 'articles' && (
        <div className="space-y-10">
          {/* Search & Topic Filters */}
          <div className="rounded-2xl border border-gold/20 bg-surface-card p-5 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-6 relative">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search Knowledge Centre articles, terms, and checklists"
                  placeholder="Search SIP, ELSS, Health Insurance, DICGC, EMI, GST, UAN, Retirement..."
                  className="w-full rounded-xl border border-gold/25 bg-bg-dark dark:bg-zinc-900/70 pl-10 pr-9 py-2.5 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear knowledge search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-stone-900 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="md:col-span-4">
                <select
                  aria-label="Filter articles by topic"
                  value={selectedCategory}
                  onChange={(e) => {
                    const next = e.target.value as KnowledgeSubjectCategorySlug | 'all';
                    setSelectedCategory(next);
                    navigate(next === 'all' ? '/knowledge' : `/knowledge/${next}`);
                  }}
                  className="w-full rounded-xl border border-gold/25 bg-bg-dark dark:bg-zinc-900/70 px-3.5 py-2.5 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold"
                >
                  <option value="all">All 7 Subject Categories ({KNOWLEDGE_ARTICLES.length})</option>
                  {KNOWLEDGE_CATEGORIES.filter((c) => !c.isGlossary).map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.number}. {c.name} ({getArticlesByCategory(c.slug as KnowledgeSubjectCategorySlug).length})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Filter by difficulty"
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(e.target.value as KnowledgeDifficulty | 'all')
                  }
                  className="w-full rounded-xl border border-gold/25 bg-bg-dark dark:bg-zinc-900/70 px-3.5 py-2.5 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold"
                >
                  <option value="all">All Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                </select>
              </div>
            </div>

            {/* Quick cross-match summary when searching */}
            {searchQuery.trim() !== '' &&
              (matchingGlossaryPreview.length > 0 || matchingGuidesPreview.length > 0) && (
                <div className="pt-3 border-t border-gold/10 flex flex-wrap items-center gap-4 text-xs">
                  {matchingGlossaryPreview.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('glossary');
                        navigate('/knowledge/glossary');
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      <span>
                        Found matching glossary definitions ({matchingGlossaryPreview.map((t) => t.term).join(', ')})
                      </span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                  {matchingGuidesPreview.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('guides');
                        navigate('/knowledge/guides');
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-gold-dim dark:text-gold hover:underline cursor-pointer"
                    >
                      <span>
                        Open matching checklists ({matchingGuidesPreview.length})
                      </span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}
          </div>

          {/* 8 Educational Category Cards (Shown when viewing full Hub without search/filter) */}
          {selectedCategory === 'all' && searchQuery.trim() === '' && difficulty === 'all' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                    8 Educational Categories
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Browse structured subject paths or jump straight into the 126-term Financial Glossary.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {KNOWLEDGE_CATEGORIES.map((cat) => {
                  const countLabel = cat.isGlossary
                    ? `${GLOSSARY_TERMS.length} terms`
                    : `${getArticlesByCategory(cat.slug as KnowledgeSubjectCategorySlug).length} articles`;

                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => handleCategoryClick(cat.slug)}
                      className="group text-left rounded-2xl border border-gold/20 bg-surface-card p-5 hover:border-gold/60 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-2">
                          <span className="font-mono font-semibold text-gold-dim dark:text-gold">
                            {cat.number}
                          </span>
                          <span className="tabular-nums">{countLabel}</span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white group-hover:text-gold-dim dark:group-hover:text-gold transition-colors mb-1.5">
                          {cat.name}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                          {cat.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-gold/10 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">{cat.officialAuthority}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-gold-dim dark:text-gold group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Featured Articles Showcase (Full Hub Overview) */}
          {selectedCategory === 'all' && searchQuery.trim() === '' && difficulty === 'all' && (
            <div className="space-y-4">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                    Featured Reading Guides
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Foundational topics across mutual funds, health/term protection, and bank safety.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {featuredArticles.map((article) => (
                  <KnowledgeArticleCard key={article.id} article={article} compact />
                ))}
              </div>
            </div>
          )}

          {/* Filtered Article Grid */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                  {activeCategoryMeta
                    ? `${activeCategoryMeta.name} Articles`
                    : searchQuery.trim() || difficulty !== 'all'
                      ? 'Matching Educational Articles'
                      : `Complete Library (${KNOWLEDGE_ARTICLES.length} Articles)`}
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Showing {filteredArticles.length} of {KNOWLEDGE_ARTICLES.length} educational guides
                </p>
              </div>

              {(selectedCategory !== 'all' || searchQuery || difficulty !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setDifficulty('all');
                    navigate('/knowledge');
                  }}
                  className="text-xs font-semibold text-gold-dim dark:text-gold hover:underline cursor-pointer"
                >
                  View all {KNOWLEDGE_ARTICLES.length} articles
                </button>
              )}
            </div>

            {filteredArticles.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gold/30 bg-surface-card p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-stone-900 dark:text-white">
                  No articles matched your search or difficulty filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setDifficulty('all');
                    navigate('/knowledge');
                  }}
                  className="px-4 py-2 rounded-xl bg-gold text-stone-950 text-xs font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredArticles.map((article) => (
                  <KnowledgeArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'glossary' && <GlossaryDirectory />}
      {activeTab === 'guides' && <GuidesChecklistPanel />}
      {activeTab === 'quizzes' && <FinancialQuizzesPanel />}

      {/* Educational & Regulatory Disclosure Footer */}
      <div className="rounded-2xl border border-gold/20 bg-bg-dark-2/70 dark:bg-zinc-900/50 p-5 sm:p-6 flex items-start gap-3.5">
        <ShieldCheck className="w-5 h-5 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
        <div className="text-xs text-muted-foreground leading-relaxed space-y-1">
          <p className="font-semibold text-stone-900 dark:text-white">
            Educational Content &amp; Regulatory Scope Disclosure
          </p>
          <p>
            {activeCategoryMeta
              ? activeCategoryMeta.defaultDisclosure
              : 'All articles, glossary entries, checklists, and quizzes in the FinAura Financial Knowledge Centre are provided strictly for public financial literacy. FinAura Capital (AMFI Registered Mutual Fund Distributor, ARN-353581) facilitates Regular Plan mutual funds only via NJ Wealth and is NOT a SEBI Registered Investment Adviser (RIA), IRDAI-licensed insurer/broker, bank/NBFC, ICAI CA, or EPFO entity.'}
          </p>
        </div>
      </div>
    </section>
  );
};
