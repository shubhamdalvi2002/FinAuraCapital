import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { APPLE_EASE, useDesktopSpotlight } from './MotionPrimitives';

export const PremiumCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  spotlight?: boolean;
  tone?: 'surface' | 'subtle';
  as?: 'div' | 'article' | 'aside';
}> = ({
  children,
  className = '',
  interactive = false,
  spotlight = false,
  tone = 'surface',
  as = 'div',
}) => {
  const spotlightHandlers = useDesktopSpotlight();
  const Tag = as;
  const surfaceClass =
    tone === 'subtle'
      ? 'bg-[#F5F5F7] dark:bg-[#161618]'
      : 'bg-[#FFFFFF] dark:bg-[#1C1C1E]';

  return (
    <Tag
      {...(spotlight ? spotlightHandlers : {})}
      className={`${surfaceClass} border border-[#E5E7EB] dark:border-white/10 rounded-3xl ${
        interactive
          ? 'transition-[border-color,transform,box-shadow] duration-250 ease-out hover:-translate-y-0.5 hover:border-[#059669]/45 dark:hover:border-[#059669]/50 hover:shadow-[0_14px_36px_-22px_rgba(15,23,42,0.18)] dark:hover:shadow-[0_14px_36px_-22px_rgba(0,0,0,0.65)]'
          : ''
      } ${spotlight ? 'premium-spotlight' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
};

export const BentoGrid: React.FC<{
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
  className?: string;
}> = ({ children, columns = 3, className = '' }) => {
  const colClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : columns === 4
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return <div className={`grid ${colClass} gap-4 sm:gap-5 ${className}`}>{children}</div>;
};

type ButtonVariant = 'primary' | 'dark' | 'secondary' | 'subtle';

export const PremiumButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
  }
> = ({ variant = 'primary', className = '', type = 'button', ...props }) => {
  const variantClass: Record<ButtonVariant, string> = {
    primary:
      'bg-[#059669] hover:bg-[#047857] text-white border border-transparent focus-visible:ring-[#059669]',
    dark:
      'bg-[#1D1D1F] hover:bg-[#0F172A] dark:bg-[#F5F5F7] dark:hover:bg-white text-white dark:text-[#1D1D1F] border border-transparent focus-visible:ring-[#0F172A] dark:focus-visible:ring-white',
    secondary:
      'bg-[#FFFFFF] dark:bg-[#1C1C1E] hover:bg-[#F5F5F7] dark:hover:bg-[#242426] text-[#1D1D1F] dark:text-[#F5F5F7] border border-[#E5E7EB] dark:border-white/15 focus-visible:ring-[#059669]',
    subtle:
      'bg-[#F5F5F7] dark:bg-[#161618] hover:bg-[#EAEAEF] dark:hover:bg-[#242426] text-[#1D1D1F] dark:text-[#F5F5F7] border border-transparent focus-visible:ring-[#059669]',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0B0D] disabled:opacity-50 disabled:cursor-not-allowed ${variantClass[variant]} ${className}`}
      {...props}
    />
  );
};

export const PremiumAccordion: React.FC<{
  title: string;
  subtitle?: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
}> = ({ title, subtitle, isOpen, onToggle, children, className = '' }) => {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`border-b border-[#E5E7EB] dark:border-white/10 ${className}`}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="w-full py-5 flex items-start justify-between gap-4 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-lg"
      >
        <div className="min-w-0 space-y-0.5">
          <span className="block text-sm sm:text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors">
            {title}
          </span>
          {subtitle && (
            <span className="block text-xs text-[#6E6E73] dark:text-[#A1A1A6]">{subtitle}</span>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#6E6E73] dark:text-[#A1A1A6] shrink-0 mt-1 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#059669] dark:text-[#34D399]' : ''
          }`}
          aria-hidden="true"
        />
      </button>
      {prefersReduced ? (
        isOpen ? (
          <div className="pb-5 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
            {children}
          </div>
        ) : null
      ) : (
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: APPLE_EASE }}
              className="pb-5 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed"
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};

export const FinancialResultCard: React.FC<{
  label: string;
  value: string;
  helper?: string;
  accent?: 'emerald' | 'gold' | 'neutral';
  className?: string;
}> = ({ label, value, helper, accent = 'neutral', className = '' }) => {
  const valueTone =
    accent === 'emerald'
      ? 'text-[#059669] dark:text-[#34D399]'
      : accent === 'gold'
        ? 'text-[#9A7418] dark:text-[#D4AF37]'
        : 'text-[#1D1D1F] dark:text-[#F5F5F7]';

  return (
    <div
      className={`rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1C1C1E] p-4 sm:p-5 ${className}`}
    >
      <p className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6]">{label}</p>
      <p className={`mt-1.5 text-xl sm:text-2xl font-bold tracking-tight tabular-nums ${valueTone}`}>
        {value}
      </p>
      {helper && (
        <p className="mt-1 text-[11px] text-[#6E6E73] dark:text-[#A1A1A6]">{helper}</p>
      )}
    </div>
  );
};

export const PremiumChartWrapper: React.FC<{
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}> = ({ title, subtitle, action, children, className = '' }) => (
  <div
    className={`rounded-3xl border border-[#E5E7EB] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1C1C1E] overflow-hidden ${className}`}
  >
    {(title || subtitle || action) && (
      <div className="px-5 sm:px-7 py-5 border-b border-[#E5E7EB] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          {title && (
            <h3 className="text-sm sm:text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    )}
    <div className="p-4 sm:p-6">{children}</div>
  </div>
);
