import React, { Suspense, useEffect, useMemo, useState } from 'react';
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
import { lazyWithRetry } from '../lib/lazyWithRetry';
import { KnowledgeArticleCard } from './knowledge/KnowledgeArticleCard';
import {
  AnimatedCounter,
  AnimatedSection,
  HorizontalShowcase,
  PremiumButton,
  PremiumCard,
  PremiumPageLayout,
  RevealText,
} from './premium';

const GlossaryDirectory = lazyWithRetry(() =>
  import('./knowledge/GlossaryDirectory').then((m) => ({ default: m.GlossaryDirectory }))
);
const GuidesChecklistPanel = lazyWithRetry(() =>
  import('./knowledge/GuidesChecklistPanel').then((m) => ({ default: m.GuidesChecklistPanel }))
);
const FinancialQuizzesPanel = lazyWithRetry(() =>
  import('./knowledge/FinancialQuizzesPanel').then((m) => ({ default: m.FinancialQuizzesPanel }))
);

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
    <PremiumPageLayout as="section" tone="secondary">
      {/* Editorial Hero Header Band */}
      <div className="w-full bg-[#FFFFFF] dark:bg-[#0B0B0D] border-b border-[#E5E7EB] dark:border-white/10 pt-8 sm:pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6]"
          >
            <Link to="/" className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <Link
              to="/knowledge"
              onClick={() => {
                setActiveTab('articles');
                setSelectedCategory('all');
              }}
              className={
                activeCategoryMeta || activeTab !== 'articles'
                  ? 'hover:text-[#059669] dark:hover:text-[#34D399] transition-colors'
                  : 'font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]'
              }
            >
              Knowledge Centre
            </Link>
            {activeCategoryMeta && (
              <>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {activeCategoryMeta.name}
                </span>
              </>
            )}
            {!activeCategoryMeta && activeTab !== 'articles' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] capitalize">
                  {activeTab === 'glossary'
                    ? 'Financial Glossary'
                    : activeTab === 'guides'
                      ? 'Guides & Checklists'
                      : 'Literacy Quizzes'}
                </span>
              </>
            )}
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34D399]">
                FinAura Financial Knowledge Centre &middot; Educational Resource Hub
              </p>
              <RevealText
                as="h1"
                masked
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.08] [text-wrap:balance]"
              >
                {activeCategoryMeta
                  ? activeCategoryMeta.name
                  : 'Clear Financial Education Built for Indian Households'}
              </RevealText>
              <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                {activeCategoryMeta
                  ? activeCategoryMeta.description
                  : `Explore ${KNOWLEDGE_ARTICLES.length} structured educational articles, ${GLOSSARY_TERMS.length} plain-language glossary definitions, ${GUIDE_CHECKLISTS.length} interactive document checklists, and 7 category literacy quizzes—completely open access without registration.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E6E73] dark:text-[#A1A1A6] shrink-0 pb-1">
              <span className="tabular-nums font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                <AnimatedCounter value={KNOWLEDGE_ARTICLES.length} /> Articles
              </span>
              <span aria-hidden="true">&middot;</span>
              <span className="tabular-nums font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                <AnimatedCounter value={GLOSSARY_TERMS.length} /> Terms
              </span>
              <span aria-hidden="true">&middot;</span>
              <span className="tabular-nums font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                <AnimatedCounter value={GUIDE_CHECKLISTS.length} /> Checklists
              </span>
              <span aria-hidden="true">&middot;</span>
              <span className="tabular-nums font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                <AnimatedCounter value={7} /> Quizzes
              </span>
            </div>
          </div>

          {/* Mode Tabs */}
          <div
            role="tablist"
            aria-label="Knowledge Centre sections"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'articles'}
              onClick={() => {
                setActiveTab('articles');
                if (initialCategorySlug === 'glossary') navigate('/knowledge');
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                activeTab === 'articles'
                  ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white dark:bg-[#059669] dark:border-[#059669]'
                  : 'bg-[#F5F5F7] dark:bg-[#161618] border-[#E5E7EB] dark:border-white/10 text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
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
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                activeTab === 'glossary'
                  ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white dark:bg-[#059669] dark:border-[#059669]'
                  : 'bg-[#F5F5F7] dark:bg-[#161618] border-[#E5E7EB] dark:border-white/10 text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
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
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                activeTab === 'guides'
                  ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white dark:bg-[#059669] dark:border-[#059669]'
                  : 'bg-[#F5F5F7] dark:bg-[#161618] border-[#E5E7EB] dark:border-white/10 text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" aria-hidden="true" />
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
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                activeTab === 'quizzes'
                  ? 'bg-[#1D1D1F] border-[#1D1D1F] text-white dark:bg-[#059669] dark:border-[#059669]'
                  : 'bg-[#F5F5F7] dark:bg-[#161618] border-[#E5E7EB] dark:border-white/10 text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Literacy Quizzes (7)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Articles & Hub Discovery View */}
        {activeTab === 'articles' && (
          <div className="space-y-12">
            {/* Search & Topic Filters */}
            <PremiumCard className="p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-6 relative">
                  <Search className="w-4 h-4 text-[#6E6E73] dark:text-[#A1A1A6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search Knowledge Centre articles, terms, and checklists"
                    placeholder="Search SIP, ELSS, Health Insurance, DICGC, EMI, GST, UAN, Retirement..."
                    className="w-full h-11 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] pl-10 pr-9 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#6E6E73]/80 focus:outline-none focus:border-[#059669] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear knowledge search"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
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
                    className="w-full h-11 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] px-3.5 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:border-[#059669] transition-colors"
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
                    className="w-full h-11 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] px-3.5 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:border-[#059669] transition-colors"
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
                  <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/10 flex flex-wrap items-center gap-4 text-xs">
                    {matchingGlossaryPreview.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('glossary');
                          navigate('/knowledge/glossary');
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-[#059669] dark:text-[#34D399] hover:underline cursor-pointer"
                      >
                        <span>
                          Found matching glossary definitions ({matchingGlossaryPreview.map((t) => t.term).join(', ')})
                        </span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    )}
                    {matchingGuidesPreview.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('guides');
                          navigate('/knowledge/guides');
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-[#9A7418] dark:text-[#D4AF37] hover:underline cursor-pointer"
                      >
                        <span>
                          Open matching checklists ({matchingGuidesPreview.length})
                        </span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}
            </PremiumCard>

            {/* 8 Educational Category Cards */}
            {selectedCategory === 'all' && searchQuery.trim() === '' && difficulty === 'all' && (
              <AnimatedSection className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    8 Educational Categories
                  </h2>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                    Browse structured subject paths or jump straight into the {GLOSSARY_TERMS.length}-term Financial Glossary.
                  </p>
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
                        className="group text-left rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1C1C1E] p-5 hover:-translate-y-0.5 hover:border-[#059669]/45 dark:hover:border-[#D4AF37]/45 hover:shadow-[0_12px_28px_-20px_rgba(15,23,42,0.18)] transition-[border-color,transform,box-shadow] duration-200 flex flex-col justify-between gap-4 cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-2.5">
                            <span className="font-mono font-semibold text-[#059669] dark:text-[#D4AF37]">
                              {cat.number}
                            </span>
                            <span className="tabular-nums">{countLabel}</span>
                          </div>
                          <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors mb-1.5">
                            {cat.name}
                          </h3>
                          <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed line-clamp-3">
                            {cat.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/8 flex items-center justify-between text-xs">
                          <span className="text-[#6E6E73] dark:text-[#A1A1A6] truncate pr-2">
                            {cat.officialAuthority}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399] group-hover:translate-x-0.5 transition-transform shrink-0" aria-hidden="true" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </AnimatedSection>
            )}

            {/* Featured Reading Guides */}
            {selectedCategory === 'all' && searchQuery.trim() === '' && difficulty === 'all' && (
              <AnimatedSection>
                <HorizontalShowcase
                  title="Featured Reading Guides"
                  subtitle="Foundational topics across mutual funds, health/term protection, and bank safety."
                  ariaLabel="Featured educational reading guides"
                  itemClassName="md:w-[340px] lg:w-[376px] md:shrink-0"
                >
                  {featuredArticles.map((article) => (
                    <KnowledgeArticleCard key={article.id} article={article} compact />
                  ))}
                </HorizontalShowcase>
              </AnimatedSection>
            )}

            {/* Filtered Article Grid */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {activeCategoryMeta
                      ? `${activeCategoryMeta.name} Articles`
                      : searchQuery.trim() || difficulty !== 'all'
                        ? 'Matching Educational Articles'
                        : `Complete Library (${KNOWLEDGE_ARTICLES.length} Articles)`}
                  </h2>
                  <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5 tabular-nums">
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
                    className="text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline cursor-pointer"
                  >
                    View all {KNOWLEDGE_ARTICLES.length} articles
                  </button>
                )}
              </div>

              {filteredArticles.length === 0 ? (
                <PremiumCard className="p-10 sm:p-14 text-center space-y-3 border-dashed">
                  <p className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    No articles matched your search or difficulty filter.
                  </p>
                  <PremiumButton
                    variant="primary"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                      setDifficulty('all');
                      navigate('/knowledge');
                    }}
                  >
                    Reset Filters
                  </PremiumButton>
                </PremiumCard>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {filteredArticles.map((article) => (
                    <KnowledgeArticleCard key={article.id} article={article} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'glossary' && (
          <Suspense
            fallback={
              <PremiumCard className="p-10 text-center text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                Loading glossary...
              </PremiumCard>
            }
          >
            <GlossaryDirectory />
          </Suspense>
        )}
        {activeTab === 'guides' && (
          <Suspense
            fallback={
              <PremiumCard className="p-10 text-center text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                Loading checklists...
              </PremiumCard>
            }
          >
            <GuidesChecklistPanel />
          </Suspense>
        )}
        {activeTab === 'quizzes' && (
          <Suspense
            fallback={
              <PremiumCard className="p-10 text-center text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                Loading quizzes...
              </PremiumCard>
            }
          >
            <FinancialQuizzesPanel />
          </Suspense>
        )}

        {/* Educational & Regulatory Disclosure Footer */}
        <PremiumCard className="p-5 sm:p-6 flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed space-y-1">
            <p className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Educational Content &amp; Regulatory Scope Disclosure
            </p>
            <p>
              {activeCategoryMeta
                ? activeCategoryMeta.defaultDisclosure
                : 'All articles, glossary entries, checklists, and quizzes in the FinAura Financial Knowledge Centre are provided strictly for public financial literacy. FinAura Capital (AMFI Registered Mutual Fund Distributor, ARN-353581) facilitates Regular Plan mutual funds only via NJ Wealth and is NOT a SEBI Registered Investment Adviser (RIA), IRDAI-licensed insurer/broker, bank/NBFC, ICAI CA, or EPFO entity.'}
            </p>
          </div>
        </PremiumCard>
      </div>
    </PremiumPageLayout>
  );
};
