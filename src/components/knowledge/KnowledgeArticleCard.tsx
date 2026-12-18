import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { KnowledgeArticle } from '../../data/knowledge/types';
import { getKnowledgeCategory } from '../../data/knowledge/categories';

interface KnowledgeArticleCardProps {
  article: KnowledgeArticle;
  compact?: boolean;
}

export const KnowledgeArticleCard: React.FC<KnowledgeArticleCardProps> = ({
  article,
  compact = false,
}) => {
  const category = getKnowledgeCategory(article.categorySlug);

  return (
    <Link
      to={`/knowledge/${article.categorySlug}/${article.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-gold/20 bg-surface-card p-5 sm:p-6 hover:border-gold/60 transition-colors"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2.5">
          <span className="font-semibold text-gold-dim dark:text-gold">
            {category?.shortName ?? article.categorySlug}
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>{article.readingTimeMinutes} min read</span>
          <span aria-hidden="true">&middot;</span>
          <span>{article.difficulty}</span>
        </div>

        <h3
          className={`font-serif font-bold text-stone-900 dark:text-white group-hover:text-gold-dim dark:group-hover:text-gold transition-colors leading-snug mb-2.5 ${
            compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
          }`}
        >
          {article.title}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {article.summary}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-gold/10 flex items-center justify-between gap-3 text-xs">
        <span className="text-muted-foreground">
          Verified {article.lastVerifiedDate}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-gold-dim dark:text-gold whitespace-nowrap">
          <span>Read article</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
};
