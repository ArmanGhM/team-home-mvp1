import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { gsap } from 'gsap';
import { useLanguage } from '../../../shared/hooks/useLanguage';
import type { ContactFormErrors, ContactFormValues } from '../../../shared/types';
import { hasContactErrors, validateContactForm } from '../../../shared/utils/validation';
import { Button } from '../../../shared/components/Button';
import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { Section } from '../../../shared/components/Section';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const sectionScopeRef = useRef<HTMLDivElement | null>(null);
  const { language, isRtl, t } = useLanguage();

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !sectionScopeRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to('.contact-float-slow', {
        y: -12,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.9,
      });
    }, sectionScopeRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values, language);
    setErrors(validationErrors);

    if (hasContactErrors(validationErrors)) {
      return;
    }

    setSubmittedName(values.name.trim());
    setValues(INITIAL_VALUES);
  };

  const inputBaseClass =
    'w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/85 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all duration-200 focus:border-[#FF6A00] focus:shadow-[0_0_0_3px_rgba(255,106,0,0.2)] focus:outline-none';

  return (
    <Section id="contact" tone="secondary" ariaLabelledBy="contact-heading">
      <div ref={sectionScopeRef} className="relative">
        {/* Huge Blurred Orange Radial Glow Behind CTA */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 start-[4%] h-[540px] w-[540px] rounded-full opacity-75 dark:opacity-100"
          style={{
            background:
              'radial-gradient(circle, rgba(255,106,0,0.28) 0%, rgba(255,138,31,0.12) 44%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 end-[10%] h-[420px] w-[420px] rounded-full opacity-55 dark:opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(255,179,71,0.2) 0%, transparent 70%)',
          }}
        />

        {/* Abstract 3D Translucent Prism Silhouette */}
        <div
          aria-hidden="true"
          className="contact-float-slow pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2 hidden lg:block h-72 w-72 clip-prism-triangle border border-[#FF6A00]/25 bg-gradient-to-b from-[#FF6A00]/12 via-[#FF8A1F]/5 to-transparent backdrop-blur-sm opacity-65"
        />

        {/* Thin Curved Orange Light Lines & Wireframe */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35 dark:opacity-55"
        >
          <path
            d="M-60 360C220 290 420 120 760 170C980 202 1120 96 1260 40"
            stroke="url(#contact-trail)"
            strokeWidth="1.2"
          />
          <path
            d="M600 42L735 282H465L600 42Z"
            stroke="#FF6A00"
            strokeOpacity="0.28"
            strokeWidth="1"
            className="hidden lg:block"
          />
          <defs>
            <linearGradient id="contact-trail" x1="0" y1="360" x2="1200" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF6A00" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFB347" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FF6A00" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Subtle Floating Accent Particles */}
        <div
          aria-hidden="true"
          className="contact-float-slow pointer-events-none absolute top-12 start-[42%] hidden h-2.5 w-2.5 rounded-full bg-[#FFB347]/70 blur-[0.5px] lg:block"
        />
        <div
          aria-hidden="true"
          className="contact-float-slow pointer-events-none absolute bottom-16 start-[34%] hidden h-3 w-3 clip-prism-diamond bg-[#FF6A00]/55 lg:block"
        />

        <Container className="relative z-10">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Studio Info & Contact Details */}
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <span className="h-[2px] w-7 bg-gradient-to-r from-[#FF6A00] to-[#FFB347]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                    {t.contact.kicker}
                  </span>
                </div>

                <h2
                  id="contact-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.15] text-balance"
                >
                  {t.contact.titlePart1}
                  <span className="text-gradient-orange text-gradient-orange-glow">
                    {t.contact.titleHighlight}
                  </span>
                </h2>

                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-md">
                  {t.contact.subtitle}
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href="mailto:hello@prism4.dev"
                    className="flex items-center gap-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[#FF6A00] w-fit"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass-surface text-[#FF6A00]">
                      <Mail size={17} aria-hidden="true" />
                    </span>
                    <span dir="ltr">hello@prism4.dev</span>
                  </a>

                  <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass-surface text-[#FF6A00]">
                      <MapPin size={17} aria-hidden="true" />
                    </span>
                    <span>{t.contact.location}</span>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2.5">
                  <a
                    href="https://github.com/prism4-studio"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="PRISM4 GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full glass-surface text-[var(--text-secondary)] transition-colors hover:border-[#FF6A00]/65 hover:text-[#FF6A00]"
                  >
                    <Github size={17} aria-hidden="true" />
                  </a>
                  <a
                    href="https://linkedin.com/company/prism4-studio"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="PRISM4 LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full glass-surface text-[var(--text-secondary)] transition-colors hover:border-[#FF6A00]/65 hover:text-[#FF6A00]"
                  >
                    <Linkedin size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Column: Glass Surface Contact Panel */}
              <div className="lg:col-span-7">
                <div className="relative rounded-2xl p-[1px] prism-capsule-border shadow-[var(--shadow-elevated)]">
                  <div className="rounded-[15px] bg-[var(--bg-surface)]/92 dark:bg-[#0B0B0B]/86 p-6 sm:p-8 backdrop-blur-[20px]">
                    {submittedName ? (
                      <div className="py-8 text-center" role="status" aria-live="polite">
                        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6A00]/15 text-[#FF6A00]">
                          <CheckCircle2 size={24} aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                          {t.contact.form.successTitlePrefix} {submittedName}
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
                          {t.contact.form.successBody}
                        </p>
                        <div className="mt-6">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setSubmittedName(null)}
                          >
                            {t.contact.form.sendAnother}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-name"
                              className="block text-xs font-semibold text-[var(--text-secondary)] mb-2"
                            >
                              {t.contact.form.nameLabel}
                            </label>
                            <input
                              id="contact-name"
                              name="name"
                              type="text"
                              autoComplete="name"
                              placeholder={t.contact.form.namePlaceholder}
                              value={values.name}
                              onChange={(event) => {
                                const nextVal = event.target.value;
                                setValues((prev) => ({ ...prev, name: nextVal }));
                                if (errors.name) {
                                  setErrors((prev) => ({ ...prev, name: undefined }));
                                }
                              }}
                              aria-invalid={Boolean(errors.name)}
                              aria-describedby={errors.name ? 'contact-name-error' : undefined}
                              className={inputBaseClass}
                            />
                            {errors.name && (
                              <p id="contact-name-error" className="mt-1.5 text-xs text-[#FF6A00]">
                                {errors.name}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="contact-email"
                              className="block text-xs font-semibold text-[var(--text-secondary)] mb-2"
                            >
                              {t.contact.form.emailLabel}
                            </label>
                            <input
                              id="contact-email"
                              name="email"
                              type="email"
                              autoComplete="email"
                              dir="ltr"
                              placeholder={t.contact.form.emailPlaceholder}
                              value={values.email}
                              onChange={(event) => {
                                const nextVal = event.target.value;
                                setValues((prev) => ({ ...prev, email: nextVal }));
                                if (errors.email) {
                                  setErrors((prev) => ({ ...prev, email: undefined }));
                                }
                              }}
                              aria-invalid={Boolean(errors.email)}
                              aria-describedby={errors.email ? 'contact-email-error' : undefined}
                              className={inputBaseClass}
                            />
                            {errors.email && (
                              <p id="contact-email-error" className="mt-1.5 text-xs text-[#FF6A00]">
                                {errors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-message"
                            className="block text-xs font-semibold text-[var(--text-secondary)] mb-2"
                          >
                            {t.contact.form.messageLabel}
                          </label>
                          <textarea
                            id="contact-message"
                            name="message"
                            rows={5}
                            placeholder={t.contact.form.messagePlaceholder}
                            value={values.message}
                            onChange={(event) => {
                              const nextVal = event.target.value;
                              setValues((prev) => ({ ...prev, message: nextVal }));
                              if (errors.message) {
                                setErrors((prev) => ({ ...prev, message: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(errors.message)}
                            aria-describedby={errors.message ? 'contact-message-error' : undefined}
                            className={`${inputBaseClass} resize-y`}
                          />
                          {errors.message && (
                            <p id="contact-message-error" className="mt-1.5 text-xs text-[#FF6A00]">
                              {errors.message}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                          <p className="text-xs text-[var(--text-muted)]">
                            {t.contact.form.responseHint}
                          </p>
                          <Button type="submit" variant="primary" size="md">
                            <span>{t.contact.form.submit}</span>
                            <ArrowIcon size={16} aria-hidden="true" />
                          </Button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>
    </Section>
  );
}
