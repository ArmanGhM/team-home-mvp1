import type { Direction, ScrollDirection, SectionKey } from '../types';
import { cn } from '../utils/cn';

interface ScrollProgressProps {
  progress: number;
  direction: ScrollDirection;
  activeSection: SectionKey;
  pageDirection: Direction;
}

export function ScrollProgress({
  progress,
  direction,
  activeSection,
  pageDirection,
}: ScrollProgressProps) {
  const percent = Math.round(progress * 100);

  return (
    <div
      className="relative h-[2px] w-full pointer-events-none select-none bg-[var(--border-subtle)] overflow-hidden"
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      data-direction={direction}
      data-section={activeSection}
      data-progress={percent}
    >
      <div
        className={cn(
          'h-full w-full transition-transform duration-75 ease-out',
          pageDirection === 'rtl' ? 'origin-right' : 'origin-left',
        )}
        style={{
          transform: `scaleX(${progress})`,
          background: 'linear-gradient(90deg, #FF6A00 0%, #FF8A1F 55%, #FFB347 100%)',
          boxShadow: '0 0 12px rgba(255, 106, 0, 0.78)',
        }}
      />
    </div>
  );
}
