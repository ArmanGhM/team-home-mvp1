import { ArrowLeft, ArrowRight, Lightbulb, TrendingUp, Users } from 'lucide-react';
import { m, useReducedMotion } from 'motion/react';
import sculptureMd from '../../../assets/images/prism4_glass_sculpture_1795910109386-md.webp';
import sculptureSm from '../../../assets/images/prism4_glass_sculpture_1795910109386-sm.webp';
import { useLanguage } from '../../../shared/hooks/useLanguage';
import { scrollToSection } from '../../../shared/utils/scroll';
import { Button } from '../../../shared/components/Button';
import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { Section } from '../../../shared/components/Section';

export function AboutSection() {
  const { isRtl, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const pillars = [
    {
      icon: Lightbulb,
      title: t.about.pillars.innovative.title,
      description: t.about.pillars.innovative.description,
    },
    {
      icon: Users,
      title: t.about.pillars.collaborative.title,
      description: t.about.pillars.collaborative.description,
    },
    {
      icon: TrendingUp,
      title: t.about.pillars.growth.title,
      description: t.about.pillars.growth.description,
    },
  ];

  return (
    <Section id="about" tone="secondary" ariaLabelledBy="about-heading">
      {/* Ambient Orange Studio Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-[8%] h-[500px] w-[500px] rounded-full opacity-75 dark:opacity-100"
        style={{
          background:
            'radial-gradient(circle, rgba(255,106,0,0.24) 0%, rgba(255,138,31,0.08) 45%, transparent 70%)',
        }}
      />

      {/* Thin Geometric Accent Line */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        fill="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-full w-full opacity-25 dark:opacity-45"
      >
        <path
          d="M-40 310C260 220 480 60 880 120C1140 160 1320 70 1480 24"
          stroke="url(#about-arc)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="about-arc" x1="0" y1="310" x2="1440" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6A00" stopOpacity="0" />
            <stop offset="45%" stopColor="#FF8A1F" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFB347" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <Container className="relative z-10">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* LEFT/START: Large PRISM4 Geometric Glass Visual Composition */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[540px]">
                {/* Orbital SVG Ring Backdrop */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 500 500"
                  fill="none"
                  className="pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] opacity-55 dark:opacity-75"
                >
                  <circle
                    cx="250"
                    cy="250"
                    r="212"
                    stroke="#FF6A00"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                    strokeDasharray="6 10"
                  />
                  <ellipse
                    cx="250"
                    cy="250"
                    rx="236"
                    ry="152"
                    transform="rotate(-24 250 250)"
                    stroke="#FFB347"
                    strokeOpacity="0.26"
                    strokeWidth="1"
                  />
                </svg>

                {/* Translucent Floating 3D Glass Prism Accent Behind Corner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 -end-5 h-28 w-28 clip-prism-triangle border border-[#FFB347]/40 bg-gradient-to-br from-[#FF6A00]/30 via-[#FF8A1F]/15 to-transparent backdrop-blur-md rotate-12 shadow-[0_0_40px_-8px_rgba(255,106,0,0.45)]"
                />

                {/* Glass Frame Around Studio Sculpture */}
                <div className="relative rounded-3xl p-2.5 sm:p-3 glass-surface shadow-[var(--shadow-elevated)]">
                  <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#080808] aspect-[4/3.6]">
                    <img
                      src={sculptureMd}
                      srcSet={`${sculptureSm} 420w, ${sculptureMd} 720w`}
                      sizes="(max-width: 768px) 92vw, 520px"
                      width={720}
                      height={720}
                      alt={t.about.sculptureCaptionText}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 80% 18%, rgba(255,106,0,0.22), transparent 48%)',
                      }}
                    />

                    {/* Inner Prism Geometric Wireframe Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 start-4 h-10 w-10 clip-prism-triangle border border-[#FFB347]/50 bg-[#FF6A00]/15 backdrop-blur-sm"
                    />

                    {/* Bottom Glass Caption */}
                    <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/12 bg-black/55 px-4 py-3 backdrop-blur-md">
                      <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#FFB347]">
                        {t.about.sculptureCaptionLabel}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm font-medium text-neutral-100">
                        {t.about.sculptureCaptionText}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Small Diamond Shard */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 -start-4 h-12 w-12 clip-prism-diamond bg-gradient-to-br from-[#FFB347]/65 to-[#FF6A00]/25 backdrop-blur-md shadow-[0_0_24px_rgba(255,106,0,0.4)]"
                />
              </div>
            </div>

            {/* RIGHT: Narrative, Signature Gradient Highlight & 3 Compact Glass Feature Items */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="h-[2px] w-7 bg-gradient-to-r from-[#FF6A00] to-[#FFB347]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                  {t.about.kicker}
                </span>
              </div>

              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.15] text-balance"
              >
                {t.about.titlePart1}
                <span className="text-gradient-orange text-gradient-orange-glow">
                  {t.about.titleHighlight1}
                </span>
                {t.about.titlePart2}
                <span className="text-gradient-orange text-gradient-orange-glow">
                  {t.about.titleHighlight2}
                </span>
                .
              </h2>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                {t.about.description}
              </p>

              {/* 3 Compact Feature Items */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <m.div
                      key={pillar.title}
                      whileHover={prefersReduced ? undefined : { y: -5 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="group flex flex-col justify-between rounded-2xl p-4 glass-surface transition-all duration-200 hover:border-[#FF6A00]/65 hover:shadow-[0_18px_38px_-18px_rgba(255,106,0,0.45)]"
                    >
                      <div>
                        <div
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#0A0A0A] shadow-[0_8px_20px_-6px_rgba(255,106,0,0.7)]"
                          style={{ background: 'var(--gradient-primary)' }}
                        >
                          <Icon size={18} aria-hidden="true" />
                        </div>
                        <h3 className="mt-3.5 font-display text-sm font-bold text-[var(--text-primary)]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {pillar.description}
                        </p>
                      </div>
                    </m.div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Button
                  href="#team"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection('team');
                  }}
                  variant="outline"
                  size="md"
                >
                  <span>{t.about.learnMore}</span>
                  <ArrowIcon size={16} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
