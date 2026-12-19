import React, { useEffect, useMemo, useState } from 'react';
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

interface KnowledgeArticleDetailProps {
  categoryMeta: KnowledgeCategoryMeta;
  article: KnowledgeArticle;
}

export const KnowledgeArticleDetail: React.FC<KnowledgeArticleDetailProps> = ({
  categoryMeta,
  article,
}) => {
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / scrollHeight) * 100));
      setReadProgress(pct);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [article.id]);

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
    <article className="pb-16">
      {/* Subtle Horizontal Reading Depth Indicator */}
      <div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gold/20 z-[210] pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gold transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="pt-8 sm:pt-10 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link to="/" className="hover:text-gold-dim dark:hover:text-gold transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link
            to="/knowledge"
            className="hover:text-gold-dim dark:hover:text-gold transition-colors"
          >
            Knowledge Centre
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link
            to={`/knowledge/${categoryMeta.slug}`}
            className="hover:text-gold-dim dark:hover:text-gold transition-colors"
          >
            {categoryMeta.name}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="font-semibold text-stone-900 dark:text-white line-clamp-1">
            {article.title}
          </span>
        </nav>

        {/* Editorial Article Header */}
        <header className="border-b border-gold/20 pb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <Link
              to={`/knowledge/${categoryMeta.slug}`}
              className="font-semibold uppercase tracking-wider text-gold-dim dark:text-gold hover:underline"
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

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-stone-900 dark:text-white leading-tight max-w-4xl [text-wrap:balance]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            {article.summary}
          </p>
        </header>

        {/* Two-Column Asymmetric Reading Canvas (8 cols body / 4 cols TOC & tools) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Reading Column */}
          <div className="lg:col-span-8 space-y-8 max-w-3xl">
            {/* Inline Mobile TOC */}
            {article.sections.length > 1 && (
              <div className="lg:hidden rounded-2xl border border-gold/20 bg-surface-card p-5 space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold">
                  In This Article
                </h2>
                <ol className="space-y-1.5 text-sm">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-stone-700 dark:text-stone-300 hover:text-gold-dim dark:hover:text-gold hover:underline"
                      >
                        0{idx + 1}. {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Educational Body Sections */}
            {article.sections.map((section, secIdx) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white leading-snug">
                  <span className="font-mono text-sm font-semibold text-gold-dim dark:text-gold mr-2">
                    0{secIdx + 1}.
                  </span>
                  {section.heading}
                </h2>

                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-[15.5px] sm:text-base text-stone-800 dark:text-stone-200 leading-[1.78] ${
                      secIdx === 0 && pIdx === 0
                        ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-gold-dim dark:first-letter:text-gold first-letter:float-left first-letter:mr-2.5 first-letter:leading-none'
                        : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pl-5 list-disc text-[15px] text-stone-800 dark:text-stone-200 leading-relaxed pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Practical Illustrative Example */}
            <section className="rounded-2xl border border-gold/30 bg-surface-card p-6 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Practical Illustrative Example
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-white">
                {article.illustrativeExample.title}
              </h3>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                <strong className="text-stone-900 dark:text-white">Scenario: </strong>
                {article.illustrativeExample.scenario}
              </p>
              <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                <strong className="text-stone-900 dark:text-white">Outcome: </strong>
                {article.illustrativeExample.outcome}
              </p>
              <p className="text-xs text-muted-foreground pt-2 border-t border-gold/15 leading-relaxed">
                {article.illustrativeExample.caveat}
              </p>
            </section>

            {/* Key Takeaways */}
            <section className="rounded-2xl border border-gold/20 bg-surface-card p-6 space-y-3.5">
              <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-white">
                Key Takeaways
              </h2>
              <ul className="space-y-2.5">
                {article.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Official Authority References */}
            {article.officialReferences.length > 0 && (
              <section className="rounded-2xl border border-gold/20 bg-surface-card p-6 space-y-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white">
                  Official Regulatory &amp; Authority Sources
                </h2>
                <div className="flex flex-col gap-2">
                  {article.officialReferences.map((ref) => (
                    <a
                      key={ref.url + ref.label}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-3 rounded-xl border border-gold/15 bg-bg-dark dark:bg-zinc-900/50 px-4 py-2.5 text-sm font-medium text-stone-800 dark:text-stone-200 hover:border-gold transition-colors"
                    >
                      <span>
                        {ref.label}{' '}
                        <span className="text-xs text-muted-foreground">
                          ({ref.authority})
                        </span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-gold-dim dark:text-gold shrink-0" />
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Regulatory Disclosure */}
            <div className="rounded-2xl border border-gold/25 bg-bg-dark-2/70 dark:bg-zinc-900/50 p-5 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-gold-dim dark:text-gold shrink-0 mt-0.5" />
              <div className="text-xs text-muted-foreground leading-relaxed space-y-1">
                <p className="font-semibold text-stone-900 dark:text-white">
                  Disclosure &amp; Educational Scope
                </p>
                <p>{article.regulatoryDisclosure}</p>
              </div>
            </div>
          </div>

          {/* Right Margin Rail (Sticky Desktop) */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            {/* Desktop Table of Contents */}
            {article.sections.length > 1 && (
              <div className="hidden lg:block rounded-2xl border border-gold/20 bg-surface-card p-5 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold">
                  Table of Contents
                </h2>
                <ol className="space-y-2 text-sm">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-stone-700 dark:text-stone-300 hover:text-gold-dim dark:hover:text-gold hover:underline leading-snug block"
                      >
                        0{idx + 1}. {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Related Calculators */}
            {relatedCalculators.length > 0 && (
              <div className="rounded-2xl border border-gold/20 bg-surface-card p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Try Related Calculators</span>
                </div>
                <div className="space-y-2">
                  {relatedCalculators.map((calc) => (
                    <Link
                      key={calc.id}
                      to={`/calculators/${calc.id}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-gold/15 bg-bg-dark dark:bg-zinc-900/50 px-3.5 py-2.5 text-sm font-semibold text-stone-900 dark:text-white hover:border-emerald-500 transition-colors"
                    >
                      <span>{calc.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Related Financial Services */}
            {relatedServices.length > 0 && (
              <div className="rounded-2xl border border-gold/20 bg-surface-card p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Related Service Guides</span>
                </div>
                <div className="space-y-2">
                  {relatedServices.map((svc) => (
                    <Link
                      key={svc.id}
                      to={`/services/${svc.verticalSlug}/${svc.slug}`}
                      className="block rounded-xl border border-gold/15 bg-bg-dark dark:bg-zinc-900/50 px-3.5 py-2.5 hover:border-gold transition-colors"
                    >
                      <div className="text-sm font-semibold text-stone-900 dark:text-white">
                        {svc.name}
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        {svc.authorization.verified ? 'Verified MFD Workflow' : svc.authorization.status}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <Link
              to={`/knowledge/${categoryMeta.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-gold-dim dark:text-gold hover:underline px-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to {categoryMeta.name}</span>
            </Link>
          </aside>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="pt-8 border-t border-gold/20 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedArticles.map((rel) => (
                <KnowledgeArticleCard key={rel.id} article={rel} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
