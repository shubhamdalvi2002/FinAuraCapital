import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { KnowledgeArticle } from '../../data/knowledge/types';
import { getKnowledgeCategory } from '../../data/knowledge/categories';
import { useDesktopSpotlight } from '../premium';

interface KnowledgeArticleCardProps {
  article: KnowledgeArticle;
  compact?: boolean;
}

export const KnowledgeArticleCard: React.FC<KnowledgeArticleCardProps> = ({
  article,
  compact = false,
}) => {
  const category = getKnowledgeCategory(article.categorySlug);
  const spotlightHandlers = useDesktopSpotlight();

  return (
    <Link
      {...spotlightHandlers}
      to={`/knowledge/${article.categorySlug}/${article.slug}`}
      className="premium-spotlight group flex flex-col justify-between h-full rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1C1C1E] p-5 sm:p-6 hover:-translate-y-0.5 hover:border-[#059669]/45 dark:hover:border-[#D4AF37]/45 hover:shadow-[0_12px_28px_-20px_rgba(15,23,42,0.18)] dark:hover:shadow-[0_12px_28px_-20px_rgba(0,0,0,0.65)] transition-[border-color,transform,box-shadow] duration-200"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-3">
          <span className="font-semibold text-[#059669] dark:text-[#34D399]">
            {category?.shortName ?? article.categorySlug}
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>{article.readingTimeMinutes} min read</span>
          <span aria-hidden="true">&middot;</span>
          <span>{article.difficulty}</span>
        </div>

        <h3
          className={`font-bold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors leading-snug mb-2.5 ${
            compact ? 'text-base sm:text-lg' : 'text-lg sm:text-[19px]'
          }`}
        >
          {article.title}
        </h3>

        <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed line-clamp-3">
          {article.summary}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#E5E7EB] dark:border-white/8 flex items-center justify-between gap-3 text-xs">
        <span className="text-[#6E6E73] dark:text-[#A1A1A6]">
          Verified {article.lastVerifiedDate}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#059669] dark:text-[#34D399] whitespace-nowrap">
          <span>Read article</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
};
