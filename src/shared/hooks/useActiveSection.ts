import { useEffect, useState } from 'react';
import type { SectionKey } from '../types';

const SECTION_IDS: readonly SectionKey[] = [
  'home',
  'about',
  'team',
  'projects',
  'blog',
  'contact',
];

export function useActiveSection(enabled: boolean): SectionKey {
  const [activeSection, setActiveSection] = useState<SectionKey>('home');

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') {
      setActiveSection('home');
      return;
    }

    const observedMap = new Map<SectionKey, HTMLElement>();
    const visibleRatios = new Map<SectionKey, number>();

    const updateBestSection = () => {
      if (window.scrollY < 80) {
        setActiveSection('home');
        return;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact');
        return;
      }

      let bestId: SectionKey = 'home';
      let bestScore = -1;
      for (const id of SECTION_IDS) {
        const ratio = visibleRatios.get(id) ?? 0;
        if (ratio > bestScore && ratio > 0) {
          bestScore = ratio;
          bestId = id;
        }
      }

      if (bestScore > 0) {
        setActiveSection(bestId);
        return;
      }

      // Fallback when jumping past tall sections between observer thresholds
      const anchorY = window.innerHeight * 0.35;
      let fallbackId: SectionKey = 'home';
      for (const id of SECTION_IDS) {
        const el = observedMap.get(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          fallbackId = id;
        }
      }
      setActiveSection(fallbackId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionKey;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        updateBestSection();
      },
      {
        rootMargin: '-18% 0px -38% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    const syncTargets = () => {
      for (const id of SECTION_IDS) {
        const currentEl = document.getElementById(id);
        const prevEl = observedMap.get(id);
        if (currentEl && currentEl !== prevEl) {
          if (prevEl) {
            observer.unobserve(prevEl);
          }
          observedMap.set(id, currentEl);
          observer.observe(currentEl);
        } else if (!currentEl && prevEl) {
          observer.unobserve(prevEl);
          observedMap.delete(id);
        }
      }
    };

    syncTargets();

    const mutationRoot = document.getElementById('main-content') ?? document.body;
    const mutationObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => {
            syncTargets();
          })
        : null;
    mutationObserver?.observe(mutationRoot, { childList: true, subtree: true });

    let rafId: number | null = null;
    const onScrollEdge = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateBestSection();
      });
    };

    window.addEventListener('scroll', onScrollEdge, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener('scroll', onScrollEdge);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enabled]);

  return activeSection;
}
