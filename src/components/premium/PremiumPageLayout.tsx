import React from 'react';
import { MotionConfig } from 'motion/react';
import { PageTransition } from './MotionPrimitives';
import { ReadingProgressBar } from './ReadingProgressBar';

interface PremiumPageLayoutProps {
  children: React.ReactNode;
  id?: string;
  as?: 'div' | 'section' | 'article';
  tone?: 'primary' | 'secondary';
  showProgressBar?: boolean;
  progressColorClass?: string;
  className?: string;
}

export const PremiumPageLayout: React.FC<PremiumPageLayoutProps> = ({
  children,
  id,
  as = 'div',
  tone = 'primary',
  showProgressBar = false,
  progressColorClass,
  className = '',
}) => {
  const Tag = as;
  const bgClass =
    tone === 'secondary'
      ? 'bg-[#F5F5F7] dark:bg-[#161618]'
      : 'bg-[#FFFFFF] dark:bg-[#0B0B0D]';

  return (
    <MotionConfig reducedMotion="user">
      <Tag
        id={id}
        className={`premium-internal-theme w-full min-h-[calc(100vh-5rem)] -mt-20 pt-20 -mb-8 ${bgClass} text-[#1D1D1F] dark:text-[#F5F5F7] transition-colors duration-250 overflow-x-clip ${className}`}
      >
        {showProgressBar && <ReadingProgressBar colorClass={progressColorClass} />}
        <PageTransition>{children}</PageTransition>
      </Tag>
    </MotionConfig>
  );
};
