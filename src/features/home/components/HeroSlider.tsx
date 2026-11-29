import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { Swiper as SwiperInstance } from 'swiper';
import { Autoplay, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { useLanguage } from '../../../shared/hooks/useLanguage';
import type { Member, Slide } from '../../../shared/types';
import { cn } from '../../../shared/utils/cn';
import { formatSlideNumber } from '../../../shared/utils/slider';

interface HeroSliderProps {
  slides: readonly Slide[];
  members: readonly Member[];
  activeIndex: number;
  isPaused: boolean;
  onActiveChange: (index: number) => void;
  onPauseChange: (paused: boolean) => void;
}

export function HeroSlider({
  slides,
  members,
  activeIndex,
  isPaused,
  onActiveChange,
  onPauseChange,
}: HeroSliderProps) {
  const { language, direction, isRtl, t } = useLanguage();
  const swiperRef = useRef<SwiperInstance | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);

  const activeSlide = slides[activeIndex] ?? slides[0];
  const counter = formatSlideNumber(activeIndex, slides.length);

  // Pause autoplay automatically when Hero Slider scrolls out of viewport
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
  }, [isPaused, inView]);

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const handleSelect = (index: number) => {
    const swiper = swiperRef.current;
    if (!swiper) {
      onActiveChange(index);
      return;
    }
    swiper.slideToLoop(index);
  };

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <div
      ref={stageRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={t.hero.slider.regionLabel}
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => onPauseChange(false)}
      onFocus={() => onPauseChange(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onPauseChange(false);
        }
      }}
      className="relative rounded-3xl glass-surface p-4 sm:p-5 shadow-[var(--shadow-elevated)]"
    >
      {/* Ambient Orange Halo Behind Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-4 h-64 w-64 rounded-full transition-colors duration-300"
        style={{
          background: `radial-gradient(circle, ${activeSlide.accentSoft} 0%, transparent 72%)`,
        }}
      />

      {/* Organic Masked Glass Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0C0C0C]/90 via-[#070707]/95 to-[#050505]">
        {/* Architectural Prism Wireframe & Orbit Trail (pure GPU CSS motion) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 320"
          fill="none"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-70"
          preserveAspectRatio="xMidYMid slice"
        >
          <g className="anim-float-slow">
            <path
              d="M224 22L388 282H60L224 22Z"
              stroke={activeSlide.accentHex}
              strokeOpacity="0.52"
              strokeWidth="1.5"
            />
            <path
              d="M224 66L342 250H106L224 66Z"
              stroke="#FFB347"
              strokeOpacity="0.24"
              strokeWidth="1"
            />
            <circle cx="224" cy="22" r="2.5" fill="#FFB347" fillOpacity="0.9" />
          </g>
          <ellipse
            className="anim-orbit-slow"
            cx="224"
            cy="168"
            rx="172"
            ry="66"
            stroke="#FF8A1F"
            strokeOpacity="0.24"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>

        <Swiper
          key={direction}
          dir={direction}
          modules={[Autoplay, Keyboard]}
          slidesPerView={1}
          loop
          speed={420}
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
            const member =
              members.find((m) => m.id === slide.memberId) ?? members[0];
            const isHeroLcp = slideIdx === 0;
            return (
              <SwiperSlide key={slide.id}>
                <div className="relative grid grid-cols-1 sm:grid-cols-12 items-stretch">
                  {/* Seamless Masked Portrait + Orange Rim Light */}
                  <div className="relative sm:col-span-6 aspect-[4/3] sm:aspect-auto sm:min-h-[316px] overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-4 bg-[radial-gradient(circle_at_55%_35%,rgba(255,106,0,0.3),transparent_65%)]"
                    />
                    <img
                      src={member.avatarUrl}
                      srcSet={
                        member.avatarThumbUrl
                          ? `${member.avatarThumbUrl} 192w, ${member.avatarUrl} 640w`
                          : undefined
                      }
                      sizes="(max-width: 640px) 90vw, 300px"
                      width={640}
                      height={640}
                      alt={member.avatarAlt[language]}
                      loading={isHeroLcp || slideIdx === activeIndex ? 'eager' : 'lazy'}
                      fetchPriority={isHeroLcp ? 'high' : 'auto'}
                      decoding={isHeroLcp ? 'sync' : 'async'}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] sm:[mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
                    />
                    {/* Directional Atmospheric Blend into Stage */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent',
                        isRtl
                          ? 'sm:bg-gradient-to-l sm:from-transparent sm:via-transparent sm:to-[#070707]'
                          : 'sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-[#070707]',
                      )}
                    />
                  </div>

                  <div className="relative z-20 sm:col-span-6 flex flex-col justify-between p-5 sm:p-6 text-[#FFFFFF]">
                    <div aria-live="polite" aria-atomic="true">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#FFB347] truncate">
                          {slide.eyebrow[language]}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono-tabular text-xs text-neutral-400 whitespace-nowrap shrink-0"
                        >
                          {counter.current} / {counter.count}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                        {member.name[language]}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-[#FF8A1F]">
                        {member.role[language]}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#E5E5E5]">
                        {slide.caption[language]}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-2 border-t border-white/10 pt-3.5">
                      <div className="shrink-0">
                        <p
                          dir="ltr"
                          className="w-fit font-display font-mono-tabular text-xl font-bold text-white whitespace-nowrap"
                        >
                          {slide.metricValue}
                        </p>
                        <p className="text-xs text-[#A1A1AA] whitespace-nowrap">
                          {slide.metricLabel[language]}
                        </p>
                      </div>

                      <span className="text-end text-[11px] leading-snug text-neutral-400">
                        {member.focusArea[language]}
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {/* Quartet Selector Strip: Lightweight 192px WebP Thumbnails (~2.5KB each) */}
      <div className="mt-3.5 grid grid-cols-4 gap-2 sm:gap-2.5">
        {slides.map((slide, index) => {
          const member = members.find((m) => m.id === slide.memberId) ?? members[index];
          const isSelected = index === activeIndex;
          const memberName = member.name[language];
          const firstName = memberName.split(' ')[0];

          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => handleSelect(index)}
              aria-label={`${index + 1}: ${memberName}`}
              aria-current={isSelected ? 'true' : undefined}
              className={cn(
                'group relative flex flex-col items-start overflow-hidden rounded-xl border p-2 text-start transition-all duration-200 cursor-pointer',
                isSelected
                  ? 'border-[#FF6A00]/80 bg-[var(--bg-elevated)]/90 shadow-[0_0_24px_-8px_rgba(255,106,0,0.5)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 hover:border-[#FF6A00]/35',
              )}
            >
              <div className="relative h-14 sm:h-16 w-full overflow-hidden rounded-lg bg-[#0B0B0B]">
                <img
                  src={member.avatarThumbUrl ?? member.avatarUrl}
                  width={192}
                  height={192}
                  alt={memberName}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={cn(
                    'h-full w-full object-cover object-top transition-transform duration-200',
                    isSelected ? 'scale-105' : 'opacity-80 group-hover:opacity-100',
                  )}
                />
              </div>
              <span
                className={cn(
                  'mt-2 w-full truncate text-xs font-semibold',
                  isSelected ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]',
                )}
              >
                {firstName}
              </span>
              <span className="w-full truncate text-[11px] text-[var(--text-muted)]">
                {member.role[language]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Pagination Dots + Single Accessible Prev/Next + Autoplay Toggle */}
      <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label={t.hero.slider.paginationLabel}
        >
          {slides.map((slide, index) => {
            const member = members.find((m) => m.id === slide.memberId);
            const isSelected = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${index + 1}: ${member?.name[language] ?? slide.eyebrow[language]}`}
                onClick={() => handleSelect(index)}
                className={cn(
                  'h-2 rounded-full transition-all duration-200 cursor-pointer',
                  isSelected
                    ? 'w-7 bg-gradient-to-r from-[#FF6A00] to-[#FFB347] shadow-[0_0_12px_rgba(255,106,0,0.65)]'
                    : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]',
                )}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPauseChange(!isPaused)}
            aria-label={isPaused ? t.hero.slider.resumeAutoplay : t.hero.slider.pauseAutoplay}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play size={12} aria-hidden="true" />
                <span>{t.hero.slider.pausedLabel}</span>
              </>
            ) : (
              <>
                <Pause size={12} aria-hidden="true" />
                <span>{t.hero.slider.autoLabel}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label={t.hero.slider.prevSlide}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[#FF6A00] hover:bg-[#FF6A00] hover:text-[#0A0A0A] cursor-pointer"
          >
            <PrevIcon size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={t.hero.slider.nextSlide}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[#FF6A00] hover:bg-[#FF6A00] hover:text-[#0A0A0A] cursor-pointer"
          >
            <NextIcon size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
