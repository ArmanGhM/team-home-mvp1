import type { ScrollDirection } from '../types';

export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  if (value <= 0) {
    return 0;
  }
  if (value >= 1) {
    return 1;
  }
  return value;
}

export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number,
): number {
  const scrollable = scrollHeight - innerHeight;
  if (scrollable <= 0) {
    return 0;
  }
  return clampProgress(scrollY / scrollable);
}

export function resolveScrollDirection(
  previousY: number,
  currentY: number,
  previousDirection: ScrollDirection,
  thresholdPx = 4,
): ScrollDirection {
  const delta = currentY - previousY;
  if (currentY <= 12) {
    return 'idle';
  }
  if (Math.abs(delta) < thresholdPx) {
    return previousDirection;
  }
  return delta > 0 ? 'down' : 'up';
}

export function isHeaderCompact(
  scrollY: number,
  direction: ScrollDirection,
): boolean {
  return scrollY > 72 && direction === 'down';
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToSection(sectionId: string): void {
  if (typeof document === 'undefined') {
    return;
  }
  const el = document.getElementById(sectionId);
  if (!el) {
    return;
  }
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}

export function scrollToPageTop(): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

