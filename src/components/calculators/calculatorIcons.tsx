import React from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  Calculator,
  CalendarClock,
  Coins,
  Flame,
  HeartHandshake,
  Home,
  Landmark,
  PiggyBank,
  Receipt,
  Repeat,
  ShieldCheck,
  Sunrise,
  Target,
  TrendingUp,
  Umbrella,
  Wallet,
} from 'lucide-react';
import { CalcType } from '../../lib/calculatorMath';
import { CalculatorCategory } from '../../lib/calculatorRegistry';

export const CALCULATOR_ICON_MAP: Record<CalcType, React.FC<{ size?: number; className?: string }>> = {
  sip: TrendingUp,
  'step-up-sip': ArrowUpRight,
  lumpsum: Coins,
  elss: ShieldCheck,
  swp: Wallet,
  stp: Repeat,
  cagr: BarChart3,
  fd: Landmark,
  rd: CalendarClock,
  ppf: PiggyBank,
  hlv: HeartHandshake,
  emi: Home,
  tax: Calculator,
  gst: Receipt,
  retirement: Sunrise,
  goal: Target,
  inflation: Flame,
  'emergency-fund': Umbrella,
  epf: Building2,
};

export function getCategoryIconColorClasses(category: CalculatorCategory): string {
  switch (category) {
    case 'Investments':
      return 'bg-[#ECFDF5] text-[#059669] dark:bg-[#059669]/15 dark:text-[#34D399]';
    case 'Banking and Savings':
      return 'bg-[#F0F9FF] text-[#0369A1] dark:bg-sky-500/15 dark:text-sky-300';
    case 'Insurance':
      return 'bg-[#FEFCE8] text-[#A16207] dark:bg-[#D4AF37]/15 dark:text-[#E5C96B]';
    case 'Loans':
      return 'bg-[#F1F5F9] text-[#0F172A] dark:bg-slate-700/50 dark:text-slate-200';
    case 'Taxation':
      return 'bg-[#FEF9EE] text-[#9A7418] dark:bg-[#D4AF37]/15 dark:text-[#E5C96B]';
    case 'Financial Planning Tools':
      return 'bg-[#ECFDF5] text-[#047857] dark:bg-[#059669]/15 dark:text-[#34D399]';
    case 'PF and EPFO':
      return 'bg-[#F1F5F9] text-[#1E3A5F] dark:bg-slate-700/50 dark:text-slate-200';
    default:
      return 'bg-[#ECFDF5] text-[#059669] dark:bg-[#059669]/15 dark:text-[#34D399]';
  }
}

export const CalculatorIconBadge: React.FC<{
  id: CalcType;
  category: CalculatorCategory;
  size?: 'sm' | 'md' | 'lg';
}> = ({ id, category, size = 'md' }) => {
  const Icon = CALCULATOR_ICON_MAP[id] ?? Calculator;
  const colorClasses = getCategoryIconColorClasses(category);

  const dims =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
        ? 'w-12 h-12 rounded-xl'
        : 'w-10 h-10 rounded-xl';
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 22 : 19;

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${dims} ${colorClasses}`}
      aria-hidden="true"
    >
      <Icon size={iconSize} />
    </span>
  );
};
