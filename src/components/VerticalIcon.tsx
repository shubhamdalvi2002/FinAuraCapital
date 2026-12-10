import React from 'react';
import {
  TrendingUp,
  ShieldCheck,
  Landmark,
  Wallet,
  FileText,
  Briefcase,
} from 'lucide-react';
import { ServiceVerticalSlug } from '../data/servicesData';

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
