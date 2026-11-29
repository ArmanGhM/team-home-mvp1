import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { TEAM_MEMBERS } from '../../../shared/data/team';
import { useLanguage } from '../../../shared/hooks/useLanguage';
import { scrollToSection } from '../../../shared/utils/scroll';
import { Button } from '../../../shared/components/Button';
import { PrismLogo } from '../../../shared/components/PrismLogo';

interface StoryModalProps {
  open: boolean;
  onClose: () => void;
}

export function StoryModal({ open, onClose }: StoryModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const { language, isRtl, t } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (!open) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prism4-story-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <PrismLogo />
                <h2
                  id="prism4-story-title"
                  className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]"
                >
                  {t.storyModal.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t.storyModal.closeLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[#FF6A00]/60 hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {t.storyModal.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TEAM_MEMBERS.map((member, index) => (
                <div
                  key={member.id}
                  className="flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5"
                >
                  <img
                    src={member.avatarThumbUrl ?? member.avatarUrl}
                    width={192}
                    height={192}
                    decoding="async"
                    alt={member.avatarAlt[language]}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 shrink-0 rounded-lg object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="font-mono-tabular text-[11px] font-medium text-[#FF6A00] truncate">
                      0{index + 1} · {member.role[language]}
                    </p>
                    <p className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
                      {member.name[language]}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] truncate">
                      {member.focusArea[language]}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-5">
              <Button variant="ghost" size="sm" onClick={onClose}>
                {t.storyModal.closeButton}
              </Button>
              <Button
                href="#projects"
                size="sm"
                variant="primary"
                onClick={(event) => {
                  event.preventDefault();
                  onClose();
                  scrollToSection('projects');
                }}
              >
                <span>{t.storyModal.exploreProjects}</span>
                <ArrowIcon size={15} aria-hidden="true" />
              </Button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
