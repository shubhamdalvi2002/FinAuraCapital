import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getServiceById } from '../../data/servicesData';
import { ServiceIcon } from '../VerticalIcon';
import { ServiceTypeBadge, getVerticalIconSurface } from './ServiceCard';
import { PremiumCard } from '../premium';

const FEATURED_SERVICES: ReadonlyArray<{ id: string; displayName: string }> = [
  { id: 'inv-mutual-funds', displayName: 'Mutual Fund Investments' },
  { id: 'inv-sip', displayName: 'SIP Investments' },
  { id: 'ins-health', displayName: 'Health Insurance Assistance' },
  { id: 'loan-personal', displayName: 'Personal Loan Information' },
  { id: 'tax-itr-filing', displayName: 'Income Tax Return Assistance' },
  { id: 'pf-online-withdrawal', displayName: 'PF Withdrawal Assistance' },
];

export const PopularServicesSection: React.FC = () => {
  const entries = FEATURED_SERVICES.map((cfg) => ({
    ...cfg,
    item: getServiceById(cfg.id),
  })).filter(
    (
      entry
    ): entry is {
      id: string;
      displayName: string;
      item: NonNullable<ReturnType<typeof getServiceById>>;
    } => Boolean(entry.item)
  );

  return (
    <section aria-labelledby="popular-services-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
        <h2
          id="popular-services-heading"
          className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight"
        >
          Popular Services
        </h2>
        <span className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
          Frequently explored services and guides across verticals
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {entries.map(({ id, displayName, item }) => (
          <PremiumCard
            key={id}
            interactive
            spotlight
            className="group p-5 sm:p-6 flex flex-col justify-between gap-4 rounded-2xl"
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${getVerticalIconSurface(
                  item.verticalSlug
                )}`}
              >
                <ServiceIcon name={item.iconName} className="w-5 h-5" />
              </div>

              <div className="space-y-1.5 min-w-0 flex-1">
                <h3 className="text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                  {displayName}
                </h3>
                <ServiceTypeBadge item={item} compact />
                <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed line-clamp-2 pt-0.5">
                  {item.shortDescription}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3.5 border-t border-[#E5E7EB] dark:border-white/8">
              <Link
                to={`/services/${item.verticalSlug}/${item.slug}`}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#1D1D1F] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Explore</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <span className="text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] truncate">
                {item.authorization.verified ? 'ARN-353581 · NJ Wealth' : 'Educational guide'}
              </span>
            </div>
          </PremiumCard>
        ))}
      </div>
    </section>
  );
};
