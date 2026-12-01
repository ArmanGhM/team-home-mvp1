import type { ScrollDirection } from '../types/home.types';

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

  window.dispatchEvent(new CustomEvent('prism4:section-selected', { detail: sectionId }));

  if (typeof window !== 'undefined' && window.history?.replaceState) {
    const targetHash = sectionId === 'home' ? '' : `#${sectionId}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash || '/');
    }
  }

  if (sectionId === 'home') {
    scrollToPageTop();
    return;
  }

  const el = document.getElementById(sectionId);
  if (!el) {
    return;
  }

  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
  el.scrollIntoView({ behavior, block: 'start' });
}

export function scrollToPageTop(): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.dispatchEvent(new CustomEvent('prism4:section-selected', { detail: 'home' }));
  if (window.history?.replaceState && window.location.hash) {
    window.history.replaceState(null, '', '/');
  }
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}
