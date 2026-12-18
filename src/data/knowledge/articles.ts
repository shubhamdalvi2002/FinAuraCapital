import { INVESTMENTS_ARTICLES } from './articles/investmentsArticles';
import { INSURANCE_ARTICLES } from './articles/insuranceArticles';
import { BANKING_ARTICLES } from './articles/bankingArticles';
import { LOANS_ARTICLES } from './articles/loansArticles';
import { TAXATION_ARTICLES } from './articles/taxationArticles';
import { PF_EPFO_ARTICLES } from './articles/pfEpfoArticles';
import { PLANNING_ARTICLES } from './articles/planningArticles';
import {
  KnowledgeArticle,
  KnowledgeDifficulty,
  KnowledgeSubjectCategorySlug,
} from './types';

export const KNOWLEDGE_ARTICLES: ReadonlyArray<KnowledgeArticle> = [
  ...INVESTMENTS_ARTICLES,
  ...INSURANCE_ARTICLES,
  ...BANKING_ARTICLES,
  ...LOANS_ARTICLES,
  ...TAXATION_ARTICLES,
  ...PF_EPFO_ARTICLES,
  ...PLANNING_ARTICLES,
];

export const KNOWLEDGE_ARTICLES_BY_ID: Record<string, KnowledgeArticle> =
  KNOWLEDGE_ARTICLES.reduce(
    (acc, article) => {
      acc[article.id] = article;
      return acc;
    },
    {} as Record<string, KnowledgeArticle>
  );

export function getArticleById(id?: string | null): KnowledgeArticle | undefined {
  if (!id) return undefined;
  return KNOWLEDGE_ARTICLES_BY_ID[id];
}

export function getArticleBySlugs(
  categorySlug?: string | null,
  slug?: string | null
): KnowledgeArticle | undefined {
  if (!categorySlug || !slug) return undefined;
  return KNOWLEDGE_ARTICLES.find(
    (a) => a.categorySlug === categorySlug && a.slug === slug
  );
}

export function getArticlesByCategory(
  categorySlug: KnowledgeSubjectCategorySlug
): KnowledgeArticle[] {
  return KNOWLEDGE_ARTICLES.filter((a) => a.categorySlug === categorySlug);
}

export function getFeaturedArticles(): KnowledgeArticle[] {
  return KNOWLEDGE_ARTICLES.filter((a) => Boolean(a.featured));
}

export function getRelatedArticlesFor(article: KnowledgeArticle): KnowledgeArticle[] {
  return article.relatedArticleIds
    .map((id) => getArticleById(id))
    .filter((a): a is KnowledgeArticle => Boolean(a) && a.id !== article.id);
}

export interface ArticleSearchFilters {
  query?: string;
  categorySlug?: KnowledgeSubjectCategorySlug | 'all';
  difficulty?: KnowledgeDifficulty | 'all';
}

export function searchArticles({
  query = '',
  categorySlug = 'all',
  difficulty = 'all',
}: ArticleSearchFilters = {}): KnowledgeArticle[] {
  const q = query.trim().toLowerCase();
  return KNOWLEDGE_ARTICLES.filter((article) => {
    if (categorySlug !== 'all' && article.categorySlug !== categorySlug) return false;
    if (difficulty !== 'all' && article.difficulty !== difficulty) return false;
    if (!q) return true;

    const haystack = [
      article.title,
      article.summary,
      article.difficulty,
      ...article.keywords,
      ...article.sections.map((s) => s.heading),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}
