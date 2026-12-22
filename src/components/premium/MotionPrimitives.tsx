import React, { useEffect, useId, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function prefersReducedMotionNow(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getPreferredScrollBehavior(): ScrollBehavior {
  return prefersReducedMotionNow() ? ('instant' as ScrollBehavior) : 'smooth';
}

export function smoothScrollToId(
  sectionId: string,
  block: ScrollLogicalPosition = 'start'
): void {
  if (typeof document === 'undefined') return;
  const target = document.getElementById(sectionId);
  if (!target) return;
  target.scrollIntoView({
    behavior: getPreferredScrollBehavior(),
    block,
  });
}

export function useLightweightMotion(): boolean {
  const [lightweight, setLightweight] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(max-width: 767px)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    );
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrowQuery = window.matchMedia('(max-width: 767px)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');

    const update = () => {
      setLightweight(reducedQuery.matches || narrowQuery.matches || coarseQuery.matches);
    };

    update();
    reducedQuery.addEventListener?.('change', update);
    narrowQuery.addEventListener?.('change', update);
    coarseQuery.addEventListener?.('change', update);

    return () => {
      reducedQuery.removeEventListener?.('change', update);
      narrowQuery.removeEventListener?.('change', update);
      coarseQuery.removeEventListener?.('change', update);
    };
  }, []);

  return lightweight;
}

export const PageTransition: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const isLightweight = useLightweightMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: isLightweight ? 6 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: isLightweight ? 0.24 : 0.42, ease: APPLE_EASE }}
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
  const isLightweight = useLightweightMotion();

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
      initial={{ opacity: 0, y: isLightweight ? Math.min(yOffset, 10) : yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: isLightweight ? 0.28 : 0.56,
        delay: isLightweight ? Math.min(delay, 0.08) : delay,
        ease: APPLE_EASE,
      }}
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
  masked?: boolean;
}> = ({ children, className = '', delay = 0, as = 'div', masked = false }) => {
  const prefersReduced = useReducedMotion();
  const isLightweight = useLightweightMotion();

  if (prefersReduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  if (masked && !isLightweight) {
    const Wrapper = as;
    return (
      <Wrapper className={`overflow-hidden ${className}`}>
        <motion.span
          className="block"
          initial={{ opacity: 0, y: '28%' }}
          whileInView={{ opacity: 1, y: '0%' }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.62, delay, ease: APPLE_EASE }}
        >
          {children}
        </motion.span>
      </Wrapper>
    );
  }

  const Component = motion[as];

  return (
    <Component
      initial={{ opacity: 0, y: isLightweight ? 8 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: isLightweight ? 0.28 : 0.62,
        delay: isLightweight ? Math.min(delay, 0.06) : delay,
        ease: APPLE_EASE,
      }}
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
  const isLightweight = useLightweightMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: isLightweight ? 1 : 0.965, y: isLightweight ? 8 : 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: isLightweight ? 0.28 : 0.72,
        delay: isLightweight ? 0 : delay,
        ease: APPLE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const ScrollStoryMotion: React.FC<{
  children: React.ReactNode;
  className: string;
  id?: string;
}> = ({ children, className, id }) => {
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

  return (
    <div id={id} ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};

export const ScrollStorySection: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className = '', id }) => {
  const prefersReduced = useReducedMotion();
  const isLightweight = useLightweightMotion();

  if (prefersReduced || isLightweight) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <ScrollStoryMotion id={id} className={className}>
      {children}
    </ScrollStoryMotion>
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

export const HorizontalShowcase: React.FC<{
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  itemClassName?: string;
  ariaLabel?: string;
}> = ({
  title,
  subtitle,
  children,
  className = '',
  itemClassName = 'md:w-[320px] lg:w-[340px] md:shrink-0',
  ariaLabel,
}) => {
  const regionId = useId();
  const railRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const items = React.Children.toArray(children);

  const updateScrollState = () => {
    const el = railRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = railRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [items.length]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction * distance,
      behavior: getPreferredScrollBehavior(),
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByStep(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByStep(-1);
    }
  };

  return (
    <div className={className}>
      {(title || subtitle) && (
        <div className="flex items-end justify-between gap-4 mb-5">
          <div className="space-y-1 min-w-0">
            {title && (
              <h2
                id={`${regionId}-heading`}
                className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] max-w-2xl">{subtitle}</p>
            )}
          </div>
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canScrollPrev}
              aria-label="Scroll showcase left"
              className="w-9 h-9 rounded-full border border-[#E5E7EB] dark:border-white/15 bg-[#FFFFFF] dark:bg-[#1C1C1E] flex items-center justify-center text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canScrollNext}
              aria-label="Scroll showcase right"
              className="w-9 h-9 rounded-full border border-[#E5E7EB] dark:border-white/15 bg-[#FFFFFF] dark:bg-[#1C1C1E] flex items-center justify-center text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div
        ref={railRef}
        tabIndex={0}
        role="region"
        aria-label={ariaLabel || title || 'Featured items'}
        aria-labelledby={title ? `${regionId}-heading` : undefined}
        onKeyDown={handleKeyDown}
        className="grid grid-cols-1 gap-4 md:flex md:flex-nowrap md:overflow-x-auto md:snap-x md:snap-mandatory md:pb-2 md:gap-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-2xl scrollbar-none"
      >
        {items.map((child, idx) => (
          <div key={idx} className={`min-w-0 md:snap-start ${itemClassName}`}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
};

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
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--spotlight-x', `${x}%`);
    event.currentTarget.style.setProperty('--spotlight-y', `${y}%`);
  };

  return { onMouseMove: handleMouseMove };
}
