import { ReactNode, RefObject, useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver hook (once: true) for 60fps CSS scroll reveals.
 * Immediately reveals when `prefers-reduced-motion: reduce` is enabled.
 */
export function useInViewOnce<T extends Element>(
  ref: RefObject<T | null>,
  rootMargin = '0px 0px -48px 0px'
): boolean {
  const [inView, setInView] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (inView) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, inView, rootMargin]);

  return inView;
}

/**
 * Masked upward line reveal inside an overflow-hidden wrapper using GPU CSS transitions.
 */
export function MaskedLine({
  children,
  visible,
  delayMs = 0,
  className = '',
}: {
  children: ReactNode;
  visible: boolean;
  delayMs?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden py-[0.06em] -my-[0.06em] ${className}`}>
      <span
        className="block will-change-transform transition-[transform,opacity] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: visible ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 108%, 0)',
          opacity: visible ? 1 : 0,
          transitionDelay: `${delayMs}ms`,
        }}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Smooth fade-slide upward reveal for paragraphs, labels, cards, and action rows.
 */
export function KineticBlock({
  children,
  visible,
  delayMs = 0,
  className = '',
}: {
  children: ReactNode;
  visible: boolean;
  delayMs?: number;
  className?: string;
}) {
  return (
    <div
      className={`will-change-transform transition-[transform,opacity] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      style={{
        transform: visible ? 'translate3d(0, 0px, 0)' : 'translate3d(0, 18px, 0)',
        opacity: visible ? 1 : 0,
        transitionDelay: `${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Animated two-digit section index number ('01', '02', etc.) with count-up + fade-slide on scroll.
 */
export function AnimatedSectionNumber({
  target,
  className = '',
}: {
  target: number;
  className?: string;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const inView = useInViewOnce(spanRef, '0px 0px -30px 0px');
  const [displayNum, setDisplayNum] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayNum(target);
      return;
    }

    let rafId = 0;
    const durationMs = 460;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span
      ref={spanRef}
      className={`inline-block tabular-nums transition-[transform,opacity] duration-500 ease-out ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      } ${className}`}
    >
      {String(displayNum).padStart(2, '0')}
    </span>
  );
}
