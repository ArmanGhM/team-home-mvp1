import { useCallback, useRef, type TouchEvent } from 'react';
import { resolveSwipeDirection } from '../utils/slider';

interface UseSwipeOptions {
  onNext: () => void;
  onPrev: () => void;
  isRtl?: boolean;
  minDeltaPx?: number;
}

export function useSwipe({
  onNext,
  onPrev,
  isRtl = false,
  minDeltaPx = 42,
}: UseSwipeOptions) {
  const startXRef = useRef<number | null>(null);

  const onTouchStart = useCallback((event: TouchEvent) => {
    startXRef.current = event.touches[0]?.clientX ?? null;
  }, []);

  const onTouchEnd = useCallback(
    (event: TouchEvent) => {
      if (startXRef.current === null) {
        return;
      }
      const endX = event.changedTouches[0]?.clientX;
      const startX = startXRef.current;
      startXRef.current = null;
      if (typeof endX !== 'number') {
        return;
      }
      const direction = resolveSwipeDirection(startX, endX, minDeltaPx);
      if (direction === 'none') {
        return;
      }
      if (direction === 'next') {
        if (isRtl) {
          onPrev();
        } else {
          onNext();
        }
      } else if (isRtl) {
        onNext();
      } else {
        onPrev();
      }
    },
    [isRtl, minDeltaPx, onNext, onPrev],
  );

  return { onTouchStart, onTouchEnd };
}
