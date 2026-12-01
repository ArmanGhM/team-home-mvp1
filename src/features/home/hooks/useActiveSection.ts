import { useEffect, useState } from 'react';
import { HOME_SECTION_IDS } from '../data/navigation';
import type { SectionKey } from '../types/home.types';

export function useActiveSection(initialSection: SectionKey = 'home'): SectionKey {
  const [activeSection, setActiveSection] = useState<SectionKey>(initialSection);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const visibleRatios = new Map<SectionKey, number>();

    const updateBestSection = () => {
      if (window.scrollY <= 48) {
        setActiveSection('home');
        return;
      }

      let bestId: SectionKey | null = null;
      let bestRatio = 0;

      for (const id of HOME_SECTION_IDS) {
        const ratio = visibleRatios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId && bestRatio > 0) {
        setActiveSection(bestId);
      }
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
        rootMargin: '-22% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    const observeAll = () => {
      observer.disconnect();
      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
        }
      }
    };

    observeAll();

    const mainEl = document.getElementById('main-content');
    let mutationObserver: MutationObserver | null = null;
    if (mainEl && typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(() => observeAll());
      mutationObserver.observe(mainEl, { childList: true });
    }

    const onNavSelect = (event: Event) => {
      const custom = event as CustomEvent<SectionKey>;
      if (custom.detail && HOME_SECTION_IDS.includes(custom.detail)) {
        setActiveSection(custom.detail);
      }
    };

    let rafId: number | null = null;
    const onScrollTop = () => {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (window.scrollY <= 48) {
          setActiveSection('home');
        }
      });
    };

    window.addEventListener('prism4:section-selected', onNavSelect);
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener('prism4:section-selected', onNavSelect);
      window.removeEventListener('scroll', onScrollTop);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return activeSection;
}
