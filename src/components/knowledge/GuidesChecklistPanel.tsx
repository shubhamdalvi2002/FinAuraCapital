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
      <div className="rounded-2xl border border-gold/20 bg-surface-card p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
              Practical Guides &amp; Document Checklists ({GUIDE_CHECKLISTS.length})
            </h2>
            <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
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
            className="rounded-xl border border-gold/25 bg-bg-dark dark:bg-zinc-900/70 px-3.5 py-2 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-gold shrink-0"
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
                className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-gold bg-gold/10 dark:bg-gold/15'
                    : 'border-gold/15 bg-surface-card hover:border-gold/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground mb-1">
                  <span className="font-semibold text-gold-dim dark:text-gold">
                    {cat?.shortName}
                  </span>
                  <span className="tabular-nums">
                    {doneCount}/{guide.generalDocuments.length} ready
                  </span>
                </div>
                <div className="text-sm font-semibold text-stone-900 dark:text-white leading-snug">
                  {guide.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Checklist Detail */}
        <div className="lg:col-span-8 rounded-2xl border border-gold/20 bg-surface-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-gold/15">
            <div>
              <div className="text-xs text-muted-foreground mb-1">
                {getKnowledgeCategory(activeGuide.categorySlug)?.name} &middot; Verified {activeGuide.lastVerifiedDate}
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
                {activeGuide.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                {activeGuide.summary}
              </p>
            </div>
            {completedInActive > 0 && (
              <button
                type="button"
                onClick={resetActiveGuide}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gold/25 text-xs font-semibold text-muted-foreground hover:text-stone-900 dark:hover:text-white shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset checks</span>
              </button>
            )}
          </div>

          {/* Section 1: General Document Checklist */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 dark:text-white">
                1. General Baseline Document Checklist
              </h4>
              <span className="text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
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
                    className={`w-full text-left flex items-start gap-3 rounded-xl border p-3.5 transition-colors cursor-pointer ${
                      checked
                        ? 'border-emerald-600/40 bg-emerald-50/70 dark:bg-emerald-950/25'
                        : 'border-gold/15 bg-bg-dark dark:bg-zinc-900/50 hover:border-gold/40'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                    )}
                    <span
                      className={`text-sm leading-relaxed ${
                        checked
                          ? 'text-stone-700 dark:text-stone-300 line-through'
                          : 'text-stone-900 dark:text-white'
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
          <div className="rounded-xl border border-amber-500/30 bg-amber-50/60 dark:bg-amber-950/20 p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>2. Eligibility &amp; Provider-Specific Variations</span>
            </div>
            <ul className="space-y-1.5 text-sm text-stone-800 dark:text-stone-200 list-disc pl-5">
              {activeGuide.providerOrEligibilityNotes.map((note, idx) => (
                <li key={idx} className="leading-relaxed">
                  {note}
                </li>
              ))}
            </ul>
          </div>

          {/* Security / Safety Reminder */}
          <div className="rounded-xl border border-gold/25 bg-bg-dark-2/70 dark:bg-zinc-900/60 p-4 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-gold-dim dark:text-gold mt-0.5 shrink-0" />
            <p className="text-xs text-stone-800 dark:text-stone-200 leading-relaxed">
              <strong>Security &amp; Privacy Notice: </strong>
              {activeGuide.safetyReminder}
            </p>
          </div>

          {/* Linked Articles, Calculators & Official Portals */}
          <div className="pt-2 border-t border-gold/15 flex flex-wrap items-center gap-3 text-xs">
            {activeGuide.relatedArticleIds.map((id) => {
              const art = getArticleById(id);
              if (!art) return null;
              return (
                <Link
                  key={art.id}
                  to={`/knowledge/${art.categorySlug}/${art.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-gold-dim dark:text-gold hover:underline"
                >
                  <span>{art.title}</span>
                  <ArrowRight className="w-3 h-3" />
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
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  <Calculator className="w-3 h-3" />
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
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-stone-900 dark:hover:text-white underline"
              >
                <span>{ref.label}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
