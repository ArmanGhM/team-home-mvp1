import { useCallback, useEffect, useRef, useState } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { getNextSlideIndex, getPrevSlideIndex } from '../utils/slider';

interface UseHeroSliderOptions {
  slideCount: number;
  activeIndex: number;
  isPaused: boolean;
  onActiveChange: (index: number) => void;
}

export function useHeroSlider({
  slideCount,
  activeIndex,
  isPaused,
  onActiveChange,
}: UseHeroSliderOptions) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [swiperReady, setSwiperReady] = useState(false);

  useEffect(() => {
    if (swiperReady || isPaused || !inView) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const timerHandle = globalThis.setTimeout(() => {
      onActiveChange(getNextSlideIndex(activeIndex, slideCount));
      setSwiperReady(true);
    }, 5500);

    return () => {
      globalThis.clearTimeout(timerHandle);
    };
  }, [activeIndex, inView, isPaused, onActiveChange, slideCount, swiperReady]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activateSwiper = useCallback(() => {
    setSwiperReady(true);
  }, []);

  const handlePrev = useCallback(() => {
    setSwiperReady(true);
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    } else {
      onActiveChange(getPrevSlideIndex(activeIndex, slideCount));
    }
  }, [activeIndex, onActiveChange, slideCount]);

  const handleNext = useCallback(() => {
    setSwiperReady(true);
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    } else {
      onActiveChange(getNextSlideIndex(activeIndex, slideCount));
    }
  }, [activeIndex, onActiveChange, slideCount]);

  const handleSelect = useCallback(
    (index: number) => {
      setSwiperReady(true);
      const swiper = swiperRef.current;
      if (!swiper) {
        onActiveChange(index);
        return;
      }
      swiper.slideToLoop(index);
    },
    [onActiveChange],
  );

  return {
    swiperRef,
    stageRef,
    inView,
    swiperReady,
    activateSwiper,
    handlePrev,
    handleNext,
    handleSelect,
  };
}
