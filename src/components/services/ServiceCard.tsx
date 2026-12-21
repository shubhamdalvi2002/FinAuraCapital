import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FinancialServiceItem, ServiceVerticalSlug } from '../../data/servicesData';
import { ServiceIcon } from '../VerticalIcon';
import { APPLE_EASE, useDesktopSpotlight } from '../premium';

export function getVerticalIconSurface(slug: ServiceVerticalSlug): string {
  switch (slug) {
    case 'investments':
      return 'bg-[#059669]/10 text-[#059669] dark:bg-[#059669]/15 dark:text-[#34D399]';
    case 'insurance':
      return 'bg-[#F5F5F7] text-[#0F172A] dark:bg-sky-400/12 dark:text-sky-300';
    case 'banking':
      return 'bg-[#F5F5F7] text-[#0F172A] dark:bg-indigo-400/12 dark:text-indigo-300';
    case 'loans':
      return 'bg-[#D4AF37]/12 text-[#9A7418] dark:bg-[#D4AF37]/15 dark:text-[#D4AF37]';
    case 'taxation-gst-accounting':
      return 'bg-[#F5F5F7] text-[#0F172A] dark:bg-violet-400/12 dark:text-violet-300';
    case 'pf-epfo':
      return 'bg-[#059669]/10 text-[#059669] dark:bg-teal-400/12 dark:text-teal-300';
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
        className={`inline-flex items-center gap-1 rounded-md border font-semibold whitespace-nowrap shrink-0 border-[#059669]/25 bg-[#059669]/8 text-[#047857] dark:border-[#34D399]/30 dark:bg-[#059669]/15 dark:text-[#34D399] ${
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
      className={`inline-flex items-center gap-1 rounded-md border font-semibold whitespace-nowrap shrink-0 border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#8A6A16] dark:border-[#D4AF37]/35 dark:bg-[#D4AF37]/12 dark:text-[#E8C97A] ${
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
  const spotlightHandlers = useDesktopSpotlight();

  return (
    <motion.article
      {...spotlightHandlers}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.02, 0.14),
        ease: APPLE_EASE,
      }}
      className="premium-spotlight group h-full bg-[#FFFFFF] dark:bg-[#1C1C1E] border border-[#E5E7EB] dark:border-white/10 hover:border-[#059669]/45 dark:hover:border-[#059669]/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-20px_rgba(15,23,42,0.18)] dark:hover:shadow-[0_12px_28px_-20px_rgba(0,0,0,0.65)]"
    >
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${getVerticalIconSurface(
              item.verticalSlug
            )}`}
          >
            <ServiceIcon name={item.iconName} className="w-5 h-5" />
          </div>
          <ServiceTypeBadge item={item} compact />
        </div>

        <div className="space-y-1.5">
          {verticalLabel && (
            <p className="text-[11px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">
              {verticalLabel}
            </p>
          )}
          <h3 className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
            <Link
              to={detailPath}
              className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors focus-visible:outline-2 focus-visible:outline-[#059669] rounded"
            >
              {item.name}
            </Link>
          </h3>
          <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed line-clamp-2">
            {item.shortDescription}
          </p>
        </div>
      </div>

      <div className="pt-3.5 border-t border-[#E5E7EB] dark:border-white/8 flex items-center justify-between gap-3">
        <Link
          to={detailPath}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#1D1D1F] dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#059669] rounded"
        >
          <span>View Details</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <Link
          to={enquiryPath}
          className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#059669] rounded"
        >
          Enquire
        </Link>
      </div>
    </motion.article>
  );
};
