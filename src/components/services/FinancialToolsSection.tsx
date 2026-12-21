import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calculator,
  FileText,
  Landmark,
  Receipt,
  Repeat,
  Shield,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CalcType } from '../../lib/calculatorMath';
import { CALCULATOR_REGISTRY } from '../../lib/calculatorRegistry';
import { PremiumCard } from '../premium';

const FEATURED_TOOLS: ReadonlyArray<{
  tab: CalcType;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { tab: 'sip', label: 'SIP Calculator', subtitle: 'Monthly compounding', icon: Repeat },
  { tab: 'step-up-sip', label: 'Step-up SIP Calculator', subtitle: 'Annual top-up compare', icon: ArrowUpRight },
  { tab: 'emi', label: 'Loan EMI Calculator', subtitle: 'Amortization schedule', icon: Wallet },
  { tab: 'tax', label: 'Income Tax Calculator', subtitle: 'Old vs New regime', icon: FileText },
  { tab: 'gst', label: 'GST Calculator', subtitle: 'CGST/SGST & IGST', icon: Receipt },
  { tab: 'fd', label: 'FD Calculator', subtitle: 'Quarterly compounding', icon: Landmark },
  { tab: 'ppf', label: 'PPF Calculator', subtitle: '15-year FY maturity', icon: Shield },
  { tab: 'epf', label: 'EPF Calculator', subtitle: 'PF retirement balance', icon: Briefcase },
];

export const FinancialToolsSection: React.FC = () => {
  return (
    <PremiumCard
      as="div"
      className="p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#059669] dark:text-[#34D399]">
            <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Financial Tools</span>
          </div>
          <h2
            id="financial-tools-heading"
            className="text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight"
          >
            Interactive Financial Calculators
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
            Model illustrative projections with charts and PDF reports before making decisions.
          </p>
        </div>

        <Link
          to="/calculators"
          className="inline-flex items-center justify-center gap-2 bg-[#1D1D1F] hover:bg-[#0F172A] dark:bg-[#059669] dark:hover:bg-[#047857] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
        >
          <span>View All {CALCULATOR_REGISTRY.length} Calculators</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {FEATURED_TOOLS.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.tab}
              to={`/calculators/${tool.tab}`}
              className="group p-3.5 rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] hover:border-[#059669]/50 dark:hover:border-[#059669]/55 flex items-center gap-3 transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] dark:bg-[#1C1C1E] border border-[#E5E7EB] dark:border-white/10 text-[#059669] dark:text-[#34D399] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors truncate">
                  {tool.label}
                </span>
                <span className="block text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] truncate">
                  {tool.subtitle}
                </span>
              </div>
              <ArrowRight
                className="w-3.5 h-3.5 text-[#6E6E73] dark:text-[#A1A1A6] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-transform group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>
    </PremiumCard>
  );
};
