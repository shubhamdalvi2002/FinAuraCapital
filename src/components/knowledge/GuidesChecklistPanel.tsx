import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckSquare,
  ExternalLink,
  RotateCcw,
  ShieldAlert,
  Square,
} from 'lucide-react';
import { GUIDE_CHECKLISTS, searchGuides } from '../../data/knowledge/guides';
import { SUBJECT_CATEGORIES, getKnowledgeCategory } from '../../data/knowledge/categories';
import { KnowledgeSubjectCategorySlug } from '../../data/knowledge/types';
import { getArticleById } from '../../data/knowledge/articles';
import { getCalculatorEntry } from '../../lib/calculatorRegistry';
import { PremiumCard } from '../premium';

export const GuidesChecklistPanel: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    KnowledgeSubjectCategorySlug | 'all'
  >('all');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [activeGuideId, setActiveGuideId] = useState<string>(GUIDE_CHECKLISTS[0].id);

  const visibleGuides = useMemo(
    () => searchGuides('', selectedCategory),
    [selectedCategory]
  );

  const activeGuide =
    visibleGuides.find((g) => g.id === activeGuideId) ?? visibleGuides[0] ?? GUIDE_CHECKLISTS[0];

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const completedInActive = activeGuide.generalDocuments.filter(
    (_, idx) => checkedItems[`${activeGuide.id}-${idx}`]
  ).length;

  const resetActiveGuide = () => {
    setCheckedItems((prev) => {
      const next = { ...prev };
      activeGuide.generalDocuments.forEach((_, idx) => {
        delete next[`${activeGuide.id}-${idx}`];
      });
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <PremiumCard className="p-5 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Practical Guides &amp; Document Checklists ({GUIDE_CHECKLISTS.length})
            </h2>
            <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mt-1 max-w-2xl">
              Interactive preparation checklists clearly distinguishing general baseline documentation from eligibility or provider-specific rules. Checked items remain locally on your browser session only.
            </p>
          </div>
          <select
            aria-label="Filter checklists by category"
            value={selectedCategory}
            onChange={(e) => {
              const cat = e.target.value as KnowledgeSubjectCategorySlug | 'all';
              setSelectedCategory(cat);
              const first = searchGuides('', cat)[0];
              if (first) setActiveGuideId(first.id);
            }}
            className="h-11 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] px-3.5 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none focus:border-[#059669] shrink-0"
          >
            <option value="all">All 7 Subject Categories</option>
            {SUBJECT_CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </PremiumCard>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Guide Selector Rail */}
        <div className="lg:col-span-4 space-y-2">
          {visibleGuides.map((guide) => {
            const cat = getKnowledgeCategory(guide.categorySlug);
            const isSelected = activeGuide.id === guide.id;
            const doneCount = guide.generalDocuments.filter(
              (_, idx) => checkedItems[`${guide.id}-${idx}`]
            ).length;

            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setActiveGuideId(guide.id)}
                className={`w-full text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#059669] bg-[#059669]/6 dark:bg-[#059669]/12'
                    : 'border-[#E5E7EB] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1C1C1E] hover:border-[#059669]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] mb-1">
                  <span className="font-semibold text-[#059669] dark:text-[#34D399]">
                    {cat?.shortName}
                  </span>
                  <span className="tabular-nums">
                    {doneCount}/{guide.generalDocuments.length} ready
                  </span>
                </div>
                <div className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                  {guide.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Checklist Detail */}
        <PremiumCard className="lg:col-span-8 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-[#E5E7EB] dark:border-white/10">
            <div>
              <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-1">
                {getKnowledgeCategory(activeGuide.categorySlug)?.name} &middot; Verified {activeGuide.lastVerifiedDate}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                {activeGuide.title}
              </h3>
              <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mt-1.5 leading-relaxed">
                {activeGuide.summary}
              </p>
            </div>
            {completedInActive > 0 && (
              <button
                type="button"
                onClick={resetActiveGuide}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E5E7EB] dark:border-white/15 text-xs font-semibold text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white shrink-0 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset checks</span>
              </button>
            )}
          </div>

          {/* Section 1: General Document Checklist */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                1. General Baseline Document Checklist
              </h4>
              <span className="text-xs font-semibold tabular-nums text-[#059669] dark:text-[#34D399]">
                {completedInActive} of {activeGuide.generalDocuments.length} checked
              </span>
            </div>

            <div className="space-y-2">
              {activeGuide.generalDocuments.map((doc, idx) => {
                const key = `${activeGuide.id}-${idx}`;
                const checked = Boolean(checkedItems[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleItem(key)}
                    aria-pressed={checked}
                    className={`w-full text-left flex items-start gap-3 rounded-2xl border p-4 transition-colors cursor-pointer ${
                      checked
                        ? 'border-[#059669]/40 bg-[#059669]/6 dark:bg-[#059669]/12'
                        : 'border-[#E5E7EB] dark:border-white/8 bg-[#F5F5F7] dark:bg-[#161618] hover:border-[#059669]/40'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-[#059669] dark:text-[#34D399] mt-0.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Square className="w-4 h-4 text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5 shrink-0" aria-hidden="true" />
                    )}
                    <span
                      className={`text-sm leading-relaxed ${
                        checked
                          ? 'text-[#6E6E73] dark:text-[#A1A1A6] line-through'
                          : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                      }`}
                    >
                      {doc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Provider / Eligibility Variations */}
          <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/6 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[#8A6A16] dark:text-[#E8C97A] text-xs font-bold uppercase tracking-[0.14em]">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>2. Eligibility &amp; Provider-Specific Variations</span>
            </div>
            <ul className="space-y-1.5 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] list-disc pl-5">
              {activeGuide.providerOrEligibilityNotes.map((note, idx) => (
                <li key={idx} className="leading-relaxed">
                  {note}
                </li>
              ))}
            </ul>
          </div>

          {/* Security / Safety Reminder */}
          <div className="rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] p-4 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-[#9A7418] dark:text-[#D4AF37] mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
              <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                Security &amp; Privacy Notice:{' '}
              </strong>
              {activeGuide.safetyReminder}
            </p>
          </div>

          {/* Linked Articles, Calculators & Official Portals */}
          <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/10 flex flex-wrap items-center gap-3 text-xs">
            {activeGuide.relatedArticleIds.map((id) => {
              const art = getArticleById(id);
              if (!art) return null;
              return (
                <Link
                  key={art.id}
                  to={`/knowledge/${art.categorySlug}/${art.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#9A7418] dark:text-[#D4AF37] hover:underline"
                >
                  <span>{art.title}</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              );
            })}
            {activeGuide.relatedCalculatorIds.map((id) => {
              const calc = getCalculatorEntry(id);
              if (!calc) return null;
              return (
                <Link
                  key={id}
                  to={`/calculators/${id}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#059669] dark:text-[#34D399] hover:underline"
                >
                  <Calculator className="w-3 h-3" aria-hidden="true" />
                  <span>{calc.shortLabel} Calculator</span>
                </Link>
              );
            })}
            {activeGuide.officialReferences.map((ref) => (
              <a
                key={ref.url + ref.label}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white underline"
              >
                <span>{ref.label}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </PremiumCard>
      </div>
    </div>
  );
};
