import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  KNOWLEDGE_CATEGORIES,
  SUBJECT_CATEGORIES,
  SUBJECT_CATEGORY_SLUGS,
  getKnowledgeCategory,
} from '../../data/knowledge/categories';
import {
  KNOWLEDGE_ARTICLES,
  getArticleById,
  getArticleBySlugs,
  getArticlesByCategory,
  getFeaturedArticles,
  getRelatedArticlesFor,
  searchArticles,
} from '../../data/knowledge/articles';
import {
  GLOSSARY_TERMS,
  getGlossaryLetters,
  searchGlossary,
} from '../../data/knowledge/glossary';
import { GUIDE_CHECKLISTS, searchGuides } from '../../data/knowledge/guides';
import {
  QUIZ_QUESTIONS,
  getQuizQuestions,
  scoreQuizAnswers,
} from '../../data/knowledge/quizzes';
import { getServiceById } from '../../data/servicesData';
import { ALL_CALC_TABS } from '../calculatorRegistry';
import { getSeoForPathname } from '../seo';

describe('FinAura Capital Phase 7 Knowledge Centre', () => {
  it('defines 8 educational categories (7 subject categories + Financial Glossary)', () => {
    expect(KNOWLEDGE_CATEGORIES).toHaveLength(8);
    expect(SUBJECT_CATEGORIES).toHaveLength(7);
    expect(SUBJECT_CATEGORY_SLUGS).toEqual([
      'investments',
      'insurance',
      'banking',
      'loans',
      'tax-gst-accounting',
      'pf-epfo',
      'personal-finance',
    ]);
    expect(getKnowledgeCategory('glossary')?.isGlossary).toBe(true);
    expect(getKnowledgeCategory('unknown-slug')).toBeUndefined();
  });

  it('publishes 49 original articles (7 per subject category) with valid cross-links and compliance disclosures', () => {
    expect(KNOWLEDGE_ARTICLES.length).toBeGreaterThanOrEqual(48);
    expect(KNOWLEDGE_ARTICLES).toHaveLength(49);

    for (const catSlug of SUBJECT_CATEGORY_SLUGS) {
      expect(getArticlesByCategory(catSlug)).toHaveLength(7);
    }

    const seenIds = new Set<string>();
    const seenRoutes = new Set<string>();

    for (const article of KNOWLEDGE_ARTICLES) {
      expect(seenIds.has(article.id)).toBe(false);
      seenIds.add(article.id);

      const routeKey = `${article.categorySlug}/${article.slug}`;
      expect(seenRoutes.has(routeKey)).toBe(false);
      seenRoutes.add(routeKey);

      expect(['Beginner', 'Intermediate']).toContain(article.difficulty);
      expect(article.readingTimeMinutes).toBeGreaterThanOrEqual(4);
      expect(article.summary.length).toBeGreaterThan(40);
      expect(article.sections.length).toBeGreaterThanOrEqual(1);
      for (const sec of article.sections) {
        expect(sec.heading.length).toBeGreaterThan(4);
        expect(sec.paragraphs.length).toBeGreaterThanOrEqual(1);
      }
      expect(article.keyTakeaways.length).toBeGreaterThanOrEqual(2);
      expect(article.officialReferences.length).toBeGreaterThanOrEqual(1);
      expect(article.regulatoryDisclosure.length).toBeGreaterThan(30);
      expect(article.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);

      for (const calcId of article.relatedCalculatorIds) {
        expect(ALL_CALC_TABS).toContain(calcId);
      }
      for (const svcId of article.relatedServiceIds) {
        expect(getServiceById(svcId)).toBeDefined();
      }
      for (const relArtId of article.relatedArticleIds) {
        expect(getArticleById(relArtId)).toBeDefined();
      }

      const resolved = getArticleBySlugs(article.categorySlug, article.slug);
      expect(resolved?.id).toBe(article.id);
    }

    expect(getFeaturedArticles().length).toBeGreaterThanOrEqual(3);
    expect(searchArticles({ query: 'ELSS' }).map((a) => a.id)).toContain('art-inv-elss-etfs-index');
    expect(getRelatedArticlesFor(KNOWLEDGE_ARTICLES[0]).length).toBeGreaterThanOrEqual(1);
  });

  it('provides 100+ sorted financial glossary terms with search and letter filtering', () => {
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(100);
    expect(GLOSSARY_TERMS).toHaveLength(126);

    const seenIds = new Set<string>();
    for (const entry of GLOSSARY_TERMS) {
      expect(seenIds.has(entry.id)).toBe(false);
      seenIds.add(entry.id);
      expect(SUBJECT_CATEGORY_SLUGS).toContain(entry.categorySlug);
      expect(entry.term.length).toBeGreaterThanOrEqual(2);
      expect(entry.definition.length).toBeGreaterThan(25);

      for (const artId of entry.relatedArticleIds) {
        expect(getArticleById(artId)).toBeDefined();
      }
      for (const calcId of entry.relatedCalculatorIds) {
        expect(ALL_CALC_TABS).toContain(calcId);
      }
    }

    const letters = getGlossaryLetters();
    expect(letters.length).toBeGreaterThanOrEqual(18);
    expect(searchGlossary({ query: 'Key Fact Statement' }).length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary({ letter: 'S' }).every((t) => t.term.toUpperCase().startsWith('S'))).toBe(
      true
    );
  });

  it('includes 9 operational & literacy checklists separating baseline docs and institutional notes', () => {
    expect(GUIDE_CHECKLISTS).toHaveLength(9);

    const seenSlugs = new Set<string>();
    for (const guide of GUIDE_CHECKLISTS) {
      expect(seenSlugs.has(guide.slug)).toBe(false);
      seenSlugs.add(guide.slug);

      expect(guide.generalDocuments.length).toBeGreaterThanOrEqual(4);
      expect(guide.providerOrEligibilityNotes.length).toBeGreaterThanOrEqual(2);
      expect(guide.safetyReminder.length).toBeGreaterThan(20);
      expect(guide.officialReferences.length).toBeGreaterThanOrEqual(1);

      for (const calcId of guide.relatedCalculatorIds) {
        expect(ALL_CALC_TABS).toContain(calcId);
      }
      for (const svcId of guide.relatedServiceIds) {
        expect(getServiceById(svcId)).toBeDefined();
      }
      for (const artId of guide.relatedArticleIds) {
        expect(getArticleById(artId)).toBeDefined();
      }
    }

    expect(searchGuides('GST').length).toBeGreaterThanOrEqual(1);
    expect(searchGuides('EPFO').length).toBeGreaterThanOrEqual(1);
  });

  it('provides 7 interactive quizzes (Beginner & Intermediate) with valid scoring', () => {
    expect(QUIZ_QUESTIONS.length).toBe(42);

    const seenIds = new Set<string>();
    for (const catSlug of SUBJECT_CATEGORY_SLUGS) {
      const catQuestions = getQuizQuestions({ categorySlug: catSlug, difficulty: 'All' });
      expect(catQuestions).toHaveLength(6);

      const beginner = getQuizQuestions({ categorySlug: catSlug, difficulty: 'Beginner' });
      const intermediate = getQuizQuestions({ categorySlug: catSlug, difficulty: 'Intermediate' });
      expect(beginner).toHaveLength(3);
      expect(intermediate).toHaveLength(3);

      for (const q of catQuestions) {
        expect(seenIds.has(q.id)).toBe(false);
        seenIds.add(q.id);
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.explanation.length).toBeGreaterThan(25);
      }
    }

    const invQuestions = getQuizQuestions({ categorySlug: 'investments', difficulty: 'Beginner' });
    const allCorrect: Record<string, number> = {};
    for (const q of invQuestions) {
      allCorrect[q.id] = q.correctIndex;
    }
    const perfectScore = scoreQuizAnswers(invQuestions, allCorrect);
    expect(perfectScore.totalQuestions).toBe(3);
    expect(perfectScore.answeredCount).toBe(3);
    expect(perfectScore.correctCount).toBe(3);
    expect(perfectScore.percentage).toBe(100);
  });

  it('generates distinct SEO titles, descriptions, Article & BreadcrumbList JSON-LD, and syncs sitemap.xml', () => {
    const hubSeo = getSeoForPathname('/knowledge');
    expect(hubSeo.title).toContain('Knowledge Centre');

    const glossarySeo = getSeoForPathname('/knowledge/glossary');
    expect(glossarySeo.title).toContain('Glossary');
    const glossaryGraph = (glossarySeo.jsonLd as { '@graph': Array<{ '@type': string }> })[
      '@graph'
    ];
    expect(glossaryGraph.map((n) => n['@type'])).toContain('DefinedTermSet');

    const guidesSeo = getSeoForPathname('/knowledge/guides');
    expect(guidesSeo.title).toContain('Checklists');

    const quizzesSeo = getSeoForPathname('/knowledge/quizzes');
    expect(quizzesSeo.title).toContain('Quizzes');

    const seenArticleTitles = new Set<string>();
    const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml');
    const xml = fs.readFileSync(sitemapPath, 'utf8');

    expect(xml).toContain('/knowledge</loc>');
    expect(xml).toContain('/knowledge/glossary</loc>');
    expect(xml).toContain('/knowledge/guides</loc>');
    expect(xml).toContain('/knowledge/quizzes</loc>');

    for (const catSlug of SUBJECT_CATEGORY_SLUGS) {
      expect(xml).toContain(`/knowledge/${catSlug}</loc>`);
      const catSeo = getSeoForPathname(`/knowledge/${catSlug}`);
      expect(catSeo.title).toContain('Knowledge Centre');
    }

    for (const article of KNOWLEDGE_ARTICLES) {
      const urlPath = `/knowledge/${article.categorySlug}/${article.slug}`;
      expect(xml).toContain(`${urlPath}</loc>`);

      const seo = getSeoForPathname(urlPath);
      expect(seenArticleTitles.has(seo.title)).toBe(false);
      seenArticleTitles.add(seo.title);
      expect(seo.description).toBe(article.summary);

      const graph = (seo.jsonLd as { '@graph': Array<{ '@type': string }> })['@graph'];
      const types = graph.map((n) => n['@type']);
      expect(types).toContain('BreadcrumbList');
      expect(types).toContain('Article');
    }
  });
});
