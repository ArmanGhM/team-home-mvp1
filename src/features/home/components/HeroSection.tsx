import { lazy, Suspense, useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  FolderKanban,
  Infinity as InfinityIcon,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import { gsap } from 'gsap';
import { HERO_SLIDES } from '../../../shared/data/heroSlides';
import { TEAM_MEMBERS } from '../../../shared/data/team';
import { useLanguage } from '../../../shared/hooks/useLanguage';
import { useDesktopInteractive, useMagnetic } from '../../../shared/hooks/usePointerEffects';
import { scrollToSection } from '../../../shared/utils/scroll';
import { Badge } from '../../../shared/components/Badge';
import { Button } from '../../../shared/components/Button';
import { Container } from '../../../shared/components/Container';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroSlider } from './HeroSlider';

const StoryModal = lazy(() =>
  import('./StoryModal').then((m) => ({ default: m.StoryModal })),
);

export function HeroSection() {
  const [storyOpen, setStoryOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, active: false });

  const sectionRef = useRef<HTMLElement | null>(null);
  const rafCursorRef = useRef<number | null>(null);

  const { language, isRtl, t } = useLanguage();
  const desktopEffects = useDesktopInteractive();
  const magneticCta = useMagnetic<HTMLDivElement>(5);

  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  // Non-blocking GPU transform entrance (never hides Hero text at opacity: 0 on first paint)
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-entrance', {
        y: 12,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-slider-stage', {
        y: 14,
        scale: 0.99,
        duration: 0.55,
        delay: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    return () => {
      if (rafCursorRef.current !== null) {
        window.cancelAnimationFrame(rafCursorRef.current);
      }
    };
  }, []);

  const handleHeroPointerMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (!desktopEffects || !sectionRef.current) {
        return;
      }
      const rect = sectionRef.current.getBoundingClientRect();
      const nextX = event.clientX - rect.left;
      const nextY = event.clientY - rect.top;

      if (rafCursorRef.current !== null) {
        window.cancelAnimationFrame(rafCursorRef.current);
      }
      rafCursorRef.current = window.requestAnimationFrame(() => {
        setCursorPos({ x: nextX, y: nextY, active: true });
      });
    },
    [desktopEffects],
  );

  const handleHeroPointerLeave = useCallback(() => {
    setCursorPos((prev) => ({ ...prev, active: false }));
  }, []);

  const heroStats = [
    {
      icon: Users,
      value: t.hero.stats.membersValue,
      label: t.hero.stats.membersLabel,
    },
    {
      icon: FolderKanban,
      value: t.hero.stats.projectsValue,
      label: t.hero.stats.projectsLabel,
    },
    {
      icon: InfinityIcon,
      value: t.hero.stats.dreamsValue,
      label: t.hero.stats.dreamsLabel,
    },
    {
      icon: Sparkles,
      value: t.hero.stats.goalValue,
      label: t.hero.stats.goalLabel,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      onMouseMove={handleHeroPointerMove}
      onMouseLeave={handleHeroPointerLeave}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-[var(--bg-main)]"
    >
      <HeroBackdrop cursorPos={cursorPos} />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left/Start Column: Editorial Headline & Magnetic Primary CTA */}
          <div className="lg:col-span-6">
            <div className="hero-entrance">
              <Badge>{t.hero.badge}</Badge>
            </div>

            <h1
              id="hero-heading"
              className="mt-6 font-display text-[clamp(2.45rem,4.9vw,4.35rem)] font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.12] text-balance"
            >
              {language === 'fa' && t.hero.headlinePersianFull ? (
                <span className="hero-entrance block leading-[1.28]">
                  {t.hero.headlinePersianFull.prefix}
                  <span className="text-gradient-orange text-gradient-orange-glow">
                    {t.hero.headlinePersianFull.highlight}
                  </span>
                  {t.hero.headlinePersianFull.suffix}
                </span>
              ) : (
                <>
                  <span className="hero-entrance block">{t.hero.headlineLine1}</span>
                  <span className="hero-entrance block">{t.hero.headlineLine2}</span>
                  <span className="hero-entrance block text-gradient-orange text-gradient-orange-glow">
                    {activeSlide.headlineHighlight[language]}
                  </span>
                </>
              )}
            </h1>

            <p className="hero-entrance mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {t.hero.subtitle}
            </p>

            <div className="hero-entrance mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <div
                ref={magneticCta.ref}
                style={magneticCta.style}
                onMouseMove={magneticCta.onMouseMove}
                onMouseLeave={magneticCta.onMouseLeave}
                className="w-full sm:w-auto"
              >
                <Button
                  href="#projects"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection('projects');
                  }}
                  size="lg"
                  variant="primary"
                  className="w-full sm:w-auto px-5 sm:px-6"
                >
                  <span>{t.hero.exploreWork}</span>
                  <ArrowIcon size={17} aria-hidden="true" />
                </Button>
              </div>

              <Button
                type="button"
                size="lg"
                variant="ghost"
                onClick={() => setStoryOpen(true)}
                className="w-full sm:w-auto px-4 sm:px-6 glass-surface hover:border-[#FF6A00]/55"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FF6A00]/18 text-[#FF8A1F]">
                  <Play size={12} fill="currentColor" aria-hidden="true" />
                </span>
                <span>{t.hero.watchStory}</span>
              </Button>
            </div>
          </div>

          {/* Right/End Column: Swiper 4-Member Hero Slider floating above 3D Glass Prism */}
          <div className="hero-slider-stage lg:col-span-6">
            <HeroSlider
              slides={HERO_SLIDES}
              members={TEAM_MEMBERS}
              activeIndex={activeIndex}
              isPaused={isUserPaused || storyOpen}
              onActiveChange={setActiveIndex}
              onPauseChange={setIsUserPaused}
            />
          </div>
        </div>

        {/* Futuristic Glass Capsule Hero Stats with Animated Gradient Border */}
        <div className="hero-stats-panel mt-12 p-[1px] rounded-2xl prism-capsule-border shadow-[var(--shadow-elevated)]">
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 rounded-[15px] bg-[var(--bg-surface)]/90 dark:bg-[#090909]/88 p-3.5 sm:p-4 backdrop-blur-[16px]">
            {heroStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-3.5 rounded-xl border border-transparent p-2.5 sm:p-3 transition-colors hover:border-[#FF6A00]/35 hover:bg-white/[0.03]"
                >
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#0A0A0A] shadow-[0_8px_24px_-6px_rgba(255,106,0,0.7)]"
                    style={{ background: 'var(--gradient-primary)' }}
                    aria-hidden="true"
                  >
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <dd
                      dir={stat.value.includes('هدف') ? undefined : 'ltr'}
                      className="w-fit font-display font-mono-tabular text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-tight"
                    >
                      {stat.value}
                    </dd>
                    <dt className="mt-0.5 text-xs sm:text-sm text-[var(--text-secondary)] truncate">
                      {stat.label}
                    </dt>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </Container>

      {storyOpen && (
        <Suspense fallback={null}>
          <StoryModal open={storyOpen} onClose={() => setStoryOpen(false)} />
        </Suspense>
      )}
    </section>
  );
}
