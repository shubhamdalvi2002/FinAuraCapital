import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FinancialServiceItem, ServiceVerticalSlug } from '../../data/servicesData';
import { ServiceIcon } from '../VerticalIcon';

export function getVerticalIconSurface(slug: ServiceVerticalSlug): string {
  switch (slug) {
    case 'investments':
      return 'bg-[#008A68]/10 text-[#008A68] dark:bg-[#00B386]/15 dark:text-[#00B386]';
    case 'insurance':
      return 'bg-[#0F2342]/8 text-[#0F2342] dark:bg-sky-400/12 dark:text-sky-300';
    case 'banking':
      return 'bg-[#0F2342]/8 text-[#0F2342] dark:bg-indigo-400/12 dark:text-indigo-300';
    case 'loans':
      return 'bg-[#C9A84C]/12 text-[#8A6F30] dark:bg-[#C9A84C]/15 dark:text-[#E8C97A]';
    case 'taxation-gst-accounting':
      return 'bg-[#0F2342]/8 text-[#0F2342] dark:bg-violet-400/12 dark:text-violet-300';
    case 'pf-epfo':
      return 'bg-[#008A68]/10 text-[#008A68] dark:bg-teal-400/12 dark:text-teal-300';
  }
}

export const ServiceTypeBadge: React.FC<{
  item: FinancialServiceItem;
  compact?: boolean;
}> = ({ item, compact = false }) => {
  const isInvestment = item.authorization.verified;
  const isComingSoon = item.authorization.status === 'Coming Soon';

  if (isInvestment) {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-md border font-semibold whitespace-nowrap shrink-0 border-[#008A68]/25 bg-[#008A68]/8 text-[#007356] dark:border-[#00B386]/35 dark:bg-[#00B386]/12 dark:text-[#34D399] ${
          compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
        }`}
        title={item.authorization.status}
      >
        <ShieldCheck className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} aria-hidden="true" />
        <span>Investment</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border font-semibold whitespace-nowrap shrink-0 border-[#C9A84C]/35 bg-[#C9A84C]/10 text-[#7A6124] dark:border-[#C9A84C]/35 dark:bg-[#C9A84C]/12 dark:text-[#E8C97A] ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
      }`}
      title={item.authorization.status}
    >
      <BookOpen className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} aria-hidden="true" />
      <span>{isComingSoon ? 'Learning · Soon' : 'Learning'}</span>
    </span>
  );
};

interface ServiceCardProps {
  item: FinancialServiceItem;
  verticalLabel?: string;
  index?: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  item,
  verticalLabel,
  index = 0,
}) => {
  const detailPath = `/services/${item.verticalSlug}/${item.slug}`;
  const enquiryPath = `/contact?service=${encodeURIComponent(item.enquiryValue)}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.22,
        delay: Math.min(index * 0.025, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group h-full bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 hover:border-[#008A68]/55 dark:hover:border-[#00B386]/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors duration-150 shadow-[0_1px_2px_rgba(15,35,66,0.04)]"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${getVerticalIconSurface(
              item.verticalSlug
            )}`}
          >
            <ServiceIcon name={item.iconName} className="w-5 h-5" />
          </div>
          <ServiceTypeBadge item={item} compact />
        </div>

        <div className="space-y-1.5">
          {verticalLabel && (
            <p className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              {verticalLabel}
            </p>
          )}
          <h3 className="text-[15px] font-semibold text-[#0F2342] dark:text-[#F8FAFC] leading-snug">
            <Link
              to={detailPath}
              className="hover:text-[#008A68] dark:hover:text-[#00B386] transition-colors focus-visible:outline-2 focus-visible:outline-[#008A68] rounded"
            >
              {item.name}
            </Link>
          </h3>
          <p className="text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
            {item.shortDescription}
          </p>
        </div>
      </div>

      <div className="pt-3.5 border-t border-[#E2E8F0] dark:border-white/8 flex items-center justify-between gap-3">
        <Link
          to={detailPath}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#008A68] dark:text-[#00B386] hover:text-[#0F2342] dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#008A68] rounded"
        >
          <span>View Details</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <Link
          to={enquiryPath}
          className="text-xs font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#0F2342] dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#008A68] rounded"
        >
          Enquire
        </Link>
      </div>
    </motion.article>
  );
};
