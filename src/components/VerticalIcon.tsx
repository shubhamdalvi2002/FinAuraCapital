import React from 'react';
import {
  Activity,
  ArrowDownToLine,
  ArrowRightLeft,
  ArrowUpRight,
  BadgePercent,
  Banknote,
  Bike,
  BookMarked,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  CandlestickChart,
  Car,
  Coins,
  CreditCard,
  FileCheck2,
  FileText,
  Fingerprint,
  FolderSync,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  KeyRound,
  Landmark,
  Layers,
  LogOut,
  Percent,
  PieChart,
  PiggyBank,
  PlusCircle,
  Receipt,
  Repeat,
  Scale,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { ServiceIconName, ServiceVerticalSlug } from '../data/catalogTypes';
import { ServiceAvailabilityStatus } from '../config/site';

interface VerticalIconProps {
  slug: ServiceVerticalSlug;
  className?: string;
  size?: number;
}

export const VerticalIcon: React.FC<VerticalIconProps> = ({
  slug,
  className = 'w-6 h-6',
  size,
}) => {
  switch (slug) {
    case 'investments':
      return <TrendingUp className={className} size={size} />;
    case 'insurance':
      return <ShieldCheck className={className} size={size} />;
    case 'banking':
      return <Landmark className={className} size={size} />;
    case 'loans':
      return <Wallet className={className} size={size} />;
    case 'taxation-gst-accounting':
      return <FileText className={className} size={size} />;
    case 'pf-epfo':
      return <Briefcase className={className} size={size} />;
  }
};

const SERVICE_ICON_MAP: Record<ServiceIconName, React.ComponentType<{ className?: string; size?: number }>> = {
  TrendingUp,
  Repeat,
  ArrowUpRight,
  Layers,
  ArrowDownToLine,
  ArrowRightLeft,
  BadgePercent,
  CandlestickChart,
  PieChart,
  Landmark,
  Coins,
  HeartPulse,
  ShieldCheck,
  Car,
  Bike,
  ShieldAlert,
  Activity,
  PlusCircle,
  PiggyBank,
  Briefcase,
  CreditCard,
  Globe,
  Wallet,
  Home,
  Building2,
  GraduationCap,
  FileText,
  FileCheck2,
  Receipt,
  Scale,
  Calculator,
  BookOpen,
  Percent,
  KeyRound,
  Fingerprint,
  Banknote,
  FolderSync,
  UserCheck,
  Calendar,
  LogOut,
  Shield,
  Smartphone,
  Users,
  BookMarked,
};

export const ServiceIcon: React.FC<{
  name: ServiceIconName;
  className?: string;
  size?: number;
}> = ({ name, className = 'w-5 h-5', size }) => {
  const IconComp = SERVICE_ICON_MAP[name] || FileText;
  return <IconComp className={className} size={size} />;
};

export const getVerticalAccentClasses = (slug: ServiceVerticalSlug): string => {
  switch (slug) {
    case 'investments':
      return 'text-gold-dim dark:text-gold bg-gold/10 border-gold/25';
    case 'insurance':
      return 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25';
    case 'banking':
      return 'text-sky-700 dark:text-sky-400 bg-sky-500/10 border-sky-500/25';
    case 'loans':
      return 'text-amber-700 dark:text-amber-400 bg-amber-500/10 border-amber-500/25';
    case 'taxation-gst-accounting':
      return 'text-indigo-700 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/25';
    case 'pf-epfo':
      return 'text-teal-700 dark:text-teal-400 bg-teal-500/10 border-teal-500/25';
  }
};

export const getAvailabilityBadgeClasses = (status: ServiceAvailabilityStatus): string => {
  switch (status) {
    case 'Available':
    case 'Partner Assistance — Verified':
      return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
    case 'Coming Soon':
      return 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30';
    case 'Educational Information':
    default:
      return 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30';
  }
};
