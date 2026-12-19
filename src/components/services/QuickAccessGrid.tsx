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
    toneClass: 'bg-[#008A68]/10 text-[#008A68] dark:bg-[#00B386]/15 dark:text-[#00B386]',
  },
  {
    label: 'SIP',
    subtitle: 'Monthly plans',
    to: '/services/investments/systematic-investment-plan-sip',
    icon: Repeat,
    toneClass: 'bg-[#008A68]/10 text-[#008A68] dark:bg-[#00B386]/15 dark:text-[#00B386]',
  },
  {
    label: 'Insurance',
    subtitle: 'Protection guides',
    to: '/services/insurance',
    icon: ShieldCheck,
    toneClass: 'bg-[#0F2342]/8 text-[#0F2342] dark:bg-sky-400/15 dark:text-sky-300',
  },
  {
    label: 'Banking',
    subtitle: 'FD, RD & accounts',
    to: '/services/banking',
    icon: Landmark,
    toneClass: 'bg-[#0F2342]/8 text-[#0F2342] dark:bg-indigo-400/15 dark:text-indigo-300',
  },
  {
    label: 'Loans',
    subtitle: 'EMI & readiness',
    to: '/services/loans',
    icon: Wallet,
    toneClass: 'bg-[#C9A84C]/12 text-[#8A6F30] dark:bg-[#C9A84C]/15 dark:text-[#E8C97A]',
  },
  {
    label: 'Income Tax',
    subtitle: 'ITR preparation',
    to: '/services/taxation-gst-accounting/income-tax-return-filing',
    icon: FileCheck2,
    toneClass: 'bg-[#0F2342]/8 text-[#0F2342] dark:bg-violet-400/15 dark:text-violet-300',
  },
  {
    label: 'GST',
    subtitle: 'Registration guide',
    to: '/services/taxation-gst-accounting/gst-registration-and-gst-number-assistance',
    icon: Receipt,
    toneClass: 'bg-[#0F2342]/8 text-[#0F2342] dark:bg-violet-400/15 dark:text-violet-300',
  },
  {
    label: 'PF & EPFO',
    subtitle: '13 self-service',
    to: '/services/pf-epfo',
    icon: Briefcase,
    toneClass: 'bg-[#008A68]/10 text-[#008A68] dark:bg-teal-400/15 dark:text-teal-300',
  },
  {
    label: 'Calculators',
    subtitle: '19 finance tools',
    to: '/calculators',
    icon: Calculator,
    toneClass: 'bg-[#C9A84C]/15 text-[#7A6124] dark:bg-[#C9A84C]/15 dark:text-[#E8C97A]',
  },
];

export const QuickAccessGrid: React.FC = () => {
  return (
    <section aria-labelledby="quick-access-heading" className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="quick-access-heading"
          className="text-lg font-bold text-[#0F2342] dark:text-[#F8FAFC] tracking-tight"
        >
          Quick Access
        </h2>
        <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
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
              className="group bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 hover:border-[#008A68]/55 dark:hover:border-[#00B386]/50 rounded-2xl px-3 py-4 flex flex-col items-center justify-center text-center gap-2.5 min-h-[108px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#008A68]"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-150 group-hover:scale-105 ${shortcut.toneClass}`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 min-w-0 w-full">
                <span className="block text-[13px] font-semibold text-[#0F2342] dark:text-[#F8FAFC] group-hover:text-[#008A68] dark:group-hover:text-[#00B386] transition-colors truncate">
                  {shortcut.label}
                </span>
                <span className="block text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">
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
