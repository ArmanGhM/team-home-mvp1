import { useEffect, useRef, useState } from 'react';
import type { ScrollDirection } from '../types';
import {
  calculateScrollProgress,
  isHeaderCompact,
  resolveScrollDirection,
} from '../utils/scroll';

export interface ScrollState {
  progress: number;
  direction: ScrollDirection;
  isScrolled: boolean;
  isCompact: boolean;
}

export function useScrollDirection(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    direction: 'idle',
    isScrolled: false,
    isCompact: false,
  });

  const lastYRef = useRef(0);
  const directionRef = useRef<ScrollDirection>('idle');
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      rafRef.current = null;
      const currentY = window.scrollY;
      const doc = document.documentElement;
      const nextProgress = calculateScrollProgress(
        currentY,
        doc.scrollHeight,
        window.innerHeight,
      );
      const nextDirection = resolveScrollDirection(
        lastYRef.current,
        currentY,
        directionRef.current,
      );
      lastYRef.current = currentY;
      directionRef.current = nextDirection;

      const nextIsScrolled = currentY > 20;
      const nextIsCompact = isHeaderCompact(currentY, nextDirection);

      setState((prev) => {
        if (
          Math.abs(prev.progress - nextProgress) < 0.002 &&
          prev.direction === nextDirection &&
          prev.isScrolled === nextIsScrolled &&
          prev.isCompact === nextIsCompact
        ) {
          return prev;
        }
        return {
          progress: nextProgress,
          direction: nextDirection,
          isScrolled: nextIsScrolled,
          isCompact: nextIsCompact,
        };
      });
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return state;
}
