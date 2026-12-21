import React from 'react';
import { motion } from 'motion/react';
import {
  SERVICE_CATALOG,
  SERVICE_VERTICALS,
  ServiceVerticalSlug,
  getServicesByVertical,
} from '../../data/servicesData';
import { APPLE_EASE } from '../premium';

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
      className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar border-b border-[#E5E7EB] dark:border-white/10 -mx-4 px-4 sm:mx-0 sm:px-0"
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
            className={`relative px-3.5 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#059669] rounded-t-lg ${
              isActive
                ? 'text-[#059669] dark:text-[#34D399]'
                : 'text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <span>{tab.label}</span>
              <span
                className={`text-[11px] font-medium tabular-nums ${
                  isActive
                    ? 'text-[#059669] dark:text-[#34D399]'
                    : 'text-[#6E6E73]/75 dark:text-[#A1A1A6]/70'
                }`}
              >
                {tab.count}
              </span>
            </span>
            {isActive && (
              <motion.span
                layoutId="explore-category-underline"
                transition={{ duration: 0.24, ease: APPLE_EASE }}
                className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#059669] dark:bg-[#34D399]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
