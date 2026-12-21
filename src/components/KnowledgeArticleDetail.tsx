import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { KnowledgeArticle, KnowledgeCategoryMeta } from '../data/knowledge/types';
import { getRelatedArticlesFor } from '../data/knowledge/articles';
import { getCalculatorEntry } from '../lib/calculatorRegistry';
import { getServiceById } from '../data/servicesData';
import { KnowledgeArticleCard } from './knowledge/KnowledgeArticleCard';
import {
  AnimatedSection,
  PremiumCard,
  PremiumPageLayout,
  RevealText,
} from './premium';

interface KnowledgeArticleDetailProps {
  categoryMeta: KnowledgeCategoryMeta;
  article: KnowledgeArticle;
}

export const KnowledgeArticleDetail: React.FC<KnowledgeArticleDetailProps> = ({
  categoryMeta,
  article,
}) => {
  const relatedCalculators = useMemo(
    () =>
      article.relatedCalculatorIds
        .map((id) => getCalculatorEntry(id))
        .filter((calc): calc is NonNullable<typeof calc> => Boolean(calc)),
    [article.relatedCalculatorIds]
  );

  const relatedServices = useMemo(
    () =>
      article.relatedServiceIds
        .map((id) => getServiceById(id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [article.relatedServiceIds]
  );

  const relatedArticles = useMemo(() => getRelatedArticlesFor(article), [article]);

  return (
    <PremiumPageLayout as="article" tone="primary" showProgressBar>
      {/* Editorial Header Band */}
      <div className="w-full bg-[#F5F5F7] dark:bg-[#161618] border-b border-[#E5E7EB] dark:border-white/10 pt-8 sm:pt-12 pb-10 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Breadcrumbs */}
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
              className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
            >
              Knowledge Centre
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <Link
              to={`/knowledge/${categoryMeta.slug}`}
              className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
            >
              {categoryMeta.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] line-clamp-1">
              {article.title}
            </span>
          </nav>

          {/* Header Typography */}
          <header className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
              <Link
                to={`/knowledge/${categoryMeta.slug}`}
                className="font-semibold uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399] hover:underline"
              >
                {categoryMeta.name}
              </Link>
              <span aria-hidden="true">&middot;</span>
              <span>{article.readingTimeMinutes} min read</span>
              <span aria-hidden="true">&middot;</span>
              <span>{article.difficulty} Level</span>
              <span aria-hidden="true">&middot;</span>
              <span>Last reviewed {article.lastVerifiedDate}</span>
            </div>

            <RevealText
              as="h1"
              className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.09] [text-wrap:balance]"
            >
              {article.title}
            </RevealText>

            <p className="text-base sm:text-xl text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed max-w-3xl">
              {article.summary}
            </p>
          </header>
        </div>
      </div>

      {/* Reading Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Main Reading Column (Optimal Measure) */}
          <div className="lg:col-span-8 space-y-10 max-w-prose">
            {/* Inline Mobile TOC */}
            {article.sections.length > 1 && (
              <PremiumCard tone="subtle" className="lg:hidden p-5 space-y-2.5 rounded-2xl">
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399]">
                  In This Article
                </h2>
                <ol className="space-y-1.5 text-sm">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#059669] dark:hover:text-[#34D399] hover:underline"
                      >
                        0{idx + 1}. {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </PremiumCard>
            )}

            {/* Educational Body Sections */}
            {article.sections.map((section, secIdx) => (
              <AnimatedSection
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-4"
              >
                <h2 className="text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                  <span className="font-mono text-sm font-semibold text-[#059669] dark:text-[#D4AF37] mr-2.5">
                    0{secIdx + 1}.
                  </span>
                  {section.heading}
                </h2>

                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-[16px] sm:text-[17px] text-[#1D1D1F]/90 dark:text-[#F5F5F7]/90 leading-[1.78] ${
                      secIdx === 0 && pIdx === 0
                        ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-[#059669] dark:first-letter:text-[#D4AF37] first-letter:float-left first-letter:mr-2.5 first-letter:leading-none'
                        : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pl-5 list-disc text-[15.5px] text-[#1D1D1F]/90 dark:text-[#F5F5F7]/90 leading-relaxed pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </AnimatedSection>
            ))}

            {/* Practical Illustrative Example */}
            <AnimatedSection>
              <PremiumCard tone="subtle" className="p-6 sm:p-8 space-y-3 border-[#D4AF37]/30">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#059669] dark:text-[#34D399]">
                  Practical Illustrative Example
                </div>
                <h3 className="text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {article.illustrativeExample.title}
                </h3>
                <p className="text-sm text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85 leading-relaxed">
                  <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Scenario:{' '}
                  </strong>
                  {article.illustrativeExample.scenario}
                </p>
                <p className="text-sm text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85 leading-relaxed">
                  <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Outcome:{' '}
                  </strong>
                  {article.illustrativeExample.outcome}
                </p>
                <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] pt-3 border-t border-[#E5E7EB] dark:border-white/10 leading-relaxed">
                  {article.illustrativeExample.caveat}
                </p>
              </PremiumCard>
            </AnimatedSection>

            {/* Key Takeaways */}
            <AnimatedSection>
              <PremiumCard className="p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Key Takeaways
                </h2>
                <ul className="space-y-3">
                  {article.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#1D1D1F]/90 dark:text-[#F5F5F7]/90 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#059669] dark:text-[#34D399] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </PremiumCard>
            </AnimatedSection>

            {/* Official Authority References */}
            {article.officialReferences.length > 0 && (
              <AnimatedSection>
                <PremiumCard className="p-6 sm:p-8 space-y-3.5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Official Regulatory &amp; Authority Sources
                  </h2>
                  <div className="flex flex-col gap-2">
                    {article.officialReferences.map((ref) => (
                      <a
                        key={ref.url + ref.label}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] px-4 py-3 text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/55 transition-colors"
                      >
                        <span>
                          {ref.label}{' '}
                          <span className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                            ({ref.authority})
                          </span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#059669] dark:text-[#D4AF37] shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </PremiumCard>
              </AnimatedSection>
            )}

            {/* Regulatory Disclosure */}
            <PremiumCard tone="subtle" className="p-5 sm:p-6 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed space-y-1">
                <p className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Disclosure &amp; Educational Scope
                </p>
                <p>{article.regulatoryDisclosure}</p>
              </div>
            </PremiumCard>
          </div>

          {/* Right Margin Rail (Sticky Desktop) */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            {/* Desktop Table of Contents */}
            {article.sections.length > 1 && (
              <PremiumCard tone="subtle" className="hidden lg:block p-6 space-y-3">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6E6E73] dark:text-[#A1A1A6]">
                  Table of Contents
                </h2>
                <ol className="space-y-2 text-sm border-l border-[#E5E7EB] dark:border-white/10">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block pl-4 -ml-[1px] py-0.5 text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] hover:border-l-2 hover:border-[#059669] leading-snug transition-colors"
                      >
                        0{idx + 1}. {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </PremiumCard>
            )}

            {/* Related Calculators */}
            {relatedCalculators.length > 0 && (
              <PremiumCard className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#059669] dark:text-[#34D399]">
                  <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Try Related Calculators</span>
                </div>
                <div className="space-y-2">
                  {relatedCalculators.map((calc) => (
                    <Link
                      key={calc.id}
                      to={`/calculators/${calc.id}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] px-3.5 py-2.5 text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/55 transition-colors"
                    >
                      <span>{calc.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </PremiumCard>
            )}

            {/* Related Financial Services */}
            {relatedServices.length > 0 && (
              <PremiumCard className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9A7418] dark:text-[#D4AF37]">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Related Service Guides</span>
                </div>
                <div className="space-y-2">
                  {relatedServices.map((svc) => (
                    <Link
                      key={svc.id}
                      to={`/services/${svc.verticalSlug}/${svc.slug}`}
                      className="block rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] px-3.5 py-2.5 hover:border-[#D4AF37]/55 transition-colors"
                    >
                      <div className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {svc.name}
                      </div>
                      <div className="text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
                        {svc.authorization.verified ? 'Verified MFD Workflow' : svc.authorization.status}
                      </div>
                    </Link>
                  ))}
                </div>
              </PremiumCard>
            )}

            <Link
              to={`/knowledge/${categoryMeta.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline px-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to {categoryMeta.name}</span>
            </Link>
          </aside>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="pt-10 border-t border-[#E5E7EB] dark:border-white/10 space-y-5">
            <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {relatedArticles.map((rel) => (
                <KnowledgeArticleCard key={rel.id} article={rel} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </PremiumPageLayout>
  );
};
