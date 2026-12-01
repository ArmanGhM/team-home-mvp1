export function wrapSlideIndex(index: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((index % total) + total) % total;
}

export function getNextSlideIndex(currentIndex: number, total: number): number {
  return wrapSlideIndex(currentIndex + 1, total);
}

export function getPrevSlideIndex(currentIndex: number, total: number): number {
  return wrapSlideIndex(currentIndex - 1, total);
}

export type SwipeOutcome = 'next' | 'prev' | 'none';

export function resolveSwipeDirection(
  startX: number,
  endX: number,
  thresholdPx = 42,
): SwipeOutcome {
  const delta = endX - startX;
  if (Math.abs(delta) < thresholdPx) {
    return 'none';
  }
  return delta < 0 ? 'next' : 'prev';
}

export function formatSlideNumber(index: number, total: number): {
  current: string;
  count: string;
} {
  const safeTotal = Math.max(total, 0);
  const safeCurrent = safeTotal === 0 ? 0 : wrapSlideIndex(index, safeTotal) + 1;
  return {
    current: String(safeCurrent).padStart(2, '0'),
    count: String(safeTotal).padStart(2, '0'),
  };
}
