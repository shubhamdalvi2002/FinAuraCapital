import React from 'react';
import { motion } from 'motion/react';
import {
  SERVICE_CATALOG,
  SERVICE_VERTICALS,
  ServiceVerticalSlug,
  getServicesByVertical,
} from '../../data/servicesData';

interface CategoryTabsProps {
  selectedView: 'all' | ServiceVerticalSlug;
  onSelect: (view: 'all' | ServiceVerticalSlug) => void;
}

const TAB_LABELS: Record<ServiceVerticalSlug, string> = {
  investments: 'Investments',
  insurance: 'Insurance',
  banking: 'Banking',
  loans: 'Loans',
  'taxation-gst-accounting': 'Tax, GST & Accounts',
  'pf-epfo': 'PF & EPFO',
};

export const CategoryTabs: React.FC<CategoryTabsProps> = ({ selectedView, onSelect }) => {
  const tabs: Array<{
    id: 'all' | ServiceVerticalSlug;
    label: string;
    count: number;
  }> = [
    { id: 'all', label: 'All Services', count: SERVICE_CATALOG.length },
    ...SERVICE_VERTICALS.map((v) => ({
      id: v.slug,
      label: TAB_LABELS[v.slug],
      count: getServicesByVertical(v.slug).length,
    })),
  ];

  return (
    <div
      role="tablist"
      aria-label="Service categories"
      className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar border-b border-[#E2E8F0] dark:border-white/10 -mx-4 px-4 sm:mx-0 sm:px-0"
    >
      {tabs.map((tab) => {
        const isActive = selectedView === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(tab.id)}
            className={`relative px-3.5 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#008A68] rounded-t-lg ${
              isActive
                ? 'text-[#008A68] dark:text-[#00B386]'
                : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F2342] dark:hover:text-[#F8FAFC]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <span>{tab.label}</span>
              <span
                className={`text-[11px] font-medium tabular-nums ${
                  isActive
                    ? 'text-[#008A68] dark:text-[#00B386]'
                    : 'text-[#64748B] dark:text-[#64748B]'
                }`}
              >
                {tab.count}
              </span>
            </span>
            {isActive && (
              <motion.span
                layoutId="explore-category-underline"
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-[#008A68] dark:bg-[#00B386]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
