import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

const ActiveReadingProgressBar: React.FC<{ colorClass: string }> = ({ colorClass }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#E5E7EB]/60 dark:bg-white/10 z-[210] pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className={`h-full w-full ${colorClass}`}
      />
    </div>
  );
};

export const ReadingProgressBar: React.FC<{
  colorClass?: string;
}> = ({ colorClass = 'bg-[#059669] dark:bg-[#34D399]' }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return <ActiveReadingProgressBar colorClass={colorClass} />;
};
