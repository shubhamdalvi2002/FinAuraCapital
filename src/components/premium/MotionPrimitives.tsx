import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PageTransition: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export type EditorialTone = 'primary' | 'secondary' | 'transparent';

export const EditorialSection: React.FC<{
  id?: string;
  tone?: EditorialTone;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  ariaLabelledBy?: string;
}> = ({
  id,
  tone = 'transparent',
  className = '',
  containerClassName = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  children,
  ariaLabelledBy,
}) => {
  const toneClass =
    tone === 'primary'
      ? 'bg-[#FFFFFF] dark:bg-[#0B0B0D]'
      : tone === 'secondary'
        ? 'bg-[#F5F5F7] dark:bg-[#161618]'
        : '';

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`w-full py-16 sm:py-24 lg:py-28 ${toneClass} ${className}`}
    >
      <div className={containerClassName}>{children}</div>
    </section>
  );
};

export const AnimatedSection: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  id?: string;
}> = ({ children, className = '', delay = 0, yOffset = 20, id }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.56, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const RevealText: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p';
}> = ({ children, className = '', delay = 0, as = 'div' }) => {
  const prefersReduced = useReducedMotion();
  const Component = motion[as];

  if (prefersReduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Component
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.62, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
};

export const ImageReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0.06 }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.965, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ScrollStorySection: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className = '', id }) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });
  const y = useTransform(smoothProgress, [0, 0.5, 1], [18, 0, -14]);

  if (prefersReduced) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div id={id} ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};

export const StickyShowcase: React.FC<{
  lead: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  leadClassName?: string;
  contentClassName?: string;
}> = ({
  lead,
  children,
  className = '',
  leadClassName = 'lg:col-span-5',
  contentClassName = 'lg:col-span-7',
}) => (
  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start ${className}`}>
    <div className={`${leadClassName} lg:sticky lg:top-28`}>{lead}</div>
    <div className={`${contentClassName} min-w-0`}>{children}</div>
  </div>
);

export const AnimatedCounter: React.FC<{
  value: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  className?: string;
}> = ({ value, suffix = '', prefix = '', durationMs = 700, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState<number>(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    if (!isInView) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, durationMs, prefersReduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

export function useDesktopSpotlight() {
  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--spotlight-x', `${x}%`);
    event.currentTarget.style.setProperty('--spotlight-y', `${y}%`);
  };

  return { onMouseMove: handleMouseMove };
}
