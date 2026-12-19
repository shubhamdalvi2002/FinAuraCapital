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
    <section
      aria-labelledby="financial-tools-heading"
      className="bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 rounded-2xl p-6 sm:p-7 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008A68] dark:text-[#00B386]">
            <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Financial Tools</span>
          </div>
          <h2
            id="financial-tools-heading"
            className="text-xl font-bold text-[#0F2342] dark:text-[#F8FAFC] tracking-tight"
          >
            Interactive Financial Calculators
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8]">
            Model illustrative projections with charts and PDF reports before making decisions.
          </p>
        </div>

        <Link
          to="/calculators"
          className="inline-flex items-center justify-center gap-2 bg-[#0F2342] hover:bg-[#16315B] dark:bg-[#008A68] dark:hover:bg-[#00B386] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0"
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
              className="group p-3.5 rounded-xl border border-[#E2E8F0] dark:border-white/10 bg-[#F7F8FA] dark:bg-[#0A0D14] hover:border-[#008A68]/55 dark:hover:border-[#00B386]/50 flex items-center gap-3 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#111622] border border-[#E2E8F0] dark:border-white/10 text-[#008A68] dark:text-[#00B386] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-[13px] font-semibold text-[#0F2342] dark:text-[#F8FAFC] group-hover:text-[#008A68] dark:group-hover:text-[#00B386] transition-colors truncate">
                  {tool.label}
                </span>
                <span className="block text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">
                  {tool.subtitle}
                </span>
              </div>
              <ArrowRight
                className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#008A68] dark:group-hover:text-[#00B386] transition-transform group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
};
