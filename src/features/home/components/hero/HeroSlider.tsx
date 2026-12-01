import { lazy, Suspense } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { cn } from '../../../../shared/utils/cn';
import { useHeroSlider } from '../../hooks/useHeroSlider';
import { useLanguage } from '../../hooks/useLanguage';
import { useSwipe } from '../../hooks/useSwipe';
import type { Member, Slide } from '../../types/home.types';
import { formatSlideNumber } from '../../utils/slider';
import { IconButton } from '../ui/IconButton';
import { HeroSlideContent } from './HeroSlideContent';
import { PrismShowcase } from './PrismShowcase';

const HeroSwiperStage = lazy(() =>
  import('./HeroSwiperStage').then((m) => ({ default: m.HeroSwiperStage })),
);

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
  const {
    swiperRef,
    stageRef,
    inView,
    swiperReady,
    activateSwiper,
    handlePrev,
    handleNext,
    handleSelect,
  } = useHeroSlider({
    slideCount: slides.length,
    activeIndex,
    isPaused,
    onActiveChange,
  });

  const swipeHandlers = useSwipe({
    onNext: handleNext,
    onPrev: handlePrev,
    isRtl,
  });

  const activeSlide = slides[activeIndex] ?? slides[0];
  const activeMember = members.find((m) => m.id === activeSlide.memberId) ?? members[0];
  const counter = formatSlideNumber(activeIndex, slides.length);

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const staticStageFallback = (
    <HeroSlideContent
      slide={activeSlide}
      member={activeMember}
      isHeroLcp={activeIndex === 0}
      isEager
      language={language}
      isRtl={isRtl}
      counter={counter}
    />
  );

  return (
    <div
      ref={stageRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={t.hero.slider.regionLabel}
      onPointerEnter={activateSwiper}
      onTouchStart={(event) => {
        activateSwiper();
        swipeHandlers.onTouchStart(event);
      }}
      onTouchEnd={swipeHandlers.onTouchEnd}
      onMouseEnter={() => {
        activateSwiper();
        onPauseChange(true);
      }}
      onMouseLeave={() => onPauseChange(false)}
      onFocus={() => {
        activateSwiper();
        onPauseChange(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onPauseChange(false);
        }
      }}
      className="relative rounded-3xl glass-surface p-4 sm:p-5 shadow-[var(--shadow-elevated)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-4 h-64 w-64 rounded-full transition-colors duration-300"
        style={{
          background: `radial-gradient(circle, ${activeSlide.accentSoft} 0%, transparent 72%)`,
        }}
      />

      <PrismShowcase accentHex={activeSlide.accentHex}>
        {swiperReady ? (
          <Suspense fallback={staticStageFallback}>
            <HeroSwiperStage
              slides={slides}
              members={members}
              activeIndex={activeIndex}
              isPaused={isPaused}
              inView={inView}
              direction={direction}
              language={language}
              isRtl={isRtl}
              counter={counter}
              swiperRef={swiperRef}
              onActiveChange={onActiveChange}
            />
          </Suspense>
        ) : (
          staticStageFallback
        )}
      </PrismShowcase>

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
                  alt=""
                  aria-hidden="true"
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

      <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
        <div
          className="flex items-center gap-1"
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
                className="group inline-flex h-11 min-w-7 items-center justify-center px-1 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'block h-2 rounded-full transition-all duration-200',
                    isSelected
                      ? 'w-7 bg-gradient-to-r from-[#FF6A00] to-[#FFB347] shadow-[0_0_12px_rgba(255,106,0,0.65)]'
                      : 'w-2 bg-[var(--border-strong)] group-hover:bg-[var(--text-muted)]',
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              activateSwiper();
              onPauseChange(!isPaused);
            }}
            aria-label={isPaused ? t.hero.slider.resumeAutoplay : t.hero.slider.pauseAutoplay}
            className="inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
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

          <IconButton
            variant="elevated"
            onClick={handlePrev}
            aria-label={t.hero.slider.prevSlide}
          >
            <PrevIcon size={16} aria-hidden="true" />
          </IconButton>
          <IconButton
            variant="elevated"
            onClick={handleNext}
            aria-label={t.hero.slider.nextSlide}
          >
            <NextIcon size={16} aria-hidden="true" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
