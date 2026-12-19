import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getServiceById } from '../../data/servicesData';
import { ServiceIcon } from '../VerticalIcon';
import { ServiceTypeBadge, getVerticalIconSurface } from './ServiceCard';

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
  })).filter((entry): entry is { id: string; displayName: string; item: NonNullable<ReturnType<typeof getServiceById>> } =>
    Boolean(entry.item)
  );

  return (
    <section aria-labelledby="popular-services-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
        <h2
          id="popular-services-heading"
          className="text-lg font-bold text-[#0F2342] dark:text-[#F8FAFC] tracking-tight"
        >
          Popular Services
        </h2>
        <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
          Frequently explored services and guides across verticals
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {entries.map(({ id, displayName, item }) => (
          <div
            key={id}
            className="group bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 hover:border-[#008A68]/55 dark:hover:border-[#00B386]/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors duration-150"
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${getVerticalIconSurface(
                  item.verticalSlug
                )}`}
              >
                <ServiceIcon name={item.iconName} className="w-5 h-5" />
              </div>

              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-[#0F2342] dark:text-[#F8FAFC] leading-snug">
                    {displayName}
                  </h3>
                </div>
                <ServiceTypeBadge item={item} compact />
                <p className="text-[13px] text-[#475569] dark:text-[#94A3B8] leading-relaxed line-clamp-2 pt-0.5">
                  {item.shortDescription}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] dark:border-white/8">
              <Link
                to={`/services/${item.verticalSlug}/${item.slug}`}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#008A68] dark:text-[#00B386] hover:text-[#0F2342] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Explore</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">
                {item.authorization.verified ? 'ARN-353581 · NJ Wealth' : 'Educational guide'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
