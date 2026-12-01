import { useEffect, useRef } from 'react';
import { cn } from '../../../../shared/utils/cn';
import type { Direction, SectionKey } from '../../types/home.types';
import { calculateScrollProgress } from '../../utils/scroll';

interface ScrollProgressProps {
  pageDirection: Direction;
  activeSection: SectionKey;
}

export function ScrollProgress({ pageDirection, activeSection }: ScrollProgressProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;
    let measureRafId: number | null = null;
    let lastPercent = -1;
    let cachedScrollHeight = 0;
    let cachedInnerHeight = 0;

    const updateProgress = () => {
      rafId = null;
      const bar = barRef.current;
      if (!bar || cachedScrollHeight <= 0) {
        return;
      }
      const scrollY = window.scrollY;
      const nextProgress =
        scrollY <= 1
          ? 0
          : calculateScrollProgress(scrollY, cachedScrollHeight, cachedInnerHeight);
      bar.style.transform = `scaleX(${nextProgress})`;

      const nextPercent = Math.round(nextProgress * 100);
      if (nextPercent !== lastPercent && containerRef.current) {
        lastPercent = nextPercent;
        containerRef.current.dataset.progress = String(nextPercent);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    const measureAndUpdate = () => {
      if (measureRafId !== null) {
        return;
      }
      measureRafId = window.requestAnimationFrame(() => {
        measureRafId = null;
        cachedScrollHeight = document.documentElement.scrollHeight;
        cachedInnerHeight = window.innerHeight;
        scheduleUpdate();
      });
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measureAndUpdate);
      resizeObserver.observe(document.documentElement);
    }

    measureAndUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', measureAndUpdate, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', measureAndUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (measureRafId !== null) {
        window.cancelAnimationFrame(measureRafId);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[2px] w-full pointer-events-none select-none bg-[var(--border-subtle)] overflow-hidden"
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      data-section={activeSection}
      data-progress="0"
    >
      <div
        ref={barRef}
        className={cn(
          'h-full w-full will-change-transform transition-transform duration-75 ease-out',
          pageDirection === 'rtl' ? 'origin-right' : 'origin-left',
        )}
        style={{
          transform: 'scaleX(0)',
          background: 'linear-gradient(90deg, #FF6A00 0%, #FF8A1F 55%, #FFB347 100%)',
          boxShadow: '0 0 12px rgba(255, 106, 0, 0.78)',
        }}
      />
    </div>
  );
}
