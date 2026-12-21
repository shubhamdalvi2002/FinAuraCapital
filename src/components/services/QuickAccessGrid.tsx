import React from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Calculator,
  FileCheck2,
  Landmark,
  Receipt,
  Repeat,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react';

interface QuickShortcut {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  toneClass: string;
  subtitle: string;
}

const QUICK_SHORTCUTS: ReadonlyArray<QuickShortcut> = [
  {
    label: 'Mutual Funds',
    subtitle: 'Verified Regular',
    to: '/services/investments/mutual-funds',
    icon: TrendingUp,
    toneClass: 'bg-[#059669]/10 text-[#059669] dark:bg-[#059669]/15 dark:text-[#34D399]',
  },
  {
    label: 'SIP',
    subtitle: 'Monthly plans',
    to: '/services/investments/systematic-investment-plan-sip',
    icon: Repeat,
    toneClass: 'bg-[#059669]/10 text-[#059669] dark:bg-[#059669]/15 dark:text-[#34D399]',
  },
  {
    label: 'Insurance',
    subtitle: 'Protection guides',
    to: '/services/insurance',
    icon: ShieldCheck,
    toneClass: 'bg-[#F5F5F7] text-[#0F172A] dark:bg-sky-400/15 dark:text-sky-300',
  },
  {
    label: 'Banking',
    subtitle: 'FD, RD & accounts',
    to: '/services/banking',
    icon: Landmark,
    toneClass: 'bg-[#F5F5F7] text-[#0F172A] dark:bg-indigo-400/15 dark:text-indigo-300',
  },
  {
    label: 'Loans',
    subtitle: 'EMI & readiness',
    to: '/services/loans',
    icon: Wallet,
    toneClass: 'bg-[#D4AF37]/12 text-[#9A7418] dark:bg-[#D4AF37]/15 dark:text-[#D4AF37]',
  },
  {
    label: 'Income Tax',
    subtitle: 'ITR preparation',
    to: '/services/taxation-gst-accounting/income-tax-return-filing',
    icon: FileCheck2,
    toneClass: 'bg-[#F5F5F7] text-[#0F172A] dark:bg-violet-400/15 dark:text-violet-300',
  },
  {
    label: 'GST',
    subtitle: 'Registration guide',
    to: '/services/taxation-gst-accounting/gst-registration-and-gst-number-assistance',
    icon: Receipt,
    toneClass: 'bg-[#F5F5F7] text-[#0F172A] dark:bg-violet-400/15 dark:text-violet-300',
  },
  {
    label: 'PF & EPFO',
    subtitle: '13 self-service',
    to: '/services/pf-epfo',
    icon: Briefcase,
    toneClass: 'bg-[#059669]/10 text-[#059669] dark:bg-teal-400/15 dark:text-teal-300',
  },
  {
    label: 'Calculators',
    subtitle: '19 finance tools',
    to: '/calculators',
    icon: Calculator,
    toneClass: 'bg-[#D4AF37]/15 text-[#8A6A16] dark:bg-[#D4AF37]/15 dark:text-[#D4AF37]',
  },
];

export const QuickAccessGrid: React.FC = () => {
  return (
    <section aria-labelledby="quick-access-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
        <h2
          id="quick-access-heading"
          className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight"
        >
          Quick Access
        </h2>
        <span className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
          Jump straight to a product or tool
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
        {QUICK_SHORTCUTS.map((shortcut) => {
          const Icon = shortcut.icon;
          return (
            <Link
              key={shortcut.label}
              to={shortcut.to}
              className="group bg-[#FFFFFF] dark:bg-[#1C1C1E] border border-[#E5E7EB] dark:border-white/10 hover:border-[#059669]/50 dark:hover:border-[#059669]/55 rounded-2xl px-3 py-4 flex flex-col items-center justify-center text-center gap-2.5 min-h-[112px] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-18px_rgba(15,23,42,0.18)] focus-visible:outline-2 focus-visible:outline-[#059669]"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${shortcut.toneClass}`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 min-w-0 w-full">
                <span className="block text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors truncate">
                  {shortcut.label}
                </span>
                <span className="block text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] truncate">
                  {shortcut.subtitle}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
