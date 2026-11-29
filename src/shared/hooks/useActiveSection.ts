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

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) {
      return;
    }

    const visibleRatios = new Map<SectionKey, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionKey;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        // Choose the section with the highest visible ratio, breaking ties by document order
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
        } else if (window.scrollY < 80) {
          setActiveSection('home');
        }
      },
      {
        rootMargin: '-18% 0px -38% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [enabled]);

  return activeSection;
}
