import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let hoveringInteractive = false;
    let rafId = 0;

    const tick = () => {
      const dx = mouseX - curX;
      const dy = mouseY - curY;
      curX += dx * 0.22;
      curY += dy * 0.22;

      if (ringRef.current) {
        const scale = hoveringInteractive ? 1.6 : 1;
        ringRef.current.style.transform = `translate3d(${curX - 14}px, ${curY - 14}px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = hoveringInteractive
          ? '#E94B4B'
          : 'rgba(233, 75, 75, 0.45)';
      }

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        target?.closest('a, button, [role="button"], input, select')
      );
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden h-7 w-7 rounded-full border border-[#E94B4B]/45 transition-colors duration-150 lg:block"
      style={{ willChange: 'transform' }}
    />
  );
}
