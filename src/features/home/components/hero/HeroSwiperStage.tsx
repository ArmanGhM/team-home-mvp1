import { useEffect, type MutableRefObject } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Autoplay, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import type { Direction, Language, Member, Slide } from '../../types/home.types';
import { HeroSlideContent } from './HeroSlideContent';

interface HeroSwiperStageProps {
  slides: readonly Slide[];
  members: readonly Member[];
  activeIndex: number;
  isPaused: boolean;
  inView: boolean;
  direction: Direction;
  language: Language;
  isRtl: boolean;
  counter: { current: string; count: string };
  swiperRef: MutableRefObject<SwiperInstance | null>;
  onActiveChange: (index: number) => void;
}

export function HeroSwiperStage({
  slides,
  members,
  activeIndex,
  isPaused,
  inView,
  direction,
  language,
  isRtl,
  counter,
  swiperRef,
  onActiveChange,
}: HeroSwiperStageProps) {
  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper || !swiper.autoplay) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || isPaused || !inView) {
      swiper.autoplay.stop();
    } else {
      swiper.autoplay.start();
    }
  }, [isPaused, inView, swiperRef]);

  return (
    <Swiper
      key={direction}
      dir={direction}
      modules={[Autoplay, Keyboard]}
      slidesPerView={1}
      loop
      speed={420}
      observer={false}
      observeParents={false}
      keyboard={{ enabled: true, onlyInViewport: true }}
      autoplay={{
        delay: 5500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
        if (activeIndex > 0) {
          swiper.slideToLoop(activeIndex, 0);
        }
      }}
      onSlideChange={(swiper) => {
        onActiveChange(swiper.realIndex);
      }}
      className="w-full"
    >
      {slides.map((slide, slideIdx) => {
        const member = members.find((m) => m.id === slide.memberId) ?? members[0];
        return (
          <SwiperSlide key={slide.id}>
            <HeroSlideContent
              slide={slide}
              member={member}
              isHeroLcp={slideIdx === 0}
              isEager={slideIdx === 0 || slideIdx === activeIndex}
              language={language}
              isRtl={isRtl}
              counter={counter}
            />
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
